// Inisialisasi ikon Lucide
lucide.createIcons();

// Toggle Menu Mobile
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("show");
  });

  // Tutup menu mobile saat link diklik
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("show");
    });
  });
}

// ==========================================
// ANIMASI KALEM: PRELOADER 1-100%, SCROLL REVEAL, STAGGER, PARALLAX, PROGRESS BAR, AMBIENT & SPOTLIGHT
// ==========================================
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;
const isTouchDevice = window.matchMedia(
  "(hover: none), (pointer: coarse)",
).matches;

const sitePreloader = document.getElementById("site-preloader");
const preloaderFill = document.getElementById("preloader-fill");
const preloaderPercent = document.getElementById("preloader-percent");
const preloaderStatus = document.getElementById("preloader-status");
const MIN_PRELOADER_MS = 3800; // Durasi target 1% -> 100% (~3,8 detik)
const MAX_PRELOADER_MS = 5400; // Batas aman maksimal (~5,4 detik)

function setPreloaderVisual(percent) {
  const clamped = Math.max(1, Math.min(100, Math.round(percent)));
  if (preloaderFill) preloaderFill.style.width = `${clamped}%`;
  if (preloaderPercent) preloaderPercent.textContent = `${clamped}%`;
  if (preloaderStatus) {
    if (clamped < 40) {
      preloaderStatus.textContent = "Memuat halaman...";
    } else if (clamped < 80) {
      preloaderStatus.textContent = "Menyiapkan konten...";
    } else if (clamped < 100) {
      preloaderStatus.textContent = "Hampir selesai...";
    } else {
      preloaderStatus.textContent = "Selesai";
    }
  }
}

if (sitePreloader) {
  if (prefersReducedMotion) {
    setPreloaderVisual(100);
    sitePreloader.classList.add("is-hidden");
    sitePreloader.remove();
  } else {
    const preloaderStart = Date.now();
    let currentPercent = 1;
    let windowLoaded = false;
    let preloaderClosed = false;
    let closeTimeoutId = null;

    setPreloaderVisual(currentPercent);

    const finishPreloader = () => {
      if (preloaderClosed) return;
      preloaderClosed = true;
      clearInterval(counterInterval);
      clearTimeout(fallbackTimer);
      clearTimeout(closeTimeoutId);

      currentPercent = 100;
      setPreloaderVisual(100);

      setTimeout(() => {
        sitePreloader.classList.add("is-hidden");
        setTimeout(() => {
          sitePreloader.remove();
        }, 600);
      }, 220);
    };

    const counterInterval = setInterval(() => {
      if (preloaderClosed) return;
      const elapsed = Date.now() - preloaderStart;
      const ceiling = windowLoaded ? 100 : 94;
      const targetFromTime = Math.min(
        ceiling,
        Math.max(1, Math.round(1 + (elapsed / MIN_PRELOADER_MS) * 98)),
      );

      if (currentPercent < targetFromTime) {
        const step =
          windowLoaded && targetFromTime - currentPercent > 8 ? 3 : 1;
        currentPercent = Math.min(targetFromTime, currentPercent + step);
        setPreloaderVisual(currentPercent);
      }

      if (
        windowLoaded &&
        elapsed >= MIN_PRELOADER_MS &&
        currentPercent >= 100
      ) {
        finishPreloader();
      }
    }, 36);

    const scheduleFinishAfterMinTime = () => {
      if (preloaderClosed || closeTimeoutId) return;
      windowLoaded = true;
      const remaining = Math.max(
        0,
        MIN_PRELOADER_MS - (Date.now() - preloaderStart),
      );
      closeTimeoutId = setTimeout(finishPreloader, remaining);
    };

    window.addEventListener("load", scheduleFinishAfterMinTime, { once: true });
    const fallbackTimer = setTimeout(finishPreloader, MAX_PRELOADER_MS);
  }
}

const toastEl = document.createElement("div");
toastEl.className = "site-toast";
toastEl.setAttribute("role", "status");
toastEl.setAttribute("aria-live", "polite");
document.body.appendChild(toastEl);

let toastTimer = null;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2400);
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    await navigator.clipboard.writeText(text);
  } else {
    const tempInput = document.createElement("input");
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand("copy");
    document.body.removeChild(tempInput);
  }
}

const progressBar = document.createElement("div");
progressBar.className = "scroll-progress-bar";
progressBar.setAttribute("aria-hidden", "true");
document.body.appendChild(progressBar);

const backToTopBtn = document.createElement("button");
backToTopBtn.type = "button";
backToTopBtn.className = "back-to-top-btn";
backToTopBtn.setAttribute("aria-label", "Kembali ke atas");
backToTopBtn.innerHTML = "&uarr;";
document.body.appendChild(backToTopBtn);

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion ? "auto" : "smooth",
  });
});

// Ambient glow lembut di Hero & Works
const heroSectionEl = document.getElementById("home");
const darkWorksShowcase = document.querySelector(".work-showcase.dark-theme");

function appendAmbientOrb(parentEl, extraClass) {
  if (!parentEl || prefersReducedMotion) return;
  const orb = document.createElement("span");
  orb.className = `ambient-orb ${extraClass}`;
  orb.setAttribute("aria-hidden", "true");
  parentEl.prepend(orb);
}

appendAmbientOrb(heroSectionEl, "ambient-orb--hero");
appendAmbientOrb(darkWorksShowcase, "ambient-orb--works");

// Rotating role sub-headline di Hero
const rotatingRoleEl = document.getElementById("rotating-role");
const rolePhrases = [
  "Junior Developer",
  "Frontend & UI Enthusiast",
  "Python & Django Learner",
];

