import fs from "fs"
import path from "path"
import { QuartzComponentProps } from "./types"
import { FilePath, isFolderPath, slugifyFilePath } from "../util/path"

type HubGroup = "quick" | "lore" | "media"

interface SectionMeta {
  group: HubGroup
  order: number
  title: string
  description: string
  icon: string
}

const EXCLUDED_TOP_FOLDERS = new Set(["template", "templates", "private", "dizionario", "excalidraw"])

const ICONS: Record<string, string> = {
  recent:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
  tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>',
  personaggi:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  npc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  fazioni:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  mappe:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>',
  concetti:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  motives:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  eventi:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  storia:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><path d="M10 6.5h4"/><path d="M17.5 10v4"/></svg>',
  oggetti:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
  post: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>',
  media:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
  folder:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
}

const CURATED_SECTIONS: Record<string, SectionMeta> = {
  "note-recenti": {
    group: "quick",
    order: 10,
    title: "Note Recenti",
    description: "File, schede e documenti aggiunti o modificati di recente nel database.",
    icon: ICONS.recent,
  },
  tag: {
    group: "quick",
    order: 20,
    title: "Indice per Tag",
    description: "Tutti i contenuti del database raggruppati per tag tematici.",
    icon: ICONS.tag,
  },
  personaggi: {
    group: "lore",
    order: 10,
    title: "Personaggi",
    description: "Note, documenti ed appunti sui personaggi.",
    icon: ICONS.personaggi,
  },
  "npc--and--menzionati": {
    group: "lore",
    order: 20,
    title: "NPC & Menzionati",
    description: "Personaggi secondari, contatti e figure menzionate nella lore.",
    icon: ICONS.npc,
  },
  fazioni: {
    group: "lore",
    order: 30,
    title: "Fazioni",
    description: "Organizzazioni e gruppi del mondo di gioco (MISS, River Constabulary, S.T.A.T.S., UMI...).",
    icon: ICONS.fazioni,
  },
  mappe: {
    group: "lore",
    order: 40,
    title: "Mappe & Aree",
    description: "Informazioni, connessioni ed appunti sulle mappe e zone del gioco.",
    icon: ICONS.mappe,
  },
  "concetti-chiave": {
    group: "lore",
    order: 50,
    title: "Concetti Chiave",
    description: "Concetti chiave, termini fondamentali ed elementi del mondo di gioco.",
    icon: ICONS.concetti,
  },
  motives: {
    group: "lore",
    order: 60,
    title: "Motives",
    description: "Descrizioni e trama relative ai Motives dei personaggi.",
    icon: ICONS.motives,
  },
  "avvenimenti-e-casi": {
    group: "lore",
    order: 70,
    title: "Avvenimenti e Casi",
    description: "Avvenimenti della trama, casi investigativi e fatti del mondo di gioco.",
    icon: ICONS.eventi,
  },
  storia: {
    group: "lore",
    order: 80,
    title: "Storia",
    description: "Trama principale e riassunti a capitoli divisi per patch.",
    icon: ICONS.storia,
  },
  "oggetti-e-documenti": {
    group: "lore",
    order: 90,
    title: "Oggetti e Documenti",
    description: "Manifesti, lettere, taglie ed oggetti chiave collegati alle indagini.",
    icon: ICONS.oggetti,
  },
  "post-ufficiali": {
    group: "media",
    order: 10,
    title: "Post Ufficiali & Trailer",
    description: "Presentazioni, video ufficiali e comunicazioni.",
    icon: ICONS.post,
  },
  _multimedia: {
    group: "media",
    order: 20,
    title: "Multimedia",
    description: "Galleria di illustrazioni, drip marketing, artwork e materiali visivi ufficiali.",
    icon: ICONS.media,
  },
}

const GROUP_LABELS: { id: HubGroup; label: string; colsClass: string }[] = [
  { id: "quick", label: "Accesso rapido", colsClass: "is-two-col" },
  { id: "lore", label: "Lore", colsClass: "is-three-col" },
  { id: "media", label: "Media e Social", colsClass: "is-two-col" },
]

/**
 * Dynamically renders the Home page hub cards (.sp-hub-sections) organized
 * in clear groups mirroring the sidebar hierarchy:
 * - Accesso rapido (Note Recenti, Indice per Tag)
 * - Lore (9 balanced cards in 3 columns matching sidebar order)
 * - Media e Social (Post Ufficiali & Trailer, Multimedia)
 */
export default function HomeHubCards({ fileData, allFiles }: QuartzComponentProps) {
  if (fileData.slug !== "index") {
    return null
  }

  const contentDir = path.join(process.cwd(), "content")
  const diskFolders = new Map<string, string>()

  if (fs.existsSync(contentDir)) {
    for (const entry of fs.readdirSync(contentDir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue
      if (entry.name.startsWith(".") || entry.name.startsWith("!")) continue
      const slug = slugifyFilePath(`${entry.name}/index` as FilePath)
        .replace(/\/index$/, "")
        .toLowerCase()
      if (!slug || EXCLUDED_TOP_FOLDERS.has(slug)) continue
      diskFolders.set(slug, entry.name)
    }
  }

  const noteCounts: Record<string, number> = {}
  const folderFrontmatter: Record<string, { title?: string; description?: string }> = {}

  for (const f of allFiles) {
    const slug = f.slug
    if (!slug || f.unlisted === true || slug === "index" || slug.startsWith("tags/")) continue

    const topSlug = slug.split("/")[0]?.toLowerCase()
    if (!topSlug || EXCLUDED_TOP_FOLDERS.has(topSlug)) continue

    if (!diskFolders.has(topSlug)) {
      diskFolders.set(topSlug, topSlug)
    }

    const isIdx = slug === `${topSlug}/index` || slug.endsWith("/index") || isFolderPath(slug)
    if (slug === `${topSlug}/index`) {
      folderFrontmatter[topSlug] = {
        title: typeof f.frontmatter?.title === "string" ? f.frontmatter.title : undefined,
        description: typeof f.description === "string" ? f.description : undefined,
      }
    } else if (!isIdx) {
      noteCounts[topSlug] = (noteCounts[topSlug] ?? 0) + 1
    }
  }

  const cards = Array.from(diskFolders.entries()).map(([slug, dirName]) => {
    const curated = CURATED_SECTIONS[slug]
    const fm = folderFrontmatter[slug]
    const count = noteCounts[slug] ?? 0
    const autoDesc =
      count === 0
        ? "Sezione del database."
        : count === 1
          ? "1 scheda o nota presente in questa sezione."
          : `${count} schede e note presenti in questa sezione.`

    return {
      slug,
      group: curated?.group ?? "lore",
      order: curated?.order ?? 95,
      title: curated?.title ?? fm?.title ?? dirName,
      description: curated?.description ?? fm?.description ?? autoDesc,
      icon: curated?.icon ?? ICONS.folder,
    }
  })

  return (
    <div class="sp-hub-sections">
      {GROUP_LABELS.map((grp) => {
        const items = cards
          .filter((c) => c.group === grp.id)
          .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title))
        if (items.length === 0) return null

        return (
          <section class="sp-hub-group" aria-label={grp.label}>
            <div class="sp-hub-group-head">{grp.label}</div>
            <div class={`sp-hub-grid ${grp.colsClass}`}>
              {items.map((card) => (
                <a href={`/${card.slug}/`} class="sp-hub-card">
                  <div class="sp-hub-title">
                    <span class="sp-hub-icon" dangerouslySetInnerHTML={{ __html: card.icon }} />
                    <span>{card.title}</span>
                  </div>
                  <p class="sp-hub-desc">{card.description}</p>
                </a>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
