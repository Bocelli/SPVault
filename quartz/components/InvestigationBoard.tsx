import { QuartzComponentProps } from "./types"

/**
 * Interactive Silver Palace Investigation Board ("Bacheca Investigativa"):
 * - Entry 1: Inside Search (Ctrl+K) via "Apri in Bacheca" action bar for live query/tag results
 * - Entry 2: Inside Note / Case / Entity headers via "Bacheca Investigativa" & "+ Aggiungi alla bacheca"
 * - Personal Board ("La mia bacheca"): shows ONLY manually pinned notes + direct/tag threads between them
 * - Two switchable modes: "Linea del Caso" (horizontal branching timeline) & "Bacheca a Fili" (draggable pinboard)
 */
export default function InvestigationBoard(_props: QuartzComponentProps) {
  return (
    <>
      <div
        id="sp-board-modal"
        class="sp-board-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sp-board-dialog-title"
        hidden
      >
        <div class="sp-board-backdrop" data-board-close="1"></div>
        <div class="sp-board-shell">
          <div class="sp-board-topbar">
            <div class="sp-board-topbar-left">
              <div class="sp-board-brand">
                <span class="sp-board-badge">Bacheca</span>
                <h2 id="sp-board-dialog-title" class="sp-board-title">
                  Bacheca Investigativa
                </h2>
              </div>
              <div class="sp-board-search-wrap">
                <svg
                  class="sp-board-search-ico"
                  viewBox="0 0 24 24"
                  width="15"
                  height="15"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                <input
                  id="sp-board-search-input"
                  type="search"
                  class="sp-board-search-input"
                  placeholder="Filtra o cerca nota, #tag, caso..."
                  aria-label="Cerca nella lavagna"
                />
                <span id="sp-board-count-badge" class="sp-board-count-badge">
                  0 note
                </span>
              </div>
            </div>

            <div class="sp-board-topbar-right">
              <button
                id="sp-board-open-personal"
                type="button"
                class="sp-board-personal-btn"
                title="Mostra solo le note aggiunte manualmente alla tua Bacheca Personale"
              >
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 17v5"></path>
                  <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"></path>
                </svg>
                <span>Mia bacheca</span>
                <span id="sp-board-personal-count" class="sp-board-personal-count">0</span>
              </button>

              <div class="sp-board-mode-switch" role="tablist" aria-label="Stile bacheca">
                <button
                  id="sp-board-mode-timeline"
                  type="button"
                  class="sp-board-mode-btn is-active"
                  role="tab"
                  aria-selected="true"
                >
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="5" cy="12" r="2.3"></circle>
                    <circle cx="19" cy="6" r="2.3"></circle>
                    <circle cx="19" cy="18" r="2.3"></circle>
                    <path d="M7.5 12H12m0 0V6h4.5M12 12v6h4.5" stroke-dasharray="2 2"></path>
                  </svg>
                  <span>Linea del Caso</span>
                </button>
                <button
                  id="sp-board-mode-pinboard"
                  type="button"
                  class="sp-board-mode-btn"
                  role="tab"
                  aria-selected="false"
                >
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="4" width="18" height="16" rx="2"></rect>
                    <circle cx="8" cy="10" r="1.4" fill="currentColor"></circle>
                    <circle cx="16" cy="9" r="1.4" fill="currentColor"></circle>
                    <circle cx="12" cy="16" r="1.4" fill="currentColor"></circle>
                    <path d="M8 10l8-1M8 10l4 6M16 9l-4 7"></path>
                  </svg>
                  <span>Bacheca a Fili</span>
                </button>
              </div>

              <label class="sp-board-check" title="Collega anche note con #tag condivisi">
                <input id="sp-board-chk-tags" type="checkbox" checked />
                <span>Fili #tag</span>
              </label>

              <button
                id="sp-board-reset-layout"
                type="button"
                class="sp-board-util-btn"
                title="Riordina le schede sulla bacheca"
                hidden
              >
                Riordina
              </button>

              <button
                id="sp-board-fullscreen-btn"
                type="button"
                class="sp-board-util-btn sp-board-fs-trigger"
                title="Metti a schermo intero l'interno della lavagna"
                aria-label="Metti a schermo intero la lavagna"
              >
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <polyline points="9 21 3 21 3 15"></polyline>
                  <line x1="21" y1="3" x2="14" y2="10"></line>
                  <line x1="3" y1="21" x2="10" y2="14"></line>
                </svg>
                <span class="sp-board-fs-label">Schermo intero</span>
              </button>

              <button
                id="sp-board-close-btn"
                type="button"
                class="sp-board-close-btn"
                aria-label="Chiudi lavagna (Esc)"
                title="Chiudi lavagna (Esc)"
              >
                ×
              </button>
            </div>
          </div>

          <div id="sp-board-workspace" class="sp-board-workspace">
            <div class="sp-board-stage-col">
              {/* Barra condivisa Focus + Filtri rapidi */}
              <div class="sp-board-stage-head">
                <div class="sp-board-stage-head-left">
                  <span id="sp-board-tl-heading" class="sp-board-case-title">
                    Focus su: &ldquo;&mdash;&rdquo;
                  </span>
                  <button
                    id="sp-board-back-origin"
                    type="button"
                    class="sp-board-origin-pill"
                    title="Torna alla vista precedente"
                    hidden
                  >
                    &raquo; Origine
                  </button>
                  <button
                    id="sp-board-clear-personal"
                    type="button"
                    class="sp-board-clear-pill"
                    title="Rimuovi tutte le note salvate nella tua bacheca personale"
                    hidden
                  >
                    Svuota
                  </button>
                </div>
                <div class="sp-board-stage-legend" role="group" aria-label="Filtra schede">
                  <button
                    id="sp-board-filter-photo"
                    type="button"
                    class="sp-board-filter-pill is-active"
                    aria-pressed="true"
                    title="Mostra o nascondi le schede con immagine"
                  >
                    <i class="sp-leg-swatch is-photo"></i>
                    <span>Con immagine</span>
                  </button>
                  <button
                    id="sp-board-filter-text"
                    type="button"
                    class="sp-board-filter-pill is-active"
                    aria-pressed="true"
                    title="Mostra o nascondi le schede di solo testo"
                  >
                    <i class="sp-leg-swatch is-note"></i>
                    <span>Scheda testo</span>
                  </button>
                  <button
                    id="sp-board-filter-bridges"
                    type="button"
                    class="sp-board-filter-pill is-active is-bridge-filter"
                    aria-pressed="true"
                    title="Mostra o nascondi i collegamenti trovati automaticamente tra le tue note"
                    hidden
                  >
                    <i class="sp-leg-swatch is-bridge"></i>
                    <span id="sp-board-filter-bridges-label">Collegamenti trovati</span>
                  </button>
                </div>
              </div>

              <div class="sp-board-canvas-host">
                {/* Barra flottante quando la lavagna e' a schermo intero */}
                <div id="sp-board-fs-bar" class="sp-board-fs-bar" hidden>
                  <div class="sp-board-fs-left">
                    <span id="sp-board-fs-title" class="sp-board-fs-title">Bacheca Investigativa</span>
                    <span class="sp-board-fs-hint">Doppio clic su una nota per aprirla</span>
                  </div>
                  <div class="sp-board-fs-actions">
                    <div class="sp-board-fs-switch" role="group" aria-label="Cambia vista lavagna">
                      <button id="sp-board-fs-mode-timeline" type="button" class="sp-board-fs-mode-btn">Linea</button>
                      <button id="sp-board-fs-mode-pinboard" type="button" class="sp-board-fs-mode-btn">Fili</button>
                    </div>
                    <button
                      id="sp-board-fullscreen-exit"
                      type="button"
                      class="sp-board-fs-exit"
                      title="Esci dallo schermo intero (Esc)"
                    >
                      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="4 14 10 14 10 20"></polyline>
                        <polyline points="20 10 14 10 14 4"></polyline>
                        <line x1="14" y1="10" x2="21" y2="3"></line>
                        <line x1="3" y1="21" x2="10" y2="14"></line>
                      </svg>
                      <span>Esci</span>
                    </button>
                  </div>
                </div>

                {/* Controlli Zoom flottanti (desktop + mobile) */}
                <div class="sp-board-zoom-hud" role="group" aria-label="Controlli zoom lavagna">
                  <button id="sp-board-zoom-out" type="button" class="sp-board-zoom-btn" title="Riduci zoom" aria-label="Riduci zoom">
                    &minus;
                  </button>
                  <button id="sp-board-zoom-reset" type="button" class="sp-board-zoom-readout" title="Ripristina zoom al 100%">
                    100%
                  </button>
                  <button id="sp-board-zoom-in" type="button" class="sp-board-zoom-btn" title="Aumenta zoom" aria-label="Aumenta zoom">
                    +
                  </button>
                  <button id="sp-board-zoom-fit" type="button" class="sp-board-zoom-fit" title="Adatta tutta la lavagna allo schermo">
                    Adatta
                  </button>
                  <button id="sp-board-zoom-fs" type="button" class="sp-board-zoom-fs" title="Schermo intero lavagna" aria-label="Schermo intero lavagna">
                    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                      <polyline points="15 3 21 3 21 9"></polyline>
                      <polyline points="9 21 3 21 3 15"></polyline>
                      <line x1="21" y1="3" x2="14" y2="10"></line>
                      <line x1="3" y1="21" x2="10" y2="14"></line>
                    </svg>
                  </button>
                </div>

                {/* Freccia riapertura pannello destro (desktop quando chiuso) */}
                <button
                  id="sp-board-insp-reopen"
                  type="button"
                  class="sp-board-insp-reopen"
                  title="Mostra dettagli nota"
                  aria-label="Mostra pannello dettagli"
                  hidden
                >
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="15 18 9 12 15 6"></polyline>
                  </svg>
                  <span>Dettagli</span>
                </button>

                {/* Modalita 1: Linea del Caso */}
                <div id="sp-board-view-timeline" class="sp-board-stage sp-board-timeline">
                  <svg class="sp-board-astrolabe" viewBox="0 0 400 400" fill="none" aria-hidden="true">
                    <circle cx="200" cy="200" r="185" stroke="#9aa8bf" stroke-width="0.8" stroke-dasharray="4 6" />
                    <circle cx="200" cy="200" r="150" stroke="#d4af6a" stroke-width="0.9" />
                    <circle cx="200" cy="200" r="112" stroke="#9aa8bf" stroke-width="0.7" stroke-dasharray="1 5" />
                    <circle cx="200" cy="200" r="64" stroke="#9aa8bf" stroke-width="0.8" />
                    <circle cx="115" cy="95" r="38" stroke="#9aa8bf" stroke-width="0.7" />
                    <path d="M200 10V390M10 200H390M65 65L335 335M335 65L65 335" stroke="#9aa8bf" stroke-width="0.5" opacity="0.45" />
                  </svg>

                  <div id="sp-board-timeline-canvas" class="sp-board-timeline-canvas"></div>
                </div>

                {/* Modalita 2: Bacheca a Fili */}
                <div id="sp-board-view-pinboard" class="sp-board-stage sp-board-pinboard" hidden>
                  <div class="sp-board-rim">
                    <div class="sp-board-rivets">
                      <span></span>
                      <span></span>
                    </div>
                    <span class="sp-board-rim-label">Lavagna Prove · Silvernia</span>
                    <div class="sp-board-rivets">
                      <span></span>
                      <span></span>
                    </div>
                  </div>

                  <div id="sp-board-pinboard-scroll" class="sp-board-pinboard-scroll">
                    <div id="sp-board-pin-sizer" class="sp-board-pin-sizer">
                      <div id="sp-board-pinboard-world" class="sp-board-pinboard-world">
                        <svg id="sp-board-threads-svg" class="sp-board-threads-svg" viewBox="0 0 1240 700"></svg>
                        <div id="sp-board-pin-nodes" class="sp-board-pin-nodes"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div id="sp-board-foot-timeline" class="sp-board-stage-foot">
                <span>Rotella/pinch per zoom · Trascina lo sfondo · Doppio clic su una scheda per aprirla</span>
                <span id="sp-board-tl-summary" class="sp-board-tl-summary"></span>
              </div>

              <div id="sp-board-foot-pinboard" class="sp-board-stage-foot" hidden>
                <div class="sp-board-thread-legend">
                  <span>
                    <i class="sp-thread-sample is-red"></i> Filo rosso: link diretto / Citato in
                  </span>
                  <span>
                    <i class="sp-thread-sample is-gold"></i> Filo oro: #tag condiviso
                  </span>
                  <span id="sp-board-foot-bridge-legend" hidden>
                    <i class="sp-thread-sample is-bridge"></i> Filo rosso tratteggiato: collegamento trovato
                  </span>
                </div>
                <span class="sp-board-pin-tip">Trascina · Doppio clic per leggere · Rotella/pinch per zoom</span>
              </div>
            </div>

            {/* Ispettore laterale / cassetto dettagli */}
            <aside id="sp-board-inspector" class="sp-board-inspector" aria-label="Dettaglio reperto">
              <div class="sp-board-insp-head">
                <div class="sp-board-insp-meta">
                  <div class="sp-board-insp-badges">
                    <span id="sp-board-insp-cat" class="sp-board-insp-cat">
                      Scheda
                    </span>
                    <span id="sp-board-insp-bridge-pill" class="sp-board-insp-bridge-pill" hidden>
                      Collegamento trovato
                    </span>
                  </div>
                  <h3 id="sp-board-insp-title" class="sp-board-insp-title">
                    Seleziona un nodo
                  </h3>
                  <div id="sp-board-insp-path" class="sp-board-insp-path"></div>
                </div>
                <button
                  id="sp-board-insp-collapse"
                  type="button"
                  class="sp-board-insp-collapse"
                  title="Nascondi pannello dettagli"
                  aria-label="Nascondi pannello dettagli"
                >
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </button>
                <button
                  id="sp-board-insp-close-mobile"
                  type="button"
                  class="sp-board-insp-close-mobile"
                  aria-label="Chiudi dettaglio"
                >
                  ×
                </button>
              </div>

              <div id="sp-board-insp-body" class="sp-board-insp-body">
                <div id="sp-board-insp-media" class="sp-board-insp-media" hidden>
                  <img id="sp-board-insp-img" src="" alt="" />
                </div>

                <div class="sp-board-insp-section">
                  <div class="sp-board-insp-label">Estratto dal database</div>
                  <div id="sp-board-insp-excerpt" class="sp-board-insp-excerpt"></div>
                </div>

                <div id="sp-board-insp-tags-wrap" class="sp-board-insp-section" hidden>
                  <div class="sp-board-insp-label">Hashtag</div>
                  <div id="sp-board-insp-tags" class="sp-board-insp-tags"></div>
                </div>

                <div class="sp-board-insp-section">
                  <div class="sp-board-insp-label">
                    Fili &amp; collegamenti (<span id="sp-board-insp-conn-count">0</span>)
                  </div>
                  <div id="sp-board-insp-conns" class="sp-board-insp-conns"></div>
                </div>
              </div>

              <div class="sp-board-insp-actions">
                <div class="sp-board-insp-actions-top">
                  <button id="sp-board-btn-focus" type="button" class="sp-board-btn is-base" title="Imposta questa nota come nuovo centro della bacheca ed espandi tutti i suoi collegamenti">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                      <circle cx="12" cy="12" r="7"></circle>
                      <circle cx="12" cy="12" r="2.2" fill="currentColor"></circle>
                      <path d="M12 2v3M12 19v3M2 12h3M19 12h3"></path>
                    </svg>
                    <span>Imposta come Base</span>
                  </button>
                  <button id="sp-board-btn-personal-toggle" type="button" class="sp-board-btn is-personal-toggle" title="Aggiungi o rimuovi questa nota dalla tua Bacheca Personale">
                    + Aggiungi alla bacheca
                  </button>
                </div>
                <div class="sp-board-insp-actions-row">
                  <button id="sp-board-btn-compare" type="button" class="sp-board-btn is-secondary sp-board-btn-compare">
                    Confronta
                  </button>
                  <a id="sp-board-btn-open" href="#" class="sp-board-btn is-primary">
                    Apri nota
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>

        {/* Pop-up lettore nota (stile Confronta) al doppio clic */}
        <div
          id="sp-board-note-popup"
          class="sp-board-note-popup"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sp-board-popup-title"
          hidden
        >
          <div class="sp-board-popup-backdrop" data-board-popup-close="1"></div>
          <div class="sp-board-popup-card">
            <div class="sp-board-popup-head">
              <div class="sp-board-popup-heading">
                <button
                  id="sp-board-popup-back"
                  type="button"
                  class="sp-board-popup-back"
                  title="Torna alla nota precedente"
                  aria-label="Indietro"
                  hidden
                >
                  &lsaquo;
                </button>
                <span id="sp-board-popup-cat" class="sp-board-popup-eyebrow">Nota</span>
                <a id="sp-board-popup-title" class="sp-board-popup-title" href="#">
                  Titolo nota
                </a>
              </div>
              <div class="sp-board-popup-actions">
                <button
                  id="sp-board-popup-focus"
                  type="button"
                  class="sp-board-popup-btn is-base"
                  title="Imposta questa nota come Base della lavagna"
                >
                  Imposta come Base
                </button>
                <button
                  id="sp-board-popup-personal"
                  type="button"
                  class="sp-board-popup-btn is-personal"
                >
                  + Aggiungi alla bacheca
                </button>
                <a
                  id="sp-board-popup-open"
                  href="#"
                  class="sp-board-popup-btn is-primary"
                >
                  Apri pagina
                </a>
                <button
                  id="sp-board-popup-close"
                  type="button"
                  class="sp-board-popup-close"
                  aria-label="Chiudi anteprima nota (Esc)"
                  title="Chiudi (Esc)"
                >
                  ×
                </button>
              </div>
            </div>
            <div id="sp-board-popup-body" class="sp-board-popup-body"></div>
          </div>
        </div>
      </div>

      <script
        dangerouslySetInnerHTML={{
          __html: `
(function() {
  if (window.__spBoardInitialized) return;
  window.__spBoardInitialized = true;

  const EXCLUDED_CANON = new Set([
    "",
    "index",
    "404",
    "tag",
    "note-recenti",
    "_multimedia"
  ]);

  const CUSTOM_CANONS_KEY = "sp_custom_board_canons_v1";
  const CUSTOM_POS_KEY = "sp_custom_board_pos_v1";

  const ICON_BOARD = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="12" r="2.2"/><circle cx="19" cy="6" r="2.2"/><circle cx="19" cy="18" r="2.2"/><path d="M7.5 12H12m0 0V6h4.5M12 12v6h4.5" stroke-dasharray="2 2"/></svg>';
  const ICON_PIN = '<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>';

  let cachedDocs = null;
  let cachedByCanon = null;
  let cachedInlinks = null;
  let cachedThumbs = null;
  let loadPromise = null;
  let clearConfirmTimer = null;
  const notePopupCache = Object.create(null);
  let lastCardTapCanon = "";
  let lastCardTapTime = 0;

  const ICON_FS_ENTER = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>';
  const ICON_FS_EXIT = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 14 10 14 10 20"></polyline><polyline points="20 10 14 10 14 4"></polyline><line x1="14" y1="10" x2="21" y2="3"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>';

  const state = {
    isOpen: false,
    canvasFullscreen: false,
    popupOpen: false,
    popupCanon: "",
    popupUrl: "",
    popupHistory: [],
    mode: "timeline",
    customMode: false,
    wasCustomBeforeFocus: false,
    originSpec: null,
    query: "",
    focusCanon: "",
    seedCanons: [],
    selectedCanon: "",
    showTagThreads: true,
    showPhotos: true,
    showTextCards: true,
    showBridges: true,
    zoom: 1,
    tlNaturalW: 0,
    tlNaturalH: 0,
    desktopInspCollapsed: false,
    wasInspCollapsedBeforeFs: false,
    clearArmed: false,
    boardNodes: [],
    boardEdges: [],
    bridgeCanons: new Set(),
    bridgeTotalCount: 0,
    bridgeConnectionsByCanon: {},
    pinPositions: {},
    mobileInspOpen: false
  };

  function getStaticPrefix() {
    if (typeof window.quartzStaticUrl === "string" && window.quartzStaticUrl) {
      return window.quartzStaticUrl.replace(/\\/+$/, "") + "/";
    }
    const base = (document.body?.dataset?.basepath || "").replace(/\\/+$/, "");
    return (base ? base : "") + "/static/";
  }

  function getRootPrefix() {
    return getStaticPrefix().replace(/\\/static\\/$/, "/");
  }

  function canonSlug(raw) {
    if (!raw) return "";
    let s = String(raw).trim().replace(/^\\/+/, "").replace(/\\.html$/i, "");
    try { s = decodeURIComponent(s); } catch {}
    s = s.replace(/\\/index$/i, "").replace(/\\/+$/, "");
    return s.toLowerCase();
  }

  function isExcludedSlug(canon) {
    if (!canon || EXCLUDED_CANON.has(canon)) return true;
    return canon.startsWith("tags/") || canon.startsWith("_multimedia/");
  }

  function loadCustomCanons() {
    try {
      const raw = localStorage.getItem(CUSTOM_CANONS_KEY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      if (!Array.isArray(arr)) return [];
      return Array.from(new Set(arr.map(canonSlug).filter((c) => c && !isExcludedSlug(c))));
    } catch {
      return [];
    }
  }

  function saveCustomCanons(list) {
    const clean = Array.from(new Set((list || []).map(canonSlug).filter((c) => c && !isExcludedSlug(c))));
    try {
      localStorage.setItem(CUSTOM_CANONS_KEY, JSON.stringify(clean));
    } catch {}
    syncHeaderBoardButton();
    updatePersonalHeaderBadge();
    return clean;
  }

  function isInCustomBoard(canon) {
    const c = canonSlug(canon);
    return Boolean(c) && loadCustomCanons().includes(c);
  }

  function toggleCustomCanon(canon) {
    const c = canonSlug(canon);
    if (!c || isExcludedSlug(c)) return false;
    const list = loadCustomCanons();
    const idx = list.indexOf(c);
    if (idx !== -1) {
      list.splice(idx, 1);
      saveCustomCanons(list);
      return false;
    }
    list.push(c);
    saveCustomCanons(list);
    return true;
  }

  function loadCustomPositions() {
    try {
      const raw = localStorage.getItem(CUSTOM_POS_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveCustomPositions(posObj) {
    try {
      localStorage.setItem(CUSTOM_POS_KEY, JSON.stringify(posObj || {}));
    } catch {}
  }

  function updatePersonalHeaderBadge() {
    const count = loadCustomCanons().length;
    const badge = document.getElementById("sp-board-personal-count");
    if (badge) badge.textContent = String(count);
    const btn = document.getElementById("sp-board-open-personal");
    if (btn) btn.classList.toggle("is-active", Boolean(state.customMode));
  }

  function slugToHref(rawSlug) {
    const root = getRootPrefix();
    if (!rawSlug || rawSlug === "index") return root;
    if (rawSlug.endsWith("/index")) {
      return root + rawSlug.slice(0, -"index".length);
    }
    return root + rawSlug;
  }

  function resolveThumbUrl(rawThumb) {
    if (!rawThumb) return "";
    if (/^https?:\\/\\//i.test(rawThumb)) return rawThumb;
    const root = getRootPrefix();
    return root + rawThumb.replace(/^\\/+/, "");
  }

  function cleanExcerptText(raw) {
    if (!raw) return "";
    let txt = String(raw).replace(/\\s+/g, " ").trim();
    txt = txt.replace(/\\s*Tags\\b[\\s\\S]*$/i, "").trim();
    txt = txt.replace(/\\s*Data di creazione:[\\s\\S]*$/i, "").trim();
    txt = txt.replace(/\\s*←\\s*Capitolo precedente[\\s\\S]*$/i, "").trim();
    if (/^nessuna nota presente in questa sezione\\.?$/i.test(txt)) return "";
    return txt;
  }

  function classifyDoc(rawSlug) {
    const s = String(rawSlug || "").toLowerCase();
    let order = 999;
    let group = "entity";
    let category = "Nota";

    if (s.startsWith("avvenimenti-e-casi/")) {
      group = "case";
      category = s.includes("/casi/") ? "Caso" : "Avvenimento";
    } else if (s.startsWith("personaggi/")) {
      group = "entity";
      category = "Personaggio";
    } else if (s.startsWith("npc--and--menzionati/")) {
      group = "entity";
      category = "NPC & Menzionati";
    } else if (s.startsWith("fazioni/")) {
      group = "entity";
      category = "Fazione";
    } else if (s.startsWith("mappe/")) {
      group = "entity";
      category = "Mappa / Luogo";
    } else if (s.startsWith("storia/")) {
      group = "story";
      category = "Storia";
      const filePart = s.split("/").pop() || "";
      const numMatch = /^(\\d+)\\b/.exec(filePart);
      if (numMatch) {
        order = parseInt(numMatch[1], 10);
      }
      if (/patch-1\\.0/i.test(s)) category = "Storia · 1.0";
    } else if (s.startsWith("motives/")) {
      group = "motive";
      category = "Motive";
    } else if (s.startsWith("concetti-chiave/")) {
      group = "motive";
      category = "Concetto Chiave";
    } else if (s.startsWith("oggetti-e-documenti/")) {
      group = "entity";
      category = "Oggetto / Documento";
    } else if (s.startsWith("post-ufficiali/")) {
      group = "source";
      category = "Post Ufficiale";
    }

    return { group, category, order };
  }

  function fallbackTitle(rawSlug) {
    const parts = canonSlug(rawSlug).split("/");
    const last = parts[parts.length - 1] || rawSlug;
    return last.replace(/--and--/g, " & ").replace(/-/g, " ").replace(/\\b\\w/g, (c) => c.toUpperCase());
  }

  async function ensureBoardData() {
    if (cachedDocs && cachedThumbs) return;
    if (loadPromise) return loadPromise;

    const staticPrefix = getStaticPrefix();
    loadPromise = Promise.all([
      fetch(staticPrefix + "contentIndex.json", { credentials: "same-origin" }).then((r) => {
        if (!r.ok) throw new Error("Impossibile caricare contentIndex.json");
        return r.json();
      }),
      fetch(staticPrefix + "board-thumbs.json", { credentials: "same-origin" })
        .then((r) => (r.ok ? r.json() : {}))
        .catch(() => ({}))
    ]).then(([contentIdx, thumbsIdx]) => {
      cachedThumbs = thumbsIdx || {};
      cachedDocs = [];
      cachedByCanon = Object.create(null);
      cachedInlinks = Object.create(null);

      const keys = Object.keys(contentIdx || {});
      for (const rawKey of keys) {
        const entry = contentIdx[rawKey];
        if (!entry) continue;
        const rawSlug = entry.slug || rawKey;
        const canon = canonSlug(rawSlug);
        if (isExcludedSlug(canon)) continue;

        const meta = classifyDoc(rawSlug);
        const rawThumb = cachedThumbs[rawSlug] || cachedThumbs[canon] || "";
        const thumb = resolveThumbUrl(rawThumb);
        const links = Array.from(
          new Set(
            (Array.isArray(entry.links) ? entry.links : [])
              .map(canonSlug)
              .filter((c) => c && c !== canon && !isExcludedSlug(c))
          )
        );
        const tags = Array.isArray(entry.tags)
          ? entry.tags.map((t) => String(t).trim()).filter(Boolean)
          : [];

        const doc = {
          rawSlug,
          canon,
          href: slugToHref(rawSlug),
          title: (entry.title && String(entry.title).trim()) || fallbackTitle(rawSlug),
          category: meta.category,
          group: meta.group,
          order: meta.order,
          thumb,
          isPortrait: thumb.includes("/transparent-art/") || thumb.includes("/roster-thumbs/"),
          tags,
          links,
          text: cleanExcerptText(entry.content || ""),
          haystack: ((entry.title || "") + " " + (entry.content || "") + " " + tags.map((t) => "#" + t).join(" ")).toLowerCase()
        };

        cachedDocs.push(doc);
        cachedByCanon[canon] = doc;
      }

      for (const doc of cachedDocs) {
        for (const target of doc.links) {
          if (!cachedInlinks[target]) cachedInlinks[target] = [];
          if (!cachedInlinks[target].includes(doc.canon)) {
            cachedInlinks[target].push(doc.canon);
          }
        }
      }
    }).catch((err) => {
      loadPromise = null;
      throw err;
    });

    return loadPromise;
  }

  function isDirectlyLinked(a, b) {
    return a.links.includes(b.canon) || b.links.includes(a.canon);
  }

  function getSharedTags(a, b) {
    if (!a.tags.length || !b.tags.length) return [];
    const setB = new Set(b.tags.map((t) => t.toLowerCase()));
    return a.tags.filter((t) => setB.has(t.toLowerCase()));
  }

  function buildBoardGraph() {
    if (!cachedDocs) return { center: null, nodes: [], edges: [], bridgeCanons: new Set(), totalBridgeCount: 0, bridgeConnectionsByCanon: {} };

    if (state.customMode) {
      const saved = loadCustomCanons();
      const savedDocsAll = saved.map((c) => cachedByCanon[c]).filter(Boolean);
      const savedSet = new Set(savedDocsAll.map((d) => d.canon));

      const rawBridges = [];
      const bridgeConnectionsByCanon = Object.create(null);

      // Quando l'utente ha inserito almeno 2 note, individua i nodi ponte diretti che le connettono
      if (savedDocsAll.length >= 2) {
        const bridgeMap = Object.create(null);
        for (const sDoc of savedDocsAll) {
          const neighbors = new Set();
          for (const outCanon of sDoc.links) {
            if (!savedSet.has(outCanon) && cachedByCanon[outCanon] && !isExcludedSlug(outCanon)) {
              neighbors.add(outCanon);
            }
          }
          for (const inCanon of cachedInlinks[sDoc.canon] || []) {
            if (!savedSet.has(inCanon) && cachedByCanon[inCanon] && !isExcludedSlug(inCanon)) {
              neighbors.add(inCanon);
            }
          }
          for (const nbrCanon of neighbors) {
            if (!bridgeMap[nbrCanon]) {
              bridgeMap[nbrCanon] = { doc: cachedByCanon[nbrCanon], hits: new Set() };
            }
            bridgeMap[nbrCanon].hits.add(sDoc.canon);
          }
        }

        const qualified = Object.values(bridgeMap).filter((entry) => entry.hits.size >= 2);
        qualified.sort((a, b) => {
          if (b.hits.size !== a.hits.size) return b.hits.size - a.hits.size;
          const aThumb = a.doc.thumb ? 1 : 0;
          const bThumb = b.doc.thumb ? 1 : 0;
          if (bThumb !== aThumb) return bThumb - aThumb;
          const aStory = a.doc.group === "story" ? 1 : 0;
          const bStory = b.doc.group === "story" ? 1 : 0;
          if (aStory !== bStory) return aStory - bStory;
          return a.doc.order - b.doc.order;
        });

        const MAX_BRIDGES = 8;
        for (const entry of qualified.slice(0, MAX_BRIDGES)) {
          rawBridges.push(entry.doc);
          bridgeConnectionsByCanon[entry.doc.canon] = Array.from(entry.hits);
        }
      }

      const visibleSaved = savedDocsAll.filter((n) => (n.thumb ? state.showPhotos : state.showTextCards));
      const visibleBridges = state.showBridges
        ? rawBridges.filter((n) => (n.thumb ? state.showPhotos : state.showTextCards))
        : [];
      const bridgeCanons = new Set(visibleBridges.map((d) => d.canon));
      const nodes = visibleSaved.concat(visibleBridges);

      const edges = [];
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const aBridge = bridgeCanons.has(a.canon);
          const bBridge = bridgeCanons.has(b.canon);

          if (aBridge && bBridge) continue;

          if (!aBridge && !bBridge) {
            if (isDirectlyLinked(a, b)) {
              edges.push({ a: a.canon, b: b.canon, kind: "direct", label: "Link diretto" });
            } else if (state.showTagThreads) {
              const st = getSharedTags(a, b);
              if (st.length >= 1) {
                edges.push({ a: a.canon, b: b.canon, kind: "tag", label: "#" + st[0] });
              }
            }
          } else if (isDirectlyLinked(a, b)) {
            edges.push({ a: a.canon, b: b.canon, kind: "bridge", label: "Collegamento trovato" });
          }
        }
      }

      return {
        center: null,
        nodes,
        edges,
        bridgeCanons,
        totalBridgeCount: rawBridges.length,
        bridgeConnectionsByCanon
      };
    }

    const q = (state.query || "").trim().toLowerCase();
    let center = state.focusCanon ? cachedByCanon[state.focusCanon] : null;
    const candidateMap = Object.create(null);

    const addCandidate = (doc, scoreBoost) => {
      if (!doc || isExcludedSlug(doc.canon)) return;
      if (!candidateMap[doc.canon]) {
        candidateMap[doc.canon] = { doc, score: scoreBoost };
      } else {
        candidateMap[doc.canon].score = Math.max(candidateMap[doc.canon].score, scoreBoost);
      }
    };

    if (center) {
      addCandidate(center, 1000);
      for (const outCanon of center.links) {
        if (cachedByCanon[outCanon]) addCandidate(cachedByCanon[outCanon], 55);
      }
      for (const inCanon of cachedInlinks[center.canon] || []) {
        if (cachedByCanon[inCanon]) addCandidate(cachedByCanon[inCanon], 60);
      }
      // Se ci sono pochi link diretti, pesca per #tag condiviso o menzione testuale del titolo
      if (Object.keys(candidateMap).length < 6) {
        const titleTok = center.title.toLowerCase().trim();
        for (const doc of cachedDocs) {
          if (doc.canon === center.canon) continue;
          const st = getSharedTags(center, doc);
          if (st.length > 0) addCandidate(doc, 22 + st.length * 6);
          else if (titleTok.length >= 4 && doc.haystack.includes(titleTok)) addCandidate(doc, 20);
        }
      }
    } else if (state.seedCanons.length > 0) {
      state.seedCanons.forEach((c, idx) => {
        if (cachedByCanon[c]) addCandidate(cachedByCanon[c], 180 - Math.min(idx * 4, 80));
      });
    }

    if (q) {
      const terms = q.split(/\\s+/).filter(Boolean);
      const isTagOnly = terms.every((t) => t.startsWith("#"));
      for (const doc of cachedDocs) {
        let matched = false;
        let sc = 0;
        if (isTagOnly) {
          const wanted = terms.map((t) => t.slice(1)).filter(Boolean);
          const docTags = doc.tags.map((t) => t.toLowerCase());
          if (wanted.length && wanted.every((w) => docTags.some((dt) => dt.includes(w)))) {
            matched = true;
            sc = 95;
          }
        } else {
          const rawQ = q.replace(/^#/, "");
          const titleLo = doc.title.toLowerCase();
          if (titleLo === rawQ) {
            matched = true;
            sc = 320;
          } else if (titleLo.includes(rawQ)) {
            matched = true;
            sc = 160;
          } else if (terms.every((t) => doc.haystack.includes(t.replace(/^#/, "")))) {
            matched = true;
            sc = 75 + (doc.tags.some((tg) => tg.toLowerCase().includes(rawQ)) ? 30 : 0);
          }
        }
        if (matched) addCandidate(doc, sc);
      }
    }

    let entries = Object.values(candidateMap);
    if (!center && entries.length > 0) {
      entries.sort((a, b) => b.score - a.score || (a.doc.order - b.doc.order));
      center = entries[0].doc;
    }

    // Se un caso/termine ha tantissimi risultati, bilancia le categorie invece di saturare solo di capitoli
    const MAX_NODES = 15;
    let nodes = [];
    if (entries.length <= MAX_NODES) {
      nodes = entries.map((e) => e.doc);
    } else {
      entries.sort((a, b) => b.score - a.score || (a.doc.thumb ? -1 : 1));
      const picked = new Set();
      if (center) {
        nodes.push(center);
        picked.add(center.canon);
      }
      const buckets = { case: [], entity: [], story: [], motive: [], source: [] };
      for (const e of entries) {
        if (!picked.has(e.doc.canon)) {
          (buckets[e.doc.group] || buckets.entity).push(e.doc);
        }
      }
      buckets.story.sort((a, b) => a.order - b.order);
      const quotas = [
        ["case", 3],
        ["entity", 5],
        ["story", 5],
        ["motive", 3],
        ["source", 2]
      ];
      for (const [grp, limit] of quotas) {
        let taken = 0;
        for (const d of buckets[grp]) {
          if (nodes.length >= MAX_NODES || taken >= limit) break;
          if (!picked.has(d.canon)) {
            nodes.push(d);
            picked.add(d.canon);
            taken++;
          }
        }
      }
      for (const e of entries) {
        if (nodes.length >= MAX_NODES) break;
        if (!picked.has(e.doc.canon)) {
          nodes.push(e.doc);
          picked.add(e.doc.canon);
        }
      }
    }

    // Applica i filtri interattivi (Con immagine / Scheda testo)
    nodes = nodes.filter((n) => (n.thumb ? state.showPhotos : state.showTextCards));

    const edges = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        if (isDirectlyLinked(a, b)) {
          edges.push({ a: a.canon, b: b.canon, kind: "direct", label: "Link diretto" });
        } else if (state.showTagThreads) {
          const st = getSharedTags(a, b);
          if (st.length >= 2 || (st.length === 1 && (a.canon === center?.canon || b.canon === center?.canon || a.group === "case" || b.group === "case"))) {
            edges.push({ a: a.canon, b: b.canon, kind: "tag", label: "#" + st[0] });
          }
        }
      }
    }

    return { center, nodes, edges };
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function extractSnippetForQuery(doc, terms) {
    const fallbackInlinks = cachedInlinks[doc.canon] || [];
    if (!doc.text) {
      if (fallbackInlinks.length > 0) {
        const names = fallbackInlinks
          .slice(0, 3)
          .map((c) => cachedByCanon[c]?.title || c)
          .join(", ");
        return "Citata in " + fallbackInlinks.length + (fallbackInlinks.length === 1 ? " nota: " : " note: ") + names + (fallbackInlinks.length > 3 ? "..." : "");
      }
      return "Scheda collegata senza testo esteso al momento.";
    }

    const raw = doc.text;
    const cleanTerms = (terms || []).map((t) => t.replace(/^#/, "").trim()).filter((t) => t.length >= 3);
    let bestIdx = -1;
    let bestLen = 0;

    for (const term of cleanTerms) {
      const idx = raw.toLowerCase().indexOf(term.toLowerCase());
      if (idx !== -1 && (bestIdx === -1 || idx < bestIdx)) {
        bestIdx = idx;
        bestLen = term.length;
      }
    }

    let slice = raw;
    if (raw.length > 190) {
      if (bestIdx !== -1) {
        const start = Math.max(0, bestIdx - 65);
        const end = Math.min(raw.length, bestIdx + bestLen + 115);
        slice = (start > 0 ? "..." : "") + raw.slice(start, end).trim() + (end < raw.length ? "..." : "");
      } else {
        slice = raw.slice(0, 185).replace(/\\s+\\S*$/, "") + "...";
      }
    }

    let safe = escapeHtml(slice);
    for (const term of cleanTerms) {
      try {
        const re = new RegExp("(" + term.replace(/[.*+?^\${}()|[\\]\\\\]/g, "\\\\$&") + ")", "ig");
        safe = safe.replace(re, '<mark class="sp-board-hl">$1</mark>');
      } catch {}
    }
    return safe;
  }

  function renderCardHtml(doc, tiltDeg, isPinboard, highlightTerms) {
    const isSel = state.selectedCanon === doc.canon;
    const isBridge = state.customMode && state.bridgeCanons.has(doc.canon);
    const connected = !state.selectedCanon ||
      doc.canon === state.selectedCanon ||
      state.boardEdges.some((e) => (e.a === state.selectedCanon && e.b === doc.canon) || (e.b === state.selectedCanon && e.a === doc.canon));
    const dimCls = isSel || connected ? "" : " is-dimmed";
    const selCls = isSel ? " is-selected" : "";
    const bridgeCls = isBridge ? " is-bridge" : "";
    const pinHtml = isPinboard
      ? '<span class="sp-board-pin ' + (isBridge ? "is-bridge" : (doc.group === "motive" ? "is-gold" : "is-red")) + '"></span>'
      : '<span class="sp-board-star"></span>';

    if (doc.thumb) {
      return (
        '<button type="button" data-board-canon="' + escapeHtml(doc.canon) + '" style="transform:rotate(' + tiltDeg + 'deg)" class="sp-board-card is-photo' + selCls + dimCls + bridgeCls + (isPinboard ? ' is-pin-card' : '') + '">' +
          pinHtml +
          '<div class="sp-board-card-photo' + (doc.isPortrait ? ' is-portrait' : '') + '">' +
            '<img src="' + escapeHtml(doc.thumb) + '" alt="' + escapeHtml(doc.title) + '" loading="lazy" />' +
          '</div>' +
          '<div class="sp-board-card-caption">' +
            '<div class="sp-board-card-title">' + escapeHtml(doc.title) + '</div>' +
            '<div class="sp-board-card-cat">' + escapeHtml(doc.category) + '</div>' +
          '</div>' +
        '</button>'
      );
    }

    const shortTxt = extractSnippetForQuery(doc, highlightTerms);
    return (
      '<button type="button" data-board-canon="' + escapeHtml(doc.canon) + '" style="transform:rotate(' + tiltDeg + 'deg)" class="sp-board-card is-paper' + selCls + dimCls + bridgeCls + (isPinboard ? ' is-pin-card' : '') + '">' +
        pinHtml +
        '<div class="sp-board-paper-title">' + escapeHtml(doc.title) + '</div>' +
        '<div class="sp-board-paper-body">' + shortTxt + '</div>' +
        '<div class="sp-board-paper-cat">' + escapeHtml(doc.category) + '</div>' +
      '</button>'
    );
  }

  function getActiveHighlightTerms(center) {
    const terms = [];
    if (state.query) {
      state.query.split(/\\s+/).forEach((t) => {
        if (t.replace(/^#/, "").length >= 3) terms.push(t);
      });
    }
    if (center && center.title) terms.push(center.title);
    return terms;
  }

  function renderFocusHeading(center, nodes) {
    const headingEl = document.getElementById("sp-board-tl-heading");
    if (!headingEl) return;
    if (state.customMode) {
      const totalSaved = loadCustomCanons().length;
      const savedWord = totalSaved === 1 ? " scheda salvata" : " schede salvate";
      let extra = "";
      if (state.bridgeTotalCount > 0) {
        extra = ' <span class="sp-board-focus-bridge-note">&middot; +' + state.bridgeTotalCount + (state.bridgeTotalCount === 1 ? " collegamento trovato" : " collegamenti trovati") + '</span>';
      } else if (totalSaved === 1) {
        extra = ' <span class="sp-board-focus-hint-note">&middot; aggiungi un&rsquo;altra nota per trovare collegamenti</span>';
      }
      headingEl.innerHTML =
        '<span class="sp-board-focus-prefix">Bacheca Personale:</span> <span class="sp-board-focus-name">' +
        totalSaved + savedWord +
        '</span>' + extra;
      return;
    }
    const label = center
      ? center.title
      : (state.query ? state.query : "Bacheca Investigativa");
    headingEl.innerHTML =
      '<span class="sp-board-focus-prefix">Focus su:</span> &ldquo;<span class="sp-board-focus-name">' +
      escapeHtml(label) +
      '</span>&rdquo;';
  }

  function applyBoardZoom() {
    const z = Math.max(0.22, Math.min(2.0, state.zoom || 1));
    state.zoom = z;

    const readout = document.getElementById("sp-board-zoom-reset");
    if (readout) readout.textContent = Math.round(z * 100) + "%";

    if (state.mode === "timeline") {
      const sizer = document.getElementById("sp-board-tl-sizer");
      const row = sizer?.querySelector(".sp-board-tl-row");
      if (sizer && row) {
        if (!state.tlNaturalW || !state.tlNaturalH) {
          state.tlNaturalW = row.offsetWidth || 600;
          state.tlNaturalH = row.offsetHeight || 360;
        }
        row.style.transform = "scale(" + z + ")";
        row.style.transformOrigin = "0 0";
        sizer.style.width = Math.max(1, Math.ceil(state.tlNaturalW * z)) + "px";
        sizer.style.height = Math.max(1, Math.ceil(state.tlNaturalH * z)) + "px";
      }
    } else {
      const sizer = document.getElementById("sp-board-pin-sizer");
      const world = document.getElementById("sp-board-pinboard-world");
      if (sizer && world) {
        world.style.transform = "scale(" + z + ")";
        world.style.transformOrigin = "0 0";
        sizer.style.width = Math.ceil(1240 * z) + "px";
        sizer.style.height = Math.ceil(700 * z) + "px";
      }
    }
  }

  function setBoardZoom(nextZoom, anchorClientX, anchorClientY) {
    const oldZ = state.zoom || 1;
    const newZ = Math.round(Math.max(0.22, Math.min(2.0, nextZoom)) * 100) / 100;
    if (newZ === oldZ) return;

    const scroller = state.mode === "timeline"
      ? document.getElementById("sp-board-timeline-canvas")
      : document.getElementById("sp-board-pinboard-scroll");

    let relX = 0, relY = 0;
    if (scroller && typeof anchorClientX === "number" && typeof anchorClientY === "number") {
      const rect = scroller.getBoundingClientRect();
      relX = anchorClientX - rect.left;
      relY = anchorClientY - rect.top;
    } else if (scroller) {
      relX = scroller.clientWidth / 2;
      relY = scroller.clientHeight / 2;
    }

    const contentX = scroller ? (scroller.scrollLeft + relX) / oldZ : 0;
    const contentY = scroller ? (scroller.scrollTop + relY) / oldZ : 0;

    state.zoom = newZ;
    applyBoardZoom();

    if (scroller) {
      scroller.scrollLeft = Math.max(0, contentX * newZ - relX);
      scroller.scrollTop = Math.max(0, contentY * newZ - relY);
    }
  }

  function getPinClusterBounds() {
    const wraps = Array.from(document.querySelectorAll("#sp-board-pin-nodes .sp-board-pin-wrap"));
    if (!wraps.length) return { minX: 0, maxX: 1240, minY: 0, maxY: 700, empty: true };
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const wEl of wraps) {
      const x = parseFloat(wEl.style.left) || 0;
      const y = parseFloat(wEl.style.top) || 0;
      const hw = ((wEl.offsetWidth || 170) / 2) + 24;
      const hh = ((wEl.offsetHeight || 160) / 2) + 24;
      if (x - hw < minX) minX = x - hw;
      if (x + hw > maxX) maxX = x + hw;
      if (y - hh < minY) minY = y - hh;
      if (y + hh > maxY) maxY = y + hh;
    }
    return {
      minX: Math.max(0, minX),
      maxX: Math.min(1240, maxX),
      minY: Math.max(0, minY),
      maxY: Math.min(700, maxY),
      empty: false
    };
  }

  function centerPinboardScroll() {
    const scroller = document.getElementById("sp-board-pinboard-scroll");
    if (!scroller) return;
    const bounds = getPinClusterBounds();
    if (bounds.empty) {
      scroller.scrollLeft = 0;
      scroller.scrollTop = 0;
      return;
    }
    const z = state.zoom || 1;
    const cx = ((bounds.minX + bounds.maxX) / 2) * z;
    const cy = ((bounds.minY + bounds.maxY) / 2) * z;
    scroller.scrollLeft = Math.max(0, Math.round(cx - scroller.clientWidth / 2));
    scroller.scrollTop = Math.max(0, Math.round(cy - scroller.clientHeight / 2));
  }

  function framePinboardViewport() {
    if (state.mode !== "pinboard") return;
    const bounds = getPinClusterBounds();
    if (bounds.empty) {
      const scroller = document.getElementById("sp-board-pinboard-scroll");
      if (scroller) {
        scroller.scrollLeft = 0;
        scroller.scrollTop = 0;
      }
      return;
    }
    if (window.innerWidth < 900 || window.innerHeight < 560) {
      fitBoardToViewport();
    } else {
      centerPinboardScroll();
    }
  }

  function fitBoardToViewport() {
    if (state.mode === "timeline") {
      const scroller = document.getElementById("sp-board-timeline-canvas");
      const sizer = document.getElementById("sp-board-tl-sizer");
      const row = sizer?.querySelector(".sp-board-tl-row");
      if (!scroller || !row) return;
      const w = state.tlNaturalW || row.offsetWidth || 600;
      const h = state.tlNaturalH || row.offsetHeight || 360;
      const availW = Math.max(200, scroller.clientWidth - 28);
      const availH = Math.max(110, scroller.clientHeight - 28);
      const fit = Math.max(0.22, Math.min(1.1, Math.min(availW / w, availH / h)));
      state.zoom = Math.round(fit * 100) / 100;
      applyBoardZoom();
      scroller.scrollLeft = 0;
      scroller.scrollTop = 0;
    } else {
      const scroller = document.getElementById("sp-board-pinboard-scroll");
      if (!scroller) return;
      const bounds = getPinClusterBounds();
      const boxW = Math.max(240, bounds.maxX - bounds.minX);
      const boxH = Math.max(200, bounds.maxY - bounds.minY);
      const availW = Math.max(200, scroller.clientWidth - 20);
      const availH = Math.max(110, scroller.clientHeight - 20);
      const fit = Math.max(0.22, Math.min(1.05, Math.min(availW / boxW, availH / boxH)));
      state.zoom = Math.round(fit * 100) / 100;
      applyBoardZoom();
      centerPinboardScroll();
    }
  }

  function renderTimeline(center, nodes) {
    const canvas = document.getElementById("sp-board-timeline-canvas");
    const summaryEl = document.getElementById("sp-board-tl-summary");
    if (!canvas || !summaryEl) return;

    if (!nodes.length) {
      let emptyMsg = 'Nessuna prova o nota trovata per questa ricerca. Prova un altro termine o #tag.';
      if (state.customMode) {
        emptyMsg = loadCustomCanons().length === 0
          ? 'La tua Bacheca Personale &egrave; vuota. Apri qualsiasi nota sul sito e premi <strong>+ Aggiungi alla bacheca</strong> per raccogliere qui i tuoi appunti.'
          : 'Nessuna scheda corrisponde al filtro attivo. Riattiva &ldquo;Con immagine&rdquo; o &ldquo;Scheda testo&rdquo; in alto.';
      } else if (!state.showPhotos || !state.showTextCards) {
        emptyMsg = 'Nessuna scheda corrisponde al filtro attivo. Riattiva &ldquo;Con immagine&rdquo; o &ldquo;Scheda testo&rdquo; in alto.';
      }
      canvas.innerHTML = '<div class="sp-board-empty-msg">' + emptyMsg + '</div>';
      summaryEl.textContent = "0 nodi";
      state.tlNaturalW = 0;
      state.tlNaturalH = 0;
      return;
    }

    const terms = getActiveHighlightTerms(center);
    const savedPool = state.customMode ? nodes.filter((n) => !state.bridgeCanons.has(n.canon)) : nodes;
    const bridgePool = state.customMode ? nodes.filter((n) => state.bridgeCanons.has(n.canon)) : [];

    const others = savedPool.filter((n) => !center || n.canon !== center.canon);
    const entities = others.filter((n) => n.group === "entity");
    const cases = others.filter((n) => n.group === "case");
    const stories = others.filter((n) => n.group === "story").sort((a, b) => a.order - b.order);
    const motives = others.filter((n) => n.group === "motive" || n.group === "source");

    const columns = [];
    if (center && savedPool.some((n) => n.canon === center.canon)) {
      columns.push({ label: "Base", items: [center] });
    }
    if (cases.length) columns.push({ label: "Casi & Eventi", items: cases });
    if (entities.length) {
      for (let i = 0; i < entities.length; i += 4) {
        columns.push({
          label: i === 0 ? "Persone, Fazioni & Luoghi" : "Altri Indizi",
          items: entities.slice(i, i + 4)
        });
      }
    }
    if (stories.length) {
      for (let i = 0; i < stories.length; i += 3) {
        const chunk = stories.slice(i, i + 3);
        const firstOrd = chunk[0].order < 999 ? String(chunk[0].order).padStart(2, "0") : "";
        const lastOrd = chunk[chunk.length - 1].order < 999 ? String(chunk[chunk.length - 1].order).padStart(2, "0") : "";
        const lbl = firstOrd && lastOrd && firstOrd !== lastOrd ? ("Trama " + firstOrd + "–" + lastOrd) : (firstOrd ? "Trama " + firstOrd : "Trama");
        columns.push({ label: lbl, items: chunk });
      }
    }
    if (motives.length) columns.push({ label: "Motives, Concetti & Fonti", items: motives });
    if (bridgePool.length) {
      for (let i = 0; i < bridgePool.length; i += 4) {
        columns.push({
          label: i === 0 ? ("Collegamenti trovati (" + bridgePool.length + ")") : "Altri collegamenti",
          items: bridgePool.slice(i, i + 4),
          isBridgeCol: true
        });
      }
    }

    if (state.customMode && bridgePool.length) {
      summaryEl.textContent = savedPool.length + " salvate · +" + bridgePool.length + " trovati · " + columns.length + " tappe";
    } else {
      summaryEl.textContent = nodes.length + " prove · " + columns.length + " tappe";
    }

    let html = '<div id="sp-board-tl-sizer" class="sp-board-tl-sizer"><div class="sp-board-tl-row">';
    columns.forEach((col, cIdx) => {
      if (cIdx > 0) {
        html += '<div class="sp-board-connector-h' + (col.isBridgeCol ? ' is-bridge-conn' : '') + '"><span class="sp-board-dots-h"></span><span class="sp-board-bead"></span><span class="sp-board-dots-h"></span></div>';
      }
      html += '<div class="sp-board-col' + (col.isBridgeCol ? ' is-bridge-col' : '') + '">';
      html += '<div class="sp-board-col-label' + (col.isBridgeCol ? ' is-bridge-lbl' : '') + '">' + escapeHtml(col.label) + '</div>';
      if (col.items.length === 1) {
        const it = col.items[0];
        html += renderCardHtml(it, it.thumb ? 0 : -1, false, terms);
      } else {
        html += '<div class="sp-board-branch-group">';
        html += '<div class="sp-board-rail-v"></div>';
        html += '<div class="sp-board-branch-stack">';
        col.items.forEach((it, idx) => {
          const tilt = it.thumb ? (idx % 2 === 0 ? -0.7 : 0.7) : (idx % 2 === 0 ? 1.1 : -1.1);
          html += '<div class="sp-board-branch-item"><span class="sp-board-twig-h"></span><span class="sp-board-twig-dot"></span>' + renderCardHtml(it, tilt, false, terms) + '</div>';
        });
        html += '</div>';
        html += '<div class="sp-board-rail-v is-right"></div>';
        html += '</div>';
      }
      html += '</div>';
    });
    html += '</div></div>';

    canvas.innerHTML = html;
    state.tlNaturalW = 0;
    state.tlNaturalH = 0;
    applyBoardZoom();
  }

  function computeDefaultPins(center, nodes) {
    const pos = {};
    const W = 1240, H = 700;
    const cx = W / 2, cy = H / 2;
    const minDx = 198, minDy = 164;
    const minX = 108, maxX = W - 108;
    const minY = 96, maxY = H - 96;

    const isCustomWithBridges = state.customMode && nodes.some((n) => state.bridgeCanons.has(n.canon));
    if (isCustomWithBridges) {
      const savedNodes = nodes.filter((n) => !state.bridgeCanons.has(n.canon));
      const bridgeNodes = nodes.filter((n) => state.bridgeCanons.has(n.canon));
      const savedPositions = loadCustomPositions();

      if (savedNodes.length === 2) {
        savedNodes.forEach((n, idx) => {
          const sp = savedPositions[n.canon];
          if (sp && typeof sp.x === "number" && typeof sp.y === "number") {
            pos[n.canon] = { x: sp.x, y: sp.y };
          } else {
            pos[n.canon] = { x: idx === 0 ? 275 : 965, y: cy };
          }
        });
      } else {
        savedNodes.forEach((n, idx) => {
          const sp = savedPositions[n.canon];
          if (sp && typeof sp.x === "number" && typeof sp.y === "number") {
            pos[n.canon] = { x: sp.x, y: sp.y };
          } else {
            const ang = (idx / Math.max(savedNodes.length, 1)) * Math.PI * 2 - Math.PI / 2;
            const rx = savedNodes.length <= 5 ? 395 : 445;
            const ry = savedNodes.length <= 5 ? 215 : 235;
            pos[n.canon] = {
              x: Math.max(minX, Math.min(maxX, Math.round(cx + Math.cos(ang) * rx))),
              y: Math.max(minY, Math.min(maxY, Math.round(cy + Math.sin(ang) * ry)))
            };
          }
        });
      }

      // Disponi i nodi ponte tra le schede salvate che collegano
      const bTotal = bridgeNodes.length;
      bridgeNodes.forEach((bn, bIdx) => {
        const anchors = (state.bridgeConnectionsByCanon[bn.canon] || [])
          .map((ac) => pos[ac])
          .filter(Boolean);
        let ax = cx, ay = cy;
        if (anchors.length > 0) {
          ax = anchors.reduce((s, p) => s + p.x, 0) / anchors.length;
          ay = anchors.reduce((s, p) => s + p.y, 0) / anchors.length;
        }
        const spreadOffset = (bIdx - (bTotal - 1) / 2) * 145;
        const spreadX = (bIdx % 2 === 0 ? -1 : 1) * Math.min(bTotal * 18, 80);
        pos[bn.canon] = {
          x: Math.max(minX, Math.min(maxX, Math.round(ax + spreadX))),
          y: Math.max(minY, Math.min(maxY, Math.round(ay + spreadOffset)))
        };
      });

      const ids = nodes.map((n) => n.canon);
      for (let iter = 0; iter < 36; iter++) {
        for (let i = 0; i < ids.length; i++) {
          for (let j = i + 1; j < ids.length; j++) {
            const a = pos[ids[i]], b = pos[ids[j]];
            if (!a || !b) continue;
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const ox = minDx - Math.abs(dx);
            const oy = minDy - Math.abs(dy);
            if (ox > 0 && oy > 0) {
              const aAnchored = !state.bridgeCanons.has(ids[i]);
              const bAnchored = !state.bridgeCanons.has(ids[j]);
              const pushAxisX = ox < oy;
              const shift = (pushAxisX ? ox : oy) * 0.55;
              const sx = (dx === 0 ? (i % 2 === 0 ? 1 : -1) : Math.sign(dx));
              const sy = (dy === 0 ? (j % 2 === 0 ? 1 : -1) : Math.sign(dy));
              if (aAnchored && !bAnchored) {
                if (pushAxisX) b.x += sx * shift * 1.8;
                else b.y += sy * shift * 1.8;
              } else if (!aAnchored && bAnchored) {
                if (pushAxisX) a.x -= sx * shift * 1.8;
                else a.y -= sy * shift * 1.8;
              } else {
                if (pushAxisX) { a.x -= sx * shift; b.x += sx * shift; }
                else { a.y -= sy * shift; b.y += sy * shift; }
              }
              a.x = Math.max(minX, Math.min(maxX, Math.round(a.x)));
              a.y = Math.max(minY, Math.min(maxY, Math.round(a.y)));
              b.x = Math.max(minX, Math.min(maxX, Math.round(b.x)));
              b.y = Math.max(minY, Math.min(maxY, Math.round(b.y)));
            }
          }
        }
      }
      return pos;
    }

    const others = nodes.filter((n) => !center || n.canon !== center.canon);
    if (center) pos[center.canon] = { x: cx, y: cy };
    const total = others.length;
    others.forEach((n, idx) => {
      const rx = total <= 6 ? 330 : (idx % 2 === 0 ? 455 : 275);
      const ry = total <= 6 ? 195 : (idx % 2 === 0 ? 245 : 155);
      const ang = (idx / Math.max(total, 1)) * Math.PI * 2 - Math.PI / 2;
      pos[n.canon] = {
        x: Math.max(minX, Math.min(maxX, Math.round(cx + Math.cos(ang) * rx))),
        y: Math.max(minY, Math.min(maxY, Math.round(cy + Math.sin(ang) * ry)))
      };
    });

    const ids = nodes.map((n) => n.canon);
    for (let iter = 0; iter < 32; iter++) {
      for (let i = 0; i < ids.length; i++) {
        for (let j = i + 1; j < ids.length; j++) {
          const a = pos[ids[i]], b = pos[ids[j]];
          if (!a || !b) continue;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const ox = minDx - Math.abs(dx);
          const oy = minDy - Math.abs(dy);
          if (ox > 0 && oy > 0) {
            const aFixed = Boolean(center && ids[i] === center.canon);
            const bFixed = Boolean(center && ids[j] === center.canon);
            const pushAxisX = ox < oy;
            const shift = (pushAxisX ? ox : oy) * 0.55;
            const sx = (dx === 0 ? (i % 2 === 0 ? 1 : -1) : Math.sign(dx));
            const sy = (dy === 0 ? (j % 2 === 0 ? 1 : -1) : Math.sign(dy));
            if (pushAxisX) {
              if (!aFixed) a.x -= sx * (bFixed ? shift * 2 : shift);
              if (!bFixed) b.x += sx * (aFixed ? shift * 2 : shift);
            } else {
              if (!aFixed) a.y -= sy * (bFixed ? shift * 2 : shift);
              if (!bFixed) b.y += sy * (aFixed ? shift * 2 : shift);
            }
            a.x = Math.max(minX, Math.min(maxX, Math.round(a.x)));
            a.y = Math.max(minY, Math.min(maxY, Math.round(a.y)));
            b.x = Math.max(minX, Math.min(maxX, Math.round(b.x)));
            b.y = Math.max(minY, Math.min(maxY, Math.round(b.y)));
          }
        }
      }
    }
    return pos;
  }

  function drawPinThreads() {
    const svg = document.getElementById("sp-board-threads-svg");
    if (!svg) return;
    const sel = state.selectedCanon;
    let out = "";
    for (const edge of state.boardEdges) {
      const pa = state.pinPositions[edge.a];
      const pb = state.pinPositions[edge.b];
      if (!pa || !pb) continue;
      const x1 = pa.x, y1 = pa.y - 46;
      const x2 = pb.x, y2 = pb.y - 46;
      const midX = (x1 + x2) / 2;
      const midY = (y1 + y2) / 2 + 18 + Math.abs(x1 - x2) * 0.035;
      const active = !sel || edge.a === sel || edge.b === sel;
      const isBridgeEdge = edge.kind === "bridge";
      const stroke = isBridgeEdge ? "#df645e" : (edge.kind === "direct" ? "#d64541" : "#d4af6a");
      const op = active ? (edge.kind === "direct" ? "0.92" : (isBridgeEdge ? "0.88" : "0.75")) : "0.14";
      const sw = active ? (edge.kind === "direct" ? "2.2" : (isBridgeEdge ? "2.0" : "1.6")) : "1.2";
      const dash = edge.kind === "tag" ? ' stroke-dasharray="5 4"' : (isBridgeEdge ? ' stroke-dasharray="4 3"' : "");
      out += '<path d="M ' + x1 + ' ' + y1 + ' Q ' + midX + ' ' + midY + ' ' + x2 + ' ' + y2 + '" fill="none" stroke="' + stroke + '" stroke-width="' + sw + '" stroke-opacity="' + op + '"' + dash + ' />';
    }
    svg.innerHTML = out;
  }

  function renderPinboard(center, nodes) {
    const nodesEl = document.getElementById("sp-board-pin-nodes");
    const svgEl = document.getElementById("sp-board-threads-svg");
    if (!nodesEl) return;

    if (!nodes.length) {
      if (svgEl) svgEl.innerHTML = "";
      let filterMsg = 'Nessuna prova o nota trovata per questa ricerca.';
      if (state.customMode) {
        filterMsg = loadCustomCanons().length === 0
          ? 'La tua Bacheca Personale &egrave; vuota. Premi <strong>+ Aggiungi alla bacheca</strong> sulle note che vuoi raccogliere.'
          : 'Nessuna scheda corrisponde al filtro attivo. Riattiva &ldquo;Con immagine&rdquo; o &ldquo;Scheda testo&rdquo;.';
      } else if (!state.showPhotos || !state.showTextCards) {
        filterMsg = 'Nessuna scheda corrisponde al filtro attivo. Riattiva &ldquo;Con immagine&rdquo; o &ldquo;Scheda testo&rdquo;.';
      }
      nodesEl.innerHTML = '<div class="sp-board-empty-pin"><span class="sp-board-empty-inner">' + filterMsg + '</span></div>';
      applyBoardZoom();
      return;
    }

    const savedPos = state.customMode ? loadCustomPositions() : {};
    const defaults = computeDefaultPins(center, nodes);
    for (const n of nodes) {
      if (!state.pinPositions[n.canon]) {
        const sp = savedPos[n.canon];
        if (state.customMode && sp && typeof sp.x === "number" && typeof sp.y === "number") {
          state.pinPositions[n.canon] = { x: sp.x, y: sp.y };
        } else {
          state.pinPositions[n.canon] = defaults[n.canon];
        }
      }
    }

    const terms = getActiveHighlightTerms(center);
    nodesEl.innerHTML = nodes.map((n, idx) => {
      const p = state.pinPositions[n.canon];
      const tilt = idx % 3 === 0 ? -1.7 : idx % 3 === 1 ? 1.5 : -0.5;
      return '<div class="sp-board-pin-wrap" data-pin-canon="' + escapeHtml(n.canon) + '" style="left:' + p.x + 'px;top:' + p.y + 'px;">' +
        renderCardHtml(n, tilt, true, terms) +
      '</div>';
    }).join("");

    drawPinThreads();
    bindPinDrag(nodesEl);
    applyBoardZoom();
  }

  function bindPinDrag(container) {
    container.querySelectorAll(".sp-board-pin-wrap").forEach((wrap) => {
      wrap.addEventListener("pointerdown", (ev) => {
        if (ev.button !== 0 && ev.pointerType === "mouse") return;
        const canon = wrap.getAttribute("data-pin-canon");
        if (!canon) return;
        const startX = ev.clientX, startY = ev.clientY;
        const orig = { ...state.pinPositions[canon] };
        const scale = state.zoom || 1;
        let moved = false;

        try { wrap.setPointerCapture(ev.pointerId); } catch {}

        const onMove = (mEv) => {
          const dxPx = mEv.clientX - startX;
          const dyPx = mEv.clientY - startY;
          if (Math.abs(dxPx) > 4 || Math.abs(dyPx) > 4) moved = true;
          const dx = dxPx / scale;
          const dy = dyPx / scale;
          state.pinPositions[canon] = {
            x: Math.max(104, Math.min(1136, Math.round(orig.x + dx))),
            y: Math.max(92, Math.min(608, Math.round(orig.y + dy)))
          };
          wrap.style.left = state.pinPositions[canon].x + "px";
          wrap.style.top = state.pinPositions[canon].y + "px";
          drawPinThreads();
        };

        const onUp = () => {
          wrap.removeEventListener("pointermove", onMove);
          wrap.removeEventListener("pointerup", onUp);
          if (moved && state.customMode && isInCustomBoard(canon)) {
            const savedOnly = {};
            for (const sc of loadCustomCanons()) {
              if (state.pinPositions[sc]) savedOnly[sc] = state.pinPositions[sc];
            }
            saveCustomPositions(savedOnly);
          } else if (!moved) {
            handleCardTap(canon);
          }
        };

        wrap.addEventListener("pointermove", onMove);
        wrap.addEventListener("pointerup", onUp);
      });
    });
  }

  function renderInspector(center) {
    const doc = cachedByCanon?.[state.selectedCanon] || state.boardNodes[0] || null;
    const inspEl = document.getElementById("sp-board-inspector");
    const catEl = document.getElementById("sp-board-insp-cat");
    const titleEl = document.getElementById("sp-board-insp-title");
    const pathEl = document.getElementById("sp-board-insp-path");
    const mediaEl = document.getElementById("sp-board-insp-media");
    const imgEl = document.getElementById("sp-board-insp-img");
    const excerptEl = document.getElementById("sp-board-insp-excerpt");
    const tagsWrapEl = document.getElementById("sp-board-insp-tags-wrap");
    const tagsEl = document.getElementById("sp-board-insp-tags");
    const countEl = document.getElementById("sp-board-insp-conn-count");
    const connsEl = document.getElementById("sp-board-insp-conns");
    const openBtn = document.getElementById("sp-board-btn-open");
    const compareBtn = document.getElementById("sp-board-btn-compare");
    const focusBtn = document.getElementById("sp-board-btn-focus");

    const personalBtn = document.getElementById("sp-board-btn-personal-toggle");

    const inspBridgePill = document.getElementById("sp-board-insp-bridge-pill");
    if (inspEl) {
      inspEl.classList.toggle("is-mobile-open", Boolean(state.mobileInspOpen && doc));
    }
    if (inspBridgePill) {
      inspBridgePill.hidden = !(doc && state.customMode && state.bridgeCanons.has(doc.canon));
    }

    if (!doc) {
      if (catEl) catEl.textContent = "Vuoto";
      if (titleEl) titleEl.textContent = "Nessuna nota selezionata";
      if (pathEl) pathEl.textContent = "";
      if (mediaEl) mediaEl.hidden = true;
      if (excerptEl) excerptEl.textContent = state.customMode
        ? "Aggiungi note con «+ Aggiungi alla bacheca» per vedere qui estratti e legami."
        : "Seleziona una scheda nella bacheca per leggere l'estratto e vedere tutti i fili.";
      if (tagsWrapEl) tagsWrapEl.hidden = true;
      if (countEl) countEl.textContent = "0";
      if (connsEl) connsEl.innerHTML = "";
      if (openBtn) openBtn.setAttribute("href", "#");
      if (compareBtn) compareBtn.disabled = true;
      if (focusBtn) focusBtn.disabled = true;
      if (personalBtn) {
        personalBtn.disabled = true;
        personalBtn.classList.remove("is-saved");
        personalBtn.textContent = "+ Aggiungi alla bacheca";
      }
      return;
    }

    if (catEl) catEl.textContent = doc.category;
    if (titleEl) titleEl.textContent = doc.title;
    if (pathEl) pathEl.textContent = "/" + doc.canon;

    if (mediaEl && imgEl) {
      if (doc.thumb) {
        mediaEl.hidden = false;
        mediaEl.classList.toggle("is-portrait", doc.isPortrait);
        imgEl.src = doc.thumb;
        imgEl.alt = doc.title;
      } else {
        mediaEl.hidden = true;
        imgEl.removeAttribute("src");
      }
    }

    if (excerptEl) {
      excerptEl.innerHTML = extractSnippetForQuery(doc, getActiveHighlightTerms(center));
    }

    if (tagsWrapEl && tagsEl) {
      if (doc.tags.length > 0) {
        tagsWrapEl.hidden = false;
        tagsEl.innerHTML = doc.tags.map((t) => '<span class="sp-board-tag-pill">#' + escapeHtml(t) + '</span>').join("");
      } else {
        tagsWrapEl.hidden = true;
        tagsEl.innerHTML = "";
      }
    }

    const activeEdges = state.boardEdges.filter((e) => e.a === doc.canon || e.b === doc.canon);
    if (countEl) countEl.textContent = String(activeEdges.length);
    if (connsEl) {
      if (activeEdges.length === 0) {
        const customEmptyConn = loadCustomCanons().length < 2
          ? 'Aggiungi almeno un&rsquo;altra nota alla tua bacheca personale per scoprire automaticamente i collegamenti tra i tuoi appunti, oppure premi &ldquo;Imposta come Base&rdquo;.'
          : 'Nessun legame diretto o #tag trovato con le altre schede della tua bacheca. Premi &ldquo;Imposta come Base&rdquo; per esplorare tutto il database.';
        connsEl.innerHTML = '<div class="sp-board-no-conn">' + (state.customMode
          ? customEmptyConn
          : 'Nessun legame diretto visibile nei risultati attuali. Premi &ldquo;Imposta come Base&rdquo; per espandere tutti i suoi collegamenti.') + '</div>';
      } else {
        connsEl.innerHTML = activeEdges.map((edge) => {
          const otherCanon = edge.a === doc.canon ? edge.b : edge.a;
          const other = cachedByCanon[otherCanon];
          if (!other) return "";
          const dotCls = edge.kind === "bridge" ? "is-bridge" : (edge.kind === "direct" ? "is-red" : "is-gold");
          return '<button type="button" class="sp-board-conn-row" data-board-jump="' + escapeHtml(other.canon) + '">' +
            '<span class="sp-board-conn-name"><i class="sp-board-conn-dot ' + dotCls + '"></i>' + escapeHtml(other.title) + '</span>' +
            '<span class="sp-board-conn-lbl">' + escapeHtml(edge.label) + '</span>' +
          '</button>';
        }).join("");
      }
    }

    if (openBtn) openBtn.setAttribute("href", doc.href);
    if (compareBtn) compareBtn.disabled = false;
    if (focusBtn) {
      const isAlreadyBase = !state.customMode && state.focusCanon === doc.canon && !state.query;
      focusBtn.disabled = isAlreadyBase;
      const spanEl = focusBtn.querySelector("span");
      if (spanEl) {
        spanEl.textContent = isAlreadyBase ? "Base attuale" : "Imposta come Base";
      }
    }
    if (personalBtn) {
      personalBtn.disabled = false;
      const saved = isInCustomBoard(doc.canon);
      personalBtn.classList.toggle("is-saved", saved);
      personalBtn.textContent = saved ? "✓ Nella bacheca" : "+ Aggiungi alla bacheca";
      personalBtn.title = saved ? "Rimuovi questa nota dalla tua Bacheca Personale" : "Aggiungi questa nota alla tua Bacheca Personale";
    }
  }

  function renderBoard() {
    const graph = buildBoardGraph();
    const { center, nodes, edges } = graph;
    state.boardNodes = nodes;
    state.boardEdges = edges;
    state.bridgeCanons = graph.bridgeCanons || new Set();
    state.bridgeTotalCount = graph.totalBridgeCount || 0;
    state.bridgeConnectionsByCanon = graph.bridgeConnectionsByCanon || {};

    if (!nodes.some((n) => n.canon === state.selectedCanon)) {
      state.selectedCanon = (center && nodes.some((n) => n.canon === center.canon))
        ? center.canon
        : (nodes[0]?.canon || "");
    }

    renderFocusHeading(center, nodes);
    updatePersonalHeaderBadge();

    const countEl = document.getElementById("sp-board-count-badge");
    if (countEl) {
      if (state.customMode && state.bridgeCanons.size > 0) {
        const savedVisible = nodes.length - state.bridgeCanons.size;
        countEl.textContent = savedVisible + " + " + state.bridgeCanons.size + " trovati";
      } else {
        countEl.textContent = nodes.length + (nodes.length === 1 ? " nota" : " note");
      }
    }

    const originBtn = document.getElementById("sp-board-back-origin");
    if (originBtn) {
      const shifted = Boolean(
        !state.customMode &&
        (state.wasCustomBeforeFocus ||
          (state.originSpec && (state.originSpec.focusCanon !== state.focusCanon || state.originSpec.query !== state.query)))
      );
      originBtn.hidden = !shifted;
      originBtn.textContent = state.wasCustomBeforeFocus ? "« Mia bacheca" : "» Origine";
      originBtn.title = state.wasCustomBeforeFocus ? "Torna alla tua Bacheca Personale" : "Torna alla vista iniziale";
    }

    const clearBtn = document.getElementById("sp-board-clear-personal");
    if (clearBtn) {
      const hasCustom = state.customMode && loadCustomCanons().length > 0;
      clearBtn.hidden = !hasCustom;
      clearBtn.textContent = state.clearArmed ? "Conferma svuota?" : "Svuota";
      clearBtn.classList.toggle("is-armed", Boolean(state.clearArmed));
    }

    const photoPill = document.getElementById("sp-board-filter-photo");
    const textPill = document.getElementById("sp-board-filter-text");
    const bridgePill = document.getElementById("sp-board-filter-bridges");
    const bridgeLbl = document.getElementById("sp-board-filter-bridges-label");
    const footBridgeLegend = document.getElementById("sp-board-foot-bridge-legend");
    if (photoPill) {
      photoPill.classList.toggle("is-active", state.showPhotos);
      photoPill.setAttribute("aria-pressed", state.showPhotos ? "true" : "false");
    }
    if (textPill) {
      textPill.classList.toggle("is-active", state.showTextCards);
      textPill.setAttribute("aria-pressed", state.showTextCards ? "true" : "false");
    }
    if (bridgePill) {
      const showBridgeFilter = state.customMode && state.bridgeTotalCount > 0;
      bridgePill.hidden = !showBridgeFilter;
      bridgePill.classList.toggle("is-active", state.showBridges);
      bridgePill.setAttribute("aria-pressed", state.showBridges ? "true" : "false");
      if (bridgeLbl) {
        bridgeLbl.textContent = "Collegamenti trovati (" + state.bridgeTotalCount + ")";
      }
    }
    if (footBridgeLegend) {
      footBridgeLegend.hidden = !(state.customMode && state.bridgeCanons.size > 0);
    }

    syncInspectorVisibility();

    const tlView = document.getElementById("sp-board-view-timeline");
    const pinView = document.getElementById("sp-board-view-pinboard");
    const resetBtn = document.getElementById("sp-board-reset-layout");
    const btnTl = document.getElementById("sp-board-mode-timeline");
    const btnPin = document.getElementById("sp-board-mode-pinboard");

    if (btnTl) {
      btnTl.classList.toggle("is-active", state.mode === "timeline");
      btnTl.setAttribute("aria-selected", state.mode === "timeline" ? "true" : "false");
    }
    if (btnPin) {
      btnPin.classList.toggle("is-active", state.mode === "pinboard");
      btnPin.setAttribute("aria-selected", state.mode === "pinboard" ? "true" : "false");
    }
    if (resetBtn) resetBtn.hidden = state.mode !== "pinboard";

    const footTl = document.getElementById("sp-board-foot-timeline");
    const footPin = document.getElementById("sp-board-foot-pinboard");

    if (state.mode === "timeline") {
      if (tlView) tlView.hidden = false;
      if (pinView) pinView.hidden = true;
      if (footTl) footTl.hidden = false;
      if (footPin) footPin.hidden = true;
      renderTimeline(center, nodes);
    } else {
      if (tlView) tlView.hidden = true;
      if (pinView) pinView.hidden = false;
      if (footTl) footTl.hidden = true;
      if (footPin) footPin.hidden = false;
      renderPinboard(center, nodes);
    }

    syncFullscreenHUD();
    renderInspector(center);
  }

  function syncFullscreenHUD() {
    const modal = document.getElementById("sp-board-modal");
    const fsBar = document.getElementById("sp-board-fs-bar");
    const fsTitle = document.getElementById("sp-board-fs-title");
    const fsBtn = document.getElementById("sp-board-fullscreen-btn");
    const fsZoomBtn = document.getElementById("sp-board-zoom-fs");
    const fsTlBtn = document.getElementById("sp-board-fs-mode-timeline");
    const fsPinBtn = document.getElementById("sp-board-fs-mode-pinboard");

    if (modal) modal.classList.toggle("is-canvas-fullscreen", Boolean(state.canvasFullscreen));
    if (fsBar) fsBar.hidden = !state.canvasFullscreen;
    if (fsBtn) {
      fsBtn.classList.toggle("is-active", Boolean(state.canvasFullscreen));
      fsBtn.setAttribute("aria-pressed", state.canvasFullscreen ? "true" : "false");
    }
    if (fsZoomBtn) {
      fsZoomBtn.classList.toggle("is-active", Boolean(state.canvasFullscreen));
      fsZoomBtn.innerHTML = state.canvasFullscreen ? ICON_FS_EXIT : ICON_FS_ENTER;
      fsZoomBtn.title = state.canvasFullscreen ? "Esci dallo schermo intero" : "Metti a schermo intero l'interno della lavagna";
      fsZoomBtn.setAttribute("aria-label", fsZoomBtn.title);
    }
    if (fsTlBtn) fsTlBtn.classList.toggle("is-active", state.mode === "timeline");
    if (fsPinBtn) fsPinBtn.classList.toggle("is-active", state.mode === "pinboard");
    if (fsTitle) {
      const tlHead = document.getElementById("sp-board-tl-heading");
      fsTitle.textContent = (tlHead?.textContent || "Bacheca Investigativa").trim();
    }
  }

  function syncInspectorVisibility() {
    const ws = document.getElementById("sp-board-workspace");
    const reopenBtn = document.getElementById("sp-board-insp-reopen");
    const inspEl = document.getElementById("sp-board-inspector");
    if (ws) ws.classList.toggle("is-insp-collapsed", Boolean(state.desktopInspCollapsed));
    if (inspEl) inspEl.classList.toggle("is-mobile-open", Boolean(state.mobileInspOpen && (state.selectedCanon || state.boardNodes.length)));
    if (reopenBtn) {
      if (window.innerWidth < 1024) {
        reopenBtn.hidden = !(state.canvasFullscreen && !state.mobileInspOpen);
      } else {
        reopenBtn.hidden = !state.desktopInspCollapsed;
      }
    }
  }

  function setCanvasFullscreen(nextVal) {
    const enter = Boolean(nextVal);
    if (enter && !state.canvasFullscreen) {
      state.wasInspCollapsedBeforeFs = Boolean(state.desktopInspCollapsed);
      state.desktopInspCollapsed = true;
      state.mobileInspOpen = false;
    } else if (!enter && state.canvasFullscreen) {
      state.desktopInspCollapsed = Boolean(state.wasInspCollapsedBeforeFs);
      state.mobileInspOpen = false;
    }
    state.canvasFullscreen = enter;
    syncFullscreenHUD();
    syncInspectorVisibility();
    if (state.isOpen) {
      applyBoardZoom();
      if (state.mode === "pinboard") {
        if (window.innerWidth < 900 || window.innerHeight < 560) {
          fitBoardToViewport();
        } else {
          centerPinboardScroll();
        }
      }
    }
  }

  function resolvePopupUrlAttrs(root, baseUrl) {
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
          const resolved = new URL(trimmed, baseUrl).href;
          el.setAttribute(attr, resolved);
          if (attr === "href" && el.tagName === "A") {
            const u = new URL(resolved);
            const isImgFile = /\\.(jpe?g|png|gif|webp|svg|bmp|avif)(\\?.*)?$/i.test(u.pathname);
            if (u.origin === window.location.origin && !isImgFile && !u.pathname.includes("/_multimedia/")) {
              el.setAttribute("data-router-ignore", "true");
            }
          }
        } catch {}
      }
    }
  }

  function loadTwitterInPopup(container) {
    const tweets = container.querySelectorAll("blockquote.twitter-tweet");
    if (!tweets.length) return;
    const isDark = document.documentElement.getAttribute("saved-theme") === "dark";
    for (const t of tweets) {
      t.setAttribute("data-theme", isDark ? "dark" : "light");
    }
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

  function syncPopupActions() {
    const backBtn = document.getElementById("sp-board-popup-back");
    const focusBtn = document.getElementById("sp-board-popup-focus");
    const personalBtn = document.getElementById("sp-board-popup-personal");
    const openBtn = document.getElementById("sp-board-popup-open");
    const titleEl = document.getElementById("sp-board-popup-title");
    const catEl = document.getElementById("sp-board-popup-cat");

    const doc = state.popupCanon ? cachedByCanon?.[state.popupCanon] : null;
    if (backBtn) backBtn.hidden = state.popupHistory.length === 0;
    if (catEl) {
      catEl.textContent = doc
        ? (state.customMode && state.bridgeCanons.has(doc.canon) ? (doc.category + " · Trovato") : doc.category)
        : "Nota";
    }
    if (titleEl) {
      titleEl.textContent = doc ? doc.title : (titleEl.textContent || "Nota");
      titleEl.setAttribute("href", state.popupUrl || "#");
    }
    if (openBtn) {
      openBtn.setAttribute("href", state.popupUrl || "#");
    }
    if (focusBtn) {
      focusBtn.hidden = !doc;
      if (doc) {
        const isAlreadyBase = !state.customMode && state.focusCanon === doc.canon && !state.query;
        focusBtn.disabled = isAlreadyBase;
        focusBtn.textContent = isAlreadyBase ? "Base attuale" : "Imposta come Base";
      }
    }
    if (personalBtn) {
      const canSave = Boolean(doc && !isExcludedSlug(doc.canon));
      personalBtn.hidden = !canSave;
      if (canSave && doc) {
        const saved = isInCustomBoard(doc.canon);
        personalBtn.classList.toggle("is-saved", saved);
        personalBtn.textContent = saved ? "✓ Nella bacheca" : "+ Aggiungi alla bacheca";
      }
    }
  }

  async function openNotePopup(targetCanonOrHref, pushHistory, preserveHistory) {
    const popup = document.getElementById("sp-board-note-popup");
    const bodyEl = document.getElementById("sp-board-popup-body");
    const titleEl = document.getElementById("sp-board-popup-title");
    if (!popup || !bodyEl) return;

    let doc = null;
    let targetHref = "";
    const rawStr = String(targetCanonOrHref || "").trim();
    if (!rawStr) return;

    if (cachedByCanon?.[rawStr]) {
      doc = cachedByCanon[rawStr];
      targetHref = doc.href;
    } else {
      try {
        const u = new URL(rawStr, window.location.origin);
        const maybeCanon = canonSlug(u.pathname);
        if (cachedByCanon?.[maybeCanon]) {
          doc = cachedByCanon[maybeCanon];
        } else if (cachedDocs) {
          doc = cachedDocs.find((d) => canonSlug(d.href) === maybeCanon) || null;
        }
        targetHref = u.href.split("#")[0];
      } catch {
        return;
      }
    }
    if (!targetHref) return;
    const fullUrl = new URL(targetHref, window.location.origin).href.split("#")[0];

    if (pushHistory && state.popupOpen && state.popupUrl && state.popupUrl !== fullUrl) {
      state.popupHistory.push({ canon: state.popupCanon, url: state.popupUrl });
    } else if (!pushHistory && !preserveHistory) {
      state.popupHistory = [];
    }

    state.popupOpen = true;
    state.popupCanon = doc ? doc.canon : canonSlug(new URL(fullUrl).pathname);
    state.popupUrl = fullUrl;
    state.mobileInspOpen = false;
    const inspEl = document.getElementById("sp-board-inspector");
    if (inspEl) inspEl.classList.remove("is-mobile-open");

    if (titleEl && doc) titleEl.textContent = doc.title;
    syncPopupActions();
    popup.hidden = false;

    if (notePopupCache[fullUrl]) {
      bodyEl.innerHTML = notePopupCache[fullUrl];
      bodyEl.scrollTop = 0;
      const h1Txt = bodyEl.querySelector("h1.article-title")?.textContent?.trim();
      if (titleEl && h1Txt) titleEl.textContent = h1Txt;
      loadTwitterInPopup(bodyEl);
      return;
    }

    bodyEl.innerHTML = '<div class="sp-compare-loading">Caricamento nota...</div>';
    try {
      const res = await fetch(fullUrl, { credentials: "same-origin" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const html = await res.text();
      if (!state.popupOpen || state.popupUrl !== fullUrl) return;

      const parsed = new DOMParser().parseFromString(html, "text/html");
      const center = parsed.querySelector(".center");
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
        wrapper.appendChild(fetchedH1.cloneNode(true));
        if (titleEl) titleEl.textContent = (fetchedH1.textContent || doc?.title || "Nota").trim();
      }

      const props = center.querySelector(".page-header .properties, .page-header .note-properties");
      if (props) wrapper.appendChild(props.cloneNode(true));

      const banner = center.querySelector(".sp-char-banner");
      if (banner) wrapper.appendChild(banner.cloneNode(true));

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
      if (backlinks) wrapper.appendChild(backlinks.cloneNode(true));

      resolvePopupUrlAttrs(wrapper, fullUrl);
      notePopupCache[fullUrl] = wrapper.outerHTML;
      bodyEl.innerHTML = notePopupCache[fullUrl];
      bodyEl.scrollTop = 0;
      loadTwitterInPopup(bodyEl);
    } catch {
      if (!state.popupOpen || state.popupUrl !== fullUrl) return;
      bodyEl.innerHTML = '<div class="sp-compare-error">Impossibile caricare la nota in pop-up. <a href="' + escapeHtml(fullUrl) + '">Apri la nota direttamente</a></div>';
    }
  }

  function closeNotePopup() {
    const popup = document.getElementById("sp-board-note-popup");
    state.popupOpen = false;
    state.popupCanon = "";
    state.popupUrl = "";
    state.popupHistory = [];
    if (popup) popup.hidden = true;
  }

  function selectNode(canon, openMobileDrawer) {
    state.selectedCanon = canon;
    if (openMobileDrawer && window.innerWidth < 1024 && !state.canvasFullscreen) {
      state.mobileInspOpen = true;
    }
    renderBoard();
  }

  function handleCardTap(canon) {
    if (!canon) return;
    const now = Date.now();
    const isDouble = (lastCardTapCanon === canon && (now - lastCardTapTime) < 380);
    lastCardTapCanon = canon;
    lastCardTapTime = now;
    if (isDouble) {
      lastCardTapCanon = "";
      lastCardTapTime = 0;
      openNotePopup(canon, false);
      return;
    }
    selectNode(canon, !state.canvasFullscreen);
  }

  function closeQuartzSearchModal() {
    const sc = document.querySelector(".search > .search-container.active");
    if (!sc) return;
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    if (sc.classList.contains("active")) {
      sc.click();
    }
  }

  async function openBoard(opts) {
    const modal = document.getElementById("sp-board-modal");
    if (!modal) return;

    state.customMode = Boolean(opts?.customMode);
    state.wasCustomBeforeFocus = false;
    state.clearArmed = false;
    state.focusCanon = state.customMode ? "" : canonSlug(opts?.focusCanon || "");
    state.query = state.customMode ? "" : String(opts?.query || "").trim();
    state.seedCanons = state.customMode
      ? []
      : (Array.isArray(opts?.seedCanons) ? opts.seedCanons.map(canonSlug).filter(Boolean) : []);
    state.originSpec = {
      customMode: state.customMode,
      focusCanon: state.focusCanon,
      query: state.query,
      seedCanons: [...state.seedCanons]
    };
    state.selectedCanon = state.focusCanon || "";
    state.pinPositions = {};
    state.mobileInspOpen = false;
    state.canvasFullscreen = false;
    state.wasInspCollapsedBeforeFs = Boolean(state.desktopInspCollapsed);
    state.popupOpen = false;
    state.popupHistory = [];
    lastCardTapCanon = "";
    lastCardTapTime = 0;
    const popupEl = document.getElementById("sp-board-note-popup");
    if (popupEl) popupEl.hidden = true;
    syncFullscreenHUD();
    syncInspectorVisibility();
    state.zoom = (window.innerWidth < 680 || window.innerHeight < 560) ? 0.72 : (window.innerWidth < 1100 ? 0.85 : 1);

    const searchInput = document.getElementById("sp-board-search-input");
    if (searchInput) searchInput.value = state.query;

    state.isOpen = true;
    modal.hidden = false;
    document.documentElement.classList.add("sp-board-locked");

    const canvas = document.getElementById("sp-board-timeline-canvas");
    if (!cachedDocs && canvas) {
      canvas.innerHTML = '<div class="sp-board-empty-msg">Caricamento archivio e collegamenti in corso...</div>';
    }

    try {
      await ensureBoardData();
      if (state.isOpen) {
        renderBoard();
        framePinboardViewport();
      }
    } catch {
      if (canvas) {
        canvas.innerHTML = '<div class="sp-board-empty-msg">Impossibile caricare l&rsquo;indice della lavagna. Riprova tra un momento.</div>';
      }
    }
  }

  function closeBoard() {
    const modal = document.getElementById("sp-board-modal");
    closeNotePopup();
    if (state.canvasFullscreen) {
      state.desktopInspCollapsed = Boolean(state.wasInspCollapsedBeforeFs);
      state.canvasFullscreen = false;
    }
    syncFullscreenHUD();
    syncInspectorVisibility();
    state.isOpen = false;
    state.mobileInspOpen = false;
    lastCardTapCanon = "";
    if (modal) modal.hidden = true;
    document.documentElement.classList.remove("sp-board-locked");
  }

  function syncHeaderBoardButton() {
    const header = document.querySelector(".center > .page-header");
    if (!header) return;
    const canon = canonSlug(document.body?.dataset?.slug || "");
    const existingGroup = document.getElementById("sp-header-board-group");
    const savedList = loadCustomCanons();
    const isSaved = savedList.includes(canon);

    if (isExcludedSlug(canon)) {
      if (existingGroup) existingGroup.remove();
      header.classList.remove("has-lavagna-btn");
      return;
    }

    let group = existingGroup && header.contains(existingGroup) ? existingGroup : null;
    if (!group) {
      if (existingGroup) existingGroup.remove();
      group = document.createElement("div");
      group.id = "sp-header-board-group";
      group.className = "sp-header-board-group";
      header.appendChild(group);
    }

    let openBtn = document.getElementById("sp-header-lavagna-btn");
    if (!openBtn || !group.contains(openBtn)) {
      if (openBtn) openBtn.remove();
      openBtn = document.createElement("button");
      openBtn.type = "button";
      openBtn.id = "sp-header-lavagna-btn";
      openBtn.className = "sp-header-lavagna-btn";
      openBtn.title = "Visualizza questa nota e i suoi legami nella Bacheca Investigativa";
      openBtn.innerHTML = ICON_BOARD + "<span>Bacheca Investigativa</span>";
      group.appendChild(openBtn);
    }

    let addBtn = document.getElementById("sp-header-custom-board-btn");
    if (!addBtn || !group.contains(addBtn)) {
      if (addBtn) addBtn.remove();
      addBtn = document.createElement("button");
      addBtn.type = "button";
      addBtn.id = "sp-header-custom-board-btn";
      group.appendChild(addBtn);
    }
    addBtn.className = "sp-header-lavagna-btn sp-header-custom-add" + (isSaved ? " is-saved" : "");
    addBtn.title = isSaved
      ? "Rimuovi questa nota dalla tua Bacheca Personale"
      : "Aggiungi questa nota alla tua Bacheca Personale";
    addBtn.innerHTML = ICON_PIN + "<span>" + (isSaved ? "✓ Nella bacheca" : "+ Aggiungi alla bacheca") + "</span>";

    let myBtn = document.getElementById("sp-header-my-board-btn");
    if (savedList.length > 0) {
      if (!myBtn || !group.contains(myBtn)) {
        if (myBtn) myBtn.remove();
        myBtn = document.createElement("button");
        myBtn.type = "button";
        myBtn.id = "sp-header-my-board-btn";
        myBtn.className = "sp-header-lavagna-btn sp-header-my-board";
        group.appendChild(myBtn);
      }
      myBtn.title = "Apri la tua Bacheca Personale (" + savedList.length + ")";
      myBtn.innerHTML = "<span>Mia bacheca</span><span class='sp-header-my-count'>" + savedList.length + "</span>";
    } else if (myBtn) {
      myBtn.remove();
    }

    header.classList.add("has-lavagna-btn");
  }

  function syncSearchBoardHook() {
    const searchSpace = document.querySelector(".search > .search-container > .search-space");
    if (!searchSpace || searchSpace.dataset.spBoardBound === "1") return;
    searchSpace.dataset.spBoardBound = "1";

    const input = searchSpace.querySelector("input.search-bar");
    const layout = searchSpace.querySelector(".search-layout");
    if (!input || !layout) return;

    let bar = searchSpace.querySelector(".sp-search-board-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.className = "sp-search-board-bar";
      bar.hidden = true;
      bar.innerHTML =
        '<div class="sp-search-board-info">' +
          ICON_BOARD +
          '<span class="sp-search-board-copy"></span>' +
        '</div>' +
        '<button type="button" class="sp-search-board-btn">' +
          '<span>Apri in Bacheca</span>' +
          '<span class="sp-search-board-badge"></span>' +
        '</button>';
      searchSpace.insertBefore(bar, layout);
    }

    const copyEl = bar.querySelector(".sp-search-board-copy");
    const badgeEl = bar.querySelector(".sp-search-board-badge");
    const actionBtn = bar.querySelector(".sp-search-board-btn");

    const updateBar = () => {
      const q = input.value.trim();
      const cards = Array.from(layout.querySelectorAll(".results-container .result-card:not(.no-match)"));
      if (!q || cards.length === 0) {
        bar.hidden = true;
        return;
      }
      bar.hidden = false;
      if (copyEl) copyEl.textContent = 'Risultati per "' + q + '"';
      if (badgeEl) badgeEl.textContent = cards.length + (cards.length === 1 ? " prova" : " prove");
    };

    if (actionBtn) {
      actionBtn.addEventListener("click", () => {
        const q = input.value.trim();
        const seedCanons = Array.from(layout.querySelectorAll(".results-container .result-card:not(.no-match)"))
          .map((c) => c.id)
          .filter(Boolean);
        closeQuartzSearchModal();
        openBoard({ query: q, seedCanons });
      });
    }

    input.addEventListener("input", updateBar);
    const mo = new MutationObserver(updateBar);
    mo.observe(layout, { attributes: true, attributeFilter: ["class"], childList: true, subtree: true });
    updateBar();
  }

  function bindStageNavigation() {
    const scrollers = [
      document.getElementById("sp-board-timeline-canvas"),
      document.getElementById("sp-board-pinboard-scroll")
    ].filter(Boolean);

    for (const sc of scrollers) {
      if (sc.dataset.spZoomPanBound === "1") continue;
      sc.dataset.spZoomPanBound = "1";

      sc.addEventListener("wheel", (e) => {
        if (!state.isOpen) return;
        if (e.ctrlKey || Math.abs(e.deltaY) >= Math.abs(e.deltaX)) {
          e.preventDefault();
          const step = e.ctrlKey ? (e.deltaY < 0 ? 0.08 : -0.08) : (e.deltaY < 0 ? 0.12 : -0.12);
          setBoardZoom(state.zoom + step, e.clientX, e.clientY);
        }
      }, { passive: false });

      sc.addEventListener("pointerdown", (ev) => {
        if (!state.isOpen || ev.pointerType !== "mouse" || ev.button !== 0) return;
        if (ev.target && ev.target.closest(".sp-board-card, .sp-board-pin-wrap, button, a, input")) return;
        const startX = ev.clientX, startY = ev.clientY;
        const origL = sc.scrollLeft, origT = sc.scrollTop;
        sc.classList.add("is-panning");
        const onMove = (mEv) => {
          sc.scrollLeft = origL - (mEv.clientX - startX);
          sc.scrollTop = origT - (mEv.clientY - startY);
        };
        const onUp = () => {
          sc.classList.remove("is-panning");
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
        };
        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
      });

      let pinch = null;
      sc.addEventListener("touchstart", (e) => {
        if (e.touches.length === 2) {
          const [t1, t2] = [e.touches[0], e.touches[1]];
          const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
          pinch = { dist, zoom0: state.zoom };
        }
      }, { passive: true });

      sc.addEventListener("touchmove", (e) => {
        if (e.touches.length === 2 && pinch && pinch.dist > 10) {
          e.preventDefault();
          const [t1, t2] = [e.touches[0], e.touches[1]];
          const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
          const midX = (t1.clientX + t2.clientX) / 2;
          const midY = (t1.clientY + t2.clientY) / 2;
          setBoardZoom(pinch.zoom0 * (dist / pinch.dist), midX, midY);
        }
      }, { passive: false });

      sc.addEventListener("touchend", () => {
        if (pinch) pinch = null;
      }, { passive: true });
    }
  }

  function bindGlobalEvents() {
    bindStageNavigation();
    if (window.__spBoardEventsBound) return;
    window.__spBoardEventsBound = true;

    document.addEventListener("click", (e) => {
      if (!state.isOpen || !state.popupOpen) return;
      const target = e.target;
      if (!(target instanceof Element)) return;
      if (!target.closest("#sp-board-popup-body")) return;

      const calloutTitle = target.closest("#sp-board-popup-body .callout.is-collapsible > .callout-title");
      if (calloutTitle) {
        e.preventDefault();
        e.stopPropagation();
        const callout = calloutTitle.closest(".callout");
        if (callout) callout.classList.toggle("is-collapsed");
        return;
      }

      const popupLink = target.closest("#sp-board-popup-body a[href]");
      if (popupLink) {
        const href = popupLink.getAttribute("href");
        if (href && !href.startsWith("#")) {
          try {
            const url = new URL(href, window.location.origin);
            const isImgFile = /\\.(jpe?g|png|gif|webp|svg|bmp|avif)(\\?.*)?$/i.test(url.pathname);
            if (url.origin === window.location.origin && !isImgFile && !url.pathname.includes("/_multimedia/")) {
              e.preventDefault();
              e.stopPropagation();
              openNotePopup(url.href, true);
            }
          } catch {}
        }
      }
    }, true);

    document.addEventListener("click", (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;

      if (target.closest("#sp-header-lavagna-btn")) {
        const slug = document.body?.dataset?.slug || "";
        openBoard({ focusCanon: slug });
        return;
      }

      if (target.closest("#sp-header-custom-board-btn")) {
        const canon = canonSlug(document.body?.dataset?.slug || "");
        if (canon && !isExcludedSlug(canon)) {
          toggleCustomCanon(canon);
        }
        return;
      }

      if (target.closest("#sp-header-my-board-btn")) {
        openBoard({ customMode: true });
        return;
      }

      if (!state.isOpen) return;

      if (target.closest("#sp-board-close-btn") || target.closest("[data-board-close='1']")) {
        closeBoard();
        return;
      }

      if (target.closest("#sp-board-insp-close-mobile")) {
        state.mobileInspOpen = false;
        syncInspectorVisibility();
        return;
      }

      if (target.closest("#sp-board-insp-collapse")) {
        state.desktopInspCollapsed = true;
        syncInspectorVisibility();
        applyBoardZoom();
        return;
      }

      if (target.closest("#sp-board-insp-reopen")) {
        if (window.innerWidth < 1024) {
          state.mobileInspOpen = true;
          renderInspector(null);
          syncInspectorVisibility();
        } else {
          state.desktopInspCollapsed = false;
          syncInspectorVisibility();
          applyBoardZoom();
        }
        return;
      }

      if (target.closest("#sp-board-filter-photo")) {
        if (state.showPhotos && !state.showTextCards) {
          state.showTextCards = true;
        }
        state.showPhotos = !state.showPhotos;
        renderBoard();
        return;
      }

      if (target.closest("#sp-board-filter-text")) {
        if (state.showTextCards && !state.showPhotos) {
          state.showPhotos = true;
        }
        state.showTextCards = !state.showTextCards;
        renderBoard();
        return;
      }

      if (target.closest("#sp-board-filter-bridges")) {
        state.showBridges = !state.showBridges;
        state.pinPositions = {};
        renderBoard();
        framePinboardViewport();
        return;
      }

      if (target.closest("#sp-board-zoom-out")) {
        setBoardZoom(state.zoom - 0.15);
        return;
      }

      if (target.closest("#sp-board-zoom-in")) {
        setBoardZoom(state.zoom + 0.15);
        return;
      }

      if (target.closest("#sp-board-zoom-reset")) {
        setBoardZoom(1);
        return;
      }

      if (target.closest("#sp-board-zoom-fit")) {
        fitBoardToViewport();
        return;
      }

      if (target.closest("#sp-board-fullscreen-btn") || target.closest("#sp-board-zoom-fs")) {
        setCanvasFullscreen(!state.canvasFullscreen);
        return;
      }

      if (target.closest("#sp-board-fullscreen-exit")) {
        setCanvasFullscreen(false);
        return;
      }

      if (target.closest("#sp-board-popup-close") || target.closest("[data-board-popup-close='1']")) {
        closeNotePopup();
        return;
      }

      if (target.closest("#sp-board-popup-back")) {
        const prev = state.popupHistory.pop();
        if (prev) openNotePopup(prev.canon || prev.url, false, true);
        return;
      }

      if (target.closest("#sp-board-popup-focus")) {
        const doc = state.popupCanon ? cachedByCanon?.[state.popupCanon] : null;
        if (doc) {
          closeNotePopup();
          if (state.customMode) state.wasCustomBeforeFocus = true;
          state.customMode = false;
          state.focusCanon = doc.canon;
          state.query = "";
          state.seedCanons = [];
          state.pinPositions = {};
          const si = document.getElementById("sp-board-search-input");
          if (si) si.value = "";
          renderBoard();
        }
        return;
      }

      if (target.closest("#sp-board-popup-personal")) {
        const doc = state.popupCanon ? cachedByCanon?.[state.popupCanon] : null;
        if (doc) {
          const added = toggleCustomCanon(doc.canon);
          if (!added && state.customMode) {
            const pos = loadCustomPositions();
            delete pos[doc.canon];
            saveCustomPositions(pos);
            delete state.pinPositions[doc.canon];
          }
          renderBoard();
          syncPopupActions();
        }
        return;
      }

      if (target.closest("#sp-board-mode-timeline") || target.closest("#sp-board-fs-mode-timeline")) {
        state.mode = "timeline";
        renderBoard();
        return;
      }

      if (target.closest("#sp-board-mode-pinboard") || target.closest("#sp-board-fs-mode-pinboard")) {
        state.mode = "pinboard";
        state.pinPositions = {};
        renderBoard();
        framePinboardViewport();
        return;
      }

      if (target.closest("#sp-board-open-personal")) {
        state.customMode = true;
        state.wasCustomBeforeFocus = false;
        state.clearArmed = false;
        state.focusCanon = "";
        state.query = "";
        state.seedCanons = [];
        state.pinPositions = {};
        const si = document.getElementById("sp-board-search-input");
        if (si) si.value = "";
        renderBoard();
        framePinboardViewport();
        return;
      }

      if (target.closest("#sp-board-clear-personal")) {
        if (!state.clearArmed) {
          state.clearArmed = true;
          clearTimeout(clearConfirmTimer);
          clearConfirmTimer = setTimeout(() => {
            state.clearArmed = false;
            if (state.isOpen && state.customMode) renderBoard();
          }, 3200);
          renderBoard();
        } else {
          clearTimeout(clearConfirmTimer);
          state.clearArmed = false;
          saveCustomCanons([]);
          saveCustomPositions({});
          state.pinPositions = {};
          state.selectedCanon = "";
          renderBoard();
        }
        return;
      }

      if (target.closest("#sp-board-reset-layout")) {
        state.pinPositions = {};
        if (state.customMode) saveCustomPositions({});
        renderBoard();
        framePinboardViewport();
        return;
      }

      if (target.closest("#sp-board-back-origin")) {
        if (state.wasCustomBeforeFocus) {
          state.customMode = true;
          state.wasCustomBeforeFocus = false;
          state.focusCanon = "";
          state.query = "";
          state.seedCanons = [];
          state.pinPositions = {};
          const si = document.getElementById("sp-board-search-input");
          if (si) si.value = "";
          renderBoard();
        } else if (state.originSpec) {
          state.customMode = Boolean(state.originSpec.customMode);
          state.focusCanon = state.originSpec.focusCanon;
          state.query = state.originSpec.query;
          state.seedCanons = [...state.originSpec.seedCanons];
          state.selectedCanon = state.focusCanon;
          state.pinPositions = {};
          const si = document.getElementById("sp-board-search-input");
          if (si) si.value = state.query;
          renderBoard();
        }
        return;
      }

      const cardEl = target.closest(".sp-board-timeline [data-board-canon]");
      if (cardEl) {
        handleCardTap(cardEl.getAttribute("data-board-canon") || "");
        return;
      }

      const openPopupPage = target.closest("#sp-board-popup-open, #sp-board-popup-title");
      if (openPopupPage) {
        const href = openPopupPage.getAttribute("href");
        if (href && href !== "#") {
          e.preventDefault();
          closeBoard();
          if (typeof window.spaNavigate === "function") {
            window.spaNavigate(new URL(href, window.location.origin), false);
          } else {
            window.location.href = href;
          }
        }
        return;
      }

      const jumpEl = target.closest("[data-board-jump]");
      if (jumpEl) {
        selectNode(jumpEl.getAttribute("data-board-jump") || "", true);
        return;
      }

      if (target.closest("#sp-board-btn-focus")) {
        const doc = cachedByCanon?.[state.selectedCanon];
        if (doc) {
          if (state.customMode) state.wasCustomBeforeFocus = true;
          state.customMode = false;
          state.focusCanon = doc.canon;
          state.query = "";
          state.seedCanons = [];
          state.pinPositions = {};
          const si = document.getElementById("sp-board-search-input");
          if (si) si.value = "";
          renderBoard();
        }
        return;
      }

      if (target.closest("#sp-board-btn-personal-toggle")) {
        const doc = cachedByCanon?.[state.selectedCanon];
        if (doc) {
          const added = toggleCustomCanon(doc.canon);
          if (!added && state.customMode) {
            const pos = loadCustomPositions();
            delete pos[doc.canon];
            saveCustomPositions(pos);
            delete state.pinPositions[doc.canon];
          }
          renderBoard();
        }
        return;
      }

      if (target.closest("#sp-board-btn-compare")) {
        const doc = cachedByCanon?.[state.selectedCanon];
        if (doc) {
          const fullUrl = new URL(doc.href, window.location.origin).href.split("#")[0];
          try {
            sessionStorage.setItem("sp_compare_pin_v1", JSON.stringify({ url: fullUrl, title: doc.title }));
            sessionStorage.setItem("sp_compare_open_v1", "1");
          } catch {}
          closeBoard();
          document.dispatchEvent(new Event("render"));
        }
        return;
      }

      const openLink = target.closest("#sp-board-btn-open");
      if (openLink) {
        const href = openLink.getAttribute("href");
        if (href && href !== "#") {
          e.preventDefault();
          closeBoard();
          if (typeof window.spaNavigate === "function") {
            window.spaNavigate(new URL(href, window.location.origin), false);
          } else {
            window.location.href = href;
          }
        }
      }
    });

    document.addEventListener("input", (e) => {
      if (e.target && e.target.id === "sp-board-search-input") {
        state.customMode = false;
        state.wasCustomBeforeFocus = false;
        state.query = e.target.value;
        state.focusCanon = "";
        state.seedCanons = [];
        state.pinPositions = {};
        renderBoard();
      }
    });

    document.addEventListener("change", (e) => {
      if (e.target && e.target.id === "sp-board-chk-tags") {
        state.showTagThreads = Boolean(e.target.checked);
        renderBoard();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.isOpen) {
        if (document.querySelector(".sp-lightbox.active")) return;
        e.preventDefault();
        if (state.popupOpen) {
          closeNotePopup();
        } else if (state.canvasFullscreen) {
          setCanvasFullscreen(false);
        } else {
          closeBoard();
        }
      }
    });

    document.addEventListener("error", (e) => {
      const img = e.target;
      if (img instanceof HTMLImageElement && img.parentElement?.classList.contains("sp-board-card-photo")) {
        img.parentElement.classList.add("is-broken");
      }
    }, true);
  }

  function refreshHooks() {
    bindGlobalEvents();
    syncHeaderBoardButton();
    syncSearchBoardHook();
  }

  document.addEventListener("DOMContentLoaded", refreshHooks);
  document.addEventListener("nav", () => {
    if (state.isOpen) closeBoard();
    refreshHooks();
  });
  document.addEventListener("render", refreshHooks);

  if (document.readyState !== "loading") {
    refreshHooks();
  }
})();
`,
        }}
      />
    </>
  )
}
