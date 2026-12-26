import { QuartzComponentProps } from "./types"
import { isFolderPath } from "../util/path"

/**
 * Computes recursive non-index note counts per slug at build time,
 * and injects progressive UI enhancements:
 * - Folder badges ("Vuota" / "N note") on listing cards
 * - Local instant filter bar on large lists (>= 6 items), /tag/, and /_multimedia/
 * - Automatic archive framing around "Traduzione" sections
 * - Automatic collapsible inline Table of Contents on long notes (>= 3 headings)
 * - Discrete chibi empty states for Search (Ctrl+K) and placeholder notes
 */
export default function DatabaseEnhancements({ allFiles }: QuartzComponentProps) {
  const folderCounts: Record<string, number> = {}
  const knownFolders = new Set<string>()

  for (const f of allFiles) {
    const slug = f.slug
    if (!slug || f.unlisted === true || slug.startsWith("tags/")) continue

    const isIdx = slug === "index" || slug.endsWith("/index") || isFolderPath(slug)
    const parts = slug.split("/")

    // Registra tutte le cartelle antenate
    const maxFolderDepth = isIdx ? parts.length - 1 : parts.length - 1
    for (let i = 1; i <= maxFolderDepth; i++) {
      const prefix = parts.slice(0, i).join("/")
      if (prefix && !prefix.startsWith("_")) {
        knownFolders.add(prefix)
      }
    }

    // Conta solo le note reali (non index) per tutte le cartelle antenate
    if (!isIdx) {
      for (let i = 1; i < parts.length; i++) {
        const prefix = parts.slice(0, i).join("/")
        folderCounts[prefix] = (folderCounts[prefix] ?? 0) + 1
      }
    }
  }

  // Assicura valore 0 esplicito anche per le cartelle vuote
  for (const folder of knownFolders) {
    if (!(folder in folderCounts)) {
      folderCounts[folder] = 0
    }
  }

  const serializedCounts = JSON.stringify(folderCounts)

  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `
(function() {
  const FOLDER_COUNTS = ${serializedCounts};

  function enhanceFolderBadges() {
    const pageListings = document.querySelectorAll(".page-listing");
    for (const listing of pageListings) {
      const folderLinks = listing.querySelectorAll('li.section-li .desc a[href$="/"]');
      for (const a of folderLinks) {
        const li = a.closest("li.section-li");
        const section = a.closest(".section");
        if (!li || !section || section.querySelector(".sp-folder-badge")) continue;

        let key = "";
        try {
          key = decodeURIComponent(new URL(a.href, window.location.origin).pathname)
            .replace(/^\\/+|\\/+$/g, "")
            .toLowerCase();
        } catch {
          continue;
        }

        if (!(key in FOLDER_COUNTS)) continue;
        const count = FOLDER_COUNTS[key];
        const badge = document.createElement("span");
        badge.className = count === 0 ? "sp-folder-badge is-empty" : "sp-folder-badge";
        badge.textContent = count === 0 ? "Vuota" : (count === 1 ? "1 nota" : count + " note");
        if (count === 0) {
          li.classList.add("sp-folder-is-empty");
        }
        li.classList.add("is-folder-item");
        section.appendChild(badge);
      }

      // Classifica e separa chiaramente Cartelle da Note dentro una cartella
      const curSlug = (document.body?.dataset?.slug || "").toLowerCase();
      const isStoryListing = curSlug.startsWith("storia/");
      const isRecentListing = curSlug === "note-recenti/index" || curSlug.startsWith("note-recenti/");
      const lists = Array.from(listing.querySelectorAll("ul.section-ul"));
      for (const ul of lists) {
        if (ul.dataset.spGrouped === "1") continue;
        ul.dataset.spGrouped = "1";

        const items = Array.from(ul.querySelectorAll(":scope > li.section-li"));
        if (items.length === 0) continue;

        const folders = [];
        const notes = [];
        for (const li of items) {
          const isFolder = Boolean(li.querySelector('.desc a[href$="/"]'));
          li.classList.add(isFolder ? "is-folder-item" : "is-note-item");
          if (!isFolder && isStoryListing) {
            const link = li.querySelector(".desc h3 a");
            const desc = li.querySelector(".desc h3");
            const m = /^(\\d+)\\s*-\\s*(.+)$/.exec((link?.textContent || "").trim());
            if (link && desc && m && !desc.querySelector(".sp-chap-badge")) {
              const badge = document.createElement("span");
              badge.className = "sp-chap-badge";
              badge.textContent = m[1].padStart(2, "0");
              desc.insertBefore(badge, link);
              link.textContent = m[2];
            }
          }
          if (isFolder) folders.push(li);
          else notes.push(li);
        }

        const noteListClass = (isStoryListing || isRecentListing) ? "is-note-list is-sequence" : "is-note-list is-note-grid";

        if (folders.length > 0 && notes.length > 0) {
          const folderHead = document.createElement("div");
          folderHead.className = "sp-listing-subhead";
          folderHead.textContent = "Cartelle";
          const folderUl = document.createElement("ul");
          folderUl.className = "section-ul is-folder-grid";
          folderUl.dataset.spGrouped = "1";
          for (const f of folders) folderUl.appendChild(f);

          const noteHead = document.createElement("div");
          noteHead.className = "sp-listing-subhead";
          noteHead.textContent = "Note";
          ul.className = "section-ul " + noteListClass;
          for (const n of notes) ul.appendChild(n);

          ul.parentNode.insertBefore(folderHead, ul);
          ul.parentNode.insertBefore(folderUl, ul);
          ul.parentNode.insertBefore(noteHead, ul);
        } else if (folders.length > 0) {
          ul.classList.add("is-folder-grid");
        } else {
          ul.className = "section-ul " + noteListClass;
        }
      }
    }
  }

  function getStaticPrefix() {
    if (typeof window.quartzStaticUrl === "string" && window.quartzStaticUrl) {
      return window.quartzStaticUrl.replace(/\\/+$/, "") + "/";
    }
    const base = (document.body?.dataset?.basepath || "").replace(/\\/+$/, "");
    return (base ? base : "") + "/static/";
  }

  function initSearchAndEmptyChibis() {
    const staticBase = getStaticPrefix();

    // 1. Stato vuoto e zero-risultati nella modale Ricerca (Ctrl+K)
    const searchSpace = document.querySelector(".search > .search-container > .search-space");
    if (searchSpace && searchSpace.dataset.spChibiBound !== "1") {
      searchSpace.dataset.spChibiBound = "1";
      const input = searchSpace.querySelector("input.search-bar");
      const layout = searchSpace.querySelector(".search-layout");

      let hint = searchSpace.querySelector(".sp-search-chibi-hint");
      if (!hint && layout) {
        hint = document.createElement("div");
        hint.className = "sp-search-chibi-hint";
        hint.innerHTML = \`
          <img src="\${staticBase}chibi/detective-magnifier.png" alt="" class="sp-search-chibi-img" />
          <div class="sp-search-chibi-text">
            <strong>Cerca nell'archivio</strong>
            <span>Personaggi, fazioni, concetti chiave, eventi o <code>#tag</code>...</span>
          </div>
        \`;
        searchSpace.insertBefore(hint, layout);
      }

      const syncSearchHint = () => {
        if (!hint || !input || !layout) return;
        const hasQuery = input.value.trim().length > 0;
        const hasResults = layout.classList.contains("display-results");
        hint.style.display = (!hasQuery && !hasResults) ? "flex" : "none";

        const noMatch = layout.querySelector(".result-card.no-match");
        if (noMatch && !noMatch.querySelector(".sp-no-match-chibi")) {
          const img = document.createElement("img");
          img.src = staticBase + "chibi/detective-question.png";
          img.alt = "";
          img.className = "sp-no-match-chibi";
          noMatch.insertBefore(img, noMatch.firstChild);
        }
      };

      if (input) input.addEventListener("input", syncSearchHint);
      if (layout) {
        const mo = new MutationObserver(syncSearchHint);
        mo.observe(layout, { attributes: true, attributeFilter: ["class"], childList: true, subtree: true });
      }
      syncSearchHint();
    }

    // 2. Cartelle / note ancora vuote (solo placeholder automatico o nota foglia vuota)
    const articleEl = document.querySelector(".center > article");
    if (articleEl) {
      articleEl.classList.remove("sp-only-backlinks");
    }
    const preview = articleEl?.querySelector(".markdown-preview-view") || document.querySelector("article .markdown-preview-view");
    if (!preview) return;

    const slug = document.body?.dataset?.slug || "";
    const existingEmpty = preview.querySelector(".sp-empty-state");
    const placeholderP = Array.from(preview.querySelectorAll("p")).find((p) =>
      /nessuna nota presente in questa sezione/i.test(p.textContent || "")
    );
    const hasListingItems = Boolean(document.querySelector(".page-listing li.section-li"));

    if (placeholderP && !hasListingItems) {
      if (!existingEmpty) {
        placeholderP.className = "sp-empty-state";
        placeholderP.innerHTML = \`
          <img src="\${staticBase}chibi/detective-question.png" alt="" class="sp-empty-chibi" />
          <div class="sp-empty-copy">
            <strong>Sezione in preparazione</strong>
            <span>Nessuna nota presente al momento in questa cartella.</span>
          </div>
        \`;
      }
      return;
    }

    const isLeafNote = Boolean(slug) && slug !== "index" && !slug.endsWith("/index") && !slug.startsWith("tags/") && slug !== "404";
    if (isLeafNote && !hasListingItems) {
      const hasMedia = Boolean(preview.querySelector("img, video, iframe, blockquote, ul, ol, pre, table, figure, embed, object, .external-embed, .sp-translation-box"));
      const cloneWithoutEmpty = preview.cloneNode(true);
      cloneWithoutEmpty.querySelectorAll(".sp-empty-state").forEach((el) => el.remove());
      const hasText = (cloneWithoutEmpty.textContent || "").trim().length > 0;

      if (!hasMedia && !hasText) {
        const backlinksPanel = document.querySelector(".center .sp-backlinks-panel");
        const backlinkItems = backlinksPanel ? Array.from(backlinksPanel.querySelectorAll(".sp-backlink-item")) : [];
        const hasBacklinks = Boolean(backlinksPanel && (backlinkItems.length > 0 || backlinksPanel.querySelector(".sp-backlink-card")));

        if (hasBacklinks) {
          if (existingEmpty) existingEmpty.remove();
          if (articleEl) articleEl.classList.add("sp-only-backlinks");
          for (const item of backlinkItems) {
            if (item.dataset.spAutoExpanded === "1") continue;
            item.dataset.spAutoExpanded = "1";
            const btn = item.querySelector(".sp-backlink-toggle");
            const box = item.querySelector(".sp-backlink-snippets");
            if (btn && box) {
              btn.setAttribute("aria-expanded", "true");
              item.classList.add("is-open");
              box.hidden = false;
            }
          }
          return;
        }

        if (!existingEmpty) {
          const emptyBox = document.createElement("div");
          emptyBox.className = "sp-empty-state";
          emptyBox.innerHTML = \`
            <img src="\${staticBase}chibi/detective-question.png" alt="" class="sp-empty-chibi" />
            <div class="sp-empty-copy">
              <strong>Nota in preparazione</strong>
              <span>Nessun contenuto inserito al momento.</span>
            </div>
          \`;
          preview.appendChild(emptyBox);
        }
      }
    }
  }

  function initTranslationBlocks() {
    const previews = document.querySelectorAll("article .markdown-preview-view");
    for (const preview of previews) {
      const h6s = Array.from(preview.querySelectorAll(":scope > h6"));
      for (const h6 of h6s) {
        const label = (h6.textContent || "").trim().toLowerCase();
        if (label !== "traduzione" && label !== "translation" && label !== "fonti e note" && label !== "fonti e crediti") continue;
        if (h6.nextElementSibling?.classList.contains("sp-translation-box")) continue;

        const nodesToWrap = [];
        let cur = h6.nextElementSibling;
        while (cur && !/^H[1-6]$/.test(cur.tagName) && cur.tagName !== "HR") {
          nodesToWrap.push(cur);
          cur = cur.nextElementSibling;
        }
        if (nodesToWrap.length === 0) continue;

        // Salta se dentro c'è solo testo vuoto/immagini
        const hasRealText = nodesToWrap.some((el) => (el.textContent || "").trim().length > 0);
        if (!hasRealText) continue;

        const box = document.createElement("div");
        box.className = "sp-translation-box";
        h6.parentNode.insertBefore(box, nodesToWrap[0]);
        for (const el of nodesToWrap) {
          box.appendChild(el);
        }
      }
    }
  }

  function createFilterBar(placeholder, initialTotal) {
    const wrap = document.createElement("div");
    wrap.className = "sp-filter-bar";
    wrap.innerHTML = \`
      <svg class="sp-filter-icon" xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
      <input type="search" class="sp-filter-input" placeholder="\${placeholder}" aria-label="\${placeholder}" />
      <span class="sp-filter-counter">\${initialTotal} elementi</span>
    \`;
    return wrap;
  }

  function attachEmptyState(container, msg) {
    let empty = container.nextElementSibling;
    if (!empty || !empty.classList.contains("sp-filter-empty")) {
      empty = document.createElement("div");
      empty.className = "sp-filter-empty";
      empty.textContent = msg;
      empty.style.display = "none";
      container.parentNode.insertBefore(empty, container.nextSibling);
    }
    return empty;
  }

  function initLocalFilter() {
    // 1. Roster Personaggi
    const rosterGrid = document.querySelector(".sp-roster-grid");
    if (rosterGrid && !rosterGrid.previousElementSibling?.classList.contains("sp-filter-bar")) {
      const cards = Array.from(rosterGrid.querySelectorAll(".sp-roster-card"));
      if (cards.length >= 6) {
        const bar = createFilterBar("Filtra personaggi per nome...", cards.length);
        rosterGrid.parentNode.insertBefore(bar, rosterGrid);
        const empty = attachEmptyState(rosterGrid, "Nessun personaggio corrisponde al filtro.");
        const input = bar.querySelector("input");
        const counter = bar.querySelector(".sp-filter-counter");
        input.addEventListener("input", () => {
          const q = input.value.trim().toLowerCase();
          let shown = 0;
          for (const card of cards) {
            const name = (card.querySelector(".sp-roster-name")?.textContent || "").toLowerCase();
            const match = !q || name.includes(q);
            card.classList.toggle("sp-filter-hidden", !match);
            if (match) shown++;
          }
          counter.textContent = q ? (shown + " / " + cards.length) : (cards.length + " elementi");
          empty.style.display = shown === 0 ? "block" : "none";
        });
      }
    }

    // 2. Liste cartelle e Note Recenti (>= 6 voci totali in .page-listing)
    const listings = document.querySelectorAll(".page-listing");
    for (const listing of listings) {
      if (listing.querySelector(".sp-filter-bar")) continue;
      const items = Array.from(listing.querySelectorAll("li.section-li"));
      if (items.length >= 6) {
        const bar = createFilterBar("Filtra in questa sezione...", items.length);
        listing.insertBefore(bar, listing.firstChild);
        const empty = attachEmptyState(listing, "Nessuna voce corrisponde al filtro.");
        const input = bar.querySelector("input");
        const counter = bar.querySelector(".sp-filter-counter");
        input.addEventListener("input", () => {
          const q = input.value.trim().toLowerCase();
          let shown = 0;
          for (const li of items) {
            const text = (li.textContent || "").toLowerCase();
            const match = !q || text.includes(q);
            li.classList.toggle("sp-filter-hidden", !match);
            if (match) shown++;
          }
          // Nasconde eventuali intestazioni Cartelle/Note se tutte le voci di quel gruppo sono filtrate
          for (const ul of listing.querySelectorAll("ul.section-ul")) {
            const vis = ul.querySelectorAll("li.section-li:not(.sp-filter-hidden)").length;
            ul.style.display = vis === 0 ? "none" : "";
            const prev = ul.previousElementSibling;
            if (prev && prev.classList.contains("sp-listing-subhead")) {
              prev.style.display = vis === 0 ? "none" : "";
            }
          }
          counter.textContent = q ? (shown + " / " + items.length) : (items.length + " elementi");
          empty.style.display = shown === 0 ? "block" : "none";
        });
      }
    }

    // 3. Pagina Indice per Tag (/tag/)
    const slug = document.body?.dataset?.slug || "";
    if (slug === "tag/index") {
      const cloudBox = document.querySelector(".sp-tag-cloud-box");
      const article = document.querySelector("article");
      if (cloudBox && article && !cloudBox.previousElementSibling?.classList.contains("sp-filter-bar")) {
        const headings = Array.from(article.querySelectorAll("h3"));
        const pills = Array.from(cloudBox.querySelectorAll(".sp-tag-cloud-pill"));
        const bar = createFilterBar("Filtra tag o note nell'indice...", headings.length);
        cloudBox.parentNode.insertBefore(bar, cloudBox);
        const input = bar.querySelector("input");
        const counter = bar.querySelector(".sp-filter-counter");

        input.addEventListener("input", () => {
          const q = input.value.trim().toLowerCase();
          let shown = 0;
          for (const h3 of headings) {
            const ul = h3.nextElementSibling?.tagName === "UL" ? h3.nextElementSibling : null;
            const hay = ((h3.textContent || "") + " " + (ul?.textContent || "")).toLowerCase();
            const match = !q || hay.includes(q);
            h3.classList.toggle("sp-filter-hidden", !match);
            if (ul) ul.classList.toggle("sp-filter-hidden", !match);
            if (match) shown++;
          }
          for (const pill of pills) {
            const pText = (pill.textContent || "").toLowerCase();
            pill.classList.toggle("sp-filter-hidden", Boolean(q && !pText.includes(q)));
          }
          counter.textContent = q ? (shown + " / " + headings.length + " tag") : (headings.length + " tag");
        });
      }
    }

    // 4. Pagina Multimedia (/_multimedia/)
    if (slug === "_multimedia/index") {
      const archive = document.querySelector(".sp-media-archive");
      if (archive && !archive.previousElementSibling?.classList.contains("sp-filter-bar")) {
        const groups = Array.from(archive.querySelectorAll(".sp-media-group"));
        const allCards = Array.from(archive.querySelectorAll(".sp-media-card"));
        if (allCards.length >= 6) {
          const bar = createFilterBar("Filtra immagini o cartelle per nome...", allCards.length);
          archive.parentNode.insertBefore(bar, archive);
          const empty = attachEmptyState(archive, "Nessun file multimediale corrisponde al filtro.");
          const input = bar.querySelector("input");
          const counter = bar.querySelector(".sp-filter-counter");

          input.addEventListener("input", () => {
            const q = input.value.trim().toLowerCase();
            let shownCards = 0;
            for (const g of groups) {
              const folderName = (g.querySelector(".sp-media-folder-name")?.textContent || "").toLowerCase();
              const cards = Array.from(g.querySelectorAll(".sp-media-card"));
              let groupMatches = 0;
              const folderMatch = q && folderName.includes(q);
              for (const c of cards) {
                const fname = (c.querySelector(".sp-media-name")?.textContent || "").toLowerCase();
                const match = !q || folderMatch || fname.includes(q);
                c.classList.toggle("sp-filter-hidden", !match);
                if (match) {
                  groupMatches++;
                  shownCards++;
                }
              }
              g.classList.toggle("sp-filter-hidden", groupMatches === 0);
              if (q && groupMatches > 0) {
                g.setAttribute("open", "");
              } else if (!q) {
                g.removeAttribute("open");
              }
            }
            counter.textContent = q ? (shownCards + " / " + allCards.length) : (allCards.length + " elementi");
            empty.style.display = shownCards === 0 ? "block" : "none";
          });
        }
      }
    }
  }

  function initAutoToc() {
    const slug = document.body?.dataset?.slug || "";
    if (!slug || slug === "index" || slug.endsWith("/index") || slug.startsWith("tags/")) return;

    const preview = document.querySelector('article[data-quartz-component="ContentPage"] .markdown-preview-view');
    if (!preview) return;

    const headings = Array.from(preview.querySelectorAll("h2[id], h3[id]"));
    if (headings.length < 3) return;

    const itemsHtml = headings.map((h) => {
      const level = h.tagName === "H3" ? "is-sub" : "";
      const clone = h.cloneNode(true);
      clone.querySelectorAll("a[role='anchor'], svg").forEach((el) => el.remove());
      const text = (clone.textContent || "").trim();
      return \`<li class="\${level}"><a href="#\${h.id}" data-no-popover="true">\${text}</a></li>\`;
    }).join("");

    const railToc = document.getElementById("sp-rail-toc");
    if (railToc) {
      railToc.innerHTML = \`
        <div class="sp-rail-toc-box">
          <div class="sp-rail-toc-head">
            <span>Indice della nota</span>
            <span class="sp-rail-toc-count">\${headings.length}</span>
          </div>
          <ul class="sp-inline-toc-list">\${itemsHtml}</ul>
        </div>
      \`;
      return;
    }

    if (preview.querySelector(".sp-inline-toc")) return;
    const toc = document.createElement("details");
    toc.className = "sp-inline-toc sp-media-group";
    toc.innerHTML = \`
      <summary><span class="sp-media-folder-name">Indice della nota</span><span class="sp-media-count">\${headings.length} sezioni</span></summary>
      <ul class="sp-inline-toc-list">\${itemsHtml}</ul>
    \`;

    preview.insertBefore(toc, preview.firstChild);
  }

  function initTwitterEmbeds() {
    const tweets = document.querySelectorAll("blockquote.twitter-tweet");
    if (!tweets || tweets.length === 0) return;

    const isDark = document.documentElement.getAttribute("saved-theme") === "dark";
    for (const t of tweets) {
      t.setAttribute("data-theme", isDark ? "dark" : "light");
    }

    if (window.twttr && window.twttr.widgets) {
      window.twttr.widgets.load();
      return;
    }

    if (!document.getElementById("sp-twitter-widgets-js")) {
      const s = document.createElement("script");
      s.id = "sp-twitter-widgets-js";
      s.async = true;
      s.src = "https://platform.twitter.com/widgets.js";
      s.charset = "utf-8";
      s.onload = function() {
        if (window.twttr && window.twttr.widgets) {
          window.twttr.widgets.load();
        }
      };
      document.body.appendChild(s);
    }
  }

  function initHomeShowcaseBlocks() {
    const slug = (document.body?.dataset?.slug || "").toLowerCase();
    if (slug !== "index") return;

    const preview = document.querySelector("article .markdown-preview-view");
    if (!preview) return;
    const staticBase = getStaticPrefix();

    // 1. Riga compatta crediti Chibi con illustrazione dedicata accanto a nekonya_chan
    const paragraphs = Array.from(preview.querySelectorAll("p"));
    const creditP = paragraphs.find((p) => /crediti delle icone dei chibi/i.test(p.textContent || ""));
    if (creditP && !creditP.querySelector(".sp-chibi-credit-img")) {
      creditP.classList.add("sp-chibi-credit-row", "sp-no-lightbox");
      const copyWrap = document.createElement("span");
      copyWrap.className = "sp-chibi-credit-copy";
      while (creditP.firstChild) {
        copyWrap.appendChild(creditP.firstChild);
      }
      const img = document.createElement("img");
      img.src = staticBase + "chibi/detective-idea.png";
      img.alt = "Chibi Detective";
      img.className = "sp-chibi-credit-img";
      img.loading = "eager";
      creditP.appendChild(img);
      creditP.appendChild(copyWrap);
    }

    // 2. Sposta la citazione "Fonti e Crediti" separata in fondo alla Home (dopo le sezioni)
    const citationSlot = document.getElementById("sp-home-citation-slot");
    if (citationSlot) {
      const h6s = Array.from(preview.querySelectorAll(":scope > h6"));
      const noteH6 = h6s.find((el) => {
        const t = (el.textContent || "").trim().toLowerCase();
        return t === "fonti e crediti" || t === "fonti e note";
      });
      if (noteH6) {
        const box = noteH6.nextElementSibling?.classList.contains("sp-translation-box")
          ? noteH6.nextElementSibling
          : null;
        citationSlot.innerHTML = "";
        citationSlot.appendChild(noteH6);
        if (box) citationSlot.appendChild(box);
      }
    }
  }

  function splitMixedImageParagraphs() {
    const previews = document.querySelectorAll("article .markdown-preview-view");
    for (const preview of previews) {
      const paragraphs = Array.from(preview.querySelectorAll(":scope > p"));
      for (const p of paragraphs) {
        if (!p.querySelector("img")) continue;
        if (p.classList.contains("sp-no-lightbox") || p.classList.contains("sp-chibi-credit-row") || p.classList.contains("sp-empty-state")) continue;

        const lines = [[]];
        for (const node of Array.from(p.childNodes)) {
          if (node.nodeType === 1 && node.tagName === "BR") {
            lines.push([]);
          } else {
            lines[lines.length - 1].push(node);
          }
        }
        if (lines.length <= 1) continue;

        const blocks = [];
        for (const lineNodes of lines) {
          const nonEmpty = lineNodes.filter((n) => !(n.nodeType === 3 && (n.textContent || "").trim() === ""));
          if (nonEmpty.length === 0) continue;
          const hasImg = nonEmpty.some((n) => n.nodeType === 1 && n.tagName === "IMG");
          const hasOther = nonEmpty.some((n) => {
            if (n.nodeType === 3) return (n.textContent || "").trim().length > 0;
            if (n.nodeType === 1) return n.tagName !== "IMG" && (n.textContent || "").trim().length > 0;
            return false;
          });
          const isImgOnly = hasImg && !hasOther;
          const last = blocks[blocks.length - 1];
          if (last && last.isImgOnly === isImgOnly) {
            last.lines.push(lineNodes);
          } else {
            blocks.push({ isImgOnly, lines: [lineNodes] });
          }
        }

        const hasImgBlock = blocks.some((b) => b.isImgOnly);
        const hasProseBlock = blocks.some((b) => !b.isImgOnly);
        if (!hasImgBlock || !hasProseBlock) continue;

        const frag = document.createDocumentFragment();
        for (const blk of blocks) {
          const newP = document.createElement("p");
          blk.lines.forEach((lineNodes, idx) => {
            if (!blk.isImgOnly && idx > 0) {
              newP.appendChild(document.createElement("br"));
            }
            for (const node of lineNodes) {
              if (blk.isImgOnly && node.nodeType === 3 && (node.textContent || "").trim() === "") continue;
              newP.appendChild(node);
            }
          });
          if (newP.childNodes.length > 0) {
            frag.appendChild(newP);
          }
        }
        p.replaceWith(frag);
      }
    }
  }

  function runEnhancements() {
    splitMixedImageParagraphs();
    enhanceFolderBadges();
    initTranslationBlocks();
    initHomeShowcaseBlocks();
    initLocalFilter();
    initAutoToc();
    initTwitterEmbeds();
    initSearchAndEmptyChibis();
  }

  if (!window.__spDbEnhancementsBound) {
    window.__spDbEnhancementsBound = true;
    document.addEventListener("DOMContentLoaded", runEnhancements);
    document.addEventListener("nav", runEnhancements);
    document.addEventListener("render", runEnhancements);
    document.addEventListener("click", function(e) {
      const btn = e.target && e.target.closest ? e.target.closest(".sp-backlink-toggle") : null;
      if (!btn) return;
      const item = btn.closest(".sp-backlink-item");
      if (!item) return;
      const box = item.querySelector(".sp-backlink-snippets");
      if (!box) return;
      const isOpen = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", isOpen ? "false" : "true");
      item.classList.toggle("is-open", !isOpen);
      box.hidden = isOpen;
    });
  }
  if (document.readyState !== "loading") {
    runEnhancements();
  }
})();
`,
      }}
    />
  )
}
