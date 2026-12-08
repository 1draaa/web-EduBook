"use strict";

/* =========================================================
   EduBook — script sederhana
   1. Tahun otomatis di footer
   2. Video & audio tidak berbunyi bersamaan
   3. Sorotan menu sesuai bagian yang sedang dilihat
   ========================================================= */

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

/* Hanya satu media yang boleh berbunyi pada satu waktu. */
const promoVideo = document.getElementById("promoVideo");
const focusAudio = document.getElementById("focusAudio");

if (promoVideo && focusAudio) {
  promoVideo.addEventListener("play", () => focusAudio.pause());
  focusAudio.addEventListener("play", () => promoVideo.pause());
}

/* Menandai tautan navigasi sesuai bagian yang terlihat. */
const navLinks = Array.from(document.querySelectorAll(".nav a"));
const navSections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter((section) => section !== null);

if ("IntersectionObserver" in window && navSections.length > 0) {
  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveLink(entry.target.id);
      });
    },
    { rootMargin: "-45% 0px -45% 0px" }
  );

  navSections.forEach((section) => observer.observe(section));
}