if (rotatingRoleEl && !prefersReducedMotion && rolePhrases.length > 1) {
  let roleIndex = 0;
  setInterval(() => {
    roleIndex = (roleIndex + 1) % rolePhrases.length;
    rotatingRoleEl.classList.add("is-fading");
    setTimeout(() => {
      rotatingRoleEl.textContent = rolePhrases[roleIndex];
      rotatingRoleEl.classList.remove("is-fading");
    }, 220);
  }, 3400);
}

// Tombol Copy Link Anchor di setiap Section Heading
document.querySelectorAll("section[id] .section-heading").forEach((heading) => {
  const parentSection = heading.closest("section[id]");
  const secId = parentSection ? parentSection.getAttribute("id") : "";
  if (!secId) return;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "heading-anchor-btn";
  btn.title = `Salin tautan #${secId}`;
  btn.setAttribute("aria-label", `Salin tautan bagian ${secId}`);
  btn.textContent = "#";

  btn.addEventListener("click", async (e) => {
    e.stopPropagation();
    const shareUrl = `${window.location.origin}${window.location.pathname}#${secId}`;
    try {
      await copyTextToClipboard(shareUrl);
      showToast(`Link #${secId} disalin`);
    } catch (err) {
      showToast(`Bagian: #${secId}`);
    }
  });

  heading.appendChild(btn);
});

// Garis aksen mengalir pada section heading
const sectionHeadings = document.querySelectorAll(".section-heading");
const headingObserver =
  !prefersReducedMotion && "IntersectionObserver" in window
    ? new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("heading-line-active");
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.35,
        },
      )
    : null;

sectionHeadings.forEach((heading) => {
  if (headingObserver) {
    headingObserver.observe(heading);
  } else {
    heading.classList.add("heading-line-active");
  }
});

const revealObserver =
  !prefersReducedMotion && "IntersectionObserver" in window
    ? new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.12,
          rootMargin: "0px 0px -30px 0px",
        },
      )
    : null;

function applySmoothReveal(selector, step = 75, root = document) {
  const items = root.querySelectorAll(selector);
  items.forEach((el, idx) => {
    if (el.closest(".modal-backdrop")) return;
    el.classList.remove("is-visible");
    el.classList.add("anim-reveal");
    el.style.setProperty("--stagger-delay", `${(idx % 4) * step}ms`);

    if (revealObserver) {
      revealObserver.observe(el);
    } else {
      el.classList.add("is-visible");
    }
  });
}

applySmoothReveal(".about-photo-wrapper, .about-details, .about-block", 80);
applySmoothReveal(".skill-card", 85);
applySmoothReveal(".works-top-bar, .works-controls-row", 70);
applySmoothReveal(".showcase-main, .styling-right-grid .photo-frame", 65);
applySmoothReveal(".gallery-header, .gallery-item", 75);
applySmoothReveal(".info-card", 90);

// Pointer spotlight & micro-tilt halus pada kartu (non-touch & non-reduced-motion)
function bindSpotlightAndTilt(selector, maxTiltDeg = 3) {
  if (prefersReducedMotion || isTouchDevice) return;

  document.querySelectorAll(selector).forEach((card) => {
    if (card.dataset.spotlightBound === "true") return;
    card.dataset.spotlightBound = "true";

    let frameId = null;

    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const relX = (e.clientX - rect.left) / rect.width;
      const relY = (e.clientY - rect.top) / rect.height;
      const spotX = `${Math.max(0, Math.min(100, relX * 100)).toFixed(1)}%`;
      const spotY = `${Math.max(0, Math.min(100, relY * 100)).toFixed(1)}%`;
      const tiltY = ((relX - 0.5) * maxTiltDeg * 2).toFixed(2);
      const tiltX = ((0.5 - relY) * maxTiltDeg * 2).toFixed(2);

      if (frameId) cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        card.style.setProperty("--spot-x", spotX);
        card.style.setProperty("--spot-y", spotY);
        card.style.setProperty("--tilt-x", `${tiltX}deg`);
        card.style.setProperty("--tilt-y", `${tiltY}deg`);
      });
    });

    card.addEventListener("pointerleave", () => {
      if (frameId) cancelAnimationFrame(frameId);
      card.style.setProperty("--spot-x", "50%");
      card.style.setProperty("--spot-y", "50%");
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    });
  });
}

bindSpotlightAndTilt(".skill-card", 2.8);

// Highlight Link Navbar Aktif + Progress Bar + Parallax Hero Halus Saat Scroll
const sections = document.querySelectorAll("section[id]");
const heroSlot = document.querySelector(".hero-slot");
let isScrollTicking = false;

function handleScrollEffects() {
  const scrollY = window.pageYOffset || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress =
    docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

  progressBar.style.width = `${progress}%`;
  backToTopBtn.classList.toggle("show", scrollY > 420);

  // if (heroSlot && !prefersReducedMotion && window.innerWidth > 992) {
  //   const offset = Math.min(24, Math.max(-12, scrollY * 0.06));
  //   heroSlot.style.setProperty("--parallax-y", `${offset}px`);
  // } else if (heroSlot) {
  //   heroSlot.style.setProperty("--parallax-y", "0px");
  // }

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 110;
    const sectionId = current.getAttribute("id");
    const targetLink = document.querySelector(
      `.nav-menu a[href*="${sectionId}"]`,
    );

    if (targetLink) {
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        targetLink.classList.add("active");
      } else {
        targetLink.classList.remove("active");
      }
    }
  });

  isScrollTicking = false;
}

window.addEventListener(
  "scroll",
  () => {
    if (!isScrollTicking) {
      window.requestAnimationFrame(handleScrollEffects);
      isScrollTicking = true;
    }
  },
  { passive: true },
);

handleScrollEffects();

// Fitur Copy Email 1-Klik di Contact
const copyEmailBtn = document.getElementById("copy-email-btn");
const copyEmailLabel = document.getElementById("copy-email-label");

