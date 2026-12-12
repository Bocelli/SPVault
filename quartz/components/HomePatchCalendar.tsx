import fs from "fs"
import path from "path"
import { QuartzComponentProps } from "./types"
import { FilePath, slugifyFilePath } from "../util/path"

const IMAGE_EXTS = new Set([".webp", ".png", ".jpg", ".jpeg", ".gif", ".avif", ".svg"])

interface PatchCandidate {
  fileName: string
  baseName: string
  fullPath: string
  version: number[]
  mtimeMs: number
}

function parseVersionTuple(name: string): number[] {
  const match = /(\d+(?:\.\d+)+|\d+)/.exec(name)
  if (!match) return []
  return match[1].split(".").map((part) => Number.parseInt(part, 10) || 0)
}

function compareVersionsDesc(a: PatchCandidate, b: PatchCandidate): number {
  const maxLen = Math.max(a.version.length, b.version.length)
  if (a.version.length === 0 && b.version.length > 0) return 1
  if (b.version.length === 0 && a.version.length > 0) return -1

  for (let i = 0; i < maxLen; i++) {
    const va = a.version[i] ?? 0
    const vb = b.version[i] ?? 0
    if (va !== vb) return vb - va
  }

  if (a.mtimeMs !== b.mtimeMs) return b.mtimeMs - a.mtimeMs
  return b.baseName.localeCompare(a.baseName)
}

function collectImageMap(contentDir: string): {
  byRelLower: Map<string, string>
  byBaseLower: Map<string, string>
} {
  const byRelLower = new Map<string, string>()
  const byBaseLower = new Map<string, string>()

  function walk(dir: string) {
    let entries: fs.Dirent[]
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true })
    } catch {
      return
    }

    for (const entry of entries) {
      if (entry.name.startsWith(".")) continue
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) {
        walk(full)
        continue
      }
      const ext = path.extname(entry.name).toLowerCase()
      if (!IMAGE_EXTS.has(ext)) continue

      const relPosix = path.relative(contentDir, full).replace(/\\/g, "/")
      const url = `/${slugifyFilePath(relPosix as FilePath)}`
      const relKey = relPosix.toLowerCase()
      const baseKey = entry.name.toLowerCase()

      byRelLower.set(relKey, url)
      const existing = byBaseLower.get(baseKey)
      if (!existing || relKey.startsWith("_multimedia/")) {
        byBaseLower.set(baseKey, url)
      }
    }
  }

  walk(contentDir)
  return { byRelLower, byBaseLower }
}

function extractNoteImages(
  markdown: string,
  imageMap: { byRelLower: Map<string, string>; byBaseLower: Map<string, string> },
): string[] {
  const urls: string[] = []
  const seen = new Set<string>()

  const pushTarget = (rawTarget: string) => {
    const clean = rawTarget.split("|")[0].split("#")[0].trim().replace(/\\/g, "/")
    if (!clean) return
    const ext = path.extname(clean).toLowerCase()
    if (!IMAGE_EXTS.has(ext)) return

    const relKey = clean.replace(/^\/+/, "").toLowerCase()
    const baseKey = path.posix.basename(relKey)
    const resolved = imageMap.byRelLower.get(relKey) ?? imageMap.byBaseLower.get(baseKey)
    if (resolved && !seen.has(resolved)) {
      seen.add(resolved)
      urls.push(resolved)
    }
  }

  const wikiRe = /!\[\[([^\]]+)\]\]/g
  let m: RegExpExecArray | null
  while ((m = wikiRe.exec(markdown)) !== null) {
    pushTarget(m[1])
  }

  const mdRe = /!\[[^\]]*\]\(([^)]+)\)/g
  while ((m = mdRe.exec(markdown)) !== null) {
    const target = m[1].trim()
    if (!/^https?:\/\//i.test(target)) {
      pushTarget(target)
    }
  }

  return urls
}

/**
 * Automatically displays the two calendar preview screenshots of the latest
 * patch found under `content/Post Ufficiali/Calendario/` on the Home page.
 */
export default function HomePatchCalendar({ fileData }: QuartzComponentProps) {
  if (fileData.slug !== "index") {
    return null
  }

  const contentDir = path.join(process.cwd(), "content")
  const calendarioDir = path.join(contentDir, "Post Ufficiali", "Calendario")
  if (!fs.existsSync(calendarioDir)) {
    return null
  }

  let candidates: PatchCandidate[] = []
  try {
    candidates = fs
      .readdirSync(calendarioDir, { withFileTypes: true })
      .filter(
        (entry) =>
          entry.isFile() &&
          entry.name.toLowerCase().endsWith(".md") &&
          entry.name.toLowerCase() !== "index.md",
      )
      .map((entry) => {
        const fullPath = path.join(calendarioDir, entry.name)
        const baseName = entry.name.slice(0, -3)
        let mtimeMs = 0
        try {
          mtimeMs = fs.statSync(fullPath).mtimeMs
        } catch {
          mtimeMs = 0
        }
        return {
          fileName: entry.name,
          baseName,
          fullPath,
          version: parseVersionTuple(baseName),
          mtimeMs,
        }
      })
      .sort(compareVersionsDesc)
  } catch {
    return null
  }

  if (candidates.length === 0) {
    return null
  }

  const latest = candidates[0]
  let markdown = ""
  try {
    markdown = fs.readFileSync(latest.fullPath, "utf-8")
  } catch {
    return null
  }

  const imageMap = collectImageMap(contentDir)
  const images = extractNoteImages(markdown, imageMap)
  if (images.length === 0) {
    return null
  }

  const noteRel = `Post Ufficiali/Calendario/${latest.fileName}`
  const noteSlug = slugifyFilePath(noteRel as FilePath)
  const headingTitle = latest.baseName.toLowerCase().startsWith("calendario")
    ? latest.baseName
    : `Calendario ${latest.baseName}`

  return (
    <section class="sp-patch-calendar" aria-label={headingTitle}>
      <div class="sp-patch-header">
        <div class="sp-patch-heading-group">
          <span class="sp-patch-eyebrow">Aggiornamento Attuale</span>
          <h2 class="sp-patch-title">{headingTitle}</h2>
        </div>
        <div class="sp-patch-actions">
          <a href={`/${noteSlug}`} class="sp-patch-link">
            Apri scheda
          </a>
          <a href="/post-ufficiali/calendario/" class="sp-patch-link is-muted">
            Tutte le patch
          </a>
        </div>
      </div>
      <div class="sp-patch-grid">
        {images.map((src, idx) => {
          const caption = `${headingTitle} — Parte ${idx + 1}`
          return (
            <a
              href={src}
              class="sp-patch-card"
              data-no-popover="true"
              data-caption={caption}
              title={`Ingrandisci ${caption}`}
            >
              <div class="sp-patch-thumb">
                <img src={src} alt={caption} loading="eager" />
              </div>
              <div class="sp-patch-card-bar">
                <span class="sp-patch-card-label">Parte {idx + 1}</span>
                <span class="sp-patch-zoom-hint">Clicca per ingrandire</span>
              </div>
            </a>
          )
        })}
      </div>
    </section>
  )
}
