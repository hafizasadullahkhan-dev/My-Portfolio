"use strict";

const CURRENT_YEAR = new Date().getFullYear();
const EXP_START_YEAR = 2026;
const EXP_YEARS = Math.max(1, CURRENT_YEAR - EXP_START_YEAR);

document.querySelectorAll("[data-exp-range]").forEach((el) => {
  el.textContent = `${EXP_START_YEAR} – Present`;
});

document.querySelectorAll("[data-exp-years]").forEach((el) => {
  el.textContent = `${EXP_YEARS}+`;
});

const printBtn = document.getElementById("print-btn");
if (printBtn) {
  printBtn.addEventListener("click", () => {
    window.print();
  });
}

const profilePhoto = document.getElementById("profile-photo");
if (profilePhoto) {
  profilePhoto.addEventListener("error", () => {
    const parent = profilePhoto.parentElement;
    if (parent) parent.classList.add("no-img");
    profilePhoto.remove();
  });
}