/* ==========================================================================
   M. Lakshya Sree — Portfolio JavaScript
   Pure Vanilla JS (ES6+) • Clean, Commented & Beginner-Friendly
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ------------------------------------------------------------------------
     1. STORAGE KEYS & HELPERS
     ------------------------------------------------------------------------ */
  const STORAGE_KEYS = {
    theme: "lakshya-portfolio-theme",
    skills: "lakshya-portfolio-custom-skills",
    certs: "lakshya-portfolio-certs"
  };

  // Safe JSON helpers for localStorage
  const readStorage = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };

  const writeStorage = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  };

  // Prevent HTML injection when rendering user-entered text
  const escapeHTML = (str = "") =>
    str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  // Only allow safe http/https URLs for links
  const sanitizeURL = (url = "") => {
    const trimmed = url.trim();
    if (!trimmed) return "";
    try {
      const parsed = new URL(trimmed);
      return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.href : "";
    } catch {
      return "";
    }
  };

  // Footer dynamic year
  const currentYearEl = document.getElementById("currentYear");
  if (currentYearEl) currentYearEl.textContent = new Date().getFullYear();

  /* ------------------------------------------------------------------------
     2. LIGHT / DARK THEME TOGGLE
     ------------------------------------------------------------------------ */
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");

  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
  if (savedTheme === "light" || savedTheme === "dark") {
    htmlEl.setAttribute("data-theme", savedTheme);
  }

  themeToggle?.addEventListener("click", () => {
    const nextTheme = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", nextTheme);
    localStorage.setItem(STORAGE_KEYS.theme, nextTheme);
  });

  /* ------------------------------------------------------------------------
     3. MOBILE NAVIGATION MENU
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  const closeMenu = () => {
    navMenu?.classList.remove("open");
    navToggle?.setAttribute("aria-expanded", "false");
  };

  navToggle?.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Close menu when clicking outside
  document.addEventListener("click", (event) => {
    if (
      navMenu?.classList.contains("open") &&
      !navMenu.contains(event.target) &&
      !navToggle?.contains(event.target)
    ) {
      closeMenu();
    }
  });

  /* ------------------------------------------------------------------------
     4. SCROLL PROGRESS BAR, STICKY HEADER, ACTIVE LINK & BACK TO TOP
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById("siteHeader");
  const scrollProgress = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");
  const sections = document.querySelectorAll("main section[id]");

  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (scrollProgress) scrollProgress.style.width = `${progress}%`;
    siteHeader?.classList.toggle("scrolled", scrollTop > 20);
    backToTop?.classList.toggle("visible", scrollTop > 420);

    // Highlight active navigation link
    let activeId = "home";
    sections.forEach((section) => {
      const top = section.offsetTop - 130;
      if (scrollTop >= top) {
        activeId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const matches = link.getAttribute("href") === `#${activeId}`;
      link.classList.toggle("active", matches);
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ------------------------------------------------------------------------
     5. SCROLL REVEAL ANIMATIONS (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  /* ------------------------------------------------------------------------
     6. INTERACTIVE EDITABLE SKILLS TRACKER (localStorage)
     ------------------------------------------------------------------------ */
  const openSkillFormBtn = document.getElementById("openSkillFormBtn");
  const cancelSkillFormBtn = document.getElementById("cancelSkillFormBtn");
  const skillFormPanel = document.getElementById("skillFormPanel");
  const addSkillForm = document.getElementById("addSkillForm");
  const skillNameInput = document.getElementById("skillNameInput");
  const skillCategorySelect = document.getElementById("skillCategorySelect");
  const skillNoteInput = document.getElementById("skillNoteInput");
  const customSkillsGrid = document.getElementById("customSkillsGrid");

  let customSkills = readStorage(STORAGE_KEYS.skills, []);

  const renderCustomSkills = () => {
    if (!customSkillsGrid) return;
    // Remove previously rendered dynamic skill cards before re-rendering
    customSkillsGrid.querySelectorAll("[data-custom-skill='true']").forEach((el) => el.remove());

    customSkills.forEach((skill, index) => {
      const card = document.createElement("div");
      card.className = "future-skill-card";
      card.setAttribute("data-custom-skill", "true");
      card.innerHTML = `
        <button type="button" class="remove-chip-btn" data-skill-index="${index}" aria-label="Remove ${escapeHTML(skill.name)}" title="Remove skill">&times;</button>
        <div class="future-skill-top">
          <span class="future-skill-name">${escapeHTML(skill.name)}</span>
          <span class="future-badge">${escapeHTML(skill.category)}</span>
        </div>
        <p>${escapeHTML(skill.note || "Added to personal learning list.")}</p>
      `;
      customSkillsGrid.appendChild(card);
    });
  };

  openSkillFormBtn?.addEventListener("click", () => {
    skillFormPanel.hidden = !skillFormPanel.hidden;
    if (!skillFormPanel.hidden) skillNameInput?.focus();
  });

  cancelSkillFormBtn?.addEventListener("click", () => {
    skillFormPanel.hidden = true;
    addSkillForm?.reset();
  });

  addSkillForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = skillNameInput.value.trim();
    if (!name) return;

    customSkills.push({
      name,
      category: skillCategorySelect.value,
      note: skillNoteInput.value.trim()
    });
    writeStorage(STORAGE_KEYS.skills, customSkills);
    renderCustomSkills();
    addSkillForm.reset();
    skillFormPanel.hidden = true;
  });

  customSkillsGrid?.addEventListener("click", (event) => {
    const removeBtn = event.target.closest(".remove-chip-btn");
    if (!removeBtn) return;
    const index = Number(removeBtn.dataset.skillIndex);
    customSkills.splice(index, 1);
    writeStorage(STORAGE_KEYS.skills, customSkills);
    renderCustomSkills();
  });

  renderCustomSkills();

  /* ------------------------------------------------------------------------
     7. PROJECT CATEGORY FILTER & DEMO PLACEHOLDER NOTICE
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const projectToast = document.getElementById("projectToast");
  let toastTimer;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      projectCards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  document.querySelectorAll(".demo-placeholder").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      if (!projectToast) return;
      projectToast.textContent = link.dataset.demoNote || "Live demo link placeholder — update this URL in index.html.";
      projectToast.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        projectToast.hidden = true;
      }, 4200);
    });
  });

  /* ------------------------------------------------------------------------
     8. CERTIFICATIONS & ACHIEVEMENTS MANAGER (Upload Image + Link)
     ------------------------------------------------------------------------ */
  const CERT_CATEGORIES = {
    workshops: { label: "Technical Workshops", hint: "Add college workshops, bootcamps, or hands-on sessions you attend." },
    online: { label: "Online Certifications", hint: "Upload certificates from Coursera, Udemy, Great Learning, or similar platforms." },
    nptel: { label: "NPTEL Courses", hint: "Showcase NPTEL / SWAYAM course completions and exam certificates." },
    academic: { label: "Academic Achievements", hint: "Highlight academic honors, merit recognitions, or seminar presentations." },
    hackathons: { label: "Hackathons & Competitions", hint: "Add coding contests, hackathons, and project expos you participate in." }
  };

  const certTabs = document.querySelectorAll(".cert-tab");
  const certGrid = document.getElementById("certGrid");
  const certModal = document.getElementById("certModal");
  const openCertModalBtn = document.getElementById("openCertModalBtn");
  const closeCertModal = document.getElementById("closeCertModal");
  const cancelCertModal = document.getElementById("cancelCertModal");
  const certForm = document.getElementById("certForm");
  const certCategory = document.getElementById("certCategory");
  const certTitle = document.getElementById("certTitle");
  const certIssuer = document.getElementById("certIssuer");
  const certDate = document.getElementById("certDate");
  const certLink = document.getElementById("certLink");
  const certImageInput = document.getElementById("certImageInput");
  const certImagePreview = document.getElementById("certImagePreview");
  const dropzoneText = document.getElementById("dropzoneText");
  const certDropzone = document.getElementById("certDropzone");
  const certUploadError = document.getElementById("certUploadError");

  // Lightbox elements
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxMeta = document.getElementById("lightboxMeta");
  const lightboxLink = document.getElementById("lightboxLink");
  const closeLightbox = document.getElementById("closeLightbox");

  let activeCertFilter = "all";
  let uploadedImageData = "";
  let certs = readStorage(STORAGE_KEYS.certs, []);

  const certificateIconSVG = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="6"></circle>
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path>
    </svg>
  `;

  const renderCerts = () => {
    if (!certGrid) return;
    certGrid.innerHTML = "";

    const filteredCerts =
      activeCertFilter === "all" ? certs : certs.filter((item) => item.category === activeCertFilter);

    // Render user-uploaded certificates
    filteredCerts.forEach((item) => {
      const card = document.createElement("article");
      card.className = "cert-card card";
      const safeLink = sanitizeURL(item.link);
      const catLabel = CERT_CATEGORIES[item.category]?.label || "Achievement";

      card.innerHTML = `
        <button type="button" class="cert-image-btn" data-cert-id="${escapeHTML(item.id)}" aria-label="Preview ${escapeHTML(item.title)}">
          ${
            item.image
              ? `<img src="${item.image}" alt="${escapeHTML(item.title)} certificate image" />`
              : `<div class="cert-placeholder-visual">${certificateIconSVG}<span>No image attached</span></div>`
          }
        </button>
        <div class="cert-meta-top">
          <span class="badge badge-accent">${escapeHTML(catLabel)}</span>
          ${item.date ? `<span class="cert-date">${escapeHTML(item.date)}</span>` : ""}
        </div>
        <h3 class="cert-title">${escapeHTML(item.title)}</h3>
        <p class="cert-issuer">${escapeHTML(item.issuer || "Issuer / Organizer not specified")}</p>
        <div class="cert-actions">
          ${
            safeLink
              ? `<a href="${safeLink}" target="_blank" rel="noopener noreferrer" class="cert-link">View Certificate ↗</a>`
              : `<span class="cert-date">No link added</span>`
          }
          <button type="button" class="delete-cert-btn" data-delete-id="${escapeHTML(item.id)}">Remove</button>
        </div>
      `;
      certGrid.appendChild(card);
    });

    // Show clean, honest empty-state placeholder cards for categories with no items yet
    const categoriesToShow = activeCertFilter === "all" ? Object.keys(CERT_CATEGORIES) : [activeCertFilter];

    categoriesToShow.forEach((catKey) => {
      const hasItemInCategory = certs.some((item) => item.category === catKey);
      if (hasItemInCategory) return;

      const info = CERT_CATEGORIES[catKey];
      const emptyCard = document.createElement("article");
      emptyCard.className = "cert-card card is-empty-slot";
      emptyCard.innerHTML = `
        <div class="cert-image-btn" style="cursor: default;">
          <div class="cert-placeholder-visual">
            ${certificateIconSVG}
            <span>Ready to Upload</span>
          </div>
        </div>
        <div class="cert-meta-top">
          <span class="badge badge-outline">${escapeHTML(info.label)}</span>
        </div>
        <h3 class="cert-title">No entries added yet</h3>
        <p class="cert-issuer">${escapeHTML(info.hint)}</p>
        <div class="cert-actions">
          <button type="button" class="cert-link" data-quick-add="${escapeHTML(catKey)}">+ Upload Entry</button>
        </div>
      `;
      certGrid.appendChild(emptyCard);
    });
  };

  // Modal open/close helpers
  const openModal = (presetCategory) => {
    if (presetCategory && CERT_CATEGORIES[presetCategory]) {
      certCategory.value = presetCategory;
    }
    certUploadError.textContent = "";
    certModal.hidden = false;
    document.body.style.overflow = "hidden";
    certTitle?.focus();
  };

  const resetCertForm = () => {
    certForm?.reset();
    uploadedImageData = "";
    certImagePreview.hidden = true;
    certImagePreview.src = "";
    dropzoneText.hidden = false;
    certUploadError.textContent = "";
  };

  const closeModal = () => {
    certModal.hidden = true;
    document.body.style.overflow = "";
    resetCertForm();
  };

  openCertModalBtn?.addEventListener("click", () => openModal(activeCertFilter !== "all" ? activeCertFilter : "workshops"));
  closeCertModal?.addEventListener("click", closeModal);
  cancelCertModal?.addEventListener("click", closeModal);

  certModal?.addEventListener("click", (event) => {
    if (event.target === certModal) closeModal();
  });

  // Handle certificate image selection / drag & drop
  const processImageFile = (file) => {
    certUploadError.textContent = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      certUploadError.textContent = "Please choose a valid image file (PNG, JPG, WebP, or GIF).";
      return;
    }

    const maxBytes = 1.5 * 1024 * 1024; // 1.5 MB limit to protect localStorage quota
    if (file.size > maxBytes) {
      certUploadError.textContent = "Image is too large for browser preview storage (max 1.5 MB). Please compress or resize it.";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      uploadedImageData = String(reader.result);
      certImagePreview.src = uploadedImageData;
      certImagePreview.hidden = false;
      dropzoneText.hidden = true;
    };
    reader.readAsDataURL(file);
  };

  certImageInput?.addEventListener("change", () => {
    processImageFile(certImageInput.files?.[0]);
  });

  certDropzone?.addEventListener("dragover", (event) => {
    event.preventDefault();
    certDropzone.classList.add("dragover");
  });

  certDropzone?.addEventListener("dragleave", () => {
    certDropzone.classList.remove("dragover");
  });

  certDropzone?.addEventListener("drop", (event) => {
    event.preventDefault();
    certDropzone.classList.remove("dragover");
    processImageFile(event.dataTransfer?.files?.[0]);
  });

  // Save new certificate entry
  certForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = certTitle.value.trim();
    if (!title) return;

    const rawLink = certLink.value.trim();
    if (rawLink && !sanitizeURL(rawLink)) {
      certUploadError.textContent = "Please enter a valid link starting with https:// or http://";
      return;
    }

    const newEntry = {
      id: `cert-${Date.now()}`,
      category: certCategory.value,
      title,
      issuer: certIssuer.value.trim(),
      date: certDate.value.trim(),
      link: sanitizeURL(rawLink),
      image: uploadedImageData
    };

    const nextCerts = [newEntry, ...certs];
    const saved = writeStorage(STORAGE_KEYS.certs, nextCerts);

    if (!saved) {
      certUploadError.textContent = "Browser storage is full. Try removing an older image or uploading a smaller file.";
      return;
    }

    certs = nextCerts;
    renderCerts();
    closeModal();
  });

  // Filter tabs
  certTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeCertFilter = tab.dataset.certFilter;
      certTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      renderCerts();
    });
  });

  // Grid click delegation (quick-add, delete, lightbox preview)
  certGrid?.addEventListener("click", (event) => {
    const quickAdd = event.target.closest("[data-quick-add]");
    if (quickAdd) {
      openModal(quickAdd.dataset.quickAdd);
      return;
    }

    const delBtn = event.target.closest("[data-delete-id]");
    if (delBtn) {
      const id = delBtn.dataset.deleteId;
      certs = certs.filter((item) => item.id !== id);
      writeStorage(STORAGE_KEYS.certs, certs);
      renderCerts();
      return;
    }

    const previewBtn = event.target.closest(".cert-image-btn[data-cert-id]");
    if (previewBtn) {
      const item = certs.find((c) => c.id === previewBtn.dataset.certId);
      if (!item || !item.image) return;
      lightboxImg.src = item.image;
      lightboxTitle.textContent = item.title;
      lightboxMeta.textContent = [item.issuer, item.date].filter(Boolean).join(" • ") || CERT_CATEGORIES[item.category]?.label || "";
      if (item.link) {
        lightboxLink.href = item.link;
        lightboxLink.hidden = false;
      } else {
        lightboxLink.hidden = true;
      }
      lightboxModal.hidden = false;
      document.body.style.overflow = "hidden";
    }
  });

  const hideLightbox = () => {
    lightboxModal.hidden = true;
    lightboxImg.src = "";
    document.body.style.overflow = "";
  };

  closeLightbox?.addEventListener("click", hideLightbox);
  lightboxModal?.addEventListener("click", (event) => {
    if (event.target === lightboxModal) hideLightbox();
  });

  // Close open modals with Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (!certModal?.hidden) closeModal();
    if (!lightboxModal?.hidden) hideLightbox();
  });

  renderCerts();

  /* ------------------------------------------------------------------------
     9. COPY EMAIL TO CLIPBOARD
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyFeedback = document.getElementById("copyFeedback");
  const emailAddress = "chintulakshya12@gmail.com";

  copyEmailBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      copyFeedback.textContent = "Email address copied to clipboard!";
    } catch {
      copyFeedback.textContent = `Copy manually: ${emailAddress}`;
    }
    setTimeout(() => {
      copyFeedback.textContent = "";
    }, 3000);
  });

  /* ------------------------------------------------------------------------
     10. CONTACT FORM VALIDATION
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  const fields = {
    name: {
      input: document.getElementById("contactName"),
      error: document.getElementById("errorName"),
      validate: (v) => (v.length < 2 ? "Please enter your name (at least 2 characters)." : "")
    },
    email: {
      input: document.getElementById("contactEmail"),
      error: document.getElementById("errorEmail"),
      validate: (v) => {
        if (!v) return "Please enter your email address.";
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Please enter a valid email address.";
      }
    },
    subject: {
      input: document.getElementById("contactSubject"),
      error: document.getElementById("errorSubject"),
      validate: (v) => (v.length < 3 ? "Please enter a subject (at least 3 characters)." : "")
    },
    message: {
      input: document.getElementById("contactMessage"),
      error: document.getElementById("errorMessage"),
      validate: (v) => (v.length < 10 ? "Please write a message of at least 10 characters." : "")
    }
  };

  // Live validation cleanup while typing
  Object.values(fields).forEach(({ input, error, validate }) => {
    input?.addEventListener("input", () => {
      if (!input.classList.contains("invalid")) return;
      const message = validate(input.value.trim());
      error.textContent = message;
      input.classList.toggle("invalid", Boolean(message));
    });
  });

  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.hidden = true;

    let isValid = true;
    let firstInvalid = null;

    Object.values(fields).forEach(({ input, error, validate }) => {
      const value = input.value.trim();
      const message = validate(value);
      error.textContent = message;
      input.classList.toggle("invalid", Boolean(message));
      input.setAttribute("aria-invalid", String(Boolean(message)));

      if (message) {
        isValid = false;
        if (!firstInvalid) firstInvalid = input;
      }
    });

    if (!isValid) {
      firstInvalid?.focus();
      return;
    }

    // Demo confirmation — explain clearly that a backend/form service is required
    const senderName = fields.name.input.value.trim();
    formStatus.textContent = `Thanks, ${senderName}! Your message passed validation. Because this site is frontend-only, please connect a form service (Formspree, EmailJS, or Web3Forms) to actually receive submissions, or email chintulakshya12@gmail.com directly.`;
    formStatus.hidden = false;
    contactForm.reset();
  });
});