if (copyEmailBtn && copyEmailLabel) {
  const defaultEmailText = copyEmailLabel.textContent;
  let copyTimer = null;

  copyEmailBtn.addEventListener("click", async () => {
    const emailValue =
      copyEmailBtn.getAttribute("data-email") || "wildan@example.com";
    try {
      await copyTextToClipboard(emailValue);
      copyEmailBtn.classList.add("copied");
      copyEmailLabel.textContent = `Tersalin (${emailValue})`;
      showToast("Alamat email berhasil disalin");
    } catch (err) {
      copyEmailLabel.textContent = `Salin manual: ${emailValue}`;
    }

    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copyEmailBtn.classList.remove("copied");
      copyEmailLabel.textContent = defaultEmailText;
    }, 2200);
  });
}

// Catatan Belajar Cepat (localStorage + Salin + Hapus)
const studyNotesInput = document.getElementById("study-notes-input");
const studyNotesStatus = document.getElementById("study-notes-status");
const copyNotesBtn = document.getElementById("copy-notes-btn");
const clearNotesBtn = document.getElementById("clear-notes-btn");
const STUDY_NOTES_KEY = "mwm_portfolio_study_notes_v1";

if (studyNotesInput) {
  try {
    const savedNotes = localStorage.getItem(STUDY_NOTES_KEY);
    if (savedNotes) {
      studyNotesInput.value = savedNotes;
    }
  } catch (err) {
    // Abaikan jika storage diblokir
  }

  let noteSaveTimer = null;
  studyNotesInput.addEventListener("input", () => {
    if (studyNotesStatus) studyNotesStatus.textContent = "Menyimpan...";
    clearTimeout(noteSaveTimer);
    noteSaveTimer = setTimeout(() => {
      try {
        localStorage.setItem(STUDY_NOTES_KEY, studyNotesInput.value);
        if (studyNotesStatus)
          studyNotesStatus.textContent = "Tersimpan otomatis";
      } catch (err) {
        if (studyNotesStatus) studyNotesStatus.textContent = "Mode lokal";
      }
    }, 300);
  });
}

if (copyNotesBtn && studyNotesInput) {
  copyNotesBtn.addEventListener("click", async () => {
    const val = studyNotesInput.value.trim();
    if (!val) {
      showToast("Catatan masih kosong");
      return;
    }
    try {
      await copyTextToClipboard(val);
      showToast("Catatan belajar disalin");
    } catch (err) {
      showToast("Gagal menyalin catatan");
    }
  });
}

if (clearNotesBtn && studyNotesInput) {
  clearNotesBtn.addEventListener("click", () => {
    studyNotesInput.value = "";
    try {
      localStorage.removeItem(STUDY_NOTES_KEY);
    } catch (err) {
      // Abaikan jika storage diblokir
    }
    if (studyNotesStatus) studyNotesStatus.textContent = "Tersimpan otomatis";
    showToast("Catatan belajar dihapus");
  });
}

// Fitur Lightbox + Prev/Next + Keyboard + Caption
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");

const galleryPhotoList = Array.from(
  document.querySelectorAll(".photo-frame img, .gallery-item img"),
).filter((img) => img.getAttribute("src"));
let activeLightboxIndex = -1;

function showLightboxAt(index) {
  if (!lightbox || !lightboxImg || galleryPhotoList.length === 0) return;
  activeLightboxIndex =
    ((index % galleryPhotoList.length) + galleryPhotoList.length) %
    galleryPhotoList.length;
  const targetImg = galleryPhotoList[activeLightboxIndex];
  lightboxImg.src = targetImg.src;
  lightboxImg.alt = targetImg.alt || "Preview";
  if (lightboxCaption) {
    lightboxCaption.textContent = `${targetImg.alt || "Dokumentasi"} (${activeLightboxIndex + 1} / ${galleryPhotoList.length})`;
  }
  lightbox.classList.add("open");
}

function closeLightbox() {
  if (lightbox) {
    lightbox.classList.remove("open");
  }
  activeLightboxIndex = -1;
}

galleryPhotoList.forEach((img, idx) => {
  img.addEventListener("click", () => {
    if (img.style.display !== "none") {
      showLightboxAt(idx);
    }
  });
});

if (lightboxPrev) {
  lightboxPrev.addEventListener("click", (e) => {
    e.stopPropagation();
    showLightboxAt(activeLightboxIndex - 1);
  });
}

if (lightboxNext) {
  lightboxNext.addEventListener("click", (e) => {
    e.stopPropagation();
    showLightboxAt(activeLightboxIndex + 1);
  });
}

if (lightboxClose) {
  lightboxClose.addEventListener("click", closeLightbox);
}

if (lightbox) {
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });
}

// ==========================================
// WORKS / PROJECTS TERPADU + FILTER KATEGORI + SEARCH
// ==========================================
const WEB_DJANGO_PROJECTS = [
  {
    id: "web-1",
    category: "web-django",
    categoryLabel: "Web & React js",
    title: "Tugas membuat website Habbit Tracker menggunakan React Js",
    desc: "Implementasi layout antarmuka web responsif menggunakan HTML5, CSS3, dan komponen modern yang rapi.",
    tags: ["HTML5", "CSS3", "Responsive, React Js"],
    icon: "layout",
    link: "https://tugas-react-js-kelas-2-smester-01.vercel.app/",
    linkLabel: "Lihat Detail",
  },
  {
    id: "web-2",
    category: "web-django",
    categoryLabel: "Web & Reactjs",
    title: "Tugas Mendeploy Web NeoRecipes",
    desc: "latihan mendeployment sebuah website resep dengan vercel.",
    tags: ["Frontend", "JavaScript", "Workflow"],
    icon: "calendar-check",
    link: "https://neo-recipe-nine.vercel.app/",
    linkLabel: "Lihat Detail",
  },
];

