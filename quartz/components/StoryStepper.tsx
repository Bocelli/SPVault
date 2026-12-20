import { QuartzComponentProps } from "./types"

export default function StoryStepper({ fileData, allFiles }: QuartzComponentProps) {
  const slug = fileData.slug ?? ""
  if (!slug || slug.endsWith("/index") || slug === "index") {
    return null
  }

  const slashIdx = slug.lastIndexOf("/")
  if (slashIdx <= 0) return null
  const parentPrefix = slug.slice(0, slashIdx + 1)
  if (!parentPrefix.startsWith("storia/")) {
    return null
  }

  const siblings = allFiles
    .filter(
      (f) =>
        f.slug &&
        f.slug.startsWith(parentPrefix) &&
        f.slug !== `${parentPrefix}index` &&
        !f.slug.slice(parentPrefix.length).includes("/") &&
        f.unlisted !== true,
    )
    .map((f) => {
      const title = (f.frontmatter?.title as string | undefined) ?? f.slug!.split("/").pop() ?? ""
      const numMatch = /^(\d+)\s*-/.exec(title)
      return {
        slug: f.slug!,
        title,
        sortKey: numMatch ? Number.parseInt(numMatch[1], 10) : 999,
      }
    })
    .sort((a, b) => (a.sortKey !== b.sortKey ? a.sortKey - b.sortKey : a.title.localeCompare(b.title)))

  const idx = siblings.findIndex((s) => s.slug === slug)
  if (idx < 0) return null

  const prev = idx > 0 ? siblings[idx - 1] : null
  const next = idx < siblings.length - 1 ? siblings[idx + 1] : null

  return (
    <nav class="sp-story-stepper" aria-label="Navigazione capitoli">
      {prev ? (
        <a href={`/${prev.slug}`} class="sp-step-card is-prev">
          <span class="sp-step-dir">← Capitolo precedente</span>
          <span class="sp-step-title">{prev.title}</span>
        </a>
      ) : (
        <a href={`/${parentPrefix}`} class="sp-step-card is-index">
          <span class="sp-step-dir">Indice</span>
          <span class="sp-step-title">Tutti i capitoli</span>
        </a>
      )}

      {next ? (
        <a href={`/${next.slug}`} class="sp-step-card is-next">
          <span class="sp-step-dir">Capitolo successivo →</span>
          <span class="sp-step-title">{next.title}</span>
        </a>
      ) : (
        <a href={`/${parentPrefix}`} class="sp-step-card is-index is-next">
          <span class="sp-step-dir">Fine elenco →</span>
          <span class="sp-step-title">Torna all&apos;indice Patch</span>
        </a>
      )}
    </nav>
  )
}
