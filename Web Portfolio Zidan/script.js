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
      portfolioTitle: "Muhamad Rusqi Zidan",
      eyebrow:
        "Producer, Creative Director, Line Producer, Videographer, Video Editor, AI Video Editor, Production Assistant, Filmmaker",
      headlineBefore: "Visual yang dirancang untuk membangun ",
      headlineAccent: "kepercayaan audiens.",
      subtitle:
        "Produksi video dan konten komersial, konten YouTube, podcast, video musik, video editing, color grading, dan film pendek",
    },
    en: {
      portfolioTitle: "Muhamad Rusqi Zidan",
      eyebrow:
        "Producer, Creative Director, Line Producer, Videographer, Video Editor, AI Video Editor, Production Assistant, Filmmaker",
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
      id: "Y26ZSPdP41g",
      title: "Starlead Maison Podcast (Eps. 1)",
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Starlead Maison",
      category: "Podcast & YouTube",
      role: "Videographer & Video Editor",
      duration: "02:27",
      sortDate: "2026-12-01",
      displayDate: "December 2026",
      embedUrl: "https://www.youtube.com/embed/Y26ZSPdP41g",
      url: "https://www.instagram.com/starlead.maison/",
      thumbnail: "https://i.ytimg.com/vi/Y26ZSPdP41g/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/Y26ZSPdP41g/hqdefault.jpg",
    },
    {
      id: "zvPpFuWBbp8",
      title: "\"Awas Ada Gempa\" | Content BMKG",
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "BMKG",
      role: "Video Editor",
      sortDate: "2024-11-29",
      displayDate: "Jumat, 29 November 2024",
      embedUrl: "https://www.youtube.com/embed/zvPpFuWBbp8",
      url: "https://www.instagram.com/p/DC84hCiK6tj/",
      thumbnail: "https://i.ytimg.com/vi/zvPpFuWBbp8/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/zvPpFuWBbp8/hqdefault.jpg",
    },
    {
      id: "RkT0IXSu3-4",
      title: "Review Aplikasi BMKG | Content BMKG",
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "BMKG",
      role: "Video Editor",
      sortDate: "2024-12-12",
      displayDate: "Kamis, 12 Desember 2024",
      embedUrl: "https://www.youtube.com/embed/RkT0IXSu3-4",
      url: "https://www.instagram.com/p/DDeTv1HK7VT/",
      thumbnail: "https://i.ytimg.com/vi/RkT0IXSu3-4/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/RkT0IXSu3-4/hqdefault.jpg",
    },
    {
      id: "fdGONhYg5wI",
      title: "BMKG App Promotional Content (2) | BMKG Content",
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "BMKG",
      role: "Video Editor",
      sortDate: "2024-12-09",
      displayDate: "Senin, 9 Desember 2024",
      embedUrl: "https://www.youtube.com/embed/fdGONhYg5wI",
      url: "https://www.instagram.com/p/DDXB9mzBzzz/",
      thumbnail: "https://i.ytimg.com/vi/fdGONhYg5wI/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/fdGONhYg5wI/hqdefault.jpg",
    },
    {
      id: "7KYRPDMCy6g",
      title: "Executive Desk | Prospace Official TikTok Content",
      platform: "tiktok",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-12-23",
      displayDate: "23 Desember 2026",
      embedUrl: "https://www.youtube.com/embed/7KYRPDMCy6g",
      url: "https://www.tiktok.com/@prospace.official/video/7722442726603492629?_r=1&_t=ZS-9CYROwpJlEF",
      thumbnail: "https://i.ytimg.com/vi/7KYRPDMCy6g/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/7KYRPDMCy6g/hqdefault.jpg",
    },
    {
      id: "petJt0UjTmM",
      title: "Workstation for Open Co-Working Space | Prospace Official TikTok Content",
      platform: "tiktok",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-12-17",
      displayDate: "17 Desember 2026",
      embedUrl: "https://www.youtube.com/embed/petJt0UjTmM",
      url: "https://www.tiktok.com/@prospace.official/video/7720215792163327252?_r=1&_t=ZS-9CYRbg62Eja",
      thumbnail: "https://i.ytimg.com/vi/petJt0UjTmM/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/petJt0UjTmM/hqdefault.jpg",
    },
    {
      id: "zI9FWxzbBRY",
      title: "Ergonomic Office Chair for Daily Comfort | Prospace Official TikTok Content",
      platform: "tiktok",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-12-15",
      displayDate: "15 Desember 2026",
      embedUrl: "https://www.youtube.com/embed/zI9FWxzbBRY",
      url: "https://www.tiktok.com/@prospace.official/video/7722079608052649236?_r=1&_t=ZS-9CYRQuh8MDQ",
      thumbnail: "https://i.ytimg.com/vi/zI9FWxzbBRY/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/zI9FWxzbBRY/hqdefault.jpg",
    },
    {
      id: "4Vns-eXAvrE",
      title: "Client Testimony: Office Build, Interior Design & Furniture | Prospace Official TikTok Content",
      platform: "tiktok",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-12-13",
      displayDate: "13 Desember 2026",
      embedUrl: "https://www.youtube.com/embed/4Vns-eXAvrE",
      url: "https://www.tiktok.com/@prospace.official/video/7720214912567381300?_r=1&_t=ZS-9CYRgMNR3bk",
      thumbnail: "https://i.ytimg.com/vi/4Vns-eXAvrE/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/4Vns-eXAvrE/hqdefault.jpg",
    },
    {
      id: "Azg4vw4AWUk",
      title: "New Prospace Ergonomic Chair | Prospace Official TikTok Content",
      platform: "tiktok",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-12-10",
      displayDate: "10 Desember 2026",
      embedUrl: "https://www.youtube.com/embed/Azg4vw4AWUk",
      url: "https://www.tiktok.com/@prospace.official/video/7722078550509079829?_r=1&_t=ZS-9CYRZWMQPJv",
      thumbnail: "https://i.ytimg.com/vi/Azg4vw4AWUk/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/Azg4vw4AWUk/hqdefault.jpg",
    },
    {
      id: "KHmoqTBpfW8",
      title: "Ergonomic Office Chair as a Key to Productivity | Prospace Official TikTok Content",
      platform: "tiktok",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-12-09",
      displayDate: "9 Desember 2026",
      embedUrl: "https://www.youtube.com/embed/KHmoqTBpfW8",
      url: "https://www.tiktok.com/@prospace.official/video/7717586890743942420?_r=1&_t=ZS-9CYRkLcupog",
      thumbnail: "https://i.ytimg.com/vi/KHmoqTBpfW8/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/KHmoqTBpfW8/hqdefault.jpg",
    },
    {
      id: "KUy7gioA00c",
      title: "Office Chairs with Different Characters | Prospace Official TikTok Content",
      platform: "tiktok",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-12-08",
      displayDate: "8 Desember 2026",
      embedUrl: "https://www.youtube.com/embed/KUy7gioA00c",
      url: "https://www.tiktok.com/@prospace.official/video/7716884801751485716?_r=1&_t=ZS-9CYRmrsnn6O",
      thumbnail: "https://i.ytimg.com/vi/KUy7gioA00c/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/KUy7gioA00c/hqdefault.jpg",
    },
    {
      id: "WqFHtKCW3-4",
      title: "Your Trusted Partner of One-Stop Office Solution | Prospace Official TikTok Content",
      platform: "tiktok",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-11-10",
      displayDate: "November 10, 2026",
      embedUrl: "https://www.youtube.com/embed/WqFHtKCW3-4",
      url: "https://www.tiktok.com/@prospace.official/video/7706488650691022100",
      thumbnail: "https://i.ytimg.com/vi/WqFHtKCW3-4/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/WqFHtKCW3-4/hqdefault.jpg",
    },
    {
      id: "dv2anmO-J4Y",
      title: "Meja Direktur Bentuk L yang Sesuai Feng Shui | Prospace Official TikTok Content",
      platform: "tiktok",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-04-30",
      displayDate: "April 30, 2026",
      embedUrl: "https://www.youtube.com/embed/dv2anmO-J4Y",
      url: "https://www.tiktok.com/@prospace.official/video/7634503967778671892?is_from_webapp=1",
      thumbnail: "https://i.ytimg.com/vi/dv2anmO-J4Y/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/dv2anmO-J4Y/hqdefault.jpg",
    },
    {
      id: "GilB3swKXGs",
      title: "Play Mahjong bersama Pelari Kalcer Kak MuchIsack di Prospace | Prospace Official TikTok Content",
      platform: "tiktok",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-11-09",
      displayDate: "November 9, 2026",
      embedUrl: "https://www.youtube.com/embed/GilB3swKXGs",
      url: "https://www.tiktok.com/@prospace.official/video/7706108693833665813?is_from_webapp=1",
      thumbnail: "https://i.ytimg.com/vi/GilB3swKXGs/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/GilB3swKXGs/hqdefault.jpg",
    },
    {
      id: "kRIzNQnBzz4",
      title: "Prospace Furniture Product Showcase #1",
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-11-09",
      displayDate: "Senin, 9 November 2026",
      embedUrl: "https://www.youtube.com/embed/kRIzNQnBzz4",
      url: "https://www.instagram.com/reels/DfhEYXxDSlX/",
      thumbnail: "https://i.ytimg.com/vi/kRIzNQnBzz4/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/kRIzNQnBzz4/hqdefault.jpg",
    },
    {
      id: "ldO7cd3k6t0",
      title: "Not Just Lower Cost | Silvia He (Prospace) TikTok Content",
      platform: "tiktok",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-06-07",
      displayDate: "June 7, 2026",
      embedUrl: "https://www.youtube.com/embed/ldO7cd3k6t0",
      url: "https://www.tiktok.com/@silviastarlead.id/video/7648561039851752725?is_from_webapp=1",
      thumbnail: "https://i.ytimg.com/vi/ldO7cd3k6t0/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/ldO7cd3k6t0/hqdefault.jpg",
    },
    {
      id: "Ol-CM2RHMnE",
      title: "Ryu Kintaro at Prospace Showroom | Silvia He (Prospace) TikTok Content",
      platform: "tiktok",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-06-14",
      displayDate: "June 14, 2026",
      embedUrl: "https://www.youtube.com/embed/Ol-CM2RHMnE",
      url: "https://www.tiktok.com/@silviastarlead.id/video/7651082928297921812?is_from_webapp=1",
      thumbnail: "https://i.ytimg.com/vi/Ol-CM2RHMnE/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/Ol-CM2RHMnE/hqdefault.jpg",
    },
    {
      id: "QAYMamVbcjY",
      title: "Prospace Showroom & Promo | Collaboration Reel",
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-06-05",
      displayDate: "Jumat, 5 Juni 2026",
      embedUrl: "https://www.youtube.com/embed/QAYMamVbcjY",
      url: "https://www.instagram.com/reels/DZMzffGhuyj/",
      thumbnail: "https://i.ytimg.com/vi/QAYMamVbcjY/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/QAYMamVbcjY/hqdefault.jpg",
    },
    {
      id: "oJnzmMCqKEs",
      title: "Konten Jualan Itu Nggak Salah, Tapi Jangan Tiap Hari \"Diskon!\" | Anko Creative Content",
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Anko Creative",
      category: "Commercial",
      role: "Creative Director & Producer",
      sortDate: "2025-09-01",
      displayDate: "September 1, 2025",
      embedUrl: "https://www.youtube.com/embed/oJnzmMCqKEs",
      url: "https://www.instagram.com/p/DOD2lTtklUN/",
      thumbnail: "https://i.ytimg.com/vi/oJnzmMCqKEs/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/oJnzmMCqKEs/hqdefault.jpg",
    },
    {
      id: "8Kk06hQq-gI",
      title: "Foto Product Profesional Itu Gak Harus Mahal | Anko Creative Content",
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Anko Creative",
      category: "Commercial",
      role: "Creative Director & Producer",
      sortDate: "2025-11-17",
      displayDate: "November 17, 2025",
      embedUrl: "https://www.youtube.com/embed/8Kk06hQq-gI",
      url: "https://www.instagram.com/reels/DRKIZwoElbo/",
      thumbnail: "https://i.ytimg.com/vi/8Kk06hQq-gI/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/8Kk06hQq-gI/hqdefault.jpg",
    },
    {
      id: "jT2MBBJ8pPE",
      title: "Draft to Result (Vertical Series Anko) | Anko Creative Content",
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Anko Creative",
      category: "Commercial",
      role: "Creative Director & Producer",
      sortDate: "2026-07-11",
      displayDate: "July 11, 2026",
      embedUrl: "https://www.youtube.com/embed/jT2MBBJ8pPE",
      url: "https://www.instagram.com/reels/Dap5exNSOuk/",
      thumbnail: "https://i.ytimg.com/vi/jT2MBBJ8pPE/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/jT2MBBJ8pPE/hqdefault.jpg",
    },
    {
      id: "z_fTg-clqtQ",
      title: "Anko Vertical Series #1 | Anko Creative Content",
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Anko Creative",
      category: "Commercial",
      role: "Creative Director & Producer",
      sortDate: "2026-07-03",
      displayDate: "July 3, 2026",
      embedUrl: "https://www.youtube.com/embed/z_fTg-clqtQ",
      url: "https://www.instagram.com/reels/DaVF75Ayq9k/",
      thumbnail: "https://i.ytimg.com/vi/z_fTg-clqtQ/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/z_fTg-clqtQ/hqdefault.jpg",
    },
    {
      id: "ZDYUVNsj1QE",
      title: "Anko Series #2 | Anko Creative Content",
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Anko Creative",
      category: "Commercial",
      role: "Creative Director & Producer",
      sortDate: "2026-07-04",
      displayDate: "July 4, 2026",
      embedUrl: "https://www.youtube.com/embed/ZDYUVNsj1QE",
      url: "https://www.instagram.com/reels/DaXoME2SXpA/",
      thumbnail: "https://i.ytimg.com/vi/ZDYUVNsj1QE/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/ZDYUVNsj1QE/hqdefault.jpg",
    },
    {
      id: "ePViMbYXOq4",
      title: "Anko Series #3 | Anko Creative Content",
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Anko Creative",
      category: "Commercial",
      role: "Creative Director & Producer",
      sortDate: "2026-07-05",
      displayDate: "July 5, 2026",
      embedUrl: "https://www.youtube.com/embed/ePViMbYXOq4",
      url: "https://www.instagram.com/reels/DaaPfCGygC4/",
      thumbnail: "https://i.ytimg.com/vi/ePViMbYXOq4/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/ePViMbYXOq4/hqdefault.jpg",
    },
    {
      id: "Wd_DonxPvnM",
      title: "Dibilang Senyamannya | Anko Creative Content",
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Anko Creative",
      category: "Commercial",
      role: "Creative Director & Producer",
      sortDate: "2026-06-27",
      displayDate: "June 27, 2026",
      embedUrl: "https://www.youtube.com/embed/Wd_DonxPvnM",
      url: "https://www.instagram.com/reels/DaFqw1ZTHxj/",
      thumbnail: "https://i.ytimg.com/vi/Wd_DonxPvnM/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/Wd_DonxPvnM/hqdefault.jpg",
    },
    {
      id: "iMyeOYW6WIk",
      title: "Capek Mikir Konten | Anko Creative Content",
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Anko Creative",
      category: "Commercial",
      role: "Creative Director & Producer",
      sortDate: "2026-05-19",
      displayDate: "May 19, 2026",
      embedUrl: "https://www.youtube.com/embed/iMyeOYW6WIk",
      url: "https://www.instagram.com/reels/DYhHYhrSTxN/",
      thumbnail: "https://i.ytimg.com/vi/iMyeOYW6WIk/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/iMyeOYW6WIk/hqdefault.jpg",
    },
    {
      id: "QIyjCMBGt_I",
      title: "Apalagi? | Anko Creative Content",
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Anko Creative",
      category: "Commercial",
      role: "Creative Director & Producer",
      sortDate: "2026-05-01",
      displayDate: "May 1, 2026",
      embedUrl: "https://www.youtube.com/embed/QIyjCMBGt_I",
      url: "https://www.instagram.com/reels/DXyKhK2SCTr/",
      thumbnail: "https://i.ytimg.com/vi/QIyjCMBGt_I/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/QIyjCMBGt_I/hqdefault.jpg",
    },
    {
      id: "RUv3qe6TW08",
      title: "Editor Complain | Anko Creative Content",
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Anko Creative",
      category: "Commercial",
      role: "Creative Director & Producer",
      sortDate: "2026-04-27",
      displayDate: "April 27, 2026",
      embedUrl: "https://www.youtube.com/embed/RUv3qe6TW08",
      url: "https://www.instagram.com/reels/DXogRs5EgBX/",
      thumbnail: "https://i.ytimg.com/vi/RUv3qe6TW08/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/RUv3qe6TW08/hqdefault.jpg",
    },
    {
      id: "YI9xsYVkiqY",
      title: "Sambat vs Sambat | Anko Creative Content",
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Anko Creative",
      category: "Commercial",
      role: "Creative Director & Producer",
      sortDate: "2026-03-23",
      displayDate: "March 23, 2026",
      embedUrl: "https://www.youtube.com/embed/YI9xsYVkiqY",
      url: "https://www.instagram.com/reels/DWOBEVikiWL/",
      thumbnail: "https://i.ytimg.com/vi/YI9xsYVkiqY/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/YI9xsYVkiqY/hqdefault.jpg",
    },
    {
      id: "1FeF2IuFgIA",
      title: "Kenapa Konten Lo Di-skip? | Anko Creative Content",
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Anko Creative",
      category: "Commercial",
      role: "Creative Director & Producer",
      sortDate: "2026-03-07",
      displayDate: "March 7, 2026",
      embedUrl: "https://www.youtube.com/embed/1FeF2IuFgIA",
      url: "https://www.instagram.com/reels/DVlDA4kkkzf/",
      thumbnail: "https://i.ytimg.com/vi/1FeF2IuFgIA/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/1FeF2IuFgIA/hqdefault.jpg",
    },
    {
      id: "fHoEIFVgIhM",
      title: "Calling Anko Creative | Anko Creative Content",
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Anko Creative",
      category: "Commercial",
      role: "Creative Director & Producer",
      sortDate: "2026-03-02",
      displayDate: "March 2, 2026",
      embedUrl: "https://www.youtube.com/embed/fHoEIFVgIhM",
      url: "https://www.instagram.com/reels/DVYuKL0ktNP/",
      thumbnail: "https://i.ytimg.com/vi/fHoEIFVgIhM/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/fHoEIFVgIhM/hqdefault.jpg",
    },
    {
      id: "WY_zqX6c2UU",
      title: "Visit PT TSING Office: Renovation & Furniture by Prospace (Mandarin) | Silvia He (Prospace) Content",
      platform: "vertical",
      platformLabel: "Reels",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-12-15",
      displayDate: "December 15, 2026",
      embedUrl: "https://www.youtube.com/embed/WY_zqX6c2UU",
      url: "",
      thumbnail: "https://i.ytimg.com/vi/WY_zqX6c2UU/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/WY_zqX6c2UU/hqdefault.jpg",
    },
    {
      id: "ZE9xtgMX7MY",
      title: "Management Trainee at PT Starlead Technology Indonesia | Silvia He (Prospace) Instagram Content",
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-10-01",
      displayDate: "October 2026",
      embedUrl: "https://www.youtube.com/embed/ZE9xtgMX7MY",
      url: "https://www.instagram.com/p/DetyHCJk9mx/",
      thumbnail: "https://i.ytimg.com/vi/ZE9xtgMX7MY/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/ZE9xtgMX7MY/hqdefault.jpg",
    },
    {
      id: "y4XRIIt9Fmw",
      title: "Visiting HOMEDEC EXPO 2026 | Silvia He (Prospace) Instagram Content",
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-10-01",
      displayDate: "October 2026",
      embedUrl: "https://www.youtube.com/embed/y4XRIIt9Fmw",
      url: "https://www.instagram.com/p/DfGpeA6zU31/",
      thumbnail: "https://i.ytimg.com/vi/y4XRIIt9Fmw/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/y4XRIIt9Fmw/hqdefault.jpg",
    },
    {
      id: "_7jQlDr8qRk",
      title: "BTS Ms. Silvia Playing Golf in PIK (Mandarin) | Silvia He (Prospace) Content",
      platform: "vertical",
      platformLabel: "Reels",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-10-01",
      displayDate: "October 2026",
      embedUrl: "https://www.youtube.com/embed/_7jQlDr8qRk",
      url: "",
      thumbnail: "https://i.ytimg.com/vi/_7jQlDr8qRk/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/_7jQlDr8qRk/hqdefault.jpg",
    },
    {
      id: "JFp2yNgDmJc",
      title: "Teaser Live with CEO: Mega Sale 9.9 | Prospace & Silvia He Instagram Content",
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-09-01",
      displayDate: "September 2026",
      embedUrl: "https://www.youtube.com/embed/JFp2yNgDmJc",
      url: "https://www.instagram.com/p/Dc6Bbz1lGbr/",
      thumbnail: "https://i.ytimg.com/vi/JFp2yNgDmJc/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/JFp2yNgDmJc/hqdefault.jpg",
    },
    {
      id: "LKb4B26sRgo",
      title: "New Prospace Showroom Construction Update 2 (Mandarin) | Silvia He (Prospace) Content",
      platform: "vertical",
      platformLabel: "Reels",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-09-01",
      displayDate: "September 2026",
      embedUrl: "https://www.youtube.com/embed/LKb4B26sRgo",
      url: "",
      thumbnail: "https://i.ytimg.com/vi/LKb4B26sRgo/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/LKb4B26sRgo/hqdefault.jpg",
    },
    {
      id: "XmgZrMU5W88",
      title: "Ms. Silvia at Starlead Group Anniversary 2026 | Silvia He (Prospace) Instagram Content",
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-08-01",
      displayDate: "August 2026",
      embedUrl: "https://www.youtube.com/embed/XmgZrMU5W88",
      url: "https://www.instagram.com/p/DeJke13TV-g/",
      thumbnail: "https://i.ytimg.com/vi/XmgZrMU5W88/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/XmgZrMU5W88/hqdefault.jpg",
    },
    {
      id: "Om6iHe-cEHM",
      title: "Teaser Live with CEO: August Payday | Prospace & Silvia He Instagram Content",
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-08-01",
      displayDate: "August 2026",
      embedUrl: "https://www.youtube.com/embed/Om6iHe-cEHM",
      url: "https://www.instagram.com/p/DcV-OLfD_ZV/",
      thumbnail: "https://i.ytimg.com/vi/Om6iHe-cEHM/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/Om6iHe-cEHM/hqdefault.jpg",
    },
    {
      id: "HCXsaFuYFyQ",
      title: "New Prospace Showroom Construction Update (Mandarin) | Silvia He (Prospace) Content",
      platform: "vertical",
      platformLabel: "Reels",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-08-01",
      displayDate: "August 2026",
      embedUrl: "https://www.youtube.com/embed/HCXsaFuYFyQ",
      url: "",
      thumbnail: "https://i.ytimg.com/vi/HCXsaFuYFyQ/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/HCXsaFuYFyQ/hqdefault.jpg",
    },
    {
      id: "wi_ph3t1ux8",
      title: "BTS Meeting with LR Creative Agency | Silvia He (Prospace) TikTok Content",
      platform: "tiktok",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-07-28",
      displayDate: "July 28, 2026",
      embedUrl: "https://www.youtube.com/embed/wi_ph3t1ux8",
      url: "https://www.tiktok.com/@silviastarlead.id",
      thumbnail: "https://i.ytimg.com/vi/wi_ph3t1ux8/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/wi_ph3t1ux8/hqdefault.jpg",
    },
    {
      id: "P6wifyvMwsk",
      title: "BTS Live Double Date with CEO of Prospace Indonesia | Silvia He (Prospace) Instagram Content",
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-07-07",
      displayDate: "July 7, 2026",
      embedUrl: "https://www.youtube.com/embed/P6wifyvMwsk",
      url: "https://www.instagram.com/p/Da1t5EQhLiZ/",
      thumbnail: "https://i.ytimg.com/vi/P6wifyvMwsk/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/P6wifyvMwsk/hqdefault.jpg",
    },
    {
      id: "CoWwLJQwIR0",
      title: "BTS Live Payday with CEO of Prospace Indonesia | Silvia He (Prospace) TikTok Content",
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-07-01",
      displayDate: "July 1, 2026",
      embedUrl: "https://www.youtube.com/embed/CoWwLJQwIR0",
      url: "https://www.instagram.com/p/DaQEM75zDPW",
      thumbnail: "https://i.ytimg.com/vi/CoWwLJQwIR0/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/CoWwLJQwIR0/hqdefault.jpg",
    },
    {
      id: "gD0XM3FIb0g",
      title: "Ivan Gunawan Podcast Featuring Prospace Products | Prospace Official Instagram Content",
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-07-01",
      displayDate: "July 2026",
      embedUrl: "https://www.youtube.com/embed/gD0XM3FIb0g",
      url: "https://www.instagram.com/prospaceofficial_",
      thumbnail: "https://i.ytimg.com/vi/gD0XM3FIb0g/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/gD0XM3FIb0g/hqdefault.jpg",
    },
    {
      id: "E0BPeAJNUF4",
      title: "Talking Head Content (Mandarin) | Silvia He (Prospace) Content",
      platform: "vertical",
      platformLabel: "Reels",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-07-01",
      displayDate: "July 2026",
      embedUrl: "https://www.youtube.com/embed/E0BPeAJNUF4",
      url: "",
      thumbnail: "https://i.ytimg.com/vi/E0BPeAJNUF4/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/E0BPeAJNUF4/hqdefault.jpg",
    },
    {
      id: "Fr_zghfHQ-E",
      title: "Office Feng Shui Mistakes to Avoid in Indonesia (Mandarin) | Silvia He (Prospace) Content",
      platform: "vertical",
      platformLabel: "Reels",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-07-01",
      displayDate: "July 2026",
      embedUrl: "https://www.youtube.com/embed/Fr_zghfHQ-E",
      url: "",
      thumbnail: "https://i.ytimg.com/vi/Fr_zghfHQ-E/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/Fr_zghfHQ-E/hqdefault.jpg",
    },
    {
      id: "jx26sl-M1l8",
      title: "Prospace at Courts Harapan Indah | Prospace Official Instagram Content",
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-06-06",
      displayDate: "June 6, 2026",
      embedUrl: "https://www.youtube.com/embed/jx26sl-M1l8",
      url: "https://www.instagram.com/reels/DZPYV5ChrX9/",
      thumbnail: "https://i.ytimg.com/vi/jx26sl-M1l8/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/jx26sl-M1l8/hqdefault.jpg",
    },
    {
      id: "YYIrRpafQCo",
      title: "Visiting Goday Office: Renovation & Furniture by Prospace | Silvia He (Prospace) Instagram Content",
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-06-02",
      displayDate: "June 2, 2026",
      embedUrl: "https://www.youtube.com/embed/YYIrRpafQCo",
      url: "https://www.instagram.com/p/DZFfVcbExDu/?img_index=2",
      thumbnail: "https://i.ytimg.com/vi/YYIrRpafQCo/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/YYIrRpafQCo/hqdefault.jpg",
    },
    {
      id: "Z27ljd8WPbw",
      title: "Talking Head Content (Mandarin) | Silvia He (Prospace) Content",
      platform: "vertical",
      platformLabel: "Reels",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-06-01",
      displayDate: "June 2026",
      embedUrl: "https://www.youtube.com/embed/Z27ljd8WPbw",
      url: "",
      thumbnail: "https://i.ytimg.com/vi/Z27ljd8WPbw/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/Z27ljd8WPbw/hqdefault.jpg",
    },
    {
      id: "vBnMZ7Qsnlc",
      title: "BTS Content Shooting with CEO of Wintom (Mandarin) | Silvia He (Prospace) Content",
      platform: "vertical",
      platformLabel: "Reels",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-06-01",
      displayDate: "June 2026",
      embedUrl: "https://www.youtube.com/embed/vBnMZ7Qsnlc",
      url: "",
      thumbnail: "https://i.ytimg.com/vi/vBnMZ7Qsnlc/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/vBnMZ7Qsnlc/hqdefault.jpg",
    },
    {
      id: "Cxu0UKhoMEw",
      title: "BTS Shooting @Ahquote | Silvia He (Prospace) TikTok Content",
      platform: "tiktok",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-05-22",
      displayDate: "May 22, 2026",
      embedUrl: "https://www.youtube.com/embed/Cxu0UKhoMEw",
      url: "https://www.tiktok.com/@silviastarlead.id",
      thumbnail: "https://i.ytimg.com/vi/Cxu0UKhoMEw/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/Cxu0UKhoMEw/hqdefault.jpg",
    },
    {
      id: "ipwyR8QyYdU",
      title: "BTS Shooting Agency | Silvia He (Prospace) TikTok Content",
      platform: "tiktok",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-05-01",
      displayDate: "May 2026",
      embedUrl: "https://www.youtube.com/embed/ipwyR8QyYdU",
      url: "https://www.tiktok.com/@silviastarlead.id/video/7644942413345131796",
      thumbnail: "https://i.ytimg.com/vi/ipwyR8QyYdU/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/ipwyR8QyYdU/hqdefault.jpg",
    },
    {
      id: "5cJUyphn9eI",
      title: "Visiting TikTok Affiliate Matchmaking 2026 | Silvia He (Prospace) TikTok Content",
      platform: "tiktok",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-05-01",
      displayDate: "May 2026",
      embedUrl: "https://www.youtube.com/embed/5cJUyphn9eI",
      url: "https://www.tiktok.com/@silviastarlead.id/video/7643816208852143380",
      thumbnail: "https://i.ytimg.com/vi/5cJUyphn9eI/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/5cJUyphn9eI/hqdefault.jpg",
    },
    {
      id: "IbjPSA4ltn0",
      title: "Visiting Aura Textile: Renovation & Furniture by Prospace (Mandarin) | Silvia He (Prospace) Instagram Content",
      platform: "vertical",
      platformLabel: "Reels",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-05-01",
      displayDate: "May 2026",
      embedUrl: "https://www.youtube.com/embed/IbjPSA4ltn0",
      url: "",
      thumbnail: "https://i.ytimg.com/vi/IbjPSA4ltn0/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/IbjPSA4ltn0/hqdefault.jpg",
    },
    {
      id: "XD5atcLxDZc",
      title: "BTS Shooting JKT GO | Silvia He (Prospace) Instagram Content",
      platform: "instagram",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-04-29",
      displayDate: "April 29, 2026",
      embedUrl: "https://www.youtube.com/embed/XD5atcLxDZc",
      url: "https://www.instagram.com/p/DYgQdV5zIOH/",
      thumbnail: "https://i.ytimg.com/vi/XD5atcLxDZc/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/XD5atcLxDZc/hqdefault.jpg",
    },
    {
      id: "eU7C9eTk_MM",
      title: "Visiting PT Starlead Technology Indonesia Warehouse (Mandarin) | Silvia He (Prospace) Content",
      platform: "vertical",
      platformLabel: "Reels",
      orientation: "vertical",
      aspectRatio: "9:16",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      sortDate: "2026-04-01",
      displayDate: "April 2026",
      embedUrl: "https://www.youtube.com/embed/eU7C9eTk_MM",
      url: "",
      thumbnail: "https://i.ytimg.com/vi/eU7C9eTk_MM/maxresdefault.jpg",
      fallbackThumbnail: "https://i.ytimg.com/vi/eU7C9eTk_MM/hqdefault.jpg",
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
  let lastViewportWidth = window.innerWidth;

  // Cached DOM references
  const els = {
    siteHeader: document.getElementById("siteHeader"),
    menuToggle: document.getElementById("menuToggle"),
    mobileDrawer: document.getElementById("mobileDrawer"),
    mobileDrawerBackdrop: document.getElementById("mobileDrawerBackdrop"),
    brandWordmark: document.getElementById("brandWordmark"),
    metaDesc: document.querySelector('meta[name="description"]'),

    // Hero
    heroBackdropImg: document.getElementById("heroBackdropImg"),
    heroPortfolioTitle: document.getElementById("heroPortfolioTitle"),
    heroEyebrow: document.getElementById("heroEyebrow"),
    heroHeadlineBefore: document.getElementById("heroHeadlineBefore"),
    heroHeadlineAccent: document.getElementById("heroHeadlineAccent"),
    heroSubtitle: document.getElementById("heroSubtitle"),
    heroShowreelLink: document.getElementById("heroShowreelLink"),
    heroSocials: document.getElementById("heroSocials"),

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
    if (raw === "instagram" || raw === "tiktok" || raw === "vertical" || raw === "reels") {
      return raw;
    }
    const url = String(reel.url || "").toLowerCase();
    if (url.includes("instagram.com")) return "instagram";
    if (url.includes("tiktok.com")) return "tiktok";
    return "vertical";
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
    if (els.heroSocials) {
      els.heroSocials.setAttribute("aria-label", dict.hero.socialsLabel || "Contact & Social Profiles");
    }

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

  function eyeIconSvg(size = 12) {
    return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12Z" stroke-linejoin="round"/><circle cx="12" cy="12" r="2.8"/></svg>`;
  }

  function socialIconSvg(id, size = 14) {
    switch (id) {
      case "whatsapp":
        return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.85" aria-hidden="true"><path d="M20 11.5a8.5 8.5 0 0 1-12.4 7.5L4 20l1-3.5A8.5 8.5 0 1 1 20 11.5Z" stroke-linecap="round" stroke-linejoin="round"/><path d="M9.4 9.2c.2-.4.4-.4.6-.4h.5c.2 0 .4.1.5.4l.6 1.4c.1.2 0 .4-.1.6l-.4.5c-.1.1-.2.3-.1.5.4.8 1.1 1.5 1.9 1.9.2.1.4 0 .5-.1l.5-.4c.2-.1.4-.2.6-.1l1.4.6c.3.1.4.3.4.5v.5c0 .2 0 .4-.4.6-.5.3-1.4.5-2.6 0-1.6-.7-3.4-2.5-4.1-4.1-.5-1.2-.3-2.1 0-2.6Z" fill="currentColor" stroke="none"/></svg>`;
      case "instagram":
        return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.85" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/></svg>`;
      case "linkedin":
        return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.85" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3.5"/><path d="M8 11v5M8 8.2v.1M12 16v-5m0 2c0-1.4 1-2.2 2.2-2.2 1.2 0 1.8.8 1.8 2.2v3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      case "showreel":
        return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.85" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m10 9.2 5 2.8-5 2.8V9.2Z" fill="currentColor" stroke="none"/></svg>`;
      case "canva":
        return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.85" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M9 9.5v10.5" stroke-linecap="round"/></svg>`;
      default:
        return emailIconSvg(size);
    }
  }

  function getValidViewsText(item) {
    // Only allow views on official 16:9 client landscape videos, never on 9:16 or unlisted archives
    if (!item || item.aspectRatio === "9:16" || item.orientation === "vertical" || item.embedUrl || item.isUnlisted) {
      return "";
    }
    const raw =
      item.viewsDisplay !== undefined && item.viewsDisplay !== null
        ? item.viewsDisplay
        : item.views;
    if (raw === undefined || raw === null) return "";
    if (typeof raw === "number") {
      if (!Number.isFinite(raw) || raw <= 0) return "";
      return new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(raw);
    }
    const str = String(raw).trim();
    if (!str || /^(0+|n\/a|na|null|undefined|-)$/i.test(str)) {
      return "";
    }
    return str;
  }

  function renderHeroSocials() {
    if (!els.heroSocials) return;
    const dict = t();
    const byId = Object.fromEntries(DATA.contact.socials.map((s) => [s.id, s]));
    const links = [
      byId.whatsapp && {
        id: "whatsapp",
        label: "WhatsApp",
        url: byId.whatsapp.url,
        external: true,
      },
      {
        id: "email",
        label: dict.hero.emailLabel || "Email",
        url: `mailto:${DATA.contact.email}`,
        external: false,
      },
      byId.instagram && {
        id: "instagram",
        label: "Instagram",
        url: byId.instagram.url,
        external: true,
      },
      byId.linkedin && {
        id: "linkedin",
        label: "LinkedIn",
        url: byId.linkedin.url,
        external: true,
      },
      byId.canva && {
        id: "canva",
        label: "Portfolio (Canva)",
        url: byId.canva.url,
        external: true,
      },
    ].filter(Boolean);

    els.heroSocials.innerHTML = links
      .map(
        (item) => `
        <li>
          <a
            class="hero-social-pill"
            href="${escapeHtml(item.url)}"
            ${item.external ? 'target="_blank" rel="noopener noreferrer"' : ""}
          >
            ${socialIconSvg(item.id, 16)}
            <span>${escapeHtml(item.label)}</span>
          </a>
        </li>
      `
      )
      .join("");
  }

  function renderSocials() {
    els.contactSocials.innerHTML = DATA.contact.socials
      .map((social) => {
        const displayLabel =
          social.id === "canva" ? "Canva Portfolio" : social.label;
        const displayHandle =
          social.id === "linkedin" ? "muhamadzidan" : social.handle;
        return `
        <li data-social-id="${escapeHtml(social.id)}">
          <a class="social-link" href="${escapeHtml(social.url)}" target="_blank" rel="noopener noreferrer">
            <span class="social-link-icon" aria-hidden="true">${socialIconSvg(social.id, 18)}</span>
            <span class="social-link-label">${escapeHtml(displayLabel)}</span>
            <span class="social-link-handle">${escapeHtml(displayHandle)}</span>
            ${externalIconSvg(13)}
          </a>
        </li>
      `;
      })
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
    const viewsText = getValidViewsText(video);
    const viewsBadgeHtml = viewsText
      ? `<span class="card-views-badge">${eyeIconSvg(12)}<span>${escapeHtml(viewsText)}</span></span>`
      : "";
    const durationHtml = video.duration
      ? `<span class="card-duration">${escapeHtml(video.duration)}</span>`
      : "";
    const durationAria = video.duration ? ` (${escapeHtml(video.duration)})` : "";

    return `
      <button
        type="button"
        class="project-card"
        style="animation-delay: ${Math.min(index, 12) * 32}ms"
        data-yt-id="${escapeHtml(video.id)}"
        aria-label="${escapeHtml(video.title)} — ${escapeHtml(video.channelName)}${durationAria}"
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
          ${durationHtml}
        </div>

        <div class="card-body">
          <div class="card-meta-top">
            <span class="card-channel">${escapeHtml(video.channelName)}</span>
            <span class="card-meta-right">
              ${viewsBadgeHtml}
              <span class="card-date">${escapeHtml(video.displayDate)}</span>
            </span>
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
    const hasCustomEmbed = Boolean(reel.embedUrl);

    if (isInstagram || hasCustomEmbed) {
      const coverSrc = reel.thumbnail || INSTAGRAM_LOCAL_COVER;
      const platformBadgeLabel =
        platform === "instagram"
          ? "Instagram"
          : platform === "tiktok"
            ? "TikTok"
            : reel.platformLabel || "Reels";
      const fallbackAttr = reel.fallbackThumbnail
        ? ` data-fallback="${escapeHtml(reel.fallbackThumbnail)}" onerror="if(this.dataset.fallback&&this.src!==this.dataset.fallback){this.src=this.dataset.fallback;}"`
        : "";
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
              src="${escapeHtml(coverSrc)}"${fallbackAttr}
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
                  ${escapeHtml(platformBadgeLabel)}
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

    els.verticalGrid.querySelectorAll("img[data-fallback]").forEach((img) => {
      attachYouTubeFallback(img, img.dataset.fallback);
    });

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

    const viewsText = !isVertical ? getValidViewsText(item) : "";
    const metaRows = [
      item.channelName ? { label: dict.modal.channelLabel, value: item.channelName } : null,
      { label: dict.modal.roleLabel, value: item.role, isCheck: item.role === "CHECK_ROLE" },
      item.duration ? { label: dict.modal.durationLabel, value: item.duration } : null,
      item.displayDate ? { label: dict.modal.dateLabel, value: item.displayDate } : null,
      viewsText ? { label: dict.modal.viewsLabel || "Views", value: viewsText } : null,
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
      const landscapeSrc = item.embedUrl
        ? `${item.embedUrl}?rel=0&autoplay=1`
        : `https://www.youtube-nocookie.com/embed/${encodeURIComponent(item.id)}?rel=0&autoplay=1`;
      mediaHtml = `
        <div class="embed-16x9">
          <iframe
            src="${escapeHtml(landscapeSrc)}"
            title="${escapeHtml(item.title)}"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowfullscreen
            loading="eager"
          ></iframe>
        </div>
      `;
      if (item.youtubeUrl) {
        actionsHtml += `
          <a class="btn btn-primary" href="${escapeHtml(item.youtubeUrl)}" target="_blank" rel="noopener noreferrer">
            <span>${escapeHtml(dict.modal.watchYouTube)}</span>
            ${externalIconSvg(15)}
          </a>
        `;
      }
    } else {
      const platform = resolveReelPlatform(item);
      if (item.embedUrl) {
        mediaHtml = `
          <div class="embed-vertical-wrap">
            <div class="embed-9x16">
              <iframe
                src="${escapeHtml(item.embedUrl)}?rel=0&autoplay=1"
                title="${escapeHtml(item.title)}"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowfullscreen
                loading="eager"
                style="position: absolute; inset: 0; width: 100%; height: 100%; min-height: 0; border: 0;"
              ></iframe>
            </div>
          </div>
        `;
        if (item.url) {
          const externalLabel =
            platform === "tiktok" ? dict.modal.watchTikTok : dict.modal.openInstagram;
          actionsHtml += `
            <a class="btn btn-primary" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
              <span>${escapeHtml(externalLabel)}</span>
              ${externalIconSvg(15)}
            </a>
          `;
        }
      } else if (platform === "tiktok") {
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
          const externalLabel =
            platform === "tiktok" ? dict.modal.watchTikTok : dict.modal.openInstagram;
          actionsHtml += `
            <a class="btn btn-primary" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
              <span>${escapeHtml(externalLabel)}</span>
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

    if (isVertical && !item.embedUrl) {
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
    renderHeroSocials();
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
    const nextOpen = Boolean(isOpen);
    els.menuToggle.setAttribute("aria-expanded", String(nextOpen));
    els.menuToggle.setAttribute("aria-label", nextOpen ? t().nav.menuClose : t().nav.menuOpen);
    els.mobileDrawer.hidden = !nextOpen;
    els.mobileDrawer.classList.toggle("is-open", nextOpen);
    if (els.mobileDrawerBackdrop) {
      els.mobileDrawerBackdrop.hidden = !nextOpen;
      els.mobileDrawerBackdrop.classList.toggle("is-open", nextOpen);
    }
    els.siteHeader.classList.toggle("is-open", nextOpen);
    document.body.classList.toggle("drawer-open", nextOpen);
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

    // Mobile drawer (pure click toggle; ignore vertical-only mobile viewport height changes)
    els.menuToggle.addEventListener("click", (event) => {
      event.stopPropagation();
      const expanded = els.menuToggle.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!expanded);
    });
    els.mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });
    if (els.mobileDrawerBackdrop) {
      els.mobileDrawerBackdrop.addEventListener("click", (event) => {
        event.stopPropagation();
        setDrawerOpen(false);
      });
    }
    document.addEventListener("click", (event) => {
      if (els.menuToggle.getAttribute("aria-expanded") !== "true") return;
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (
        els.mobileDrawer.contains(target) ||
        els.menuToggle.contains(target) ||
        (typeof target.closest === "function" && target.closest("#menuToggle"))
      ) {
        return;
      }
      setDrawerOpen(false);
    });
    window.addEventListener("resize", () => {
      const currentWidth = window.innerWidth;
      if (currentWidth === lastViewportWidth) return;
      lastViewportWidth = currentWidth;
      if (currentWidth > 767 && els.menuToggle.getAttribute("aria-expanded") === "true") {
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
    initPortraitFallback();
    setLanguage(currentLang);
    bindEvents();
    initScrollReveal();
  }

  init();
})();