const KITAB_MULAZAMAH_PROJECTS = [
  {
    id: "kitab-aqidatuna",
    category: "kitab-mulazamah",
    categoryLabel: "Kitab Mulazamah",
    title: "Aqidatuna",
    desc: "Rekaman marhalah pembelajaran kitab Aqidatuna beserta berkas PDF rujukan. Klik kartu untuk membuka daftar video dan PDF.",
    tags: ["3 Video Marhalah", "Google Drive", "PDF"],
    icon: "book-open",
    pdfUrl: "/static/Kerangka_Portofolio_aqidatuna.docx",
    marhalahVideos: [
      {
        label: "Marhalah 1",
        subtitle: "Video pembelajaran tahap 1 (Google Drive)",
        driveUrl: "https://drive.google.com/",
      },
      {
        label: "Marhalah 2",
        subtitle: "Video pembelajaran tahap 2 (Google Drive)",
        driveUrl: "https://drive.google.com/",
      },
      {
        label: "Marhalah 3",
        subtitle: "Video pembelajaran tahap 3 (Google Drive)",
        driveUrl: "https://drive.google.com/",
      },
    ],
  },
  {
    id: "kitab-fathul-ali",
    category: "kitab-mulazamah",
    categoryLabel: "Kitab Mulazamah",
    title: "Fathul-Ali'",
    desc: "Dokumentasi marhalah kajian kitab Fathul-Ali' lengkap dengan akses 3 video Google Drive dan berkas PDF.",
    tags: ["3 Video Marhalah", "Google Drive", "PDF"],
    icon: "book-open",
    pdfUrl: "/static/Kerangka_Portofolio_fathulaly.doc",
    marhalahVideos: [
      {
        label: "Marhalah 1",
        subtitle: "Video pembelajaran tahap 1 (Google Drive)",
        driveUrl: "https://drive.google.com/",
      },
      {
        label: "Marhalah 2",
        subtitle: "Video pembelajaran tahap 2 (Google Drive)",
        driveUrl: "https://drive.google.com/",
      },
      {
        label: "Marhalah 3",
        subtitle: "Video pembelajaran tahap 3 (Google Drive)",
        driveUrl: "https://drive.google.com/",
      },
    ],
  },
  {
    id: "kitab-nabiyyuna",
    category: "kitab-mulazamah",
    categoryLabel: "Kitab Mulazamah",
    title: "Nabiyyuna",
    desc: "Arsip 3 video marhalah Google Drive untuk kitab Nabiyyuna serta tombol cepat untuk membuka dokumen PDF.",
    tags: ["3 Video Marhalah", "Google Drive", "PDF"],
    icon: "book-open",
    pdfUrl: "/static/Kerangka_Portofolio_nabiyuna.doc",
    marhalahVideos: [
      {
        label: "Marhalah 1",
        subtitle: "Video pembelajaran tahap 1 (Google Drive)",
        driveUrl: "https://drive.google.com/",
      },
      {
        label: "Marhalah 2",
        subtitle: "Video pembelajaran tahap 2 (Google Drive)",
        driveUrl: "https://drive.google.com/",
      },
      {
        label: "Marhalah 3",
        subtitle: "Video pembelajaran tahap 3 (Google Drive)",
        driveUrl: "https://drive.google.com/",
      },
    ],
  },
];

const ARAB_QURAN_PROJECTS = [
  {
    id: "arab-1",
    category: "arab-quran",
    categoryLabel: "Bahasa Arab & Al-Qur'an",
    title: "Hiwar Arabic",
    desc: "Latihan percakapan bahasa Arab (hiwar) untuk melatih kefasihan kosakata dan struktur kalimat sehari-hari.",
    tags: ["Bahasa Arab", "Hiwar", "Speaking"],
    icon: "message-circle",
    link: "https://www.instagram.com/reel/DRgrpTiidAI/?igsh=MXFyc2ZjbTUxNG85Yg%3D%3D",
    linkLabel: "Lihat Detail",
  },
  {
    id: "arab-2",
    category: "arab-quran",
    categoryLabel: "Bahasa Arab & Al-Qur'an",
    title: "Arabic Vlog",
    desc: "Konten vlog berbahasa Arab sebagai media praktik komunikasi aktif dan dokumentasi belajar.",
    tags: ["Bahasa Arab", "Vlog", "Media"],
    icon: "video",
    link: "https://www.instagram.com/reel/DRT3tLYCQ0u/?igsh=YWlucXoxeDdnZzA4",
    linkLabel: "Lihat Detail",
  },
  {
    id: "arab-3",
    category: "arab-quran",
    categoryLabel: "Bahasa Arab & Al-Qur'an",
    title: "Read the Book",
    desc: "Kegiatan membaca dan memahami teks berbahasa Arab secara runtut dan terarah.",
    tags: ["Bahasa Arab", "Qiraah", "Literasi"],
    icon: "book",
    link: "https://www.instagram.com/reel/DRoXO_CiSuS/?igsh=MXdpNDN4bng1OWpsdQ%3D%3D",
    linkLabel: "Lihat Detail",
  },
  {
    id: "arab-4",
    category: "arab-quran",
    categoryLabel: "Bahasa Arab & Al-Qur'an",
    title: "Tasmi Juz 30",
    desc: "Setoran dan murojaah hafalan Al-Qur’an Juz 30 dengan perhatian pada ketepatan bacaan.",
    tags: ["Al-Qur'an", "Juz 30", "Tasmi"],
    icon: "mic",
    link: "https://www.youtube.com/watch?v=4kjjO7lSiW8",
    linkLabel: "Lihat Detail",
  },
  {
    id: "arab-5",
    category: "arab-quran",
    categoryLabel: "Bahasa Arab & Al-Qur'an",
    title: "Tahajji Poster",
    desc: "Perancangan poster edukasi tahajji untuk memudahkan pengenalan huruf dan kaidah bacaan.",
    tags: ["Al-Qur'an", "Tahajji", "Poster"],
    icon: "image",
    link: "https://www.youtube.com/watch?v=fUxjoNTgXCU",
    linkLabel: "Lihat Detail",
  },
];

