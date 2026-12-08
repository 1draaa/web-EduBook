"use strict";

/* =========================================================
   EduBook — script
   1. Tahun otomatis di footer
   2. Menu mobile (buka/tutup)
   3. Sorotan menu sesuai halaman yang sedang dibuka
   4. Video & audio tidak berbunyi bersamaan (beranda)
   5. Katalog: pencarian, filter kategori, pengurutan (produk)
   6. Galeri: filter kategori + lightbox (galeri)
   7. Angka statistik berhitung naik (tentang)
   ========================================================= */

/* ---------- 1. Tahun otomatis ---------- */
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

/* ---------- 2. Menu mobile ---------- */
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.getElementById("navMenu");

if (navToggle && navMenu) {
  const setMenu = (open) => {
    navMenu.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
  };

  navToggle.addEventListener("click", () => {
    setMenu(!navMenu.classList.contains("is-open"));
  });

  navMenu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) setMenu(false);
  });
}

/* ---------- 3. Sorotan menu sesuai halaman ---------- */
function highlightActiveNav() {
  const here = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  const rawHash = window.location.hash;
  const hereHash = rawHash === "#beranda" ? "" : rawHash;

  document.querySelectorAll(".nav a").forEach((link) => {
    const [file, hash] = (link.getAttribute("href") || "").split("#");
    const target = (file || "index.html").toLowerCase();
    const want = hash ? `#${hash}` : "";
    link.classList.toggle("is-active", target === here && hereHash === want);
  });
}

highlightActiveNav();
window.addEventListener("hashchange", highlightActiveNav);

/* ---------- 4. Video & audio tidak bersamaan ---------- */
const promoVideo = document.getElementById("promoVideo");
const focusAudio = document.getElementById("focusAudio");

if (promoVideo && focusAudio) {
  promoVideo.addEventListener("play", () => focusAudio.pause());
  focusAudio.addEventListener("play", () => promoVideo.pause());
}

/* ---------- 5. Katalog produk ---------- */
const productGrid = document.querySelector("[data-product-grid]");

if (productGrid) {
  const cards = Array.from(productGrid.querySelectorAll(".product-card"));
  const searchInput = document.getElementById("productSearch");
  const sortSelect = document.getElementById("productSort");
  const countEl = document.getElementById("productCount");
  const emptyEl = document.getElementById("productEmpty");
  const filterChips = Array.from(document.querySelectorAll("[data-filter]"));
  let activeCategory = "semua";

  const normalize = (text) =>
    text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

  /* Simpan urutan awal supaya bisa dikembalikan. */
  cards.forEach((card, index) => {
    card.dataset.order = String(index);
  });

  const applyFilters = () => {
    const query = normalize(searchInput.value.trim());
    let visible = 0;

    cards.forEach((card) => {
      const byCategory = activeCategory === "semua" || card.dataset.category === activeCategory;
      const bySearch = query === "" || normalize(card.textContent).includes(query);
      const show = byCategory && bySearch;
      card.hidden = !show;
      if (show) visible += 1;
    });

    countEl.textContent = `Menampilkan ${visible} dari ${cards.length} produk`;
    emptyEl.hidden = visible !== 0;
  };

  const applySort = () => {
    const mode = sortSelect.value;
    const sorted = [...cards];

    if (mode === "termurah") {
      sorted.sort((a, b) => Number(a.dataset.price) - Number(b.dataset.price));
    } else if (mode === "termahal") {
      sorted.sort((a, b) => Number(b.dataset.price) - Number(a.dataset.price));
    } else if (mode === "nama") {
      sorted.sort((a, b) => a.dataset.name.localeCompare(b.dataset.name, "id"));
    } else {
      sorted.sort((a, b) => Number(a.dataset.order) - Number(b.dataset.order));
    }

    sorted.forEach((card) => productGrid.appendChild(card));
  };

  searchInput.addEventListener("input", applyFilters);

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      activeCategory = chip.dataset.filter;
      filterChips.forEach((other) => {
        const on = other === chip;
        other.classList.toggle("is-active", on);
        other.setAttribute("aria-pressed", String(on));
      });
      applyFilters();
    });
  });

  sortSelect.addEventListener("change", applySort);

  applyFilters();
}

/* ---------- 6. Galeri & lightbox ---------- */
const gallery = document.querySelector("[data-gallery]");

if (gallery && document.getElementById("lightbox")) {
  const items = Array.from(gallery.querySelectorAll("[data-gallery-item]"));
  const chips = Array.from(document.querySelectorAll("[data-gallery-filter]"));
  const countEl = document.getElementById("galleryCount");
  const lightbox = document.getElementById("lightbox");
  const lbImage = document.getElementById("lbImage");
  const lbCaption = document.getElementById("lbCaption");
  const lbCount = document.getElementById("lbCount");
  const lbClose = lightbox.querySelector(".lb-close");
  const lbPrev = lightbox.querySelector(".lb-prev");
  const lbNext = lightbox.querySelector(".lb-next");
  let activeCategory = "semua";
  let currentIndex = 0;
  let lastFocused = null;

  const visibleItems = () => items.filter((item) => !item.hidden);

  const applyFilter = () => {
    items.forEach((item) => {
      item.hidden = !(activeCategory === "semua" || item.dataset.cat === activeCategory);
    });
    const visible = visibleItems().length;
    countEl.textContent = `Menampilkan ${visible} dari ${items.length} foto`;
  };

  const showAt = (visibleIndex) => {
    const list = visibleItems();
    if (list.length === 0) return;
    currentIndex = (visibleIndex + list.length) % list.length;

    const item = list[currentIndex];
    const image = item.querySelector("img");
    const caption = item.querySelector("figcaption");

    lbImage.src = image.currentSrc || image.src;
    lbImage.alt = image.alt;
    lbCaption.textContent = caption ? caption.textContent : image.alt;
    lbCount.textContent = `${currentIndex + 1} / ${list.length}`;
  };

  const openLightbox = (item) => {
    lastFocused = document.activeElement;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    showAt(visibleItems().indexOf(item));
    lbClose.focus();
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  };

  gallery.addEventListener("click", (event) => {
    const button = event.target.closest(".gallery-open");
    if (!button) return;
    openLightbox(button.closest("[data-gallery-item]"));
  });

  lbClose.addEventListener("click", closeLightbox);
  lbPrev.addEventListener("click", () => showAt(currentIndex - 1));
  lbNext.addEventListener("click", () => showAt(currentIndex + 1));

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showAt(currentIndex - 1);
    if (event.key === "ArrowRight") showAt(currentIndex + 1);
  });

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      activeCategory = chip.dataset.galleryFilter;
      chips.forEach((other) => {
        const on = other === chip;
        other.classList.toggle("is-active", on);
        other.setAttribute("aria-pressed", String(on));
      });
      applyFilter();
      if (!lightbox.hidden) showAt(currentIndex);
    });
  });

  applyFilter();
}

/* ---------- 7. Angka statistik berhitung naik ---------- */
const counters = Array.from(document.querySelectorAll("[data-count]"));

if (counters.length > 0) {
  const format = (value, decimals) =>
    value.toLocaleString("id-ID", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });

  const animateCounter = (element) => {
    const target = Number(element.dataset.count);
    const decimals = Number(element.dataset.decimals || 0);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      element.textContent = format(target, decimals);
      return;
    }

    const duration = 1300;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = format(target * eased, decimals);
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((counter) => observer.observe(counter));
  } else {
    counters.forEach(animateCounter);
  }
}
