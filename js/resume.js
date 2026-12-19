"use strict";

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