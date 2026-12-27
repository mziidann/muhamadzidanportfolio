/**
 * ============================================================================
 * LOGIKA INTERAKTIF — PORTOFOLIO MUHAMAD RUSQI ZIDAN
 * ============================================================================
 * - 24 video YouTube terverifikasi otomatis diurutkan terbaru -> terlama (`sortDate`)
 * - Cover thumbnail YouTube otomatis (`maxresdefault.jpg` -> fallback `hqdefault.jpg`)
 * - Filter kategori pills + dropdown Client / Channel (kombinasi AND)
 * - Dukungan slot Vertical Reels (9:16) untuk Instagram Reels & TikTok
 * - Modal lightbox video (YouTube nocookie, TikTok v2, Instagram embed)
 * - Pengalih bahasa bilingual ID / EN dengan persistensi localStorage (default: ID)
 * ============================================================================
 */

(() => {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const STORAGE_KEY = "mrz_portfolio_lang";
  const INSTAGRAM_LOCAL_COVER = "./assets/covers/project-vertical-reels-instagram.jpg";

  /**
   * Sinkronisasi teks Hero bilingual (ID / EN) agar identik maknanya saat bahasa diganti
   */
  const HERO_COPY = {
    id: {
      portfolioTitle: "Portfolio Muhamad Rusqi Zidan",
      eyebrow:
        "Producer, Creative Director, Line Producer, Videographer, Video Editor, Production Assistant, Filmmaker",
      headlineBefore: "Visual yang dirancang untuk membangun ",
      headlineAccent: "kepercayaan audiens.",
      subtitle:
        "Produksi video dan konten komersial, konten YouTube, podcast, video musik, video editing, color grading, dan film pendek",
    },
    en: {
      portfolioTitle: "Portfolio Muhamad Rusqi Zidan",
      eyebrow:
        "Producer, Creative Director, Line Producer, Videographer, Video Editor, Production Assistant, Filmmaker",
      headlineBefore: "Visuals built to earn your ",
      headlineAccent: "audience's trust.",
      subtitle:
        "Commercial video and content production, YouTube content, podcasts, music video, video editing, color grading, and short films",
    },
  };

  /**
   * 30 KONTEN VERTIKAL (9:16) — INSTAGRAM REELS/POSTS & TIKTOK
   * Penamaan bersih tanpa kode slug/ID di dalam tanda kurung.
   * Struktur: `title`, `platform`, `orientation` ("vertical"), `role`, `url`, `thumbnail` (opsional).
   */
  const VERTICAL_WORKS = [
    {
      title: "Instagram Reel Project #01",
      autoTitle: true,
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      role: "Video Editor",
      url: "https://www.instagram.com/p/DC84hCiK6tj/",
      thumbnail: INSTAGRAM_LOCAL_COVER,
    },
    {
      title: "Instagram Reel Project #02",
      autoTitle: true,
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      role: "Video Editor",
      url: "https://www.instagram.com/p/DDeTv1HK7VT/",
      thumbnail: INSTAGRAM_LOCAL_COVER,
    },
    {
      title: "Instagram Reel Project #03",
      autoTitle: true,
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      role: "Video Editor",
      url: "https://www.instagram.com/p/DDXB9mzBzzz/",
      thumbnail: INSTAGRAM_LOCAL_COVER,
    },
    {
      title: "Prospace Official — Vertical Reel #01",
      autoTitle: true,
      platform: "tiktok",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace | Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      url: "https://www.tiktok.com/@prospace.official/video/7706488650691022100",
      thumbnail: "",
    },
    {
      title: "Prospace Official — Vertical Reel #02",
      autoTitle: true,
      platform: "tiktok",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace | Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      url: "https://www.tiktok.com/@prospace.official/video/7634503967778671892?is_from_webapp=1&sender_device=pc",
      thumbnail: "",
    },
    {
      title: "Prospace Official — Vertical Reel #03",
      autoTitle: true,
      platform: "tiktok",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace | Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      url: "https://www.tiktok.com/@prospace.official/video/7706108693833665813?is_from_webapp=1&sender_device=pc",
      thumbnail: "",
    },
    {
      title: "Instagram Reel Project #04",
      autoTitle: true,
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      role: "Videographer & Video Editor",
      url: "https://www.instagram.com/reels/DfhEYXxDSlX/",
      thumbnail: INSTAGRAM_LOCAL_COVER,
    },
    {
      title: "Silvia Starlead — Vertical Reel #01",
      autoTitle: true,
      platform: "tiktok",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "@silviastarlead.id",
      category: "Commercial",
      role: "Videographer & Video Editor",
      url: "https://www.tiktok.com/@silviastarlead.id/video/7648561039851752725?is_from_webapp=1&sender_device=pc",
      thumbnail: "",
    },
    {
      title: "Silvia Starlead — Vertical Reel #02",
      autoTitle: true,
      platform: "tiktok",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "@silviastarlead.id",
      category: "Commercial",
      role: "Videographer & Video Editor",
      url: "https://www.tiktok.com/@silviastarlead.id/video/7651082928297921812?is_from_webapp=1&sender_device=pc",
      thumbnail: "",
    },
    {
      title: "Instagram Reel Project #05",
      autoTitle: true,
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      role: "Videographer & Video Editor",
      url: "https://www.instagram.com/reels/DZMzffGhuyj/",
      thumbnail: INSTAGRAM_LOCAL_COVER,
    },
    {
      title: "TikTok Project #01",
      autoTitle: true,
      platform: "tiktok",
      orientation: "vertical",
      aspectRatio: "9:16",
      role: "Videographer & Video Editor",
      url: "https://vt.tiktok.com/ZSt8DVG5f/",
      thumbnail: "",
    },
    {
      title: "TikTok Project #02",
      autoTitle: true,
      platform: "tiktok",
      orientation: "vertical",
      aspectRatio: "9:16",
      role: "Videographer & Video Editor",
      url: "https://vt.tiktok.com/ZSt8Da32G/",
      thumbnail: "",
    },
    {
      title: "TikTok Project #03",
      autoTitle: true,
      platform: "tiktok",
      orientation: "vertical",
      aspectRatio: "9:16",
      role: "Videographer & Video Editor",
      url: "https://vt.tiktok.com/ZSt8DAkBH/",
      thumbnail: "",
    },
    {
      title: "TikTok Project #04",
      autoTitle: true,
      platform: "tiktok",
      orientation: "vertical",
      aspectRatio: "9:16",
      role: "Videographer & Video Editor",
      url: "https://vt.tiktok.com/ZSt8DgRCT/",
      thumbnail: "",
    },
    {
      title: "TikTok Project #05",
      autoTitle: true,
      platform: "tiktok",
      orientation: "vertical",
      aspectRatio: "9:16",
      role: "Videographer & Video Editor",
      url: "https://vt.tiktok.com/ZSt8UdwVm/",
      thumbnail: "",
    },
    {
      title: "TikTok Project #06",
      autoTitle: true,
      platform: "tiktok",
      orientation: "vertical",
      aspectRatio: "9:16",
      role: "Videographer & Video Editor",
      url: "https://vt.tiktok.com/ZSt8DsuKP/",
      thumbnail: "",
    },
    {
      title: "TikTok Project #07",
      autoTitle: true,
      platform: "tiktok",
      orientation: "vertical",
      aspectRatio: "9:16",
      role: "Videographer & Video Editor",
      url: "https://vt.tiktok.com/ZSt8DES7n/",
      thumbnail: "",
    },
    {
      title: "Instagram Reel Project #06",
      autoTitle: true,
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      role: "Creative Director, Videographer & Video Editor",
      url: "https://www.instagram.com/p/DOD2lTtklUN/",
      thumbnail: INSTAGRAM_LOCAL_COVER,
    },
    {
      title: "Instagram Reel Project #07",
      autoTitle: true,
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      role: "Creative Director, Videographer & Video Editor",
      url: "https://www.instagram.com/reel/DRKIZwoElbo/",
      thumbnail: INSTAGRAM_LOCAL_COVER,
    },
    {
      title: "Instagram Reel Project #08",
      autoTitle: true,
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      role: "Creative Director, Videographer & Video Editor",
      url: "https://www.instagram.com/reel/Dap5exNSOuk/",
      thumbnail: INSTAGRAM_LOCAL_COVER,
    },
    {
      title: "Instagram Reel Project #09",
      autoTitle: true,
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      role: "Creative Director, Videographer & Video Editor",
      url: "https://www.instagram.com/reel/DaVF75Ayq9k/",
      thumbnail: INSTAGRAM_LOCAL_COVER,
    },
    {
      title: "Instagram Reel Project #10",
      autoTitle: true,
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      role: "Creative Director, Videographer & Video Editor",
      url: "https://www.instagram.com/reel/DaXoME2SXpA/",
      thumbnail: INSTAGRAM_LOCAL_COVER,
    },
    {
      title: "Instagram Reel Project #11",
      autoTitle: true,
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      role: "Creative Director, Videographer & Video Editor",
      url: "https://www.instagram.com/reel/DaaPfCGygC4/",
      thumbnail: INSTAGRAM_LOCAL_COVER,
    },
    {
      title: "Instagram Reel Project #12",
      autoTitle: true,
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      role: "Creative Director, Videographer & Video Editor",
      url: "https://www.instagram.com/reel/DaFqw1ZTHxj/",
      thumbnail: INSTAGRAM_LOCAL_COVER,
    },
    {
      title: "Instagram Reel Project #13",
      autoTitle: true,
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      role: "Creative Director, Videographer & Video Editor",
      url: "https://www.instagram.com/reel/DYhHYhrSTxN/",
      thumbnail: INSTAGRAM_LOCAL_COVER,
    },
    {
      title: "Instagram Reel Project #14",
      autoTitle: true,
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      role: "Creative Director, Videographer & Video Editor",
      url: "https://www.instagram.com/reel/DXyKhK2SCTr/",
      thumbnail: INSTAGRAM_LOCAL_COVER,
    },
    {
      title: "Instagram Reel Project #15",
      autoTitle: true,
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      role: "Creative Director, Videographer & Video Editor",
      url: "https://www.instagram.com/reel/DXogRs5EgBX/",
      thumbnail: INSTAGRAM_LOCAL_COVER,
    },
    {
      title: "Instagram Reel Project #16",
      autoTitle: true,
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      role: "Creative Director, Videographer & Video Editor",
      url: "https://www.instagram.com/reel/DWOBEVikiWL/",
      thumbnail: INSTAGRAM_LOCAL_COVER,
    },
    {
      title: "Instagram Reel Project #17",
      autoTitle: true,
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      role: "Creative Director, Videographer & Video Editor",
      url: "https://www.instagram.com/reel/DVlDA4kkkzf/",
      thumbnail: INSTAGRAM_LOCAL_COVER,
    },
    {
      title: "Instagram Reel Project #18",
      autoTitle: true,
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      role: "Creative Director, Videographer & Video Editor",
      url: "https://www.instagram.com/reel/DVYuKL0ktNP/",
      thumbnail: INSTAGRAM_LOCAL_COVER,
    },
  ];

  // Sort strictly newest-to-oldest using sortDate (stable tie-breaking preserves array order)
  const sortedYoutubeVideos = [...(DATA.youtubeVideos || [])].sort((a, b) =>
    String(b.sortDate || "").localeCompare(String(a.sortDate || ""))
  );
  const combinedVerticalSource =
    VERTICAL_WORKS.length > 0 ? VERTICAL_WORKS : DATA.verticalReels || [];
  const sortedVerticalReels = [...combinedVerticalSource].sort((a, b) =>
    String(b.sortDate || "").localeCompare(String(a.sortDate || ""))
  );
  const tiktokOEmbedCache = new Map();
  let tiktokReprocessTimer = null;
  const activeTikTokWatchdogs = new Set();
  let verticalRenderToken = 0;

  function clearTikTokTimers() {
    clearTimeout(tiktokReprocessTimer);
    tiktokReprocessTimer = null;
    activeTikTokWatchdogs.forEach((timerId) => clearTimeout(timerId));
    activeTikTokWatchdogs.clear();
    const oldDynamic = document.getElementById("tiktokEmbedDynamic");
    if (oldDynamic) oldDynamic.remove();
  }

  // State
  let currentLang = readSavedLang();
  let activeCategory = "All";
  let activeChannel = "All Channels";
  let openItem = null; // { item, isVertical }
  let lastFocusedEl = null;
  let toastTimer = null;

  // Cached DOM references
  const els = {
    siteHeader: document.getElementById("siteHeader"),
    menuToggle: document.getElementById("menuToggle"),
    mobileDrawer: document.getElementById("mobileDrawer"),
    brandWordmark: document.getElementById("brandWordmark"),
    metaDesc: document.querySelector('meta[name="description"]'),

    // Hero
    heroBackdropImg: document.getElementById("heroBackdropImg"),
    heroPreviewImg: document.getElementById("heroPreviewImg"),
    heroPortfolioTitle: document.getElementById("heroPortfolioTitle"),
    heroEyebrow: document.getElementById("heroEyebrow"),
    heroHeadlineBefore: document.getElementById("heroHeadlineBefore"),
    heroHeadlineAccent: document.getElementById("heroHeadlineAccent"),
    heroSubtitle: document.getElementById("heroSubtitle"),
    heroWatchBtn: document.getElementById("heroWatchBtn"),
    heroShowreelLink: document.getElementById("heroShowreelLink"),
    heroPreviewCard: document.getElementById("heroPreviewCard"),

    // Services
    servicesGrid: document.getElementById("servicesGrid"),
    servicesClosingLine: document.getElementById("servicesClosingLine"),

    // Work
    resultCount: document.getElementById("resultCount"),
    filterBar: document.getElementById("filterBar"),
    channelFilter: document.getElementById("channelFilter"),
    landscapeGroup: document.getElementById("landscapeGroup"),
    landscapeGrid: document.getElementById("landscapeGrid"),
    landscapeCount: document.getElementById("landscapeCount"),
    verticalGroup: document.getElementById("verticalGroup"),
    verticalGrid: document.getElementById("verticalGrid"),
    verticalCount: document.getElementById("verticalCount"),
    verticalEmptySlot: document.getElementById("verticalEmptySlot"),
    verticalEmptyBody: document.getElementById("verticalEmptyBody"),
    emptyState: document.getElementById("emptyState"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),

    // About
    portraitFrame: document.getElementById("portraitFrame"),
    portraitImg: document.getElementById("portraitImg"),
    aboutBody: document.getElementById("aboutBody"),
    aboutFacts: document.getElementById("aboutFacts"),

    // Contact & Footer
    contactDescription: document.getElementById("contactDescription"),
    contactShowreelBtn: document.getElementById("contactShowreelBtn"),
    copyEmailBtn: document.getElementById("copyEmailBtn"),
    contactSocials: document.getElementById("contactSocials"),
    footerCopy: document.getElementById("footerCopy"),

    // Modal
    projectModal: document.getElementById("projectModal"),
    modalBadge: document.getElementById("modalBadge"),
    modalCloseBtn: document.getElementById("modalCloseBtn"),
    modalMedia: document.getElementById("modalMedia"),
    modalTitle: document.getElementById("modalTitle"),
    modalMeta: document.getElementById("modalMeta"),
    modalActions: document.getElementById("modalActions"),

    // Toast
    toast: document.getElementById("toast"),
  };

  /* --------------------------------------------------------------------------
     HELPERS
     -------------------------------------------------------------------------- */

  function readSavedLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "id") return saved;
    } catch {
      // Ignore storage access errors
    }
    return DATA.defaultLang || "id";
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  }

  function t() {
    return DATA.i18n[currentLang];
  }

  function getNested(obj, path) {
    return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatCount(num) {
    return String(num).padStart(2, "0");
  }

  function ytMaxRes(videoId) {
    return `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/maxresdefault.jpg`;
  }

  function ytHqDefault(videoId) {
    return `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`;
  }

  function attachYouTubeFallback(img, fallbackUrl) {
    if (!img || !fallbackUrl) return;
    let swapped = img.src === fallbackUrl;
    const swap = () => {
      if (swapped) return;
      swapped = true;
      img.src = fallbackUrl;
    };
    img.addEventListener("error", swap);
    img.addEventListener("load", () => {
      // YouTube returns a 120x90 gray placeholder when maxresdefault does not exist
      if (img.naturalWidth > 0 && img.naturalWidth <= 120) {
        swap();
      }
    });
    if (img.complete && img.naturalWidth <= 120) {
      swap();
    }
  }

  function resolveReelPlatform(reel) {
    const raw = String(reel.platform || "").toLowerCase();
    if (raw === "instagram" || raw === "tiktok") return raw;
    return String(reel.url || "").toLowerCase().includes("instagram.com")
      ? "instagram"
      : "tiktok";
  }

  function resolveReelId(reel, platform) {
    if (reel.id) return String(reel.id);
    const url = String(reel.url || "");
    if (platform === "tiktok") {
      const match = url.match(/\/video\/(\d+)/);
      return match ? match[1] : "";
    }
    const match = url.match(/\/(?:reel|reels|p)\/([A-Za-z0-9_-]+)/);
    return match ? match[1] : "";
  }

  function normalizeInstagramPermalink(url) {
    const raw = String(url || "").split("?")[0];
    const match = raw.match(/instagram\.com\/(p|reel|reels)\/([A-Za-z0-9_-]+)/i);
    if (!match) return raw;
    const type = match[1].toLowerCase() === "p" ? "p" : "reel";
    return `https://www.instagram.com/${type}/${match[2]}/`;
  }

  function stripUrlQuery(url) {
    return String(url || "").split("?")[0];
  }

  function buildInstagramBlockquote(reel, title) {
    const permalink = normalizeInstagramPermalink(reel.url);
    const btnLabel = t().work.openInstagram;
    return `
      <blockquote
        class="instagram-media"
        data-instgrm-permalink="${escapeHtml(permalink)}"
        data-instgrm-version="14"
        style="width: 100%; max-width: 100%; margin: 0; background: transparent;"
      >
        <div class="vertical-embed-fallback">
          <strong>${escapeHtml(title)}</strong>
          <a
            class="vertical-embed-fallback-link"
            href="${escapeHtml(reel.url)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${escapeHtml(btnLabel)}
          </a>
        </div>
      </blockquote>
    `;
  }

  function isShortTikTokUrl(url) {
    return /^https?:\/\/(?:vm|vt)\.tiktok\.com\//i.test(String(url || ""));
  }

  function buildTikTokFallbackHtml(reel, title) {
    const btnLabel = t().work.openTikTok;
    const hasThumb = Boolean(reel.thumbnail);
    return `
      ${hasThumb ? `<img class="vertical-embed-cover" src="${escapeHtml(reel.thumbnail)}" alt="" loading="lazy" decoding="async" />` : ""}
      <div class="vertical-embed-fallback">
        <span class="vertical-embed-fallback-icon" aria-hidden="true">${playIconSvg(18)}</span>
        <strong>${escapeHtml(title)}</strong>
        <span class="vertical-role-badge">${escapeHtml(reel.role)}</span>
        <a
          class="vertical-embed-fallback-link"
          href="${escapeHtml(reel.url)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>${escapeHtml(btnLabel)}</span>
          ${externalIconSvg(13)}
        </a>
      </div>
    `;
  }

  function renderTikTokFallback(frameEl, reel) {
    if (!frameEl || frameEl.dataset.fallbackApplied === "true") return;
    frameEl.dataset.fallbackApplied = "true";
    frameEl.innerHTML = buildTikTokFallbackHtml(reel, reel.title);
  }

  function buildTikTokBlockquote(reel, title, resolvedVideoId) {
    const videoId = resolvedVideoId || resolveReelId(reel, "tiktok");
    const citeUrl = stripUrlQuery(reel.url);
    const btnLabel = t().work.openTikTok;
    return `
      <blockquote
        class="tiktok-embed"
        cite="${escapeHtml(citeUrl)}"
        ${videoId ? `data-video-id="${escapeHtml(videoId)}"` : ""}
        style="width: 100%; max-width: 100%; margin: 0;"
      >
        <section class="vertical-embed-fallback">
          <span class="vertical-embed-fallback-icon" aria-hidden="true">${playIconSvg(18)}</span>
          <strong>${escapeHtml(title)}</strong>
          <a
            class="vertical-embed-fallback-link"
            href="${escapeHtml(reel.url)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>${escapeHtml(btnLabel)}</span>
            ${externalIconSvg(13)}
          </a>
        </section>
      </blockquote>
    `;
  }

  function processInstagramEmbeds() {
    if (
      window.instgrm &&
      window.instgrm.Embeds &&
      typeof window.instgrm.Embeds.process === "function"
    ) {
      try {
        window.instgrm.Embeds.process();
      } catch {
        // Ignore third-party embed processing errors
      }
    }
  }

  function processTikTokEmbeds(root = document) {
    if (!root) return;
    const pending = Array.from(root.querySelectorAll("blockquote.tiktok-embed")).filter(
      (node) =>
        node.getAttribute("data-tiktok-rendered") !== "true" &&
        !node.querySelector("iframe")
    );
    if (!pending.length) return;

    if (
      window.tiktokEmbed &&
      window.tiktokEmbed.lib &&
      typeof window.tiktokEmbed.lib.render === "function"
    ) {
      try {
        pending.forEach((node) => node.setAttribute("data-tiktok-rendered", "true"));
        window.tiktokEmbed.lib.render(pending);
        return;
      } catch {
        pending.forEach((node) => node.removeAttribute("data-tiktok-rendered"));
      }
    }

    // Prevent TikTok embed.js from re-scanning already rendered cards
    document.querySelectorAll("blockquote.tiktok-embed[data-tiktok-rendered='true']").forEach((doneNode) => {
      if (doneNode.querySelector("iframe")) {
        doneNode.classList.remove("tiktok-embed");
        doneNode.classList.add("tiktok-embed-mounted");
      }
    });

    clearTimeout(tiktokReprocessTimer);
    tiktokReprocessTimer = setTimeout(() => {
      const stillPending = Array.from(document.querySelectorAll("blockquote.tiktok-embed")).filter(
        (node) =>
          node.getAttribute("data-tiktok-rendered") !== "true" &&
          !node.querySelector("iframe")
      );
      if (!stillPending.length) return;
      stillPending.forEach((node) => node.setAttribute("data-tiktok-rendered", "true"));

      const oldDynamic = document.getElementById("tiktokEmbedDynamic");
      if (oldDynamic) oldDynamic.remove();
      const s = document.createElement("script");
      s.id = "tiktokEmbedDynamic";
      s.async = true;
      s.src = "https://www.tiktok.com/embed.js";
      document.body.appendChild(s);
    }, 120);
  }

  async function fetchTikTokOEmbed(url) {
    if (!url) return null;
    if (tiktokOEmbedCache.has(url)) {
      return tiktokOEmbedCache.get(url);
    }

    const request = (async () => {
      try {
        const endpoint = `https://www.tiktok.com/oembed?url=${encodeURIComponent(url)}`;
        const response = await fetch(endpoint, { mode: "cors" });
        if (!response.ok) {
          return { unavailable: response.status === 400 || response.status === 404 };
        }
        const payload = await response.json();
        const htmlMatch = String(payload.html || "").match(/data-video-id="(\d+)"/);
        return {
          unavailable: false,
          title: payload.title || "",
          authorName: payload.author_name || "",
          thumbnailUrl: payload.thumbnail_url || "",
          videoId: htmlMatch ? htmlMatch[1] : "",
        };
      } catch {
        // Safe fallback on CORS/network block
        return null;
      }
    })();

    tiktokOEmbedCache.set(url, request);
    return request;
  }

  function hydrateTikTokCard(reel, cardEl, renderToken) {
    if (!reel || !cardEl || resolveReelPlatform(reel) !== "tiktok") return;
    const frame = cardEl.querySelector(".vertical-embed-frame");
    if (!frame) return;

    const isShort = isShortTikTokUrl(reel.url);

    // Watchdog: if TikTok embed fails to mount an iframe within 6s, replace black/empty state with dark 9:16 card
    if (!isShort) {
      const watchdogId = setTimeout(() => {
        activeTikTokWatchdogs.delete(watchdogId);
        if (renderToken !== verticalRenderToken || !cardEl.isConnected || frame.dataset.fallbackApplied === "true") {
          return;
        }
        if (!frame.querySelector("iframe")) {
          renderTikTokFallback(frame, reel);
        }
      }, 6000);
      activeTikTokWatchdogs.add(watchdogId);
    }

    fetchTikTokOEmbed(reel.url).then((meta) => {
      if (!meta || renderToken !== verticalRenderToken || !cardEl.isConnected) return;

      if (meta.unavailable) {
        renderTikTokFallback(frame, reel);
        return;
      }

      if (meta.title && reel.autoTitle) {
        const cleanTitle = meta.title.trim();
        if (cleanTitle) {
          reel.title = cleanTitle;
          const titleEl = cardEl.querySelector(".vertical-card-title");
          if (titleEl) titleEl.textContent = cleanTitle;
          const fbTitle = frame.querySelector(".vertical-embed-fallback strong");
          if (fbTitle) fbTitle.textContent = cleanTitle;
        }
      }

      if (meta.thumbnailUrl && !reel.thumbnail) {
        reel.thumbnail = meta.thumbnailUrl;
        if (!frame.querySelector(".vertical-embed-cover")) {
          const cover = document.createElement("img");
          cover.className = "vertical-embed-cover";
          cover.src = meta.thumbnailUrl;
          cover.alt = "";
          cover.loading = "lazy";
          cover.decoding = "async";
          frame.prepend(cover);
        }
      }
    });
  }

  function playIconSvg(size = 18) {
    return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="currentColor" aria-hidden="true"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.6-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z"/></svg>`;
  }

  function externalIconSvg(size = 14) {
    return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.85" aria-hidden="true"><path d="M14 4h6v6M10 14 20 4M20 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }

  function emailIconSvg(size = 15) {
    return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }

  /* --------------------------------------------------------------------------
     STATIC TRANSLATIONS & SECTIONS
     -------------------------------------------------------------------------- */

  function updateStaticTranslations() {
    const dict = t();

    document.documentElement.lang = currentLang;
    document.title = dict.pageTitle;
    if (els.metaDesc) {
      els.metaDesc.setAttribute("content", dict.metaDescription);
    }

    els.brandWordmark.textContent = DATA.brand.wordmark;

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const value = getNested(dict, node.dataset.i18n);
      if (typeof value === "string") {
        node.textContent = value;
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
      const value = getNested(dict, node.dataset.i18nAria);
      if (typeof value === "string") {
        node.setAttribute("aria-label", value);
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const isMenuOpen = els.menuToggle.getAttribute("aria-expanded") === "true";
    els.menuToggle.setAttribute("aria-label", isMenuOpen ? dict.nav.menuClose : dict.nav.menuOpen);

    // Hero (synced ID / EN copy)
    const heroCopy = HERO_COPY[currentLang] || dict.hero;
    if (els.heroPortfolioTitle) {
      els.heroPortfolioTitle.textContent = heroCopy.portfolioTitle;
    }
    els.heroEyebrow.textContent = heroCopy.eyebrow;
    els.heroHeadlineBefore.textContent = heroCopy.headlineBefore;
    els.heroHeadlineAccent.textContent = heroCopy.headlineAccent;
    els.heroSubtitle.textContent = heroCopy.subtitle;
    els.heroShowreelLink.href = DATA.contact.showreelUrl;
    els.heroPreviewCard.setAttribute("aria-label", `${dict.hero.primaryCta}: Red Valley - Marah`);

    // Work empty slot copy
    els.verticalEmptyBody.textContent = dict.work.verticalEmptyBody;

    // Services closing
    els.servicesClosingLine.textContent = dict.services.closingLine;

    // About
    els.aboutBody.textContent = dict.about.body;

    // Contact & Footer
    els.contactDescription.textContent = dict.contact.description;
    els.contactShowreelBtn.href = DATA.contact.showreelUrl;
    els.copyEmailBtn.setAttribute("aria-label", dict.contact.copyEmail);
    els.modalCloseBtn.setAttribute("aria-label", dict.modal.close);
    els.footerCopy.textContent = dict.footer.copyright;
  }

  function renderServices() {
    const items = t().services.items;
    els.servicesGrid.innerHTML = items
      .map(
        (item) => `
        <article class="service-card reveal is-visible">
          <span class="service-number">${escapeHtml(item.number)}</span>
          <h3 class="service-title">${escapeHtml(item.title)}</h3>
          <p class="service-body">${escapeHtml(item.body)}</p>
        </article>
      `
      )
      .join("");
  }

  function renderAboutFacts() {
    els.aboutFacts.innerHTML = t()
      .about.facts.map(
        (fact) => `
        <div class="about-fact">
          <dt>${escapeHtml(fact.label)}</dt>
          <dd>${escapeHtml(fact.value)}</dd>
        </div>
      `
      )
      .join("");
  }

  function renderSocials() {
    els.contactSocials.innerHTML = DATA.contact.socials
      .map(
        (social) => `
        <li>
          <a class="social-link" href="${escapeHtml(social.url)}" target="_blank" rel="noopener noreferrer">
            <span class="social-link-label">${escapeHtml(social.label)}</span>
            <span class="social-link-handle">${escapeHtml(social.handle)}</span>
            ${externalIconSvg(13)}
          </a>
        </li>
      `
      )
      .join("");
  }

  /* --------------------------------------------------------------------------
     FILTERS (CATEGORY PILLS + CHANNEL DROPDOWN)
     -------------------------------------------------------------------------- */

  function renderCategoryFilters() {
    els.filterBar.innerHTML = DATA.categories
      .map((cat) => {
        const label = currentLang === "en" ? cat.labelEN : cat.labelID;
        const active = cat.key === activeCategory;
        return `
          <button
            type="button"
            class="filter-btn ${active ? "is-active" : ""}"
            role="tab"
            aria-selected="${active}"
            data-category="${escapeHtml(cat.key)}"
          >
            ${escapeHtml(label)}
          </button>
        `;
      })
      .join("");

    els.filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.dataset.category;
        if (next === activeCategory) return;
        activeCategory = next;
        renderCategoryFilters();
        renderWorks();
      });
    });
  }

  function renderChannelDropdown() {
    const allLabel = t().work.channelAllLabel;
    const channelList = [...DATA.channels];
    sortedVerticalReels.forEach((reel) => {
      if (reel.channelName && !channelList.includes(reel.channelName)) {
        channelList.push(reel.channelName);
      }
    });
    els.channelFilter.innerHTML = channelList
      .map((channel) => {
        const display = channel === "All Channels" ? allLabel : channel;
        const selected = channel === activeChannel ? "selected" : "";
        return `<option value="${escapeHtml(channel)}" ${selected}>${escapeHtml(display)}</option>`;
      })
      .join("");
  }

  function matchesFilters(item) {
    const categoryOk =
      activeCategory === "All" ||
      activeCategory === "Vertical Reels" ||
      item.category === activeCategory;
    const channelOk =
      activeChannel === "All Channels" || item.channelName === activeChannel;
    return categoryOk && channelOk;
  }

  /* --------------------------------------------------------------------------
     WORK CARDS RENDERING
     -------------------------------------------------------------------------- */

  function renderYouTubeCard(video, index) {
    const isCheckRole = video.role === "CHECK_ROLE";
    const roleClass = isCheckRole ? "card-role is-check" : "card-role";
    const roleTitle = isCheckRole ? ` title="${escapeHtml(t().work.roleCheckHint)}"` : "";

    return `
      <button
        type="button"
        class="project-card"
        style="animation-delay: ${Math.min(index, 12) * 32}ms"
        data-yt-id="${escapeHtml(video.id)}"
        aria-label="${escapeHtml(video.title)} — ${escapeHtml(video.channelName)} (${escapeHtml(video.duration)})"
      >
        <div class="card-media-16x9">
          <img
            src="${escapeHtml(ytMaxRes(video.id))}"
            alt="${escapeHtml(video.title)}"
            loading="lazy"
            decoding="async"
            data-fallback="${escapeHtml(ytHqDefault(video.id))}"
            onerror="if(this.dataset.fallback&&this.src!==this.dataset.fallback){this.src=this.dataset.fallback;}"
          />
          <div class="card-media-scrim" aria-hidden="true"></div>
          <span class="card-pill">${escapeHtml(video.category)}</span>
          <span class="card-play-badge" aria-hidden="true">${playIconSvg(18)}</span>
          <span class="card-duration">${escapeHtml(video.duration)}</span>
        </div>

        <div class="card-body">
          <div class="card-meta-top">
            <span class="card-channel">${escapeHtml(video.channelName)}</span>
            <span class="card-date">${escapeHtml(video.displayDate)}</span>
          </div>
          <h3 class="card-title">${escapeHtml(video.title)}</h3>
          <div class="card-footer">
            <span class="${roleClass}"${roleTitle}>${escapeHtml(video.role)}</span>
            <span class="card-arrow" aria-hidden="true">${externalIconSvg(14)}</span>
          </div>
        </div>
      </button>
    `;
  }

  function renderVerticalCard(reel, index) {
    const dict = t();
    const platform = resolveReelPlatform(reel);
    const isInstagram = platform === "instagram";

    if (isInstagram) {
      const coverSrc = reel.thumbnail || INSTAGRAM_LOCAL_COVER;
      return `
        <article
          class="vertical-work-card is-instagram-card"
          style="animation-delay: ${Math.min(index, 9) * 24}ms"
          data-reel-index="${index}"
        >
          <button
            type="button"
            class="vertical-ig-trigger"
            data-open-vertical-modal="${index}"
            aria-label="${escapeHtml(reel.title)} — ${escapeHtml(reel.role)}"
          >
            <img
              class="vertical-ig-cover"
              src="${escapeHtml(coverSrc)}"
              alt="${escapeHtml(reel.title)}"
              loading="lazy"
              decoding="async"
            />
            <div class="vertical-ig-scrim" aria-hidden="true"></div>
            <span class="vertical-ig-play" aria-hidden="true">${playIconSvg(20)}</span>
            <div class="vertical-ig-overlay">
              <div class="vertical-card-top">
                <span class="platform-chip">
                  <span class="platform-dot" aria-hidden="true"></span>
                  Instagram
                </span>
                <span class="vertical-ratio-badge">9:16</span>
              </div>
              <div class="vertical-ig-bottom">
                <h3 class="vertical-card-title">${escapeHtml(reel.title)}</h3>
                <span class="vertical-role-badge">${escapeHtml(reel.role)}</span>
              </div>
            </div>
          </button>
        </article>
      `;
    }

    const useFallbackOnly = isShortTikTokUrl(reel.url) || !resolveReelId(reel, "tiktok");
    const mediaSlotHtml = useFallbackOnly
      ? buildTikTokFallbackHtml(reel, reel.title)
      : `
          ${reel.thumbnail ? `<img class="vertical-embed-cover" src="${escapeHtml(reel.thumbnail)}" alt="" loading="lazy" decoding="async" />` : ""}
          ${buildTikTokBlockquote(reel, reel.title)}
        `;

    return `
      <article
        class="vertical-work-card is-tiktok-card"
        style="animation-delay: ${Math.min(index, 9) * 24}ms"
        data-reel-index="${index}"
      >
        <div class="vertical-embed-frame" ${useFallbackOnly ? 'data-fallback-applied="true"' : ""}>
          ${mediaSlotHtml}
        </div>

        <div class="vertical-card-footer">
          <div class="vertical-card-top">
            <span class="platform-chip">
              <span class="platform-dot" aria-hidden="true"></span>
              TikTok
            </span>
            <span class="vertical-ratio-badge">9:16</span>
          </div>

          <h3 class="vertical-card-title">${escapeHtml(reel.title)}</h3>
          <span class="vertical-role-badge">${escapeHtml(reel.role)}</span>

          <div class="vertical-card-actions">
            <a
              class="vertical-external-btn"
              href="${escapeHtml(reel.url)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>${escapeHtml(dict.work.openTikTok)}</span>
              ${externalIconSvg(13)}
            </a>
            <button
              type="button"
              class="vertical-modal-btn"
              data-open-vertical-modal="${index}"
              aria-label="${escapeHtml(dict.work.expandEmbed)}: ${escapeHtml(reel.title)}"
            >
              ${escapeHtml(dict.work.expandEmbed)}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function mountVerticalCards(filteredVertical) {
    // Clear pending TikTok embed timers & grid container cleanly before re-rendering
    clearTikTokTimers();
    const currentToken = ++verticalRenderToken;
    els.verticalGrid.innerHTML = "";
    els.verticalGrid.innerHTML = filteredVertical.map(renderVerticalCard).join("");

    els.verticalGrid.querySelectorAll("[data-open-vertical-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.openVerticalModal);
        if (filteredVertical[idx]) openModal(filteredVertical[idx], true, btn);
      });
    });

    els.verticalGrid.querySelectorAll(".vertical-work-card.is-tiktok-card").forEach((cardEl) => {
      const idx = Number(cardEl.dataset.reelIndex);
      const reel = filteredVertical[idx];
      if (reel) hydrateTikTokCard(reel, cardEl, currentToken);
    });

    // Only process TikTok embeds in the grid (Instagram embeds are modal-only)
    processTikTokEmbeds(els.verticalGrid);
  }

  function renderWorks() {
    const dict = t();
    const isVerticalOnlyTab = activeCategory === "Vertical Reels";

    const filteredLandscape = isVerticalOnlyTab
      ? []
      : sortedYoutubeVideos.filter(matchesFilters);

    const filteredVertical = sortedVerticalReels.filter(matchesFilters);

    // Update dynamic result count
    if (isVerticalOnlyTab) {
      els.resultCount.textContent = `${dict.work.showingPrefix} ${filteredVertical.length} ${dict.work.showingMid} ${sortedVerticalReels.length} ${dict.work.showingReelsSuffix}`;
    } else if (activeCategory === "All" && filteredVertical.length > 0) {
      els.resultCount.textContent = `${dict.work.showingPrefix} ${filteredLandscape.length} ${dict.work.showingSuffix} · ${filteredVertical.length} ${dict.work.showingReelsSuffix}`;
    } else {
      els.resultCount.textContent = `${dict.work.showingPrefix} ${filteredLandscape.length} ${dict.work.showingMid} ${sortedYoutubeVideos.length} ${dict.work.showingSuffix}`;
    }

    // Landscape 16:9 section
    if (filteredLandscape.length > 0) {
      els.landscapeGroup.hidden = false;
      els.landscapeCount.textContent = formatCount(filteredLandscape.length);
      els.landscapeGrid.innerHTML = filteredLandscape.map(renderYouTubeCard).join("");
      els.landscapeGrid.querySelectorAll("img[data-fallback]").forEach((img) => {
        attachYouTubeFallback(img, img.dataset.fallback);
      });
      els.landscapeGrid.querySelectorAll("[data-yt-id]").forEach((card) => {
        card.addEventListener("click", () => {
          const found = sortedYoutubeVideos.find((v) => v.id === card.dataset.ytId);
          if (found) openModal(found, false, card);
        });
      });
    } else {
      els.landscapeGroup.hidden = true;
      els.landscapeGrid.innerHTML = "";
    }

    // Vertical 9:16 section
    if (isVerticalOnlyTab) {
      els.verticalGroup.hidden = false;
      els.verticalCount.textContent = formatCount(filteredVertical.length);
      if (filteredVertical.length > 0) {
        els.verticalEmptySlot.hidden = true;
        mountVerticalCards(filteredVertical);
      } else {
        clearTikTokTimers();
        verticalRenderToken += 1;
        els.verticalGrid.innerHTML = "";
        els.verticalEmptySlot.hidden = false;
      }
      els.emptyState.hidden = true;
      return;
    }

    // Under non-vertical tabs, show 9:16 section when matching vertical works exist
    if (filteredVertical.length > 0) {
      els.verticalGroup.hidden = false;
      els.verticalEmptySlot.hidden = true;
      els.verticalCount.textContent = formatCount(filteredVertical.length);
      mountVerticalCards(filteredVertical);
    } else {
      clearTikTokTimers();
      verticalRenderToken += 1;
      els.verticalGroup.hidden = true;
      els.verticalEmptySlot.hidden = true;
      els.verticalGrid.innerHTML = "";
    }

    // Empty state for 0 matches in landscape + vertical
    els.emptyState.hidden = filteredLandscape.length > 0 || filteredVertical.length > 0;
  }

  /* --------------------------------------------------------------------------
     LIGHTBOX MODAL
     -------------------------------------------------------------------------- */

  function clearModalMedia() {
    els.modalMedia.querySelectorAll("iframe").forEach((iframe) => {
      iframe.setAttribute("src", "about:blank");
      iframe.remove();
    });
    els.modalMedia.innerHTML = "";
  }

  function renderModalContent(item, isVertical) {
    const dict = t();

    // Always empty existing embed/iframe container when switching items
    clearModalMedia();

    els.modalBadge.textContent = `${item.category || "Video"} · ${item.aspectRatio || (isVertical ? "9:16" : "16:9")}`;
    els.modalTitle.textContent = item.title;

    const metaRows = [
      item.channelName ? { label: dict.modal.channelLabel, value: item.channelName } : null,
      { label: dict.modal.roleLabel, value: item.role, isCheck: item.role === "CHECK_ROLE" },
      item.duration ? { label: dict.modal.durationLabel, value: item.duration } : null,
      item.displayDate ? { label: dict.modal.dateLabel, value: item.displayDate } : null,
    ].filter(Boolean);

    els.modalMeta.innerHTML = metaRows
      .map(
        (row) => `
        <div class="modal-meta-item">
          <dt>${escapeHtml(row.label)}</dt>
          <dd>${row.isCheck ? `<span class="card-role is-check">${escapeHtml(row.value)}</span>` : escapeHtml(row.value)}</dd>
        </div>
      `
      )
      .join("");

    let mediaHtml = "";
    let actionsHtml = "";

    if (!isVertical) {
      mediaHtml = `
        <div class="embed-16x9">
          <iframe
            src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(item.id)}?rel=0&autoplay=1"
            title="${escapeHtml(item.title)}"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowfullscreen
            loading="eager"
          ></iframe>
        </div>
      `;
      actionsHtml += `
        <a class="btn btn-primary" href="${escapeHtml(item.youtubeUrl)}" target="_blank" rel="noopener noreferrer">
          <span>${escapeHtml(dict.modal.watchYouTube)}</span>
          ${externalIconSvg(15)}
        </a>
      `;
    } else {
      const platform = resolveReelPlatform(item);
      if (platform === "tiktok") {
        const useFallbackOnly = isShortTikTokUrl(item.url) || !resolveReelId(item, "tiktok");
        mediaHtml = `
          <div class="embed-vertical-wrap">
            <div class="embed-9x16 ${useFallbackOnly ? "" : "is-official-embed"}">
              ${useFallbackOnly ? buildTikTokFallbackHtml(item, item.title) : buildTikTokBlockquote(item, item.title)}
            </div>
            <p class="embed-fallback-note">${escapeHtml(dict.modal.tiktokFallbackNote)}</p>
          </div>
        `;
        if (item.url) {
          actionsHtml += `
            <a class="btn btn-primary" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
              <span>${escapeHtml(dict.modal.watchTikTok)}</span>
              ${externalIconSvg(15)}
            </a>
          `;
        }
      } else {
        mediaHtml = `
          <div class="embed-vertical-wrap">
            <div class="embed-9x16 is-official-embed">
              ${buildInstagramBlockquote(item, item.title)}
            </div>
            <p class="embed-fallback-note">${escapeHtml(dict.modal.instagramFallbackNote)}</p>
          </div>
        `;
        if (item.url) {
          actionsHtml += `
            <a class="btn btn-primary" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
              <span>${escapeHtml(dict.modal.openInstagram)}</span>
              ${externalIconSvg(15)}
            </a>
          `;
        }
      }
    }

    actionsHtml += `
      <a class="btn btn-secondary" href="mailto:${escapeHtml(DATA.contact.email)}">
        ${emailIconSvg(15)}
        <span>${escapeHtml(dict.modal.emailInquiry)}</span>
      </a>
    `;

    els.modalMedia.innerHTML = mediaHtml;
    els.modalActions.innerHTML = actionsHtml;

    if (isVertical) {
      if (resolveReelPlatform(item) === "instagram") {
        processInstagramEmbeds();
      } else {
        processTikTokEmbeds(els.modalMedia);
      }
    }
  }

  function openModal(item, isVertical, triggerEl) {
    lastFocusedEl = triggerEl || document.activeElement;
    openItem = { item, isVertical };
    renderModalContent(item, isVertical);
    els.projectModal.hidden = false;
    document.body.classList.add("modal-open");
    els.modalCloseBtn.focus();
  }

  function closeModal() {
    if (els.projectModal.hidden) return;
    clearModalMedia();
    els.projectModal.hidden = true;
    document.body.classList.remove("modal-open");
    openItem = null;

    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  /* --------------------------------------------------------------------------
     LANGUAGE SWITCH
     -------------------------------------------------------------------------- */

  function setLanguage(lang) {
    if (lang !== "id" && lang !== "en") return;
    currentLang = lang;
    saveLang(lang);
    updateStaticTranslations();
    renderServices();
    renderAboutFacts();
    renderSocials();
    renderCategoryFilters();
    renderChannelDropdown();
    renderWorks();

    if (openItem) {
      renderModalContent(openItem.item, openItem.isVertical);
    }
  }

  /* --------------------------------------------------------------------------
     MOBILE DRAWER, HEADER SCROLL, COPY EMAIL & REVEAL
     -------------------------------------------------------------------------- */

  function setDrawerOpen(isOpen) {
    els.menuToggle.setAttribute("aria-expanded", String(isOpen));
    els.menuToggle.setAttribute("aria-label", isOpen ? t().nav.menuClose : t().nav.menuOpen);
    els.mobileDrawer.hidden = !isOpen;
    els.siteHeader.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("drawer-open", isOpen);
  }

  function handleScroll() {
    els.siteHeader.classList.toggle("is-scrolled", window.scrollY > 24);
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 2600);
  }

  async function copyEmail() {
    const email = DATA.contact.email;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const helper = document.createElement("textarea");
        helper.value = email;
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        helper.remove();
      }
      showToast(t().contact.copiedToast);
    } catch {
      showToast(email);
    }
  }

  function initScrollReveal() {
    const targets = document.querySelectorAll(".reveal");
    if (!targets.length) return;
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      targets.forEach((node) => node.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    targets.forEach((node) => observer.observe(node));
  }

  function initPortraitFallback() {
    if (!els.portraitImg || !els.portraitFrame) return;
    const showFallback = () => els.portraitFrame.classList.add("is-fallback");
    els.portraitImg.addEventListener("error", showFallback);
    if (els.portraitImg.complete && els.portraitImg.naturalWidth === 0) {
      showFallback();
    }
  }

  function bindEvents() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.dataset.lang;
        if (nextLang !== currentLang) setLanguage(nextLang);
      });
    });

    // Featured video triggers
    const openFeatured = (trigger) => {
      const featured = sortedYoutubeVideos.find((v) => v.id === DATA.featuredVideoId);
      if (featured) openModal(featured, false, trigger);
    };
    els.heroWatchBtn.addEventListener("click", () => openFeatured(els.heroWatchBtn));
    els.heroPreviewCard.addEventListener("click", () => openFeatured(els.heroPreviewCard));

    // Channel filter dropdown
    els.channelFilter.addEventListener("change", (event) => {
      activeChannel = event.target.value;
      renderWorks();
    });

    // Reset filters
    els.resetFiltersBtn.addEventListener("click", () => {
      activeCategory = "All";
      activeChannel = "All Channels";
      renderCategoryFilters();
      renderChannelDropdown();
      renderWorks();
    });

    // Mobile drawer
    els.menuToggle.addEventListener("click", () => {
      const expanded = els.menuToggle.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!expanded);
    });
    els.mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 768 && els.menuToggle.getAttribute("aria-expanded") === "true") {
        setDrawerOpen(false);
      }
    });

    // Sticky header
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    // Modal close triggers
    els.modalCloseBtn.addEventListener("click", closeModal);
    els.projectModal.addEventListener("click", (event) => {
      if (event.target === els.projectModal) closeModal();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (!els.projectModal.hidden) {
          closeModal();
        } else if (els.menuToggle.getAttribute("aria-expanded") === "true") {
          setDrawerOpen(false);
          els.menuToggle.focus();
        }
      }
    });

    els.copyEmailBtn.addEventListener("click", copyEmail);

    const igScript = document.getElementById("instagramEmbedScript");
    if (igScript) {
      igScript.addEventListener("load", () => {
        if (openItem && openItem.isVertical && resolveReelPlatform(openItem.item) === "instagram") {
          processInstagramEmbeds();
        }
      });
    }
    const ttScript = document.getElementById("tiktokEmbedScript");
    if (ttScript) {
      ttScript.addEventListener("load", () => processTikTokEmbeds(document));
      ttScript.addEventListener("error", () => {
        document.querySelectorAll(".vertical-work-card.is-tiktok-card").forEach((cardEl) => {
          const idx = Number(cardEl.dataset.reelIndex);
          const frame = cardEl.querySelector(".vertical-embed-frame");
          if (frame && !frame.querySelector("iframe")) {
            const reel = sortedVerticalReels.filter(matchesFilters)[idx];
            if (reel) renderTikTokFallback(frame, reel);
          }
        });
      });
    }
  }

  function init() {
    attachYouTubeFallback(els.heroBackdropImg, ytHqDefault(DATA.featuredVideoId));
    attachYouTubeFallback(els.heroPreviewImg, ytHqDefault(DATA.featuredVideoId));
    initPortraitFallback();
    setLanguage(currentLang);
    bindEvents();
    initScrollReveal();
  }

  init();
})();
