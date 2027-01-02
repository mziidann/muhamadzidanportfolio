/**
 * ============================================================================
 * DATA PORTOFOLIO — MUHAMAD RUSQI ZIDAN
 * ============================================================================
 * Satu file terpusat untuk seluruh teks Bahasa Indonesia (ID) & English (EN),
 * layanan, 24 video YouTube terverifikasi, slot reel vertikal 9:16, dan kontak.
 *
 * Cara mengedit:
 * - Video YouTube di bawah (`youtubeVideos`) otomatis diurutkan dari terbaru
 *   ke terlama berdasarkan `sortDate` (format YYYY-MM-DD).
 * - Cover thumbnail YouTube dimuat otomatis dari:
 *     https://i.ytimg.com/vi/${id}/maxresdefault.jpg
 *   dengan fallback otomatis ke:
 *     https://i.ytimg.com/vi/${id}/hqdefault.jpg
 * - Untuk menampilkan badge jumlah views pada video lanskap resmi klien di `youtubeVideos`,
 *   tambahkan properti opsional `views` atau `viewsDisplay` (mis. `viewsDisplay: "12.4K"`).
 *   Jika kosong/belum diisi, badge otomatis disembunyikan.
 * - Untuk mengganti kredit role pada 7 video Joaquine Bernessa, cari string
 *   "CHECK_ROLE" lalu ganti dengan peran sebenarnya.
 * - Untuk menambahkan konten vertikal 9:16 (Instagram Reels / TikTok), cukup
 *   tambahkan objek ke array `verticalReels` di bagian bawah file ini.
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  defaultLang: "id",

  brand: {
    wordmark: "Portfolio Muhamad Rusqi Zidan",
    monogram: "MZ",
    name: "Muhamad Rusqi Zidan",
    location: "Tangerang & Jakarta, Indonesia",
    portrait: "./assets/Foto%20Profil/IMG_7586.jpg",
  },

  contact: {
    email: "muhamadzidann1@gmail.com",
    showreelUrl: "https://bit.ly/3YMdbcz",
    socials: [
      {
        id: "whatsapp",
        label: "WhatsApp",
        handle: "0819 1841 3586",
        url: "https://wa.me/6281918413586",
      },
      {
        id: "instagram",
        label: "Instagram",
        handle: "@mziidann",
        url: "https://www.instagram.com/mziidann",
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        handle: "linkedin.com/in/muhamadzidann",
        url: "https://www.linkedin.com/in/muhamadzidann",
      },
      {
        id: "showreel",
        label: "Showreel",
        handle: "bit.ly/3YMdbcz",
        url: "https://bit.ly/3YMdbcz",
      },
      {
        id: "canva",
        label: "Portfolio (Canva)",
        handle: "portfoliomziidann.my.canva.site",
        url: "https://portfoliomziidann.my.canva.site/",
      },
    ],
  },

  // Video unggulan yang dibuka dari tombol utama di Hero
  featuredVideoId: "uDj3LN-eJfA",

  // Opsi filter kategori (urutan tepat sesuai kebutuhan)
  categories: [
    { key: "All", labelID: "Semua", labelEN: "All" },
    { key: "Commercial", labelID: "Commercial", labelEN: "Commercial" },
    { key: "Podcast & YouTube", labelID: "Podcast & YouTube", labelEN: "Podcast & YouTube" },
    { key: "Short Film", labelID: "Short Film", labelEN: "Short Film" },
    { key: "Music Video", labelID: "Music Video", labelEN: "Music Video" },
    { key: "Vertical Reels", labelID: "Vertical Reels (9:16)", labelEN: "Vertical Reels (9:16)" },
  ],

  // Opsi filter dropdown Client / Channel
  channels: [
    "All Channels",
    "Wekwek Films",
    "Prospace Office Furniture",
    "Widagdo Agro",
    "Red Valley Band",
    "Sineas Merdeka Malang",
    "Keisya Levronka Channel",
    "Joaquine Bernessa",
  ],

  // Semua string antarmuka dalam ID & EN
  i18n: {
    id: {
      pageTitle: "Portfolio Muhamad Rusqi Zidan — Videographer, Video Editor, Filmmaker",
      metaDescription:
        "Portofolio Muhamad Rusqi Zidan: produksi video komersial, konten YouTube, podcast, editing, color grading, video musik, serta film pendek. Berbasis di Tangerang dan Jakarta.",

      nav: {
        work: "Karya",
        services: "Layanan",
        about: "Tentang",
        contact: "Kontak",
        openBadge: "OPEN FOR PROJECT",
        menuOpen: "Buka menu navigasi",
        menuClose: "Tutup menu navigasi",
        langToggleLabel: "Pilih bahasa",
      },

      hero: {
        portfolioTitle: "Muhamad Rusqi Zidan",
        eyebrow: "Producer, Creative Director, Line Producer, Videographer, Video Editor, AI Video Editor, Production Assistant, Filmmaker",
        mobileEyebrow: "PRODUCER • CREATIVE DIRECTOR • FILMMAKER",
        locationBadge: "Based in Indonesia • Filmmaker & Producer",
        headlineParts: {
          before: "Visual yang dirancang untuk membangun ",
          accent: "kepercayaan audiens.",
        },
        subtitle:
          "Produksi video dan konten komersial, konten YouTube, podcast, video musik, video editing, color grading, dan film pendek",
        socialsLabel: "Kontak & Media Sosial",
        emailLabel: "Email",
        primaryCta: "Tonton Karya Utama",
        primaryBadge: "03:58",
        secondaryCta: "Tonton Showreel",
        featuredTag: "Karya Utama",
        featuredTitle: "Red Valley - Marah",
        featuredMeta: "Official Music Video · 03:58",
        scrollHint: "Gulir untuk melihat karya",
        scrollAria: "Gulir ke Karya Pilihan",
      },

      work: {
        eyebrow: "Portofolio Video",
        heading: "Karya Pilihan",
        filterAria: "Filter kategori video",
        channelFilterLabel: "Klien / Channel",
        channelAllLabel: "Semua Channel",
        showingPrefix: "Menampilkan",
        showingMid: "dari",
        showingSuffix: "video",
        showingReelsSuffix: "konten vertikal",
        landscapeLabel: "Proyek Lanskap (16:9)",
        verticalLabel: "Konten Vertikal (9:16)",
        verticalBadge: "9:16 Vertical",
        verticalHint: "Orientasi Portrait 9:16",
        verticalEmptyTitle: "Belum Ada Konten Vertikal yang Cocok",
        verticalEmptyBody:
          "Coba ubah filter channel atau reset filter untuk melihat seluruh konten vertikal 9:16.",
        emptyTitle: "Tidak ada video yang cocok",
        emptyBody: "Coba ubah pilihan kategori atau channel untuk melihat karya lainnya.",
        resetFilters: "Reset filter",
        roleCheckHint: "Peran perlu dikonfirmasi",
        playVideo: "Putar Video",
        openInstagram: "Buka di Instagram",
        openTikTok: "Buka di TikTok",
        expandEmbed: "Perbesar",
      },

      services: {
        eyebrow: "Layanan",
        heading: "Pendekatan Terarah untuk Setiap Produksi",
        closingLine:
          "Setiap proyek punya kebutuhan yang berbeda. Kirimkan gambaran singkatmu melalui email untuk berdiskusi dan mendapatkan penawaran yang sesuai.",
        closingCta: "Hubungi via email",
        mobileCta: "Diskusikan Proyek Anda",
        items: [
          {
            number: "01",
            title: "Produksi Video & Konten Komersial",
            body: "Perencanaan konsep, pengambilan gambar, dan tata cahaya untuk kampanye brand, video produk, konten media sosial, dokumentasi acara, serta profil perusahaan sesuai tujuan bisnis.",
          },
          {
            number: "02",
            title: "Video Editing & Color Grading",
            body: "Penyusunan ritme cerita, penataan audio yang bersih, dan pewarnaan sinematik di DaVinci Resolve maupun CapCut agar rekaman mentah siap tayang secara maksimal.",
          },
          {
            number: "03",
            title: "Konten YouTube & Podcast",
            body: "Alur kerja menyeluruh mulai dari penyusunan konsep, tata multi kamera, pencahayaan, perekaman audio, hingga editing untuk mendukung pertumbuhan kanal secara konsisten.",
          },
          {
            number: "04",
            title: "Produksi Film Pendek & Video Musik",
            body: "Menerjemahkan naskah dan konsep kreatif menjadi eksekusi syuting yang tertib, mengoordinasikan kru serta jadwal produksi, hingga hasil akhir siap tayang di festival maupun rilis resmi.",
          },
        ],
      },

      about: {
        eyebrow: "Profil",
        heading: "Tentang Saya",
        body: "Saya Muhamad Rusqi Zidan, videografer, video editor, dan pembuat film berbasis di Tangerang dan Jakarta, lulusan Ilmu Komunikasi (konsentrasi Broadcasting) Universitas Merdeka Malang. Pengalaman bekerja di lingkungan tim internal perusahaan maupun agensi kreatif membiasakan saya mematangkan konsep sejak tahap awal sebelum kamera menyala. Cara kerja ini menjaga proses syuting tetap rapi, meminimalkan revisi yang tidak perlu, serta membantu bisnis menghadirkan video yang dipercaya audiens.",
        facts: [
          { label: "Basis", value: "Tangerang & Jakarta" },
          { label: "Fokus", value: "Komersial, YouTube & Film" },
          { label: "Pendidikan", value: "S.I.Kom. Broadcasting, Unmer Malang" },
        ],
      },

      contact: {
        eyebrow: "Kontak",
        heading: "Mari wujudkan proyek videomu berikutnya.",
        description:
          "Ceritakan sedikit tentang brand, tujuan video, dan perkiraan jadwalmu melalui email atau profil sosial di bawah. Jadwal diskusi bersifat fleksibel sesuai kesepakatan.",
        showreelCta: "Tonton Showreel",
        emailLabel: "Email Langsung",
        copyEmail: "Salin Email",
        copiedToast: "Alamat email berhasil disalin",
        socialsLabel: "Profil & Showreel",
      },

      modal: {
        close: "Tutup",
        channelLabel: "Channel / Klien",
        roleLabel: "Peran",
        durationLabel: "Durasi",
        dateLabel: "Tanggal Rilis",
        viewsLabel: "Penayangan",
        categoryLabel: "Kategori",
        watchYouTube: "Tonton di YouTube",
        watchTikTok: "Tonton di TikTok",
        openInstagram: "Buka di Instagram",
        tiktokFallbackNote:
          "Jika pemutar sematan tidak tampil di browsermu, gunakan tombol di bawah untuk membuka video langsung di TikTok.",
        instagramFallbackNote:
          "Instagram terkadang membatasi pemutaran sematan tanpa login. Gunakan tombol di bawah untuk menonton langsung di Instagram.",
        emailInquiry: "Diskusi via Email",
      },

      footer: {
        copyright: "© 2026 Muhamad Rusqi Zidan. Tangerang & Jakarta, Indonesia.",
      },
    },

    en: {
      pageTitle: "Portfolio Muhamad Rusqi Zidan — Videographer, Video Editor, Filmmaker",
      metaDescription:
        "Portfolio of Muhamad Rusqi Zidan: commercial video and content production, YouTube content, podcasts, editing, color grading, music videos, and short films. Based in Tangerang and Jakarta.",

      nav: {
        work: "Work",
        services: "Services",
        about: "About",
        contact: "Contact",
        openBadge: "OPEN FOR PROJECT",
        menuOpen: "Open navigation menu",
        menuClose: "Close navigation menu",
        langToggleLabel: "Select language",
      },

      hero: {
        portfolioTitle: "Muhamad Rusqi Zidan",
        eyebrow: "Producer, Creative Director, Line Producer, Videographer, Video Editor, AI Video Editor, Production Assistant, Filmmaker",
        mobileEyebrow: "PRODUCER • CREATIVE DIRECTOR • FILMMAKER",
        locationBadge: "Based in Indonesia • Filmmaker & Producer",
        headlineParts: {
          before: "Visuals built to earn your ",
          accent: "audience's trust.",
        },
        subtitle:
          "Commercial video and content production, YouTube content, podcasts, music video, video editing, color grading, and short films",
        socialsLabel: "Contact & Social Profiles",
        emailLabel: "Email",
        primaryCta: "Watch Featured Video",
        primaryBadge: "03:58",
        secondaryCta: "Watch Showreel",
        featuredTag: "Featured Work",
        featuredTitle: "Red Valley - Marah",
        featuredMeta: "Official Music Video · 03:58",
        scrollHint: "Scroll to explore",
        scrollAria: "Scroll to Selected Works",
      },

      work: {
        eyebrow: "Video Portfolio",
        heading: "Selected Works",
        filterAria: "Filter video category",
        channelFilterLabel: "Client / Channel",
        channelAllLabel: "All Channels",
        showingPrefix: "Showing",
        showingMid: "of",
        showingSuffix: "videos",
        showingReelsSuffix: "vertical reels",
        landscapeLabel: "Landscape Projects (16:9)",
        verticalLabel: "Vertical Reels (9:16)",
        verticalBadge: "9:16 Vertical",
        verticalHint: "Portrait 9:16",
        verticalEmptyTitle: "No Matching Vertical Reels",
        verticalEmptyBody:
          "Try switching the channel filter or reset filters to browse all 9:16 vertical reels.",
        emptyTitle: "No matching videos",
        emptyBody: "Try switching the category or channel filter to browse other works.",
        resetFilters: "Reset filters",
        roleCheckHint: "Role pending verification",
        playVideo: "Play Video",
        openInstagram: "Open on Instagram",
        openTikTok: "Open on TikTok",
        expandEmbed: "Expand",
      },

      services: {
        eyebrow: "Services",
        heading: "Focused Production from Brief to Final Cut",
        closingLine:
          "Every project has a different scope. Send a brief overview via email to discuss your goals and timeline.",
        closingCta: "Get in touch via email",
        mobileCta: "Discuss Your Project",
        items: [
          {
            number: "01",
            title: "Commercial Video & Content Production",
            body: "Concept planning, shooting, and lighting for brand campaigns, product showcases, social media video content, events, and company profiles tailored to business goals.",
          },
          {
            number: "02",
            title: "Video Editing & Color Grading",
            body: "Disciplined pacing, clean audio balancing, and cinematic color grading in DaVinci Resolve and CapCut so raw footage turns into a clear, engaging story.",
          },
          {
            number: "03",
            title: "YouTube & Podcast Production",
            body: "Complete workflow covering concept alignment, multi camera setup, lighting, audio capture, and editing built for consistent channel growth.",
          },
          {
            number: "04",
            title: "Short Film & Music Video Production",
            body: "Turning scripts and creative treatments into organized shoots, coordinating crew and production schedules, and delivering festival or release ready visuals.",
          },
        ],
      },

      about: {
        eyebrow: "Profile",
        heading: "About Me",
        body: "I am Muhamad Rusqi Zidan, a videographer, video editor, and filmmaker based in Tangerang and Jakarta, holding a Bachelor's degree in Communication Science (Broadcasting) from Universitas Merdeka Malang. Working across both internal brand teams and creative agencies taught me one simple habit: clarify the brief and concept before the camera rolls. That approach keeps shoots calm, cuts unnecessary revisions, and helps businesses produce videos that audiences actually trust.",
        facts: [
          { label: "Based In", value: "Tangerang & Jakarta" },
          { label: "Focus", value: "Commercial, YouTube & Film" },
          { label: "Education", value: "B.A. Communication (Broadcasting)" },
        ],
      },

      contact: {
        eyebrow: "Contact",
        heading: "Let's make your next video worth watching.",
        description:
          "Tell me a little about your brand, project goals, and target schedule via email or the social profiles below. Discussion schedules are flexible by arrangement.",
        showreelCta: "Watch Showreel",
        emailLabel: "Direct Email",
        copyEmail: "Copy Email",
        copiedToast: "Email address copied to clipboard",
        socialsLabel: "Profiles & Showreel",
      },

      modal: {
        close: "Close",
        channelLabel: "Channel / Client",
        roleLabel: "Role",
        durationLabel: "Duration",
        dateLabel: "Release Date",
        viewsLabel: "Views",
        categoryLabel: "Category",
        watchYouTube: "Watch on YouTube",
        watchTikTok: "Watch on TikTok",
        openInstagram: "Open on Instagram",
        tiktokFallbackNote:
          "If the embedded player is blocked by your browser settings, use the button below to watch directly on TikTok.",
        instagramFallbackNote:
          "Instagram sometimes limits embedded playback without login. Use the button below to watch directly on Instagram.",
        emailInquiry: "Inquire via Email",
      },

      footer: {
        copyright: "© 2026 Muhamad Rusqi Zidan. Tangerang & Jakarta, Indonesia.",
      },
    },
  },

  /**
   * 27 VIDEO YOUTUBE LANSKAP (DIURUTKAN DARI TERBARU KE TERLAMA BY sortDate)
   */
  youtubeVideos: [
    {
      id: "ZxP214jJXnE",
      title: "Showroom Introduction Video | Prospace Office Furniture Display Asset",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      aspectRatio: "16:9",
      sortDate: "2026-11-01",
      displayDate: "November 2026",
      embedUrl: "https://www.youtube.com/embed/ZxP214jJXnE",
      isUnlisted: true,
    },
    {
      id: "yc5cxNF-xCk",
      title: "AI Discussion Podcast with Mr. John (Mandarin) | Silvia He (Prospace) Content",
      channelName: "Prospace Office Furniture",
      category: "Podcast & YouTube",
      role: "Videographer & Video Editor",
      aspectRatio: "16:9",
      sortDate: "2026-11-01",
      displayDate: "November 2026",
      embedUrl: "https://www.youtube.com/embed/yc5cxNF-xCk",
      isUnlisted: true,
    },
    {
      id: "VKYVzXx9CKc",
      title: "4 Pilihan Meja Kerja Personal untuk Kantor Modern | PROSPACE",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Videographer & Video Editor",
      aspectRatio: "16:9",
      duration: "03:35",
      sortDate: "2026-10-09",
      displayDate: "Oct 2026",
      youtubeUrl: "https://www.youtube.com/watch?v=VKYVzXx9CKc",
    },
    {
      id: "8p8-K0PFWnI",
      title: "PT Starlead Technology Indonesia Documentary 2026 | Long Form Documentary",
      channelName: "Prospace Office Furniture",
      category: "Commercial",
      role: "Creative Director, Videographer & Video Editor",
      aspectRatio: "16:9",
      sortDate: "2026-08-01",
      displayDate: "August 2026",
      embedUrl: "https://www.youtube.com/embed/8p8-K0PFWnI",
      isUnlisted: true,
    },
    {
      id: "X3aeKF0-IiA",
      title: "Yuk Intip Koleksi Senjata drg. Rio Suryantoro",
      channelName: "Widagdo Agro",
      category: "Podcast & YouTube",
      role: "Videographer & Video Editor",
      aspectRatio: "16:9",
      duration: "10:31",
      sortDate: "2026-01-14",
      displayDate: "Jan 2026",
      youtubeUrl: "https://www.youtube.com/watch?v=X3aeKF0-IiA",
    },
    {
      id: "0GaBD0G0VGc",
      title: "Perawatan Saluran Akar: 1 Visit vs Multi Visit 😱",
      channelName: "Widagdo Agro",
      category: "Podcast & YouTube",
      role: "Videographer & Video Editor",
      aspectRatio: "16:9",
      duration: "51:53",
      sortDate: "2025-12-16",
      displayDate: "Dec 2025",
      youtubeUrl: "https://www.youtube.com/watch?v=0GaBD0G0VGc",
    },
    {
      id: "jaLx7FTyIJQ",
      title: "Padel Sampai Lupa Kesehatan ‼️",
      channelName: "Widagdo Agro",
      category: "Podcast & YouTube",
      role: "Videographer & Video Editor",
      aspectRatio: "16:9",
      duration: "03:28",
      sortDate: "2025-11-07",
      displayDate: "Nov 2025",
      youtubeUrl: "https://www.youtube.com/watch?v=jaLx7FTyIJQ",
    },
    {
      id: "PVythFLl-gk",
      title: "Suka Minum Matcha? Ini yang Terjadi pada Mulut Kamu",
      channelName: "Widagdo Agro",
      category: "Podcast & YouTube",
      role: "Videographer & Video Editor",
      aspectRatio: "16:9",
      duration: "07:02",
      sortDate: "2025-10-15",
      displayDate: "Oct 2025",
      youtubeUrl: "https://www.youtube.com/watch?v=PVythFLl-gk",
    },
    {
      id: "uDj3LN-eJfA",
      title: "Red Valley - Marah (Official Music Video)",
      channelName: "Red Valley Band",
      category: "Music Video",
      role: "Producer, Editor & Colorist",
      aspectRatio: "16:9",
      duration: "03:58",
      sortDate: "2025-09-03",
      displayDate: "Sep 2025",
      youtubeUrl: "https://www.youtube.com/watch?v=uDj3LN-eJfA",
    },
    {
      id: "VbxqlJ0JFLY",
      title: "Semudah Itu Megang Pasien Anak 👶 Beneran?! — drg. Aliyah, Sp.KGA",
      channelName: "Widagdo Agro",
      category: "Podcast & YouTube",
      role: "Videographer & Video Editor",
      aspectRatio: "16:9",
      duration: "01:26:41",
      sortDate: "2025-08-13",
      displayDate: "Aug 2025",
      youtubeUrl: "https://www.youtube.com/watch?v=VbxqlJ0JFLY",
    },
    {
      id: "kEZv65_NcCk",
      title: "Saudade - Official Trailer (2025)",
      channelName: "Wekwek Films",
      category: "Short Film",
      role: "Producer",
      aspectRatio: "16:9",
      duration: "00:51",
      sortDate: "2025-07-01",
      displayDate: "Jul 2025",
      youtubeUrl: "https://www.youtube.com/watch?v=kEZv65_NcCk",
    },
    {
      id: "DXrPDzSiC14",
      title: "Luka Pada Jahitan - Official Trailer (2025)",
      channelName: "Wekwek Films",
      category: "Short Film",
      role: "Producer",
      aspectRatio: "16:9",
      duration: "01:01",
      sortDate: "2025-07-01",
      displayDate: "Jul 2025",
      youtubeUrl: "https://www.youtube.com/watch?v=DXrPDzSiC14",
    },
    {
      id: "n2vBK_jNj_U",
      title: "Dokter Gigi Harus Tahan Mental‼️ Capek Pasien Suka Nawar 🔥 drg. James Handojo, Sp.Pros",
      channelName: "Widagdo Agro",
      category: "Podcast & YouTube",
      role: "Videographer & Video Editor",
      aspectRatio: "16:9",
      duration: "01:17:43",
      sortDate: "2025-05-20",
      displayDate: "May 2025",
      youtubeUrl: "https://www.youtube.com/watch?v=n2vBK_jNj_U",
    },
    {
      id: "f_iYClR1lWc",
      title: "Beberapa Hal yang Terbenam - Trailer (2025)",
      channelName: "Sineas Merdeka Malang",
      category: "Short Film",
      role: "Producer",
      aspectRatio: "16:9",
      duration: "01:20",
      sortDate: "2025-03-26",
      displayDate: "Mar 2025",
      youtubeUrl: "https://www.youtube.com/watch?v=f_iYClR1lWc",
    },
    {
      id: "P5gDTUh2CW8",
      title: "Yang Mau Cabut Tonton Ini ⚠️ Meninggal karena Cabut Gigi Belakang ‼️",
      channelName: "Widagdo Agro",
      category: "Podcast & YouTube",
      role: "Videographer & Video Editor",
      aspectRatio: "16:9",
      duration: "36:04",
      sortDate: "2025-02-25",
      displayDate: "Feb 2025",
      youtubeUrl: "https://www.youtube.com/watch?v=P5gDTUh2CW8",
    },
    {
      id: "1Xz7ee0ceYY",
      title: "Jangan Ditambal‼️ Ini yang Harus Dilakukan 🦷🪥 Dr. drg. Wisnu Putranto, Sp.KG, Subsp.KR(K)",
      channelName: "Widagdo Agro",
      category: "Podcast & YouTube",
      role: "Videographer & Video Editor",
      aspectRatio: "16:9",
      duration: "01:29:15",
      sortDate: "2025-02-05",
      displayDate: "Feb 2025",
      youtubeUrl: "https://www.youtube.com/watch?v=1Xz7ee0ceYY",
    },
    {
      id: "bICeaR-4l78",
      title: "Dijual! FX Impact M3 Upgrade",
      channelName: "Widagdo Agro",
      category: "Podcast & YouTube",
      role: "Videographer & Video Editor",
      aspectRatio: "16:9",
      duration: "24:53",
      sortDate: "2024-12-28",
      displayDate: "Dec 2024",
      youtubeUrl: "https://www.youtube.com/watch?v=bICeaR-4l78",
    },
    {
      id: "QRE6MDZfGdc",
      title: "Murah! Siapa Cepat Dia Dapat — Buatan Amerika",
      channelName: "Widagdo Agro",
      category: "Podcast & YouTube",
      role: "Videographer & Video Editor",
      aspectRatio: "16:9",
      duration: "12:55",
      sortDate: "2024-12-09",
      displayDate: "Dec 2024",
      youtubeUrl: "https://www.youtube.com/watch?v=QRE6MDZfGdc",
    },
    {
      id: "xp6_o7Ha-iE",
      title: "Graveyard Shift - Short Movie (2024) | DOSS One Minute Film Festival",
      channelName: "Wekwek Films",
      category: "Short Film",
      role: "Producer, Online Editor & Colorist",
      aspectRatio: "16:9",
      duration: "01:10",
      sortDate: "2024-11-15",
      displayDate: "Nov 2024",
      youtubeUrl: "https://www.youtube.com/watch?v=xp6_o7Ha-iE",
    },
    {
      id: "4geWoP-Fmy8",
      title: "Keisya Levronka - Bahagia Tanpaku (Official Music Video)",
      channelName: "Keisya Levronka Channel",
      category: "Music Video",
      role: "Runner",
      aspectRatio: "16:9",
      duration: "04:38",
      sortDate: "2024-09-26",
      displayDate: "Sep 2024",
      youtubeUrl: "https://www.youtube.com/watch?v=4geWoP-Fmy8",
    },
    {
      id: "KyyqFN8uVXs",
      title: "#Challenge Tebak Bibir (Masih Sama Justin)",
      channelName: "Joaquine Bernessa",
      category: "Podcast & YouTube",
      role: "Videographer & Video Editor",
      aspectRatio: "16:9",
      duration: "11:27",
      sortDate: "2021-03-20",
      displayDate: "Mar 2021",
      youtubeUrl: "https://www.youtube.com/watch?v=KyyqFN8uVXs",
    },
    {
      id: "t4tiDRbF8F0",
      title: "#Q&A Joa \"Udah Boleh Pacaran???\" (with Justin)",
      channelName: "Joaquine Bernessa",
      category: "Podcast & YouTube",
      role: "Videographer & Video Editor",
      aspectRatio: "16:9",
      duration: "12:07",
      sortDate: "2021-03-13",
      displayDate: "Mar 2021",
      youtubeUrl: "https://www.youtube.com/watch?v=t4tiDRbF8F0",
    },
    {
      id: "XeR2AWRGhek",
      title: "Kesalahan Terbesar (Cover by Joaquine) — #MiniSeries #AkuMenyesal",
      channelName: "Joaquine Bernessa",
      category: "Music Video",
      role: "Videographer & Video Editor",
      aspectRatio: "16:9",
      duration: "05:44",
      sortDate: "2021-03-05",
      displayDate: "Mar 2021",
      youtubeUrl: "https://www.youtube.com/watch?v=XeR2AWRGhek",
    },
    {
      id: "dxiCXc7uUns",
      title: "Blue Jeans (Cover by Joaquine) — #MiniSeries #BelumBisaMoveOn",
      channelName: "Joaquine Bernessa",
      category: "Music Video",
      role: "Videographer & Video Editor",
      aspectRatio: "16:9",
      duration: "03:29",
      sortDate: "2021-02-26",
      displayDate: "Feb 2021",
      youtubeUrl: "https://www.youtube.com/watch?v=dxiCXc7uUns",
    },
    {
      id: "9j33zShdhuA",
      title: "Just for a Moment (Cover by Joaquine ft. Deven)",
      channelName: "Joaquine Bernessa",
      category: "Music Video",
      role: "Videographer & Video Editor",
      aspectRatio: "16:9",
      duration: "03:20",
      sortDate: "2021-02-15",
      displayDate: "Feb 2021",
      youtubeUrl: "https://www.youtube.com/watch?v=9j33zShdhuA",
    },
    {
      id: "K744fHUlgOg",
      title: "Jajan-Jajan di Pantjoran... #JoaVlog",
      channelName: "Joaquine Bernessa",
      category: "Podcast & YouTube",
      role: "Videographer & Video Editor",
      aspectRatio: "16:9",
      duration: "14:13",
      sortDate: "2021-02-03",
      displayDate: "Feb 2021",
      youtubeUrl: "https://www.youtube.com/watch?v=K744fHUlgOg",
    },
    {
      id: "CJw3msPX5CU",
      title: "Drivers License (Cover by Joaquine)",
      channelName: "Joaquine Bernessa",
      category: "Music Video",
      role: "Videographer & Video Editor",
      aspectRatio: "16:9",
      duration: "04:14",
      sortDate: "2021-01-27",
      displayDate: "Jan 2021",
      youtubeUrl: "https://www.youtube.com/watch?v=CJw3msPX5CU",
    },
  ],

  /**
   * SLOT VERTICAL REELS (9:16) — INSTAGRAM REELS & TIKTOK
   * Tambahkan item di sini kapan pun kamu sudah punya URL exact & ID numerik TikTok.
   *
   * Contoh format objek:
   * {
   *   id: "7706488650691022100",       // ID numerik TikTok atau shortcode Instagram Reel
   *   platform: "tiktok",              // "tiktok" | "instagram"
   *   title: "Judul Reel / Konten",
   *   channelName: "Nama Brand",
   *   category: "Commercial",
   *   role: "Videographer & Video Editor",
   *   aspectRatio: "9:16",
   *   duration: "00:45",               // Opsional
   *   sortDate: "2026-10-01",
   *   displayDate: "Oct 2026",
   *   url: "https://www.tiktok.com/@username/video/7706488650691022100",
   *   thumbnail: ""                    // Opsional: path lokal di assets/
   * }
   */
  verticalReels: [],
};
