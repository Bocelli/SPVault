import { QuartzComponentProps } from "./types"

export default function SocialLinks(_props: QuartzComponentProps) {
  return (
    <div class="sp-social-links">
      <a
        href="https://www.instagram.com/catalystonlineofficial/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        title="Profilo Instagram"
        class="sp-social-btn instagram"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
        </svg>
      </a>
      <a
        href="https://www.youtube.com/@CatalystOnline"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="YouTube"
        title="Canale YouTube"
        class="sp-social-btn youtube"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      </a>
      <a
        href="https://www.twitch.tv/catalystonline"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Twitch"
        title="Canale Twitch"
        class="sp-social-btn twitch"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z"/>
        </svg>
      </a>
      <button
        type="button"
        id="sp-theme-toggle"
        class="sp-social-btn theme-toggle"
        aria-label="Cambia tema chiaro/scuro"
        title="Cambia tema chiaro/scuro"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="dayIcon"
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <circle cx="12" cy="12" r="5"></circle>
          <line x1="12" y1="1" x2="12" y2="3"></line>
          <line x1="12" y1="21" x2="12" y2="23"></line>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
          <line x1="1" y1="12" x2="3" y2="12"></line>
          <line x1="21" y1="12" x2="23" y2="12"></line>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        </svg>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="nightIcon"
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>
      </button>
      <script
        dangerouslySetInnerHTML={{
          __html: `
(function() {
  const ICONS = {
    home: '<svg class="sp-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/></svg>',
    recent: '<svg class="sp-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
    personaggi: '<svg class="sp-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    npc: '<svg class="sp-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    fazioni: '<svg class="sp-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    mappe: '<svg class="sp-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>',
    concetti: '<svg class="sp-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    motives: '<svg class="sp-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    eventi: '<svg class="sp-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    sintesi: '<svg class="sp-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><path d="M10 6.5h4"/><path d="M17.5 10v4"/></svg>',
    oggetti: '<svg class="sp-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
    post: '<svg class="sp-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>',
    media: '<svg class="sp-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
    folder: '<svg class="sp-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
  };

  function pickNavIcon(hrefPath) {
    if (hrefPath === "" || hrefPath === "/") return ICONS.home;
    if (hrefPath.includes("/note-recenti")) return ICONS.recent;
    if (hrefPath.includes("/personaggi")) return ICONS.personaggi;
    if (hrefPath.includes("npc--and--menzionati")) return ICONS.npc;
    if (hrefPath.includes("/fazioni")) return ICONS.fazioni;
    if (hrefPath.includes("/mappe")) return ICONS.mappe;
    if (hrefPath.includes("concetti-chiave")) return ICONS.concetti;
    if (hrefPath.includes("/motives")) return ICONS.motives;
    if (hrefPath.includes("avvenimenti-e-casi")) return ICONS.eventi;
    if (hrefPath.includes("/storia")) return ICONS.sintesi;
    if (hrefPath.includes("/oggetti")) return ICONS.oggetti;
    if (hrefPath.includes("post-ufficiali")) return ICONS.post;
    if (hrefPath.includes("multimedia")) return ICONS.media;
    return ICONS.folder;
  }

  function pickNavOrder(hrefPath) {
    if (hrefPath === "" || hrefPath === "/") return "0";
    if (hrefPath.includes("/note-recenti")) return "1";
    if (hrefPath.includes("/personaggi")) return "10";
    if (hrefPath.includes("npc--and--menzionati")) return "11";
    if (hrefPath.includes("/fazioni")) return "12";
    if (hrefPath.includes("/mappe")) return "13";
    if (hrefPath.includes("concetti-chiave")) return "14";
    if (hrefPath.includes("/motives")) return "15";
    if (hrefPath.includes("avvenimenti-e-casi")) return "16";
    if (hrefPath.includes("/storia")) return "17";
    if (hrefPath.includes("/oggetti")) return "18";
    if (hrefPath.includes("post-ufficiali")) return "49";
    if (hrefPath.includes("multimedia")) return "50";
    return "20";
  }

  function enhanceNavIconsAndGroups(explorerUl) {
    const links = explorerUl.querySelectorAll(":scope > li > .folder-container a.folder-button");
    for (const link of links) {
      let path = "/";
      try {
        path = new URL(link.getAttribute("href") || "/", window.location.origin).pathname.toLowerCase();
      } catch {}
      const parentLi = link.closest("li");
      if (parentLi && !parentLi.classList.contains("nav-home-item")) {
        const cleanPath = path.replace(/\\/index\\.html$/i, "").replace(/\\/+$/, "");
        if (cleanPath === "/tag" || cleanPath.endsWith("/tag") || cleanPath.includes("/dizionario")) {
          parentLi.style.setProperty("display", "none", "important");
          continue;
        }
        parentLi.style.setProperty("order", pickNavOrder(path), "important");
      }
      if (!link.querySelector(".sp-nav-icon")) {
        link.insertAdjacentHTML("afterbegin", pickNavIcon(path));
      }
    }

    if (!explorerUl.querySelector(".sp-nav-group-lore")) {
      const loreLbl = document.createElement("li");
      loreLbl.className = "sp-nav-group-label sp-nav-group-lore";
      loreLbl.textContent = "Lore";
      explorerUl.appendChild(loreLbl);
    }
    if (!explorerUl.querySelector(".sp-nav-group-archivio")) {
      const archLbl = document.createElement("li");
      archLbl.className = "sp-nav-group-label sp-nav-group-archivio";
      archLbl.textContent = "Media e Social";
      explorerUl.appendChild(archLbl);
    }
  }

  function syncActiveTopFolders(explorerUl, currentPath) {
    const items = explorerUl.querySelectorAll(":scope > li:not(.nav-home-item) > .folder-container");
    for (const container of items) {
      const link = container.querySelector("a.folder-button");
      if (!link) continue;
      let folderPath = "";
      try {
        folderPath = new URL(link.href, window.location.origin).pathname
          .replace(/\\/index\\.html$/i, "")
          .replace(/\\/+$/, "");
      } catch {
        continue;
      }
      if (!folderPath) continue;
      const isSectionActive =
        currentPath === folderPath || currentPath.startsWith(folderPath + "/");
      container.classList.toggle("is-active", isSectionActive);
      link.classList.toggle("active", isSectionActive);
    }
  }

  function replaceBrandWithChibi() {
    const brandLink = document.querySelector(".sidebar.left > .page-title a");
    if (!brandLink || brandLink.querySelector(".sp-brand-chibi")) return;
    const base = (document.body?.dataset?.basepath || "").replace(/\\/+$/, "");
    const src = (base ? base : "") + "/static/chibi/detective-camera.png";
    brandLink.classList.add("sp-brand-chibi-link");
    brandLink.setAttribute("aria-label", "silveriumdb — Torna alla Home");
    brandLink.setAttribute("title", "silveriumdb — Torna alla Home");
    brandLink.innerHTML = '<img src="' + src + '" alt="silveriumdb" class="sp-brand-chibi" decoding="sync" loading="eager" />';
  }

  function collapseMobileExplorer() {
    if (window.innerWidth > 800) return;
    const explorer = document.querySelector(".sidebar.left > .explorer");
    if (!explorer) return;
    explorer.classList.add("collapsed");
    explorer.setAttribute("aria-expanded", "false");
    document.documentElement.classList.remove("mobile-no-scroll");
  }

  const SIDEBAR_SCROLL_KEY = "sp_sidebar_scroll_v1";
  let savedSidebarScroll = null;
  let sidebarScrollLocked = false;
  let restoreTimer = null;

  function readSavedSidebarScroll() {
    if (typeof savedSidebarScroll === "number") return savedSidebarScroll;
    try {
      const raw = sessionStorage.getItem(SIDEBAR_SCROLL_KEY);
      if (raw !== null) {
        const n = parseInt(raw, 10);
        if (Number.isFinite(n) && n >= 0) {
          savedSidebarScroll = n;
          return n;
        }
      }
    } catch {}
    return 0;
  }

  function saveSidebarScroll(val) {
    const clean = Math.max(0, Math.round(val));
    savedSidebarScroll = clean;
    try {
      sessionStorage.setItem(SIDEBAR_SCROLL_KEY, String(clean));
    } catch {}
  }

  function bindDesktopSidebarScroll() {
    if (window.innerWidth <= 800) return;
    const sidebar = document.querySelector(".sidebar.left");
    if (!sidebar || sidebar.__spScrollBound) return;
    sidebar.__spScrollBound = true;
    const unlockUser = () => { sidebarScrollLocked = false; };
    sidebar.addEventListener("wheel", unlockUser, { passive: true });
    sidebar.addEventListener("pointerdown", unlockUser, { passive: true });
    sidebar.addEventListener("touchstart", unlockUser, { passive: true });
    sidebar.addEventListener(
      "scroll",
      function() {
        if (sidebarScrollLocked) return;
        if (sidebar.scrollHeight > sidebar.clientHeight + 2) {
          saveSidebarScroll(sidebar.scrollTop);
        }
      },
      { passive: true },
    );
  }

  function onBeforeNavSidebar() {
    if (window.innerWidth <= 800) {
      collapseMobileExplorer();
      return;
    }
    const sidebar = document.querySelector(".sidebar.left");
    if (!sidebar) return;
    if (sidebar.scrollHeight > sidebar.clientHeight + 2) {
      saveSidebarScroll(sidebar.scrollTop);
    }
    sidebarScrollLocked = true;
    const explorer = sidebar.querySelector(".explorer");
    if (explorer && readSavedSidebarScroll() > 0) {
      explorer.style.minHeight = explorer.getBoundingClientRect().height + "px";
    }
  }

  function restoreSidebarScroll() {
    bindDesktopSidebarScroll();
    if (window.innerWidth <= 800) return;
    const sidebar = document.querySelector(".sidebar.left");
    const explorerUl = document.querySelector(".explorer ul.explorer-ul");
    if (!sidebar || !explorerUl) return;

    const hasTreeItems = Boolean(
      explorerUl.querySelector("li:not(.overflow-end):not(.nav-home-item)")
    );
    if (!hasTreeItems) return;

    const target = readSavedSidebarScroll();
    const explorer = sidebar.querySelector(".explorer");
    if (explorer) explorer.style.minHeight = "";
    if (target > 0) {
      sidebar.scrollTop = target;
    }
    if (restoreTimer) clearTimeout(restoreTimer);
    requestAnimationFrame(() => {
      if (target > 0 && sidebar.scrollHeight > sidebar.clientHeight + 2) {
        sidebar.scrollTop = target;
      }
      restoreTimer = setTimeout(() => {
        if (target > 0 && sidebar.scrollHeight > sidebar.clientHeight + 2) {
          sidebar.scrollTop = target;
        }
        sidebarScrollLocked = false;
        if (sidebar.scrollHeight > sidebar.clientHeight + 2 && savedSidebarScroll !== null) {
          saveSidebarScroll(sidebar.scrollTop);
        }
      }, 60);
    });
  }

  function ensureHomeNav() {
    replaceBrandWithChibi();
    bindDesktopSidebarScroll();
    const explorerUl = document.querySelector(".explorer ul.explorer-ul");
    if (!explorerUl) return;

    const p = window.location.pathname.replace(/\\/index\\.html$/, "").replace(/\\/$/, "");
    const isHome = p === "" || p === "/" || window.location.pathname === "/";

    let homeLi = explorerUl.querySelector(".nav-home-item");
    if (homeLi) {
      const container = homeLi.querySelector(".folder-container");
      const link = homeLi.querySelector("a.nav-home-link");
      if (container && link) {
        if (isHome) {
          container.classList.add("is-active");
          link.classList.add("active");
        } else {
          container.classList.remove("is-active");
          link.classList.remove("active");
        }
      }
      syncActiveTopFolders(explorerUl, p);
      enhanceNavIconsAndGroups(explorerUl);
      restoreSidebarScroll();
      return;
    }

    homeLi = document.createElement("li");
    homeLi.className = "nav-home-item";
    homeLi.innerHTML = \`
      <div class="folder-container \${isHome ? "is-active" : ""}">
        <a href="/" class="folder-button nav-home-link \${isHome ? "active" : ""}">
          \${ICONS.home}<span>Home</span>
        </a>
      </div>
    \`;

    explorerUl.insertBefore(homeLi, explorerUl.firstChild);
    syncActiveTopFolders(explorerUl, p);
    enhanceNavIconsAndGroups(explorerUl);
    restoreSidebarScroll();
  }

  function applyTheme(next) {
    document.documentElement.setAttribute("saved-theme", next);
    document.documentElement.classList.remove("theme-dark", "theme-light");
    document.documentElement.classList.add("theme-" + next);
    try { localStorage.setItem("theme", next); } catch {}
    if (document.body) {
      document.body.classList.remove("theme-dark", "theme-light");
      document.body.classList.add("theme-" + next);
    }
    document.dispatchEvent(new CustomEvent("themechange", { detail: { theme: next } }));
  }

  replaceBrandWithChibi();
  if (!window.__spSocialLinksBound) {
    window.__spSocialLinksBound = true;
    document.addEventListener("prenav", onBeforeNavSidebar);
    document.addEventListener("nav", ensureHomeNav);
    document.addEventListener("render", ensureHomeNav);
    window.addEventListener("beforeunload", function() {
      if (window.innerWidth <= 800) return;
      const sidebar = document.querySelector(".sidebar.left");
      if (sidebar && sidebar.scrollHeight > sidebar.clientHeight + 2) {
        saveSidebarScroll(sidebar.scrollTop);
      }
    });
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", ensureHomeNav);
    }

    const observer = new MutationObserver(() => {
      const brandLink = document.querySelector(".sidebar.left > .page-title a");
      if (brandLink && !brandLink.querySelector(".sp-brand-chibi")) {
        replaceBrandWithChibi();
      }
      const explorerUl = document.querySelector(".explorer ul.explorer-ul");
      if (explorerUl && (!explorerUl.querySelector(".nav-home-item") || !explorerUl.querySelector(".sp-nav-group-lore"))) {
        ensureHomeNav();
      }
    });

    const startObserver = () => {
      if (document.body) {
        observer.observe(document.body, { childList: true, subtree: true });
      }
    };
    if (document.body) {
      startObserver();
    } else {
      document.addEventListener("DOMContentLoaded", startObserver);
    }

    // Delegazione click su toggle tema e voci della barra laterale:
    // - #sp-theme-toggle cambia tema con singolo click evitando doppi listener
    // - clic sulla freccia (.folder-icon) espande/collassa la cartella
    // - clic sul resto della riga apre la sezione collegata
    document.addEventListener("click", function(e) {
      const target = e.target;
      if (!target || !target.closest) return;

      if (target.closest("#sp-theme-toggle")) {
        e.preventDefault();
        const cur = document.documentElement.getAttribute("saved-theme") || "dark";
        applyTheme(cur === "dark" ? "light" : "dark");
        return;
      }

      const container = target.closest(".sidebar.left .explorer .folder-container");
      if (!container) return;
      if (target.closest(".folder-icon")) return;

      if (window.innerWidth > 800) {
        const sidebar = document.querySelector(".sidebar.left");
        if (sidebar && sidebar.scrollHeight > sidebar.clientHeight + 2) {
          saveSidebarScroll(sidebar.scrollTop);
        }
      }

      const link = container.querySelector("a.folder-button, a.nav-home-link");
      if (link && target !== link && !link.contains(target)) {
        link.click();
      }
    });
  }
  if (document.readyState !== "loading") {
    ensureHomeNav();
  }
})();
`,
        }}
      />
    </div>
  )
}
