(function () {
  "use strict";

  const yearEl = document.getElementById("auto-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const closeBtn = document.getElementById("lightbox-close");
  const triggers = document.querySelectorAll("[data-lightbox]");

  function openLightbox(src, title, alt) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || title || "Workflow preview";
    if (lightboxTitle) lightboxTitle.textContent = title || "Preview";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    if (lightboxImg) {
      lightboxImg.src = "";
      lightboxImg.alt = "";
    }
    document.body.style.overflow = "";
  }

  triggers.forEach((img) => {
    img.addEventListener("click", () => {
      openLightbox(
        img.getAttribute("src"),
        img.getAttribute("data-lightbox"),
        img.getAttribute("alt")
      );
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });
})();