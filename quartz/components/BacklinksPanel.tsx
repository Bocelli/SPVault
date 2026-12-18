import { Element, Root, Text } from "hast"
import { QuartzComponentProps } from "./types"
import { FullSlug, resolveRelative, simplifySlug } from "../util/path"

const EXCLUDED_INDEX_SLUGS = new Set([
  "index",
  "tag/index",
  "note-recenti/index",
  "_multimedia/index",
  "personaggi/index",
])

interface SnippetMatch {
  before: string
  match: string
  after: string
}

function getTextContent(node: Element | Text | Root): string {
  if (node.type === "text") return node.value
  if ("children" in node && Array.isArray(node.children)) {
    return node.children.map((c) => getTextContent(c as Element | Text)).join("")
  }
  return ""
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

function buildSearchTerms(rawSlug: FullSlug, title: string): string[] {
  const terms: string[] = []
  const push = (val: string) => {
    const clean = val.trim()
    if (clean.length >= 3 && !terms.some((t) => t.toLowerCase() === clean.toLowerCase())) {
      terms.push(clean)
    }
  }

  push(title)
  // Supporta forme brevi come "Cynthia II" -> "Cynthia" o "Queen Feliana" -> "Feliana"
  const withoutRoman = title.replace(/\s+(?:I|II|III|IV|V)$/i, "").trim()
  if (withoutRoman !== title) {
    push(withoutRoman)
  }
  const slugLeaf = rawSlug.endsWith("/index")
    ? rawSlug.slice(0, -"/index".length).split("/").pop() ?? ""
    : rawSlug.split("/").pop() ?? ""
  if (slugLeaf) {
    push(slugLeaf.replace(/-/g, " "))
  }
  return terms
}

function nodeLinksToTarget(el: Element, rawSlug: FullSlug, simpleTarget: string): boolean {
  if (el.tagName === "a") {
    const dataSlug = typeof el.properties?.dataSlug === "string" ? el.properties.dataSlug : ""
    const href = typeof el.properties?.href === "string" ? el.properties.href : ""
    if (dataSlug) {
      const ds = dataSlug.toLowerCase()
      if (ds === rawSlug.toLowerCase() || simplifySlug(dataSlug as FullSlug).toLowerCase() === simpleTarget.toLowerCase()) {
        return true
      }
    }
    if (href && !href.startsWith("#")) {
      const normHref = href.replace(/\.html$/i, "").replace(/\/$/, "").toLowerCase()
      const normTarget = simpleTarget.replace(/\/$/, "").toLowerCase()
      if (normHref.endsWith(`/${normTarget}`) || normHref === normTarget) {
        return true
      }
    }
  }
  for (const child of el.children ?? []) {
    if (child.type === "element" && nodeLinksToTarget(child, rawSlug, simpleTarget)) {
      return true
    }
  }
  return false
}

function collectCandidateBlocks(node: Root | Element, out: Element[]): void {
  if (node.type === "element") {
    if (node.tagName === "p" || node.tagName === "li") {
      out.push(node)
      return
    }
  }
  for (const child of node.children ?? []) {
    if (child.type === "element") {
      collectCandidateBlocks(child, out)
    }
  }
}

function trimAroundMatch(text: string, terms: string[], maxLen = 210): SnippetMatch | null {
  const normalized = text.replace(/\s+/g, " ").trim()
  if (!normalized || normalized.startsWith("#")) return null

  const sortedTerms = [...terms].sort((a, b) => b.length - a.length)
  let bestIdx = -1
  let bestLen = 0
  for (const term of sortedTerms) {
    const re = new RegExp(`(^|[^\\p{L}\\p{N}])(${escapeRegExp(term)})(?=$|[^\\p{L}\\p{N}])`, "iu")
    const m = re.exec(normalized)
    if (m) {
      const idx = m.index + m[1].length
      if (bestIdx === -1 || idx < bestIdx) {
        bestIdx = idx
        bestLen = m[2].length
      }
    }
  }

  if (bestIdx === -1) {
    // Link trovato via alias (es. [[target|altro testo]]): mostra inizio blocco senza highlight fisso
    const clipped =
      normalized.length > maxLen ? `${normalized.slice(0, maxLen).replace(/\s+\S*$/, "")}...` : normalized
    return { before: clipped, match: "", after: "" }
  }

  let start = 0
  let end = normalized.length
  if (normalized.length > maxLen) {
    const half = Math.floor((maxLen - bestLen) / 2)
    start = Math.max(0, bestIdx - half)
    end = Math.min(normalized.length, start + maxLen)
    if (start > 0) {
      const sp = normalized.indexOf(" ", start)
      if (sp !== -1 && sp < bestIdx) start = sp + 1
    }
    if (end < normalized.length) {
      const sp = normalized.lastIndexOf(" ", end)
      if (sp > bestIdx + bestLen) end = sp
    }
  }

  const prefix = start > 0 ? "..." : ""
  const suffix = end < normalized.length ? "..." : ""
  return {
    before: prefix + normalized.slice(start, bestIdx),
    match: normalized.slice(bestIdx, bestIdx + bestLen),
    after: normalized.slice(bestIdx + bestLen, end) + suffix,
  }
}

function isTagOnlyBlock(block: Element): boolean {
  let hasTagLink = false
  for (const child of block.children ?? []) {
    if (child.type === "text") {
      if (child.value.trim() !== "") return false
      continue
    }
    if (child.type === "element") {
      const cls = Array.isArray(child.properties?.className) ? child.properties.className : []
      const href = typeof child.properties?.href === "string" ? child.properties.href : ""
      if (cls.includes("tag-link") || href.includes("/tags/") || href.startsWith("tags/")) {
        hasTagLink = true
        continue
      }
      return false
    }
  }
  return hasTagLink
}

function extractSnippets(
  srcAst: Root | undefined,
  targetRawSlug: FullSlug,
  targetSimpleSlug: string,
  searchTerms: string[],
): SnippetMatch[] {
  if (!srcAst) return []
  const blocks: Element[] = []
  collectCandidateBlocks(srcAst, blocks)

  const snippets: SnippetMatch[] = []
  const seen = new Set<string>()
  const termRegex = new RegExp(
    `(?:^|[^\\p{L}\\p{N}])(?:${searchTerms.map(escapeRegExp).join("|")})(?=$|[^\\p{L}\\p{N}])`,
    "iu",
  )

  for (const block of blocks) {
    if (isTagOnlyBlock(block)) continue
    const rawText = getTextContent(block).replace(/\s+/g, " ").trim()
    if (!rawText || rawText.length < 10) continue
    // Salta blocchi solo tag o metadati
    if (/^(?:#[a-z0-9_\-/]+\s*)+$/i.test(rawText)) continue
    if (/^Data di creazione:/i.test(rawText)) continue

    const hasLink = nodeLinksToTarget(block, targetRawSlug, targetSimpleSlug)
    const hasWord = searchTerms.length > 0 && termRegex.test(rawText)
    if (!hasLink && !hasWord) continue

    const snippet = trimAroundMatch(rawText, searchTerms)
    if (!snippet) continue
    const key = `${snippet.before}|${snippet.match}|${snippet.after}`
    if (seen.has(key)) continue
    seen.add(key)
    snippets.push(snippet)
    if (snippets.length >= 4) break
  }

  return snippets
}

/**
 * Renders a compact "Citato in" backlinks block at the bottom of notes and
 * lore folder pages, with collapsible contextual quote excerpts per source.
 */
export default function BacklinksPanel({ fileData, allFiles }: QuartzComponentProps) {
  const rawSlug = fileData.slug
  if (
    !rawSlug ||
    EXCLUDED_INDEX_SLUGS.has(rawSlug) ||
    rawSlug.startsWith("tags/")
  ) {
    return null
  }

  const targetSlug = simplifySlug(rawSlug)
  const targetTitle =
    typeof fileData.frontmatter?.title === "string" && fileData.frontmatter.title.trim()
      ? fileData.frontmatter.title.trim()
      : rawSlug
  const searchTerms = buildSearchTerms(rawSlug, targetTitle)

  const sources = allFiles
    .filter((f) => {
      const s = f.slug
      if (!s || f.unlisted === true) return false
      if (s === rawSlug || EXCLUDED_INDEX_SLUGS.has(s) || s.startsWith("tags/")) return false
      return f.links?.includes(targetSlug) ?? false
    })
    .sort((a, b) => {
      const ta = (a.frontmatter?.title ?? a.slug ?? "").toLowerCase()
      const tb = (b.frontmatter?.title ?? b.slug ?? "").toLowerCase()
      return ta.localeCompare(tb)
    })

  if (sources.length === 0) {
    return null
  }

  return (
    <div class="sp-backlinks-panel">
      <div class="sp-backlinks-header">
        <span>Citato in</span>
        <span class="sp-backlinks-count">{sources.length}</span>
      </div>
      <div class="sp-backlinks-list">
        {sources.map((src) => {
          const snippets = extractSnippets(
            src.htmlAst as Root | undefined,
            rawSlug,
            targetSlug,
            searchTerms,
          )
          const href = resolveRelative(rawSlug, src.slug!)
          const title = src.frontmatter?.title ?? src.slug

          if (snippets.length === 0) {
            return (
              <a href={href} class="internal sp-backlink-card">
                <span class="sp-backlink-title">{title}</span>
                <span class="sp-backlink-arrow">›</span>
              </a>
            )
          }

          return (
            <div class="sp-backlink-item">
              <div class="sp-backlink-row">
                <a href={href} class="internal sp-backlink-title-link">
                  <span class="sp-backlink-title">{title}</span>
                </a>
                <button
                  type="button"
                  class="sp-backlink-toggle"
                  aria-expanded="false"
                  title="Mostra o nascondi le citazioni trovate in questa nota"
                >
                  <span>
                    {snippets.length} {snippets.length === 1 ? "citazione" : "citazioni"}
                  </span>
                  <span class="sp-backlink-chevron">▾</span>
                </button>
              </div>
              <div class="sp-backlink-snippets" hidden>
                {snippets.map((sn) => (
                  <p class="sp-backlink-quote">
                    {sn.before}
                    {sn.match && <mark class="sp-backlink-hl">{sn.match}</mark>}
                    {sn.after}
                  </p>
                ))}
              </div>
            </div>
          )
        })}
      </div>
      <script
        dangerouslySetInnerHTML={{
          __html: `
(function() {
  if (window.__spBacklinksInit) return;
  window.__spBacklinksInit = true;
  document.addEventListener("click", function(e) {
    var btn = e.target && e.target.closest ? e.target.closest(".sp-backlink-toggle") : null;
    if (!btn) return;
    var item = btn.closest(".sp-backlink-item");
    if (!item) return;
    var box = item.querySelector(".sp-backlink-snippets");
    if (!box) return;
    var open = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", open ? "false" : "true");
    item.classList.toggle("is-open", !open);
    box.hidden = open;
  });
})();
`,
        }}
      />
    </div>
  )
}