const DEFAULT_ENGLISH_CARDS = [
  {
    id: "eng-template-1",
    title: "English Assignment 01 ",
    topic: "Speaking & Presentation",
    desc: "tugas video unit 01",
    link: "https://drive.google.com/file/d/1vVyajLEuK9CGak2aoI42XKp3pvx4Vo7O/view?usp=drivesdk",
  },
  {
    id: "eng-template-2",
    title: "English Assignment 02 ",
    topic: "Writing & Essay",
    desc: "Tugas video unit 02",
    link: "https://drive.google.com/file/d/1VWNR735rRz9k8sIrTpDoRvcw3J9IY4_g/view?usp=drivesdk",
  },
  {
    id: "eng-template-3",
    title: "English Assignment 03 ",
    topic: "Grammar & Vocabulary",
    desc: "Tugas bahasa inggris unit 03",
    link: "https://drive.google.com/file/d/1NOwQdzTOuDzCZH43vd_4RwaR-VabB6v7/view?usp=drivesdk",
  },
  {
    id: "eng-template-4",
    title: "English Assignment 04 ",
    topic: "Grammar & Vocabulary",
    desc: "Tugas bahasa inggris unit 04",
    link: "https://drive.google.com/file/d/1NOwQdzTOuDzCZH43vd_4RwaR-VabB6v7/view?usp=drivesdk",
  },
  {
    id: "eng-template-5",
    title: "English Assignment 05 ",
    topic: "Grammar & Vocabulary",
    desc: "Tugas bahasa inggris unit 05",
    link: "https://drive.google.com/file/d/1NOwQdzTOuDzCZH43vd_4RwaR-VabB6v7/view?usp=drivesdk",
  },
  {
    id: "eng-template-6",
    title: "English Assignment 06 ",
    topic: "Grammar & Vocabulary",
    desc: "Tugas bahasa inggris unit 06",
    link: "https://drive.google.com/file/d/1NOwQdzTOuDzCZH43vd_4RwaR-VabB6v7/view?usp=drivesdk",
  },
  {
    id: "eng-template-7",
    title: "English Assignment 07 ",
    topic: "Grammar & Vocabulary",
    desc: "Tugas bahasa inggris unit 07",
    link: "https://drive.google.com/file/d/1HJuSom4tjKKXwhNdkvIysGjx1N7fcPI4/view?usp=drivesdk",
  },
  {
    id: "eng-template-8",
    title: "English Assignment 08 ",
    topic: "Grammar & Vocabulary",
    desc: "Tugas bahasa inggris unit 08",
    link: "https://drive.google.com/file/d/1MpOoyqIFLJJZ25XOLYoS7-zyvIkif0tt/view?usp=drivesdk",
  },
];

const UNAVAILABLE_ENGLISH_IDS = [
  "eng-template-4",
  "eng-template-5",
  "eng-template-6",
];

const ENGLISH_STORAGE_KEY = "mwm_portfolio_english_cards_v1";

