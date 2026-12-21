"use strict";

// ===== Auto Dynamic Data =====
const CURRENT_YEAR = new Date().getFullYear();
const EXP_START_YEAR = 2026;
const EXP_YEARS = Math.max(1, CURRENT_YEAR - EXP_START_YEAR);

document.querySelectorAll("#current-year, [data-current-year]").forEach((el) => {
  el.textContent = String(CURRENT_YEAR);
});

document.querySelectorAll("[data-exp-range]").forEach((el) => {
  el.textContent = `${EXP_START_YEAR} – Present`;
});

document.querySelectorAll("[data-exp-years]").forEach((el) => {
  el.textContent = `${EXP_YEARS}+`;
});

// Dynamic stats before counter animation
const projectCount = Math.max(1, document.querySelectorAll(".project-card").length);
const techSet = new Set();
document.querySelectorAll(".tech-tags span").forEach((el) => {
  const txt = el.textContent.trim();
  if (txt) techSet.add(txt);
});
const techCount = Math.max(1, techSet.size);

document.querySelectorAll('[data-dynamic-stat="projects"]').forEach((el) => {
  el.dataset.target = String(projectCount);
});

document.querySelectorAll('[data-dynamic-stat="technologies"]').forEach((el) => {
  el.dataset.target = String(techCount);
});

document.querySelectorAll('[data-dynamic-stat="experience"]').forEach((el) => {
  el.dataset.target = String(EXP_YEARS);
});

// ===== Theme Toggle =====
const themeToggle = document.getElementById("theme-toggle");
const root = document.documentElement;

function saveTheme(theme) {
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch {
    // Ignore storage errors
  }
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    saveTheme(next);
  });
}

// ===== Scroll Progress =====
const scrollProgress = document.getElementById("scroll-progress");

function updateScrollProgress() {
  if (!scrollProgress) return;
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = `${Math.min(percent, 100)}%`;
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

// ===== Mobile Navigation =====
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navBackdrop = document.getElementById("nav-backdrop");
const navigationItems = document.querySelectorAll(".nav-links a");

function closeMenu() {
  if (!navLinks || !menuToggle) return;
  navLinks.classList.remove("open");
  if (navBackdrop) navBackdrop.classList.remove("show");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    if (navBackdrop) navBackdrop.classList.toggle("show", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });

  navigationItems.forEach((link) => link.addEventListener("click", closeMenu));

  if (navBackdrop) {
    navBackdrop.addEventListener("click", closeMenu);
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("open")) {
      closeMenu();
      menuToggle.focus();
    }
  });

  const desktopMediaQuery = window.matchMedia("(min-width: 721px)");
  desktopMediaQuery.addEventListener("change", (event) => {
    if (event.matches) closeMenu();
  });
}

// ===== Active Nav Link on Scroll =====
const sections = document.querySelectorAll("main section[id]");
const navLinkMap = new Map();

document.querySelectorAll(".nav-link").forEach((link) => {
  const href = link.getAttribute("href");
  if (href && href.startsWith("#")) {
    navLinkMap.set(href.slice(1), link);
  }
});

if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          document.querySelectorAll(".nav-link").forEach((l) => {
            l.classList.remove("active");
            l.removeAttribute("aria-current");
          });
          const activeLink = navLinkMap.get(id);
          if (activeLink) {
            activeLink.classList.add("active");
            activeLink.setAttribute("aria-current", "page");
          }
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((section) => navObserver.observe(section));
}

// ===== Typing Effect =====
const typingText = document.getElementById("typing-text");
const roles = [
  "Full-Stack Web Developer",
  "React + Node.js Specialist",
  "Security-First Architect",
  "MERN Stack Developer"
];

if (typingText && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typeLoop() {
    const currentRole = roles[roleIndex];

    if (!deleting) {
      charIndex++;
      typingText.textContent = currentRole.slice(0, charIndex);
      if (charIndex === currentRole.length) {
        deleting = true;
        setTimeout(typeLoop, 1600);
        return;
      }
    } else {
      charIndex--;
      typingText.textContent = currentRole.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }

    setTimeout(typeLoop, deleting ? 45 : 85);
  }

  setTimeout(typeLoop, 900);
}

// ===== Project Filter =====
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    projectCards.forEach((card) => {
      const category = card.dataset.category;
      const visible = filter === "all" || category === filter;
      card.classList.toggle("hidden", !visible);
    });
  });
});

// ===== Stats Counter Animation =====
const statNumbers = document.querySelectorAll(".stat-number");

if ("IntersectionObserver" in window && statNumbers.length) {
  const statObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const el = entry.target;
        const target = Number(el.dataset.target) || 0;
        const duration = 1200;
        const startTime = performance.now();

        function updateCounter(now) {
          const progress = Math.min((now - startTime) / duration, 1);
          el.textContent = String(Math.floor(progress * target));
          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            el.textContent = String(target);
          }
        }

        requestAnimationFrame(updateCounter);
        observer.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  statNumbers.forEach((num) => statObserver.observe(num));
}

// ===== Scroll Reveal =====
const revealTargets = document.querySelectorAll(".skill-card, .project-card, .timeline-item, .about-card");
revealTargets.forEach((el) => el.classList.add("reveal"));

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

  revealTargets.forEach((el) => revealObserver.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add("visible"));
}

// ===== Toast + Copy Clipboard =====
const toast = document.getElementById("toast");
let toastTimeout;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 2400);
}

document.querySelectorAll(".copy-btn").forEach((button) => {
  button.addEventListener("click", async () => {
    const value = button.dataset.copy;
    if (!value) return;

    try {
      await navigator.clipboard.writeText(value);
      showToast("Copied to clipboard!");
    } catch {
      showToast("Copy failed. Please copy manually.");
    }
  });
});

// ===== Secure Contact Form =====
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const submitBtn = document.getElementById("submit-btn");
const startedAtInput = document.getElementById("startedAt");

if (startedAtInput) {
  startedAtInput.value = String(Date.now());
}

if (contactForm) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      subject: String(formData.get("subject") || "").trim(),
      message: String(formData.get("message") || "").trim(),
      website: String(formData.get("website") || "").trim(),
      startedAt: Number(formData.get("startedAt") || 0)
    };

    if (payload.name.length < 2 || payload.name.length > 80) {
      formStatus.textContent = "Please enter a valid name (2-80 characters).";
      formStatus.className = "form-status error";
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(payload.email)) {
      formStatus.textContent = "Please enter a valid email address.";
      formStatus.className = "form-status error";
      return;
    }

    if (payload.subject.length < 3 || payload.subject.length > 120) {
      formStatus.textContent = "Subject must be 3-120 characters.";
      formStatus.className = "form-status error";
      return;
    }

    if (payload.message.length < 10 || payload.message.length > 2000) {
      formStatus.textContent = "Message must be 10-2000 characters.";
      formStatus.className = "form-status error";
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    formStatus.textContent = "";
    formStatus.className = "form-status";

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      let data = {};
      try {
        data = await response.json();
      } catch {
        data = { message: "Unexpected server response." };
      }

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      formStatus.textContent = "Message sent successfully! I will reply soon.";
      formStatus.className = "form-status success";
      contactForm.reset();
      if (startedAtInput) startedAtInput.value = String(Date.now());
      showToast("Message sent!");
    } catch (error) {
      formStatus.textContent = error.message || "Unable to send message right now. Please email directly.";
      formStatus.className = "form-status error";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message";
    }
  });
}