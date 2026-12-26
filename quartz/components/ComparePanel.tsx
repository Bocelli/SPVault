import { QuartzComponentProps } from "./types"

/**
 * Desktop Compare & Focus Reading Panel:
 * - "Nascondi Menù" / "Ripristina Menù" button inside .page-header on inner pages (>= 801px; hidden on mobile <= 800px)
 * - Side-by-side session-only note comparison ("Fissa per confronto") in bottom-right dock (>= 1000px)
 * - Shared top-left overlay menu trigger (#sp-compare-menu-btn) & quick restore icon (#sp-reader-restore-btn)
 */
export default function ComparePanel(_props: QuartzComponentProps) {
  return (
    <>
      <button
        type="button"
        id="sp-compare-menu-btn"
        class="sp-compare-menu-btn"
        aria-label="Apri menu laterale"
        title="Apri menu di navigazione"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </button>

      <button
        type="button"
        id="sp-reader-restore-btn"
        class="sp-reader-restore-btn"
        aria-label="Ripristina Menù"
        title="Ripristina Menù"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="9" y1="3" x2="9" y2="21"></line>
          <polyline points="13 9 16 12 13 15"></polyline>
        </svg>
      </button>

      <div id="sp-compare-sidebar-backdrop" class="sp-compare-sidebar-backdrop"></div>

      <aside id="sp-compare-pane" class="sp-compare-pane" aria-label="Nota a confronto">
        <div class="sp-compare-pane-header">
          <div class="sp-compare-pane-heading">
            <span class="sp-compare-eyebrow">Confronto</span>
            <a id="sp-compare-pane-title" class="sp-compare-pane-title" href="#">
              Nota fissata
            </a>
          </div>
          <div class="sp-compare-pane-actions">
            <button
              type="button"
              id="sp-compare-hide-btn"
              class="sp-compare-icon-btn"
              title="Riduci a icona (mantiene la nota fissata)"
            >
              Nascondi
            </button>
            <button
              type="button"
              id="sp-compare-clear-btn"
              class="sp-compare-icon-btn is-danger"
              aria-label="Rimuovi confronto"
              title="Chiudi e rimuovi nota fissata"
            >
              ×
            </button>
          </div>
        </div>
        <div id="sp-compare-pane-body" class="sp-compare-pane-body"></div>
      </aside>

      <div id="sp-compare-dock" class="sp-compare-dock" aria-live="polite"></div>

      <script
        dangerouslySetInnerHTML={{
          __html: `
(function() {
  const PIN_KEY = "sp_compare_pin_v1";
  const OPEN_KEY = "sp_compare_open_v1";
  const READER_KEY = "sp_reader_mode_v1";
  const SIDEBAR_MIN_WIDTH = 801;
  const COMPARE_MIN_WIDTH = 1000;
  let loadedUrl = null;

  const ICON_HIDE_SIDEBAR = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line><polyline points="15 15 12 12 15 9"></polyline></svg>';
  const ICON_SHOW_SIDEBAR = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line><polyline points="13 9 16 12 13 15"></polyline></svg>';
  const ICON_RESTORE_FIXED = '<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line><polyline points="13 9 16 12 13 15"></polyline></svg>';

  function ensureShellControls() {
    const bodyRoot = document.getElementById("quartz-body") || document.body;
    if (!bodyRoot) return;
    if (!document.getElementById("sp-reader-restore-btn")) {
      const r = document.createElement("button");
      r.type = "button";
      r.id = "sp-reader-restore-btn";
      r.className = "sp-reader-restore-btn";
      r.setAttribute("aria-label", "Ripristina Menù");
      r.title = "Ripristina Menù";
      r.innerHTML = ICON_RESTORE_FIXED;
      bodyRoot.appendChild(r);
    }
  }

  function normPath(urlStr) {
    try {
      const u = new URL(urlStr, window.location.origin);
      return u.pathname.replace(/\\.html$/i, "").replace(/\\/+$/, "") || "/";
    } catch {
      return "";
    }
  }

  function getPin() {
    try {
      const raw = sessionStorage.getItem(PIN_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && parsed.url && parsed.title ? parsed : null;
    } catch {
      return null;
    }
  }

  function setPin(pin) {
    try {
      if (pin) {
        sessionStorage.setItem(PIN_KEY, JSON.stringify(pin));
      } else {
        sessionStorage.removeItem(PIN_KEY);
        sessionStorage.removeItem(OPEN_KEY);
      }
    } catch {}
  }

  function isSplitWanted() {
    try {
      return sessionStorage.getItem(OPEN_KEY) === "1";
    } catch {
      return false;
    }
  }

  function setSplitWanted(val) {
    try {
      sessionStorage.setItem(OPEN_KEY, val ? "1" : "0");
    } catch {}
  }

  function isReaderWanted() {
    try {
      return sessionStorage.getItem(READER_KEY) === "1";
    } catch {
      return false;
    }
  }

  function setReaderWanted(val) {
    try {
      sessionStorage.setItem(READER_KEY, val ? "1" : "0");
    } catch {}
  }

  function hasDesktopSidebar() {
    return window.innerWidth >= SIDEBAR_MIN_WIDTH;
  }

  function isCompareDesktop() {
    return window.innerWidth >= COMPARE_MIN_WIDTH;
  }

  function isEligibleNote() {
    const slug = document.body?.dataset?.slug || "";
    if (!slug || slug === "index" || slug.endsWith("/index") || slug.startsWith("tags/") || slug === "note-recenti") {
      return false;
    }
    return Boolean(document.querySelector(".center article[data-quartz-component='ContentPage']"));
  }

  function isInnerPage() {
    const slug = (document.body?.dataset?.slug || "").toLowerCase();
    return Boolean(slug) && slug !== "index" && slug !== "404";
  }

  function getCurrentTitle() {
    const h1 = document.querySelector(".center h1.article-title");
    return (h1?.textContent || document.title || "Nota").trim();
  }

  function resolveUrlAttrs(root, baseUrl) {
    const elems = root.querySelectorAll("[href], [src], [poster]");
    for (const el of elems) {
      for (const attr of ["href", "src", "poster"]) {
        const val = el.getAttribute(attr);
        if (!val) continue;
        const trimmed = val.trim();
        if (
          trimmed.startsWith("#") ||
          trimmed.startsWith("data:") ||
          trimmed.startsWith("mailto:") ||
          trimmed.startsWith("javascript:")
        ) {
          continue;
        }
        try {
          el.setAttribute(attr, new URL(trimmed, baseUrl).href);
        } catch {}
      }
    }
  }

  function syncPaneTheme() {
    const body = document.getElementById("sp-compare-pane-body");
    if (!body) return;
    const isDark = document.documentElement.getAttribute("saved-theme") === "dark";
    const tweets = body.querySelectorAll("blockquote.twitter-tweet");
    for (const t of tweets) {
      t.setAttribute("data-theme", isDark ? "dark" : "light");
    }
  }

  function loadTwitterInPane(container) {
    const tweets = container.querySelectorAll("blockquote.twitter-tweet");
    if (!tweets.length) return;
    syncPaneTheme();
    if (window.twttr && window.twttr.widgets) {
      window.twttr.widgets.load(container);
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
          window.twttr.widgets.load(container);
        }
      };
      document.body.appendChild(s);
    }
  }

  async function loadPinnedIntoPane(pin) {
    const paneBody = document.getElementById("sp-compare-pane-body");
    const titleEl = document.getElementById("sp-compare-pane-title");
    if (!paneBody || !titleEl) return;

    titleEl.textContent = pin.title;
    titleEl.href = pin.url;
    titleEl.title = "Apri " + pin.title + " a schermo intero";

    if (loadedUrl === pin.url && paneBody.dataset.loaded === "1" && paneBody.childElementCount > 0) {
      return;
    }

    loadedUrl = pin.url;
    paneBody.dataset.loaded = "0";
    paneBody.innerHTML = '<div class="sp-compare-loading">Caricamento nota...</div>';

    try {
      const res = await fetch(pin.url, { credentials: "same-origin" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const html = await res.text();
      if (loadedUrl !== pin.url) return;

      const doc = new DOMParser().parseFromString(html, "text/html");
      const center = doc.querySelector(".center");
      if (!center) throw new Error("Contenuto non trovato");

      const wrapper = document.createElement("div");
      wrapper.className = "sp-compare-fragment";

      const bc = center.querySelector(".breadcrumb-container");
      if (bc) {
        const crumbs = Array.from(bc.querySelectorAll(".breadcrumb-element a"))
          .map((a) => (a.textContent || "").trim())
          .filter(Boolean);
        if (crumbs.length > 1) {
          const trail = document.createElement("div");
          trail.className = "sp-compare-crumbs";
          trail.textContent = crumbs.slice(0, -1).join(" › ");
          wrapper.appendChild(trail);
        }
      }

      const fetchedH1 = center.querySelector("h1.article-title");
      if (fetchedH1) {
        const clonedH1 = fetchedH1.cloneNode(true);
        wrapper.appendChild(clonedH1);
        titleEl.textContent = (fetchedH1.textContent || pin.title).trim();
      }

      const props = center.querySelector(".page-header .properties, .page-header .note-properties");
      if (props) {
        wrapper.appendChild(props.cloneNode(true));
      }

      const banner = center.querySelector(".sp-char-banner");
      if (banner) {
        wrapper.appendChild(banner.cloneNode(true));
      }

      const article = center.querySelector("article");
      const backlinks = center.querySelector(".sp-backlinks-panel");
      if (article) {
        const clonedArticle = article.cloneNode(true);
        const preview = clonedArticle.querySelector(".markdown-preview-view");
        const hasRealArticle = Boolean(
          preview &&
          ((preview.textContent || "").trim().length > 0 ||
            preview.querySelector("img, video, iframe, blockquote, ul, ol, pre, table, figure, embed, object, .external-embed"))
        );
        if (hasRealArticle || !backlinks) {
          wrapper.appendChild(clonedArticle);
        }
      }
      if (backlinks) {
        wrapper.appendChild(backlinks.cloneNode(true));
      }

      resolveUrlAttrs(wrapper, pin.url);
      paneBody.innerHTML = "";
      paneBody.appendChild(wrapper);
      paneBody.dataset.loaded = "1";
      loadTwitterInPane(paneBody);
    } catch {
      if (loadedUrl !== pin.url) return;
      paneBody.innerHTML = \`
        <div class="sp-compare-error">
          Impossibile caricare l'anteprima affiancata.
          <a href="\${pin.url}">Apri la nota direttamente</a>
        </div>
      \`;
    }
  }

  function pinCurrentNote() {
    setPin({
      url: window.location.href.split("#")[0],
      title: getCurrentTitle(),
    });
    setSplitWanted(false);
    loadedUrl = null;
    syncCompareUI();
  }

  function renderHeaderButton(splitActive, readerActive) {
    const header = document.querySelector(".center > .page-header");
    const existing = document.getElementById("sp-header-reader-btn");

    if (!header || !hasDesktopSidebar() || splitActive || !isInnerPage()) {
      if (existing) existing.remove();
      if (header) header.classList.remove("has-reader-btn");
      return;
    }

    let btn = existing && header.contains(existing) ? existing : null;
    if (!btn) {
      if (existing) existing.remove();
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "sp-header-reader-btn";
      header.appendChild(btn);
    }

    btn.className = readerActive ? "sp-header-reader-btn is-active" : "sp-header-reader-btn";
    btn.title = readerActive ? "Mostra di nuovo il menù laterale" : "Nascondi il menù laterale per leggere a schermo intero";
    const nextHtml = (readerActive ? ICON_SHOW_SIDEBAR : ICON_HIDE_SIDEBAR) + "<span>" + (readerActive ? "Ripristina Menù" : "Nascondi Menù") + "</span>";
    if (btn.innerHTML !== nextHtml) {
      btn.innerHTML = nextHtml;
    }
    header.classList.add("has-reader-btn");
  }

  function renderDock() {
    const dock = document.getElementById("sp-compare-dock");
    if (!dock) return;

    const pin = getPin();
    const eligible = isEligibleNote();
    const isSelf = Boolean(pin && normPath(pin.url) === normPath(window.location.href));
    const splitActive = Boolean(pin && !isSelf && isCompareDesktop() && isSplitWanted());

    if (!isCompareDesktop() || splitActive || (!pin && !eligible)) {
      dock.classList.remove("visible", "is-idle");
      dock.innerHTML = "";
      return;
    }

    dock.innerHTML = "";

    if (!pin) {
      dock.classList.add("visible", "is-idle");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sp-compare-dock-trigger";
      btn.title = "Salva questa nota per confrontarla con un'altra durante la visita";
      btn.innerHTML =
        '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="8" height="16" rx="1.5"></rect><rect x="13" y="4" width="8" height="16" rx="1.5"></rect></svg>' +
        '<span>Fissa per confronto</span>';
      btn.addEventListener("click", pinCurrentNote);
      dock.appendChild(btn);
      return;
    }

    dock.classList.remove("is-idle");
    dock.classList.add("visible");

    const badge = document.createElement("span");
    badge.className = "sp-compare-dock-badge";
    badge.textContent = "Fissata";
    dock.appendChild(badge);

    const link = document.createElement("a");
    link.className = "sp-compare-dock-link";
    link.href = pin.url;
    link.textContent = pin.title;
    link.title = "Vai a " + pin.title;
    dock.appendChild(link);

    if (isSelf) {
      const note = document.createElement("span");
      note.className = "sp-compare-dock-hint";
      note.textContent = "Apri un'altra nota";
      dock.appendChild(note);
    } else {
      const openBtn = document.createElement("button");
      openBtn.type = "button";
      openBtn.className = "sp-compare-dock-action";
      openBtn.textContent = "Affianca ora";
      openBtn.addEventListener("click", function() {
        setSplitWanted(true);
        syncCompareUI();
      });
      dock.appendChild(openBtn);

      if (eligible) {
        const replaceBtn = document.createElement("button");
        replaceBtn.type = "button";
        replaceBtn.className = "sp-compare-dock-secondary";
        replaceBtn.title = "Sostituisci la nota fissata con questa";
        replaceBtn.textContent = "Fissa questa";
        replaceBtn.addEventListener("click", pinCurrentNote);
        dock.appendChild(replaceBtn);
      }
    }

    const clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.className = "sp-compare-dock-close";
    clearBtn.setAttribute("aria-label", "Rimuovi nota fissata");
    clearBtn.title = "Rimuovi nota fissata";
    clearBtn.textContent = "×";
    clearBtn.addEventListener("click", function() {
      setPin(null);
      loadedUrl = null;
      syncCompareUI();
    });
    dock.appendChild(clearBtn);
  }

  function syncCompareUI() {
    const pin = getPin();
    const isSelf = Boolean(pin && normPath(pin.url) === normPath(window.location.href));
    const shouldShowSplit = Boolean(pin && !isSelf && isCompareDesktop() && isSplitWanted());
    const shouldShowReader = Boolean(!shouldShowSplit && hasDesktopSidebar() && isInnerPage() && isReaderWanted());

    document.body.classList.toggle("sp-compare-active", shouldShowSplit);
    document.body.classList.toggle("sp-reader-active", shouldShowReader);

    if (!shouldShowSplit && !shouldShowReader) {
      document.body.classList.remove("sp-compare-sidebar-open");
    }

    if (shouldShowSplit && pin) {
      loadPinnedIntoPane(pin);
    }

    renderHeaderButton(shouldShowSplit, shouldShowReader);
    renderDock();
  }

  function bindStaticEvents() {
    if (window.__spCompareGlobalBound) return;
    window.__spCompareGlobalBound = true;

    document.addEventListener("click", function(e) {
      const target = e.target;
      if (!(target instanceof Element)) return;

      if (target.closest("#sp-header-reader-btn")) {
        setReaderWanted(!isReaderWanted());
        document.body.classList.remove("sp-compare-sidebar-open");
        syncCompareUI();
        return;
      }

      if (target.closest("#sp-reader-restore-btn")) {
        setReaderWanted(false);
        document.body.classList.remove("sp-compare-sidebar-open");
        syncCompareUI();
        return;
      }

      if (target.closest("#sp-compare-hide-btn")) {
        setSplitWanted(false);
        syncCompareUI();
        return;
      }

      if (target.closest("#sp-compare-clear-btn")) {
        setPin(null);
        loadedUrl = null;
        syncCompareUI();
        return;
      }

      if (target.closest("#sp-compare-menu-btn")) {
        document.body.classList.toggle("sp-compare-sidebar-open");
        return;
      }

      if (target.closest("#sp-compare-sidebar-backdrop")) {
        document.body.classList.remove("sp-compare-sidebar-open");
        return;
      }

      const sidebarLink = target.closest("body.sp-reader-active.sp-compare-sidebar-open .sidebar.left a[href], body.sp-compare-active.sp-compare-sidebar-open .sidebar.left a[href]");
      if (sidebarLink) {
        document.body.classList.remove("sp-compare-sidebar-open");
      }

      const paneHash = target.closest('#sp-compare-pane-body a[href^="#"]');
      if (paneHash) {
        const hash = paneHash.getAttribute("href");
        if (!hash || hash === "#") return;
        const paneBody = document.getElementById("sp-compare-pane-body");
        const scrollTarget = paneBody?.querySelector(CSS.escape ? ("#" + CSS.escape(hash.slice(1))) : hash);
        if (scrollTarget && paneBody) {
          e.preventDefault();
          scrollTarget.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });

    document.addEventListener("keydown", function(e) {
      if (e.key === "Escape" && document.body.classList.contains("sp-compare-sidebar-open")) {
        document.body.classList.remove("sp-compare-sidebar-open");
      }
    });

    document.addEventListener("themechange", syncPaneTheme);
    window.addEventListener("resize", syncCompareUI);
  }

  function initComparePanel() {
    ensureShellControls();
    bindStaticEvents();
    syncCompareUI();
  }

  if (!window.__spCompareLifecycleBound) {
    window.__spCompareLifecycleBound = true;
    document.addEventListener("DOMContentLoaded", initComparePanel);
    document.addEventListener("nav", initComparePanel);
    document.addEventListener("render", initComparePanel);
  }
  if (document.readyState !== "loading") {
    initComparePanel();
  }
})();
`,
        }}
      />
    </>
  )
}