function loadEnglishCards() {
  try {
    const raw = localStorage.getItem(ENGLISH_STORAGE_KEY);
    if (!raw) {
      return DEFAULT_ENGLISH_CARDS.map((item) => ({ ...item }));
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return DEFAULT_ENGLISH_CARDS.map((item) => ({ ...item }));
  } catch (err) {
    return DEFAULT_ENGLISH_CARDS.map((item) => ({ ...item }));
  }
}

function saveEnglishCards(cards) {
  try {
    localStorage.setItem(ENGLISH_STORAGE_KEY, JSON.stringify(cards));
  } catch (err) {
    // Abaikan jika storage penuh atau diblokir browser
  }
}

let englishCards = loadEnglishCards();
let activeFilter = "all";
let searchQuery = "";

const worksCardsGrid = document.getElementById("works-cards-grid");
const filterTabs = document.querySelectorAll(".filter-tab");
const worksSearchInput = document.getElementById("works-search-input");
const worksSearchClear = document.getElementById("works-search-clear");

function syncSearchClearButton() {
  if (!worksSearchClear || !worksSearchInput) return;
  worksSearchClear.classList.toggle(
    "visible",
    worksSearchInput.value.length > 0,
  );
}

function getAllWorkItems() {
  const formattedEnglish = englishCards.map((card) => ({
    id: card.id,
    category: "bahasa-inggris",
    categoryLabel: "Bahasa Inggris",
    title: card.title || "English Assignment",
    desc: card.desc || "Belum ada deskripsi tugas.",
    tags: ["English Assignments", card.topic || "General"],
    icon: "languages",
    link: card.link || "",
    linkLabel: card.link ? "Buka Tugas" : "Edit Card",
    rawEnglish: card,
  }));

  return [
    ...WEB_DJANGO_PROJECTS,
    ...KITAB_MULAZAMAH_PROJECTS,
    ...ARAB_QURAN_PROJECTS,
    ...formattedEnglish,
  ];
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text == null ? "" : String(text);
  return div.innerHTML;
}

function updateWorksCountBadge(count) {
  const worksControlsRow = document.querySelector(".works-controls-row");
  if (!worksControlsRow) return;
  let badge = document.getElementById("works-count-badge");
  if (!badge) {
    badge = document.createElement("span");
    badge.id = "works-count-badge";
    badge.className = "work-pill";
    worksControlsRow.appendChild(badge);
  }
  badge.textContent = `${count} item`;
}

function renderWorksCards() {
  if (!worksCardsGrid) return;

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const allItems = getAllWorkItems();
  const filteredItems = allItems.filter((item) => {
    const matchCategory =
      activeFilter === "all" || item.category === activeFilter;
    if (!matchCategory) return false;
    if (!normalizedQuery) return true;

    const haystack = [
      item.title,
      item.desc,
      item.categoryLabel,
      ...(item.tags || []),
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  updateWorksCountBadge(filteredItems.length);

  if (filteredItems.length === 0) {
    worksCardsGrid.innerHTML = `
            <div class="work-item-card">
                <div class="works-empty-box">
                    <p class="work-card-desc">Tidak ada proyek yang cocok dengan filter atau kata kunci tersebut.</p>
                    <button type="button" class="btn-ghost" id="reset-works-filter-btn">Reset Filter &amp; Pencarian</button>
                </div>
            </div>
        `;
    const resetBtn = document.getElementById("reset-works-filter-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        activeFilter = "all";
        searchQuery = "";
        if (worksSearchInput) worksSearchInput.value = "";
        syncSearchClearButton();
        filterTabs.forEach((t) =>
          t.classList.toggle("active", t.dataset.filter === "all"),
        );
        renderWorksCards();
        showToast("Filter & pencarian direset");
      });
    }
    lucide.createIcons();
    applySmoothReveal(".work-item-card", 65, worksCardsGrid);
    return;
  }

  worksCardsGrid.innerHTML = filteredItems
    .map((item) => {
      const isKitab = item.category === "kitab-mulazamah";
      const isEnglish = item.category === "bahasa-inggris";
      const isUnavailable = UNAVAILABLE_ENGLISH_IDS.includes(item.id);
      const pillsHtml = (item.tags || [])
        .filter(Boolean)
        .map((tag) => `<span class="work-pill">${escapeHtml(tag)}</span>`)
        .join("");

      let actionHtml = "";
      if (isKitab) {
        actionHtml = `
                <button type="button" class="work-action-link kitab-open-trigger" data-kitab-id="${escapeHtml(item.id)}">
                    <span>Buka Video Marhalah &amp; PDF</span>
                    <i data-lucide="arrow-up-right" class="inline-icon"></i>
                </button>
            `;
      } else if (isEnglish) {
        const externalLinkHtml = item.link
          ? `<a href="${escapeHtml(item.link)}" target="_blank" rel="noopener noreferrer" class="work-action-link${isUnavailable ? " english-unavailable-trigger" : ""}">
                       <span>Buka Tugas</span>
                       <i data-lucide="external-link" class="inline-icon"></i>
                   </a>`
          : `<span class="work-card-desc">Siap diisi</span>`;

        const copyLinkBtnHtml = item.link
          ? `<button type="button" class="work-edit-inline-btn copy-work-link-btn" data-copy-url="${escapeHtml(item.link)}" data-work-title="${escapeHtml(item.title)}">
                       <i data-lucide="link-2" class="inline-icon"></i> Salin Link
                   </button>`
          : "";

        actionHtml = `
                ${externalLinkHtml}
                <div class="work-actions-group">
                    ${copyLinkBtnHtml}
                    <button type="button" class="work-edit-inline-btn english-edit-trigger" data-eng-id="${escapeHtml(item.id)}">
                        <i data-lucide="pencil" class="inline-icon"></i> Edit
                    </button>
                </div>
            `;
      } else {
        const shareTarget =
          item.link && item.link.startsWith("http")
            ? item.link
            : `${window.location.origin}${window.location.pathname}#works`;

        actionHtml = `
                <a href="${escapeHtml(item.link)}" class="work-action-link">
                    <span>${escapeHtml(item.linkLabel || "Lihat Detail")}</span>
                    <i data-lucide="arrow-up-right" class="inline-icon"></i>
                </a>
                <button type="button" class="work-edit-inline-btn copy-work-link-btn" data-copy-url="${escapeHtml(shareTarget)}" data-work-title="${escapeHtml(item.title)}">
                    <i data-lucide="link-2" class="inline-icon"></i> Salin Link
                </button>
            `;
      }

      return `
            <article class="work-item-card ${isKitab ? "is-kitab" : ""}" ${isKitab ? `data-kitab-card="${escapeHtml(item.id)}"` : ""}>
                <div>
                    <div class="work-card-top">
                        <span class="work-category-badge">${escapeHtml(item.categoryLabel)}</span>
                        <i data-lucide="${escapeHtml(item.icon || "folder")}" class="work-card-icon"></i>
                    </div>
                    <h3 class="work-card-title">${escapeHtml(item.title)}</h3>
                    <p class="work-card-desc">${escapeHtml(item.desc)}</p>
                </div>
                <div>
                    <div class="work-card-meta">${pillsHtml}</div>
                    <div class="work-card-actions">${actionHtml}</div>
                </div>
            </article>
        `;
    })
    .join("");

  lucide.createIcons();
  bindDynamicCardEvents();
  bindSpotlightAndTilt(".work-item-card", 2.4);
  applySmoothReveal(".work-item-card", 65, worksCardsGrid);
}

// Filter Tabs Event
filterTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    filterTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    activeFilter = tab.dataset.filter || "all";
    renderWorksCards();
  });
});

// Search Input & Clear Event
if (worksSearchInput) {
  worksSearchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value || "";
    syncSearchClearButton();
    renderWorksCards();
  });
}

if (worksSearchClear && worksSearchInput) {
  worksSearchClear.addEventListener("click", () => {
    searchQuery = "";
    worksSearchInput.value = "";
    syncSearchClearButton();
    worksSearchInput.focus();
    renderWorksCards();
  });
}

