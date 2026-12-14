/**
 * REKISHII LUCY (REKIS) - PORTFOLIO INTERACTIVITY
 * Warm Theme Toggle, ID/EN Bilingual Switch, Scrollspy, Project Filter, Scroll Reveal, & Certificate Lightbox
 */

document.addEventListener('DOMContentLoaded', () => {
  // ================= 1. BILINGUAL DICTIONARY (ID & EN) =================
  const translations = {
    id: {
      "nav.skip": "Lewati ke konten",
      "nav.experience": "Pengalaman",
      "nav.projects": "Proyek",
      "nav.certificates": "Sertifikat",
      "nav.education": "Pendidikan",
      "nav.stack": "Stack",
      "nav.stackFull": "Tech Stack",

      "hero.status": "Terbuka untuk Magang · Bekasi / Remote",
      "hero.role": "Informatics · Backend & Fullstack",
      "hero.bio": "Mahasiswa Informatika President University (Jababeka Scholarship Rank 3), alumnus RPL SMK Telekomunikasi Telesandi. Membangun layanan backend dengan Go, Laravel, dan basis data relasional.",

      "action.cv": "Unduh Resume",
      "action.viewPdf": "Lihat PDF",

      "exp.period": "Ags – Okt 2025",
      "exp.loc": "Pasar Minggu, Jakarta Selatan",
      "exp.desc": "Mengembangkan ulang situs company profile dan berkolaborasi pada aplikasi mobile ticketing. Membantu pengujian perangkat lunak, dokumentasi teknis, penyusunan panduan pengguna, serta tutorial aplikasi bersama pemangku kepentingan pemerintah.",

      "filters.all": "Semua",

      "proj.compro": "Situs company profile dengan sistem e-recruitment terpadu untuk PKL, jurnal, dan UKOM mencakup manajemen konten, lowongan kerja, unggah CV, serta pelacakan seleksi.",
      "proj.mypanel": "Panel manajemen VPS Linux berbasis daemon Go dan React/TypeScript untuk monitoring CPU/RAM realtime, file manager, serta orkestrasi container.",
      "proj.askhub": "Platform tanya jawab komunitas berbasis Laravel 12 dengan autentikasi aman, taksonomi tag relasional, dan voting jawaban terbaik.",
      "proj.axonote": "Generator ringkasan dokumen akademik dan kuis otomatis berbasis Natural Language Processing.",
      "proj.ecommerce": "Web e-commerce dengan arsitektur decoupled memadukan storefront React.js dan REST API Golang.",
      "proj.unidemic": "Platform open-source produktivitas akademik mahasiswa untuk manajemen jadwal kuliah, arsip berkas studi, dan tugas.",
      "proj.ticketing": "Aplikasi mobile reservasi tiket acara berbasis Flutter & Dart dengan pemilihan kursi dinamis dan validasi barcode.",

      "cert.zoom": "Perbesar",
      "cert.c3Issuer": "PUSSIBERAD TNI AD & CODEPOLITAN · Peserta",
      "cert.c1Issuer": "BPT Komdigi · Digital Talent Scholarship (Thematic Academy)",
      "cert.c2Issuer": "Dinas Kebudayaan, Pemuda dan Olahraga Kabupaten Bekasi",
      "cert.openPdf": "PDF Asli",

      "edu.presunivDate": "2026 – Kini",
      "edu.presunivSub": "S1 Informatics (Sarjana Komputer) · Cikarang",
      "edu.telesandiSub": "Rekayasa Perangkat Lunak (RPL) · Bekasi",
      "edu.langLabel": "Bahasa",
      "edu.langId": "Indonesia · Native",
      "edu.langEn": "English · Fluent",
      "edu.langOther": "Mandarin & Japanese · Beginner"
    },

    en: {
      "nav.skip": "Skip to content",
      "nav.experience": "Experience",
      "nav.projects": "Projects",
      "nav.certificates": "Certificates",
      "nav.education": "Education",
      "nav.stack": "Stack",
      "nav.stackFull": "Tech Stack",

      "hero.status": "Open for Internships · Bekasi / Remote",
      "hero.role": "Informatics · Backend & Fullstack",
      "hero.bio": "Informatics student at President University (Jababeka Scholarship Rank 3), Software Engineering graduate from SMK Telekomunikasi Telesandi. Building backend services with Go, Laravel, and relational databases.",

      "action.cv": "Download Resume",
      "action.viewPdf": "View PDF",

      "exp.period": "Aug – Oct 2025",
      "exp.loc": "Pasar Minggu, South Jakarta",
      "exp.desc": "Redeveloped the company profile website and collaborated on a mobile ticketing application. Assisted with software testing, technical documentation, user manuals, and application tutorials with government stakeholders.",

      "filters.all": "All",

      "proj.compro": "Company profile website with an integrated e-recruitment system for internship (PKL), journal documentation, and UKOM featuring content management, job vacancies, CV registration, and applicant tracking.",
      "proj.mypanel": "Linux VPS management panel powered by a Go daemon and React/TypeScript UI for realtime CPU/RAM telemetry, file management, and container orchestration.",
      "proj.askhub": "Community Q&A platform built with Laravel 12 featuring secure authentication, relational tag taxonomy, and best-answer voting.",
      "proj.axonote": "Automated academic document summarization and quiz generation platform powered by Natural Language Processing.",
      "proj.ecommerce": "Decoupled e-commerce web application pairing a React.js storefront with a high-throughput Golang REST API.",
      "proj.unidemic": "Cross-platform open-source academic productivity platform for lecture schedules, study archives, and task sync.",
      "proj.ticketing": "Mobile event ticketing application built with Flutter & Dart featuring dynamic seat selection and barcode validation.",

      "cert.zoom": "Zoom",
      "cert.c3Issuer": "PUSSIBERAD TNI AD & CODEPOLITAN · Participant",
      "cert.c1Issuer": "BPT Komdigi · Digital Talent Scholarship (Thematic Academy)",
      "cert.c2Issuer": "Department of Culture, Youth and Sports of Bekasi Regency",
      "cert.openPdf": "Original PDF",

      "edu.presunivDate": "2026 – Present",
      "edu.presunivSub": "B.Sc. Informatics · Cikarang",
      "edu.telesandiSub": "Software Engineering (RPL) · Bekasi",
      "edu.langLabel": "Languages",
      "edu.langId": "Indonesian · Native",
      "edu.langEn": "English · Fluent",
      "edu.langOther": "Mandarin & Japanese · Beginner"
    }
  };

  // ================= 2. LANGUAGE SWITCHER =================
  const langToggleBtn = document.getElementById('lang-toggle');
  const langIdEl = document.getElementById('lang-id');
  const langEnEl = document.getElementById('lang-en');
  let currentLang = localStorage.getItem('rekis-lang') || 'id';

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'id';
    document.documentElement.setAttribute('lang', currentLang);
    localStorage.setItem('rekis-lang', currentLang);

    if (langIdEl && langEnEl) {
      langIdEl.classList.toggle('is-active', currentLang === 'id');
      langEnEl.classList.toggle('is-active', currentLang === 'en');
    }

    if (langToggleBtn) {
      langToggleBtn.setAttribute(
        'aria-label',
        currentLang === 'id' ? 'Switch language to English' : 'Ganti bahasa ke Indonesia'
      );
    }

    const dict = translations[currentLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      applyLanguage(currentLang === 'id' ? 'en' : 'id');
    });
  }

  applyLanguage(currentLang);

  // ================= 3. THEME SWITCHER (LIGHT DEFAULT) =================
  const themeToggleBtn = document.getElementById('theme-toggle');
  const htmlRoot = document.documentElement;

  function applyTheme(theme) {
    const resolved = theme === 'dark' ? 'dark' : 'light';
    htmlRoot.setAttribute('data-theme', resolved);
    htmlRoot.style.colorScheme = resolved;

    if (themeToggleBtn) {
      themeToggleBtn.setAttribute('aria-pressed', String(resolved === 'dark'));
    }
  }

  const savedTheme = localStorage.getItem('rekis-theme-v2') || 'light';
  applyTheme(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const nextTheme = htmlRoot.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      localStorage.setItem('rekis-theme-v2', nextTheme);
      applyTheme(nextTheme);
    });
  }

  // ================= 4. TOPBAR SCROLLSPY =================
  const sections = document.querySelectorAll('.section[id]');
  const navLinks = document.querySelectorAll('.topbar__link');

  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active-link', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px' }
    );

    sections.forEach((sec) => navObserver.observe(sec));
  }

  // ================= 5. PROGRESSIVE SCROLL REVEAL =================
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && revealElements.length) {
    htmlRoot.classList.add('js-reveal');

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('revealed'));
  }

  // ================= 6. PROJECT CATEGORY FILTERING =================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('#projects .project-card[data-category]');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });

      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach((card) => {
        const categories = (card.getAttribute('data-category') || '').split(/\s+/);
        const matches = filterValue === 'all' || categories.includes(filterValue);
        card.classList.toggle('hide', !matches);
        if (matches) {
          card.classList.add('revealed');
        }
      });
    });
  });

  // ================= 7. NATIVE <DIALOG> CERTIFICATE IMAGE LIGHTBOX =================
  const certDialog = document.getElementById('cert-dialog');
  const certDialogTitle = document.getElementById('cert-dialog-title');
  const certDialogMeta = document.getElementById('cert-dialog-meta');
  const certDialogLink = document.getElementById('cert-dialog-link');
  const certDialogImg = document.getElementById('cert-dialog-img');
  const certButtons = document.querySelectorAll('.cert-card__preview');

  if (certDialog && certDialogTitle && certDialogMeta && certDialogLink && certDialogImg) {
    certButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const imgSrc = btn.getAttribute('data-cert-img') || '';
        const pdfSrc = btn.getAttribute('data-cert-pdf') || '#';
        const title = btn.getAttribute('data-cert-title') || 'Sertifikat';
        const meta = btn.getAttribute('data-cert-meta') || '';

        certDialogTitle.textContent = title;
        certDialogMeta.textContent = meta;
        certDialogLink.setAttribute('href', pdfSrc);
        certDialogImg.setAttribute('src', imgSrc);
        certDialogImg.setAttribute('alt', title);

        certDialog.showModal();
      });
    });

    certDialog.addEventListener('close', () => {
      certDialog.returnValue = '';
    });

    // Fallback for browsers without <dialog closedby="any"> support (e.g. Safari)
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };

      let pressedOutside = false;
      certDialog.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e, certDialog);
      });
      certDialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e, certDialog)) {
          certDialog.close();
        }
      });
    }
  }

  // ================= 8. TOAST & COPY ACTIONS =================
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  let toastTimer;

  function showToast(msg) {
    if (!toast || !toastMessage) return;
    clearTimeout(toastTimer);
    toastMessage.textContent = msg;
    toast.classList.add('show');
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  }

  function setupCopyButton(btnId, textToCopy) {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    btn.addEventListener('click', () => {
      navigator.clipboard
        .writeText(textToCopy)
        .then(() => {
          const prefix = currentLang === 'id' ? 'Disalin:' : 'Copied:';
          showToast(`${prefix} ${textToCopy}`);
        })
        .catch(() => {});
    });
  }

  setupCopyButton('copy-email-btn', 'rekishiilucy658@gmail.com');
  setupCopyButton('copy-discord-btn', 'ggorekis');

  // ================= 9. CV AVAILABILITY CHECK =================
  const downloadCvBtn = document.getElementById('download-cv-btn');
  if (downloadCvBtn) {
    downloadCvBtn.addEventListener('click', (e) => {
      fetch(downloadCvBtn.getAttribute('href'), { method: 'HEAD' })
        .then((res) => {
          if (!res.ok) {
            e.preventDefault();
            showToast(
              currentLang === 'id'
                ? 'File resume tidak ditemukan di assets/docs/.'
                : 'Resume PDF not found in assets/docs/.'
            );
          }
        })
        .catch(() => {});
    });
  }

  // ================= 10. BACK TO TOP =================
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
