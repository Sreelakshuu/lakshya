/* =========================================================================
   M. Lakshya Sree — Personal Portfolio JavaScript
   Beginner-friendly vanilla JS (no external libraries required)
   ========================================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- 1. Dark / Light Theme Toggle ---------- */
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("portfolio-theme");

  // Load saved theme, or fall back to light mode
  if (savedTheme === "dark" || savedTheme === "light") {
    htmlEl.setAttribute("data-theme", savedTheme);
  } else {
    htmlEl.setAttribute("data-theme", "light");
  }

  themeToggle.addEventListener("click", () => {
    const currentTheme = htmlEl.getAttribute("data-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
  });

  /* ---------- 2. Mobile Navigation Menu ---------- */
  const mobileToggle = document.getElementById("mobileToggle");
  const navLinks = document.getElementById("navLinks");
  const navLinkItems = document.querySelectorAll(".nav-link");

  function closeMobileMenu() {
    navLinks.classList.remove("open");
    mobileToggle.classList.remove("open");
    mobileToggle.setAttribute("aria-expanded", "false");
  }

  mobileToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    mobileToggle.classList.toggle("open", isOpen);
    mobileToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Automatically close the menu when a link is clicked on mobile
  navLinkItems.forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  // Close mobile menu when pressing Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMobileMenu();
    }
  });

  /* ---------- 3. Scroll Progress Bar & Active Nav Link ---------- */
  const scrollProgress = document.getElementById("scrollProgress");
  const sections = document.querySelectorAll("main section[id]");

  function handleScroll() {
    // Update top scroll progress bar
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = `${progress}%`;

    // Highlight the navigation link matching the current section
    let currentSectionId = "home";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      if (scrollTop >= sectionTop) {
        currentSectionId = section.id;
      }
    });

    navLinkItems.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === `#${currentSectionId}`);
    });
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  /* ---------- 4. Scroll Reveal Animations ---------- */
  const revealElements = document.querySelectorAll(".reveal");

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
      { threshold: 0.12 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    // Fallback for very old browsers
    revealElements.forEach((el) => el.classList.add("visible"));
  }

  /* ---------- 5. Profile Photo Placeholder Fallback ---------- */
  const profilePhoto = document.getElementById("profilePhoto");
  const fallbackSrc = "assets/profile-placeholder.svg";

  function applyPhotoFallback() {
    if (!profilePhoto.dataset.fallbackApplied) {
      profilePhoto.dataset.fallbackApplied = "true";
      profilePhoto.src = fallbackSrc;
    }
  }

  if (profilePhoto) {
    profilePhoto.addEventListener("error", applyPhotoFallback);
    // Catch the case where the image already failed before JS ran
    if (profilePhoto.complete && profilePhoto.naturalWidth === 0) {
      applyPhotoFallback();
    }
  }

  /* ---------- 6. Friendly Notice for Placeholder Links ---------- */
  const placeholderLinks = document.querySelectorAll("[data-placeholder-link='true']");
  placeholderLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      alert(
        "This is a placeholder link. Open index.html and replace href=\"#\" with your real GitHub, demo, or certificate URL when ready."
      );
    });
  });

  /* ---------- 7. Copy Email Button ---------- */
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const emailText = document.getElementById("emailText");
  const copyFeedback = document.getElementById("copyFeedback");

  if (copyEmailBtn && emailText) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = emailText.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        copyFeedback.textContent = "Email copied to clipboard!";
      } catch {
        // Fallback when clipboard API is blocked (e.g., on some local file:// views)
        copyFeedback.textContent = `Please copy manually: ${email}`;
      }

      setTimeout(() => {
        copyFeedback.textContent = "";
      }, 3000);
    });
  }

  /* ---------- 8. Contact Form Validation ---------- */
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  const fields = {
    name: {
      input: document.getElementById("nameInput"),
      error: document.getElementById("nameError"),
      validate(value) {
        if (value.length < 2) return "Please enter your name (at least 2 characters).";
        return "";
      },
    },
    email: {
      input: document.getElementById("emailInput"),
      error: document.getElementById("emailError"),
      validate(value) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(value)) return "Please enter a valid email address.";
        return "";
      },
    },
    subject: {
      input: document.getElementById("subjectInput"),
      error: document.getElementById("subjectError"),
      validate(value) {
        if (value.length < 3) return "Please enter a short subject (at least 3 characters).";
        return "";
      },
    },
    message: {
      input: document.getElementById("messageInput"),
      error: document.getElementById("messageError"),
      validate(value) {
        if (value.length < 10) return "Please write a message of at least 10 characters.";
        return "";
      },
    },
  };

  function validateField(field) {
    const value = field.input.value.trim();
    const errorMessage = field.validate(value);
    field.error.textContent = errorMessage;
    field.input.classList.toggle("invalid", Boolean(errorMessage));
    return errorMessage === "";
  }

  if (contactForm) {
    // Clear error live as the user types
    Object.values(fields).forEach((field) => {
      field.input.addEventListener("input", () => validateField(field));
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      formStatus.textContent = "";

      const allValid = Object.values(fields)
        .map((field) => validateField(field))
        .every(Boolean);

      if (!allValid) {
        formStatus.style.color = "var(--danger)";
        formStatus.textContent = "Please fix the highlighted fields above.";
        return;
      }

      // Honest message: frontend-only code cannot send real emails by itself
      formStatus.style.color = "var(--success)";
      formStatus.textContent =
        "Validation passed! No email was sent because this is a frontend-only form. Connect Formspree or Web3Forms (see README.md) to receive messages, or email chintulakshya12@gmail.com directly.";
      contactForm.reset();
    });
  }

  /* ---------- 9. Resume Button Helper Hint ---------- */
  const resumeBtn = document.getElementById("resumeDownloadBtn");
  const resumeStatus = document.getElementById("resumeStatus");

  if (resumeBtn && resumeStatus) {
    resumeBtn.addEventListener("click", () => {
      resumeStatus.textContent =
        "Trying to download assets/resume.pdf. If the file is missing, save your resume PDF in the assets/ folder first.";
    });
  }

  /* ---------- 10. Dynamic Copyright Year ---------- */
  const yearSpan = document.getElementById("currentYear");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});