// ==========================================
// MODAL DETAIL KITAB MULAZAMAH
// ==========================================
const kitabModal = document.getElementById("kitab-modal");
const kitabModalTitle = document.getElementById("kitab-modal-title");
const kitabModalDesc = document.getElementById("kitab-modal-desc");
const kitabMarhalahList = document.getElementById("kitab-marhalah-list");
const kitabPdfBtn = document.getElementById("kitab-pdf-btn");
const kitabModalClose = document.getElementById("kitab-modal-close");
const kitabModalDone = document.getElementById("kitab-modal-done");

function openKitabModal(kitabId) {
  const kitab = KITAB_MULAZAMAH_PROJECTS.find((k) => k.id === kitabId);
  if (!kitab || !kitabModal) return;

  kitabModalTitle.textContent = kitab.title;
  kitabModalDesc.textContent = kitab.desc;

  // Hanya tombol PDF yang bisa terbuka normal
  kitabPdfBtn.href = kitab.pdfUrl || "#";
  kitabPdfBtn.onclick = null;

  kitabMarhalahList.innerHTML = kitab.marhalahVideos
    .map(
      (video) => `
        <div class="marhalah-item">
            <div class="marhalah-info">
                <strong>${escapeHtml(video.label)}</strong>
                <span>${escapeHtml(video.subtitle)}</span>
            </div>
            <a href="${escapeHtml(video.driveUrl)}" target="_blank" rel="noopener noreferrer" class="marhalah-drive-btn">
                <i data-lucide="play-circle" class="inline-icon"></i> Buka Video Drive
            </a>
        </div>
    `,
    )
    .join("");

  // Semua link video memunculkan alert "maaf video belum tersedia"
  kitabMarhalahList.querySelectorAll(".marhalah-drive-btn").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      alert("maaf video belum tersedia");
    });
  });

  kitabModal.classList.add("open");
  lucide.createIcons();
}

function closeKitabModal() {
  if (kitabModal) {
    kitabModal.classList.remove("open");
  }
}

if (kitabModalClose) kitabModalClose.addEventListener("click", closeKitabModal);
if (kitabModalDone) kitabModalDone.addEventListener("click", closeKitabModal);
if (kitabModal) {
  kitabModal.addEventListener("click", (e) => {
    if (e.target === kitabModal) {
      closeKitabModal();
    }
  });
}

// ==========================================
// MODAL TAMBAH / EDIT CARD BAHASA INGGRIS
// ==========================================
const englishModal = document.getElementById("english-modal");
const openEnglishModalBtn = document.getElementById("open-english-modal-btn");
const englishModalClose = document.getElementById("english-modal-close");
const englishSelectCard = document.getElementById("english-select-card");
const englishNewBtn = document.getElementById("english-new-btn");
const englishDeleteBtn = document.getElementById("english-delete-btn");
const englishImportBtn = document.getElementById("english-import-btn");
const englishImportFile = document.getElementById("english-import-file");
const englishExportBtn = document.getElementById("english-export-btn");
const englishResetBtn = document.getElementById("english-reset-btn");
const englishForm = document.getElementById("english-form");

const engIdInput = document.getElementById("eng-id");
const engTitleInput = document.getElementById("eng-title");
const engTopicInput = document.getElementById("eng-topic");
const engDescInput = document.getElementById("eng-desc");
const engLinkInput = document.getElementById("eng-link");

function populateEnglishSelect(selectedId) {
  if (!englishSelectCard) return;
  englishSelectCard.innerHTML = englishCards
    .map(
      (card) =>
        `<option value="${escapeHtml(card.id)}">${escapeHtml(card.title)}</option>`,
    )
    .join("");

  if (selectedId && englishCards.some((c) => c.id === selectedId)) {
    englishSelectCard.value = selectedId;
  } else if (englishCards.length > 0) {
    englishSelectCard.value = englishCards[0].id;
  }
}

function fillEnglishFormById(cardId) {
  const found = englishCards.find((c) => c.id === cardId);
  if (!found) {
    prepareNewEnglishForm();
    return;
  }
  engIdInput.value = found.id;
  engTitleInput.value = found.title || "";
  engTopicInput.value = found.topic || "";
  engDescInput.value = found.desc || "";
  engLinkInput.value = found.link || "";
}

function prepareNewEnglishForm() {
  engIdInput.value = "";
  engTitleInput.value = "";
  engTopicInput.value = "";
  engDescInput.value = "";
  engLinkInput.value = "";
}

function openEnglishModal(targetCardId) {
  if (!englishModal) return;
  populateEnglishSelect(targetCardId);
  if (targetCardId) {
    fillEnglishFormById(targetCardId);
  } else if (englishCards.length > 0) {
    fillEnglishFormById(englishCards[0].id);
  } else {
    prepareNewEnglishForm();
  }
  englishModal.classList.add("open");
}

function closeEnglishModal() {
  if (englishModal) {
    englishModal.classList.remove("open");
  }
}

if (openEnglishModalBtn) {
  openEnglishModalBtn.addEventListener("click", () => {
    openEnglishModal(englishCards[0] ? englishCards[0].id : "");
  });
}

if (englishModalClose)
  englishModalClose.addEventListener("click", closeEnglishModal);
if (englishModal) {
  englishModal.addEventListener("click", (e) => {
    if (e.target === englishModal) {
      closeEnglishModal();
    }
  });
}

if (englishSelectCard) {
  englishSelectCard.addEventListener("change", () => {
    fillEnglishFormById(englishSelectCard.value);
  });
}

if (englishNewBtn) {
  englishNewBtn.addEventListener("click", () => {
    prepareNewEnglishForm();
    engTitleInput.focus();
  });
}

if (englishDeleteBtn) {
  englishDeleteBtn.addEventListener("click", () => {
    const currentId = engIdInput.value || englishSelectCard.value;
    if (!currentId) return;

    englishCards = englishCards.filter((c) => c.id !== currentId);
    if (englishCards.length === 0) {
      englishCards = DEFAULT_ENGLISH_CARDS.map((item) => ({ ...item }));
    }
    saveEnglishCards(englishCards);
    renderWorksCards();
    populateEnglishSelect(englishCards[0].id);
    fillEnglishFormById(englishCards[0].id);
    showToast("Card Bahasa Inggris dihapus");
  });
}

