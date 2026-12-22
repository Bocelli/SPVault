import { QuartzComponentProps } from "./types"

export default function ImageLightbox(_props: QuartzComponentProps) {
  return (
    <>
      <div id="sp-lightbox" class="sp-lightbox" aria-hidden="true">
        <div class="sp-lightbox-backdrop"></div>
        <button type="button" class="sp-lightbox-close" aria-label="Chiudi" title="Chiudi (Esc)">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
        <button
          type="button"
          class="sp-lightbox-nav sp-lightbox-prev"
          aria-label="Immagine precedente"
          title="Precedente (Freccia sinistra)"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
        <button
          type="button"
          class="sp-lightbox-nav sp-lightbox-next"
          aria-label="Immagine successiva"
          title="Successiva (Freccia destra)"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
        <div class="sp-lightbox-container">
          <img id="sp-lightbox-img" src="" alt="" />
          <div class="sp-lightbox-footer">
            <div id="sp-lightbox-caption" class="sp-lightbox-caption"></div>
            <div id="sp-lightbox-counter" class="sp-lightbox-counter"></div>
          </div>
        </div>
      </div>
      <script
        dangerouslySetInnerHTML={{
          __html: `
(function() {
  if (window.__spLightboxBound) return;
  window.__spLightboxBound = true;
  let galleryItems = [];
  let currentIndex = -1;
  let touchStartX = 0;

  function getLightbox() {
    return document.getElementById("sp-lightbox");
  }

  function updateView() {
    const lbImg = document.getElementById("sp-lightbox-img");
    const lbCaption = document.getElementById("sp-lightbox-caption");
    const lbCounter = document.getElementById("sp-lightbox-counter");
    const lightbox = getLightbox();
    if (!lightbox || currentIndex < 0 || currentIndex >= galleryItems.length) return;

    const item = galleryItems[currentIndex];
    const container = lightbox.querySelector(".sp-lightbox-container");
    const slug = document.body?.dataset?.slug || "";
    const isStoryDiagram = /^storia\\/.*appunti-/i.test(slug);
    if (container) {
      container.classList.toggle("is-tall-scroll", isStoryDiagram);
    }
    if (lbImg) {
      lbImg.onload = function() {
        if (!container) return;
        const tall = isStoryDiagram || (lbImg.naturalWidth > 0 && lbImg.naturalHeight > lbImg.naturalWidth * 1.8);
        container.classList.toggle("is-tall-scroll", tall);
      };
      lbImg.src = item.src;
      lbImg.alt = item.caption || "";
      if (lbImg.complete && lbImg.naturalWidth > 0 && container) {
        const tall = isStoryDiagram || (lbImg.naturalHeight > lbImg.naturalWidth * 1.8);
        container.classList.toggle("is-tall-scroll", tall);
      }
    }
    if (lbCaption) {
      lbCaption.textContent = (item.caption && item.caption !== "null" && item.caption !== "undefined") ? item.caption : "";
    }
    const multi = galleryItems.length > 1;
    if (lbCounter) {
      lbCounter.textContent = multi ? ((currentIndex + 1) + " / " + galleryItems.length) : "";
      lbCounter.style.display = multi ? "inline-flex" : "none";
    }
    lightbox.classList.toggle("has-gallery", multi);
  }

  function openLb(src, alt, items, idx) {
    const lightbox = getLightbox();
    if (!lightbox || !src) return;
    galleryItems = Array.isArray(items) && items.length > 0 ? items : [{ src: src, caption: alt || "" }];
    currentIndex = typeof idx === "number" && idx >= 0 ? idx : 0;
    updateView();
    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function stepGallery(delta) {
    if (galleryItems.length <= 1) return;
    currentIndex = (currentIndex + delta + galleryItems.length) % galleryItems.length;
    updateView();
  }

  function closeLb() {
    const lightbox = getLightbox();
    if (!lightbox) return;
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    setTimeout(() => {
      if (!lightbox.classList.contains("active")) {
        const lbImg = document.getElementById("sp-lightbox-img");
        if (lbImg) lbImg.src = "";
        galleryItems = [];
        currentIndex = -1;
      }
    }, 250);
  }

  function collectArticleGallery(clickedImg) {
    const scope = clickedImg.closest("article, .markdown-rendered, .markdown-preview-view") || document;
    const imgs = Array.from(scope.querySelectorAll("img")).filter((el) => {
      return !el.closest(".sp-lightbox, .sp-social-btn, .sp-roster-card, .sp-no-lightbox, .sp-empty-state, .sp-search-chibi-hint, .sp-404-wrap");
    });
    const items = imgs.map((el) => ({
      src: el.src,
      caption: el.alt || el.title || "",
    }));
    const idx = Math.max(0, imgs.indexOf(clickedImg));
    return { items, idx };
  }

  function collectAnchorGallery(anchor) {
    const scope = anchor.closest(".sp-patch-grid, .sp-media-grid, .sp-char-banner-arts") || anchor.parentElement;
    if (!scope) {
      const caption = anchor.getAttribute("data-caption") || (anchor.textContent ? anchor.textContent.trim() : "");
      return { items: [{ src: anchor.href || anchor.getAttribute("href") || "", caption }], idx: 0 };
    }
    const anchors = Array.from(scope.querySelectorAll("a")).filter((a) => {
      if (a.closest(".sp-lightbox") || a.closest(".sp-roster-card")) return false;
      const href = a.getAttribute("href") || "";
      return /\\.(jpe?g|png|gif|webp|svg|bmp|avif)(\\?.*)?$/i.test(href) || (href.toLowerCase().includes("/_multimedia/") && !href.endsWith("/"));
    });
    if (anchors.length === 0) {
      const caption = anchor.getAttribute("data-caption") || (anchor.textContent ? anchor.textContent.trim() : "");
      return { items: [{ src: anchor.href || anchor.getAttribute("href") || "", caption }], idx: 0 };
    }
    const items = anchors.map((a) => ({
      src: a.href || a.getAttribute("href") || "",
      caption: a.getAttribute("data-caption") || (a.textContent ? a.textContent.trim() : ""),
    }));
    const idx = Math.max(0, anchors.indexOf(anchor));
    return { items, idx };
  }

  // Intercetta tutti i click in fase di capture (cattura prima del cambio pagina)
  document.addEventListener("click", function(e) {
    const lightbox = getLightbox();
    if (!lightbox) return;

    if (e.target.closest(".sp-lightbox-prev")) {
      e.preventDefault();
      e.stopPropagation();
      stepGallery(-1);
      return;
    }

    if (e.target.closest(".sp-lightbox-next")) {
      e.preventDefault();
      e.stopPropagation();
      stepGallery(1);
      return;
    }

    // Se si clicca sul tasto di chiusura o sullo sfondo scuro del lightbox
    if (e.target.closest(".sp-lightbox-close") || e.target.closest(".sp-lightbox-backdrop")) {
      e.preventDefault();
      e.stopPropagation();
      closeLb();
      return;
    }

    // Se il lightbox è attivo e si clicca fuori dall'immagine e dai bottoni
    if (lightbox.classList.contains("active") && !e.target.closest("#sp-lightbox-img") && !e.target.closest(".sp-lightbox-nav")) {
      e.preventDefault();
      e.stopPropagation();
      closeLb();
      return;
    }

    // 1. Clic su immagini all'interno delle note / articoli (esclude Personaggi e icone Chibi decorative)
    const clickedImg = e.target.closest("article img, .markdown-rendered img, .markdown-preview-view img");
    if (clickedImg && !clickedImg.closest(".sp-lightbox, .sp-social-btn, .sp-roster-card, .sp-no-lightbox, .sp-empty-state, .sp-search-chibi-hint, .sp-404-wrap")) {
      e.preventDefault();
      e.stopPropagation();
      const { items, idx } = collectArticleGallery(clickedImg);
      openLb(clickedImg.src, clickedImg.alt || clickedImg.title || "", items, idx);
      return;
    }

    // 2. Clic su collegamenti a file immagine (es. cartella Multimedia, Calendario Home, Character Banner)
    const anchor = e.target.closest("a");
    if (anchor && !anchor.closest(".sp-lightbox") && !anchor.closest(".sp-roster-card")) {
      const href = anchor.getAttribute("href") || "";
      const isImgFile = /\\.(jpe?g|png|gif|webp|svg|bmp|avif)(\\?.*)?$/i.test(href);
      const isMultimediaFile = href.toLowerCase().includes("/_multimedia/") && !href.endsWith("/");
      if (isImgFile || isMultimediaFile) {
        e.preventDefault();
        e.stopPropagation();
        const { items, idx } = collectAnchorGallery(anchor);
        const cur = items[idx] || { src: anchor.href || href, caption: "" };
        openLb(cur.src, cur.caption, items, idx);
        return;
      }
    }
  }, true);

  document.addEventListener("keydown", function(e) {
    const lightbox = getLightbox();
    if (!lightbox || !lightbox.classList.contains("active")) return;
    if (e.key === "Escape") {
      closeLb();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepGallery(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepGallery(1);
    }
  });

  document.addEventListener("touchstart", function(e) {
    const lightbox = getLightbox();
    if (!lightbox || !lightbox.classList.contains("active") || !e.touches?.[0]) return;
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  document.addEventListener("touchend", function(e) {
    const lightbox = getLightbox();
    if (!lightbox || !lightbox.classList.contains("active") || !e.changedTouches?.[0]) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 45) {
      stepGallery(dx > 0 ? -1 : 1);
    }
  }, { passive: true });
})();
`,
        }}
      />
    </>
  )
}