if (englishImportBtn && englishImportFile) {
  englishImportBtn.addEventListener("click", () => {
    englishImportFile.click();
  });

  englishImportFile.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        if (!Array.isArray(parsed) || parsed.length === 0) {
          showToast("Format JSON harus berupa daftar card");
          return;
        }

        const sanitized = parsed
          .filter((item) => item && typeof item === "object")
          .map((item, index) => ({
            id: String(item.id || `eng-imp-${Date.now()}-${index}`),
            title: String(item.title || `English Assignment ${index + 1}`),
            topic: String(item.topic || "General"),
            desc: String(item.desc || "Belum ada deskripsi tugas."),
            link: String(item.link || ""),
          }));

        if (sanitized.length === 0) {
          showToast("Tidak ada card valid di file JSON");
          return;
        }

        englishCards = sanitized;
        saveEnglishCards(englishCards);
        renderWorksCards();
        populateEnglishSelect(englishCards[0].id);
        fillEnglishFormById(englishCards[0].id);
        showToast(`Berhasil import ${sanitized.length} card JSON`);
      } catch (err) {
        showToast("File JSON tidak valid");
      } finally {
        englishImportFile.value = "";
      }
    };
    reader.readAsText(file);
  });
}

if (englishExportBtn) {
  englishExportBtn.addEventListener("click", () => {
    const jsonText = JSON.stringify(englishCards, null, 2);
    const blob = new Blob([jsonText], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "english-assignments-backup.json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast("Backup JSON berhasil diunduh");
  });
}

if (englishResetBtn) {
  englishResetBtn.addEventListener("click", () => {
    englishCards = DEFAULT_ENGLISH_CARDS.map((item) => ({ ...item }));
    saveEnglishCards(englishCards);
    renderWorksCards();
    populateEnglishSelect(englishCards[0].id);
    fillEnglishFormById(englishCards[0].id);
    showToast("Card direset ke template awal");
  });
}

if (englishForm) {
  englishForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const titleVal = engTitleInput.value.trim();
    const topicVal = engTopicInput.value.trim() || "English Assignment";
    const descVal = engDescInput.value.trim();
    const linkVal = engLinkInput.value.trim();

    if (!titleVal || !descVal) return;

    const existingId = engIdInput.value;
    if (existingId) {
      englishCards = englishCards.map((card) =>
        card.id === existingId
          ? {
              ...card,
              title: titleVal,
              topic: topicVal,
              desc: descVal,
              link: linkVal,
            }
          : card,
      );
      saveEnglishCards(englishCards);
      renderWorksCards();
      populateEnglishSelect(existingId);
      showToast("Card Bahasa Inggris diperbarui");
    } else {
      const newId = `eng-${Date.now()}`;
      const newCard = {
        id: newId,
        title: titleVal,
        topic: topicVal,
        desc: descVal,
        link: linkVal,
      };
      englishCards = [...englishCards, newCard];
      saveEnglishCards(englishCards);
      renderWorksCards();
      populateEnglishSelect(newId);
      engIdInput.value = newId;
      showToast("Card Bahasa Inggris ditambahkan");
    }

    closeEnglishModal();
  });
}

function bindDynamicCardEvents() {
  document.querySelectorAll(".english-unavailable-trigger").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      alert("maaf video belum tersedia karena beberapa kendala.");
    });
  });

  document.querySelectorAll("[data-kitab-card]").forEach((cardEl) => {
    cardEl.addEventListener("click", (e) => {
      if (e.target.closest("a, button")) return;
      const kitabId = cardEl.getAttribute("data-kitab-card");
      if (kitabId) openKitabModal(kitabId);
    });
  });

  document.querySelectorAll(".kitab-open-trigger").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const kitabId = btn.getAttribute("data-kitab-id");
      if (kitabId) openKitabModal(kitabId);
    });
  });

  document.querySelectorAll(".english-edit-trigger").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const engId = btn.getAttribute("data-eng-id");
      openEnglishModal(engId);
    });
  });

  document.querySelectorAll(".copy-work-link-btn").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      e.stopPropagation();
      const url = btn.getAttribute("data-copy-url") || "";
      const title = btn.getAttribute("data-work-title") || "Proyek";
      if (!url) return;
      try {
        await copyTextToClipboard(url);
        showToast(`Link "${title}" disalin`);
      } catch (err) {
        showToast("Gagal menyalin link");
      }
    });
  });
}

// Keyboard shortcuts: '/' untuk search Works, ArrowLeft/ArrowRight di Lightbox, Escape tutup modal
document.addEventListener("keydown", (e) => {
  const activeTag = document.activeElement
    ? document.activeElement.tagName.toLowerCase()
    : "";
  const isTypingInField =
    activeTag === "input" || activeTag === "textarea" || activeTag === "select";

  if (e.key === "/" && !isTypingInField && worksSearchInput) {
    e.preventDefault();
    worksSearchInput.focus();
    worksSearchInput.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "center",
    });
    return;
  }

  const isLightboxOpen = lightbox && lightbox.classList.contains("open");
  if (isLightboxOpen) {
    if (e.key === "ArrowLeft") {
      showLightboxAt(activeLightboxIndex - 1);
      return;
    }
    if (e.key === "ArrowRight") {
      showLightboxAt(activeLightboxIndex + 1);
      return;
    }
  }

  if (e.key === "Escape") {
    closeKitabModal();
    closeEnglishModal();
    closeLightbox();
  }
});

// Render awal card Works / Projects
renderWorksCards();
