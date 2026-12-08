"use strict";

/* =========================================================
   EduBook & Campus Gear Store — script.js
   Tugas Akhir Algoritma & Pemrograman

   Struktur file:
   1. Data produk & konfigurasi
   2. Algoritma pencarian, filtering, dan sorting
   3. Render katalog
   4. Logika keranjang, stok, kupon, dan checkout
   5. Modal, toast, serta event listener
   ========================================================= */

/* =========================================================
   1. DATA PRODUK (ARRAY OF OBJECTS)
   Setiap objek menyimpan nama, kategori, harga, stok, rating,
   gambar, dan informasi pendukung untuk modal detail.
   ========================================================= */
const PRODUCTS = [
  {
    id: 1,
    name: "Algoritma & Struktur Data",
    category: "Buku",
    price: 98000,
    originalPrice: 125000,
    stock: 14,
    rating: 4.9,
    badge: "Best Seller",
    badgeTone: "best",
    image: "assets/algoritma.svg",
    short: "Panduan visual algoritma, struktur data, dan kompleksitas waktu.",
    description: "Buku referensi yang menjelaskan algoritma dan struktur data lewat visual, analogi, serta contoh kode JavaScript dan Python. Cocok untuk mahasiswa informatika maupun pemula yang ingin membangun dasar logika pemrograman.",
    features: ["Edisi revisi 2026 · 336 halaman", "Studi kasus JavaScript & Python", "Latihan soal beserta pembahasan"]
  },
  {
    id: 2,
    name: "Kalkulus untuk Teknik",
    category: "Buku",
    price: 115000,
    originalPrice: 145000,
    stock: 8,
    rating: 4.7,
    badge: "Favorit",
    badgeTone: "fav",
    image: "assets/kalkulus.svg",
    short: "Limit, turunan, dan integral dengan pendekatan visual.",
    description: "Konsep kalkulus dijelaskan runtut melalui grafik, langkah penyelesaian, dan contoh soal teknik. Setiap bab dilengkapi ringkasan rumus serta latihan bertingkat untuk persiapan ujian.",
    features: ["372 halaman · Soft cover", "500+ latihan soal", "Ringkasan rumus tiap bab"]
  },
  {
    id: 3,
    name: "Basis Data Modern",
    category: "Buku",
    price: 108000,
    stock: 11,
    rating: 4.8,
    badge: "Pilihan Dosen",
    badgeTone: "best",
    image: "assets/basis-data.svg",
    short: "Dari model relasional hingga query SQL yang siap dipakai.",
    description: "Panduan praktis merancang basis data relasional, memahami normalisasi, dan menulis query SQL yang efisien. Disertai proyek mini untuk melatih kemampuan pemodelan data secara end-to-end.",
    features: ["304 halaman · Soft cover", "Studi kasus sistem akademik", "Latihan ERD & normalisasi"]
  },
  {
    id: 4,
    name: "Notebook Grid A5",
    category: "Alat Tulis",
    price: 45000,
    stock: 25,
    rating: 4.6,
    badge: "Favorit",
    badgeTone: "fav",
    image: "assets/notebook.svg",
    short: "160 halaman kertas 100 gsm untuk catatan dan mind mapping.",
    description: "Notebook bersampul tebal dengan layout grid yang rapi. Kertas 100 gsm ramah tinta, tidak mudah tembus, dan nyaman dipakai untuk catatan kuliah, diagram, maupun sketsa ide.",
    features: ["Ukuran A5 · 160 halaman", "Kertas 100 gsm · Grid 5 mm", "Hard cover + bookmark"]
  },
  {
    id: 5,
    name: "Gel Pen Set 0.5",
    category: "Alat Tulis",
    price: 32000,
    stock: 40,
    rating: 4.5,
    badge: "Hemat",
    badgeTone: "new",
    image: "assets/pulpen.svg",
    short: "Tiga pulpen gel cepat kering dengan grip yang empuk.",
    description: "Set berisi tiga pulpen gel 0,5 mm dengan tinta hitam, biru, dan merah. Tinta cepat kering dan grip karet empuk membuatnya nyaman untuk sesi catatan yang panjang.",
    features: ["Isi 3 pulpen · 0,5 mm", "Tinta cepat kering", "Grip karet anti-slip"]
  },
  {
    id: 6,
    name: "USB-C Flash Drive 64GB",
    category: "Elektronik",
    price: 89000,
    originalPrice: 109000,
    stock: 18,
    rating: 4.7,
    badge: "Baru",
    badgeTone: "new",
    image: "assets/flashdisk.svg",
    short: "Dual connector USB-A dan USB-C dengan transfer 150 MB/s.",
    description: "Flash drive praktis untuk memindahkan materi kuliah antar perangkat. Dilengkapi konektor USB-A dan USB-C, bodi logam ringkas, serta loop untuk menggantung di keychain.",
    features: ["Kapasitas 64GB", "Transfer hingga 150 MB/s", "USB 3.2 · Garansi 1 tahun"]
  },
  {
    id: 7,
    name: "Headphone Study Pro",
    category: "Elektronik",
    price: 269000,
    originalPrice: 329000,
    stock: 6,
    rating: 4.8,
    badge: "Best Seller",
    badgeTone: "best",
    image: "assets/headphone.svg",
    short: "Active noise cancelling dan baterai tahan 40 jam.",
    description: "Headphone over-ear dengan active noise cancelling untuk membantu menjaga fokus saat belajar di tempat ramai. Bantalan empuk, mode fokus, dan baterai 40 jam siap menemani deadline panjang.",
    features: ["ANC hingga −30 dB", "Baterai hingga 40 jam", "Bluetooth 5.3 · USB-C"]
  },
  {
    id: 8,
    name: "Laptop Stand Aluminium",
    category: "Elektronik",
    price: 149000,
    stock: 9,
    rating: 4.6,
    badge: "Ergonomis",
    badgeTone: "new",
    image: "assets/laptop-stand.svg",
    short: "Enam level tinggi untuk postur dan sirkulasi udara lebih baik.",
    description: "Stand laptop dari aluminium ringan dengan enam level ketinggian. Membantu menyejajarkan layar dengan mata, mengurangi panas laptop, dan menjaga meja tetap rapi.",
    features: ["Aluminium alloy ringan", "6 level ketinggian", "Kompatibel laptop 11–17 inci"]
  }
];

const FREE_SHIPPING_MIN = 250000;
const SHIPPING_FEE = 18000;

const COUPONS = {
  CAMPUS10: { minSpend: 100000, percent: 10, maxDiscount: 25000 },
  MAHASISWA20: { minSpend: 250000, percent: 20, maxDiscount: 75000 },
  NEWSEM25: { minSpend: 350000, percent: 25, maxDiscount: 100000 }
};

/* State utama aplikasi. Semua perubahan UI berangkat dari sini. */
const state = {
  category: "Semua",
  query: "",
  sort: "recommended",
  cart: [],          // format: [{ productId, qty }]
  coupon: null       // menyimpan kode kupon yang sedang aktif
};

let activeProductId = null;
let modalQuantity = 1;
let lastFocusedElement = null;

const els = {
  productGrid: document.getElementById("productGrid"),
  emptyState: document.getElementById("emptyState"),
  resultCount: document.getElementById("resultCount"),
  searchInput: document.getElementById("searchInput"),
  clearSearch: document.getElementById("clearSearch"),
  sortSelect: document.getElementById("sortSelect"),
  resetFilters: document.getElementById("resetFilters"),
  cartButton: document.getElementById("cartButton"),
  cartCount: document.getElementById("cartCount"),
  cartDrawer: document.getElementById("cartDrawer"),
  drawerOverlay: document.getElementById("drawerOverlay"),
  closeCart: document.getElementById("closeCart"),
  cartItems: document.getElementById("cartItems"),
  cartFooter: document.getElementById("cartFooter"),
  cartTitleCount: document.getElementById("cartTitleCount"),
  couponForm: document.getElementById("couponForm"),
  couponInput: document.getElementById("couponInput"),
  couponMessage: document.getElementById("couponMessage"),
  removeCoupon: document.getElementById("removeCoupon"),
  cartSubtotal: document.getElementById("cartSubtotal"),
  discountRow: document.getElementById("discountRow"),
  cartDiscount: document.getElementById("cartDiscount"),
  cartShipping: document.getElementById("cartShipping"),
  shippingHint: document.getElementById("shippingHint"),
  cartTotal: document.getElementById("cartTotal"),
  checkoutButton: document.getElementById("checkoutButton"),
  productModal: document.getElementById("productModal"),
  modalContent: document.getElementById("modalContent"),
  closeProductModal: document.getElementById("closeProductModal"),
  successModal: document.getElementById("successModal"),
  successOrderId: document.getElementById("successOrderId"),
  successTotal: document.getElementById("successTotal"),
  successDone: document.getElementById("successDone"),
  promoButton: document.getElementById("promoButton"),
  toastContainer: document.getElementById("toastContainer")
};

/* =========================================================
   2. ALGORITMA UTAMA
   ========================================================= */

/**
 * SEQUENTIAL SEARCH
 * Menelusuri array dari indeks 0 sampai akhir. Kompleksitas O(n).
 * Pencarian dilakukan case-insensitive menggunakan toLowerCase().
 */
function sequentialSearch(products, keyword) {
  const key = keyword.trim().toLowerCase();
  if (key === "") return [...products];

  const hasil = [];
  for (let i = 0; i < products.length; i++) {
    if (products[i].name.toLowerCase().includes(key)) {
      hasil.push(products[i]);
    }
  }
  return hasil;
}

/**
 * ARRAY FILTERING
 * Mengembalikan produk sesuai kategori. "Semua" berarti tanpa filter.
 */
function filterByCategory(products, category) {
  if (category === "Semua") return [...products];
  return products.filter((product) => product.category === category);
}

/**
 * INSERTION SORT
 * Algoritma pengurutan dengan cara menyisipkan elemen ke posisi yang
 * tepat pada bagian array yang sudah terurut. Kompleksitas O(n^2).
 * compareFn bernilai negatif jika a harus berada sebelum b.
 */
function insertionSort(items, compareFn) {
  const sorted = [...items];

  for (let i = 1; i < sorted.length; i++) {
    const current = sorted[i];
    let j = i - 1;

    while (j >= 0 && compareFn(sorted[j], current) > 0) {
      sorted[j + 1] = sorted[j];
      j--;
    }
    sorted[j + 1] = current;
  }
  return sorted;
}

/** Memilih comparator sesuai dropdown pengurutan. */
function sortProducts(products, sortKey) {
  switch (sortKey) {
    case "price-asc":
      return insertionSort(products, (a, b) => a.price - b.price || a.id - b.id);
    case "price-desc":
      return insertionSort(products, (a, b) => b.price - a.price || a.id - b.id);
    case "rating-desc":
      return insertionSort(products, (a, b) => b.rating - a.rating || a.price - b.price);
    case "name-asc":
      return insertionSort(products, (a, b) => a.name.localeCompare(b.name, "id"));
    default:
      return [...products];
  }
}

/** Pipeline katalog: cari → filter kategori → urutkan. */
function getVisibleProducts() {
  const searchResult = sequentialSearch(PRODUCTS, state.query);
  const filterResult = filterByCategory(searchResult, state.category);
  return sortProducts(filterResult, state.sort);
}

/* =========================================================
   3. RENDER KATALOG
   ========================================================= */

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0
});

function formatRupiah(value) {
  return rupiah.format(value);
}

function getProductById(id) {
  return PRODUCTS.find((product) => product.id === id);
}

function getStockMeta(stock) {
  if (stock <= 0) return { label: "Stok habis", className: "stock-pill--out" };
  if (stock <= 5) return { label: `Sisa ${stock}`, className: "stock-pill--low" };
  return { label: `Stok ${stock}`, className: "" };
}

function renderCategoryCounts() {
  const counts = { Semua: PRODUCTS.length, Buku: 0, "Alat Tulis": 0, Elektronik: 0 };

  for (let i = 0; i < PRODUCTS.length; i++) {
    counts[PRODUCTS[i].category] += 1;
  }

  document.querySelectorAll("[data-count]").forEach((badge) => {
    badge.textContent = counts[badge.dataset.count] ?? 0;
  });
}

function renderProductCard(product, index) {
  const stockMeta = getStockMeta(product.stock);
  const isOut = product.stock <= 0;
  const badgeClass = product.badgeTone ? ` product-badge--${product.badgeTone}` : "";
  const original = product.originalPrice
    ? `<span class="original-price">${formatRupiah(product.originalPrice)}</span>`
    : "";

  return `
    <article class="product-card ${isOut ? "is-out" : ""}" data-product-id="${product.id}" style="--card-index: ${index}">
      <div class="product-media">
        <button class="product-media__button" type="button" data-action="detail" data-product-id="${product.id}" aria-label="Lihat detail ${product.name}">
          <img src="${product.image}" alt="${product.name}" loading="lazy" width="800" height="600">
        </button>
        <span class="product-badge${badgeClass}">${product.badge || product.category}</span>
        <span class="stock-pill ${stockMeta.className}">${stockMeta.label}</span>
        ${isOut ? '<span class="product-out-overlay"><span>Stok habis</span></span>' : ""}
      </div>

      <div class="product-body">
        <div class="product-meta">
          <span class="product-category">${product.category}</span>
          <span class="rating-mini" aria-label="Rating ${product.rating} dari 5">
            <span class="rating-stars" style="--rating: ${product.rating * 20}%" aria-hidden="true"></span>
            ${product.rating}
          </span>
        </div>
        <h3 class="product-title">
          <button type="button" data-action="detail" data-product-id="${product.id}">${product.name}</button>
        </h3>
        <p class="product-short">${product.short}</p>
        <div class="product-footer">
          <div class="product-price">
            <small>Harga</small>
            <strong>${formatRupiah(product.price)}</strong>
            ${original}
          </div>
          <button class="add-button" type="button" data-action="add" data-product-id="${product.id}"
            aria-label="${isOut ? "Stok habis" : `Tambah ${product.name} ke keranjang`}" ${isOut ? "disabled" : ""}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
            <span>${isOut ? "Habis" : "Tambah"}</span>
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderProducts() {
  const visibleProducts = getVisibleProducts();

  els.productGrid.innerHTML = visibleProducts
    .map((product, index) => renderProductCard(product, index))
    .join("");

  els.productGrid.hidden = visibleProducts.length === 0;
  els.emptyState.hidden = visibleProducts.length > 0;

  const queryLabel = state.query.trim() ? ` untuk “${state.query.trim()}”` : "";
  els.resultCount.textContent = `Menampilkan ${visibleProducts.length} dari ${PRODUCTS.length} produk${queryLabel}`;
  els.clearSearch.hidden = state.query === "";
}

function updateFilterUI() {
  document.querySelectorAll(".filter-chip").forEach((chip) => {
    const isActive = chip.dataset.category === state.category;
    chip.classList.toggle("is-active", isActive);
    chip.setAttribute("aria-pressed", String(isActive));
  });

  document.querySelectorAll(".main-nav a").forEach((link) => {
    link.classList.remove("is-active");
  });
  const navLink = document.querySelector(`.main-nav [data-nav-filter="${state.category}"]`);
  if (navLink) {
    navLink.classList.add("is-active");
  } else {
    document.querySelector('.main-nav a[href="#katalog"]')?.classList.add("is-active");
  }
}

/* =========================================================
   4. KERANJANG, STOK, KUPON, DAN CHECKOUT
   ========================================================= */

/** Menghitung seluruh angka pesanan dari state keranjang. */
function getOrderSummary() {
  const subtotal = state.cart.reduce((total, item) => {
    const product = getProductById(item.productId);
    return product ? total + product.price * item.qty : total;
  }, 0);

  const couponResult = state.coupon ? evaluateCoupon(state.coupon, subtotal) : null;
  const discount = couponResult && couponResult.valid ? couponResult.discount : 0;
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_MIN ? 0 : SHIPPING_FEE;
  const total = Math.max(0, subtotal - discount + shipping);

  return { subtotal, discount, shipping, total, couponResult };
}

/**
 * IF–ELSE LOGIC UNTUK KUPON
 * Setiap kode memiliki syarat minimum dan batas maksimal diskon.
 * Fungsi mengembalikan status valid, nominal diskon, dan pesan.
 */
function evaluateCoupon(rawCode, subtotal) {
  const code = String(rawCode).trim().toUpperCase();

  if (code === "CAMPUS10") {
    const coupon = COUPONS.CAMPUS10;
    if (subtotal < coupon.minSpend) {
      return {
        valid: false,
        discount: 0,
        message: `CAMPUS10 butuh belanja minimal ${formatRupiah(coupon.minSpend)}.`
      };
    }
    const discount = Math.min(Math.round((subtotal * coupon.percent) / 100), coupon.maxDiscount);
    return {
      valid: true,
      discount,
      message: `Kupon CAMPUS10 aktif · hemat ${formatRupiah(discount)}.`
    };
  } else if (code === "MAHASISWA20") {
    const coupon = COUPONS.MAHASISWA20;
    if (subtotal < coupon.minSpend) {
      return {
        valid: false,
        discount: 0,
        message: `MAHASISWA20 butuh belanja minimal ${formatRupiah(coupon.minSpend)}.`
      };
    }
    const discount = Math.min(Math.round((subtotal * coupon.percent) / 100), coupon.maxDiscount);
    return {
      valid: true,
      discount,
      message: `Kupon MAHASISWA20 aktif · hemat ${formatRupiah(discount)}.`
    };
  } else if (code === "NEWSEM25") {
    const coupon = COUPONS.NEWSEM25;
    if (subtotal < coupon.minSpend) {
      return {
        valid: false,
        discount: 0,
        message: `NEWSEM25 butuh belanja minimal ${formatRupiah(coupon.minSpend)}.`
      };
    }
    const discount = Math.min(Math.round((subtotal * coupon.percent) / 100), coupon.maxDiscount);
    return {
      valid: true,
      discount,
      message: `Kupon NEWSEM25 aktif · hemat ${formatRupiah(discount)}.`
    };
  } else {
    return {
      valid: false,
      discount: 0,
      message: "Kode kupon tidak dikenali. Coba CAMPUS10 atau MAHASISWA20."
    };
  }
}

/** Menampilkan pesan status kupon yang sedang aktif. */
function renderCouponState(couponResult) {
  els.removeCoupon.hidden = !state.coupon;
  els.couponMessage.className = "coupon-message";

  if (!state.coupon) {
    els.couponMessage.textContent = "Coba CAMPUS10 (10%) atau MAHASISWA20 (20%) di atas.";
    return;
  }

  if (couponResult && couponResult.valid) {
    els.couponMessage.textContent = couponResult.message;
    els.couponMessage.classList.add("is-success");
  } else if (couponResult) {
    els.couponMessage.textContent = couponResult.message;
    els.couponMessage.classList.add("is-error");
  }
}

/** Menghitung total kuantitas seluruh item untuk badge header. */
function getCartQuantity() {
  return state.cart.reduce((total, item) => total + item.qty, 0);
}

function animateCartBadge() {
  els.cartCount.classList.remove("is-bumping");
  void els.cartCount.offsetWidth;
  els.cartCount.classList.add("is-bumping");
  window.setTimeout(() => els.cartCount.classList.remove("is-bumping"), 260);
}

function renderCart() {
  const totalQuantity = getCartQuantity();
  const itemLabel = totalQuantity === 1 ? "1 item" : `${totalQuantity} item`;

  els.cartCount.textContent = totalQuantity;
  els.cartCount.setAttribute("aria-label", `${itemLabel} di keranjang`);
  els.cartTitleCount.textContent = `(${totalQuantity})`;

  if (state.cart.length === 0) {
    els.cartItems.innerHTML = `
      <div class="cart-empty">
        <span class="cart-empty__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.6L21 7H6"/>
            <circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/>
          </svg>
        </span>
        <h3>Keranjang masih kosong</h3>
        <p>Yuk, pilih buku atau gear yang bisa bantu produktivitasmu hari ini.</p>
        <button class="btn btn--primary btn--small" type="button" data-cart-action="continue-shopping">Mulai belanja</button>
      </div>
    `;
    els.cartFooter.hidden = true;
    return;
  }

  els.cartFooter.hidden = false;

  els.cartItems.innerHTML = `
    <ul class="cart-list">
      ${state.cart.map((item) => {
        const product = getProductById(item.productId);
        if (!product) return "";
        const isMaxed = product.stock <= 0;

        return `
          <li class="cart-item" data-product-id="${product.id}">
            <div class="cart-item__image">
              <img src="${product.image}" alt="${product.name}" width="800" height="600">
            </div>
            <div class="cart-item__info">
              <div class="cart-item__top">
                <div>
                  <span class="cart-item__category">${product.category}</span>
                  <h3>${product.name}</h3>
                </div>
                <button class="remove-item" type="button" data-cart-action="remove" data-product-id="${product.id}" aria-label="Hapus ${product.name} dari keranjang">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>
                  </svg>
                </button>
              </div>
              <div class="cart-item__bottom">
                <div class="qty-stepper" aria-label="Atur jumlah ${product.name}">
                  <button type="button" data-cart-action="decrease" data-product-id="${product.id}" aria-label="Kurangi jumlah">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>
                  </button>
                  <span aria-live="polite">${item.qty}</span>
                  <button type="button" data-cart-action="increase" data-product-id="${product.id}" aria-label="Tambah jumlah" ${isMaxed ? "disabled" : ""}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
                  </button>
                </div>
                <strong class="cart-item__price">${formatRupiah(product.price * item.qty)}</strong>
              </div>
            </div>
          </li>
        `;
      }).join("")}
    </ul>
  `;

  const summary = getOrderSummary();

  els.cartSubtotal.textContent = formatRupiah(summary.subtotal);
  els.discountRow.hidden = summary.discount === 0;
  els.cartDiscount.textContent = `−${formatRupiah(summary.discount)}`;
  els.cartShipping.textContent = summary.shipping === 0 ? "Gratis" : formatRupiah(summary.shipping);
  els.cartTotal.textContent = formatRupiah(summary.total);

  if (summary.shipping === 0) {
    els.shippingHint.textContent = "Gratis ongkir aktif untuk pesanan ini.";
  } else {
    const remaining = FREE_SHIPPING_MIN - summary.subtotal;
    els.shippingHint.textContent = `Tambah ${formatRupiah(remaining)} lagi untuk gratis ongkir.`;
  }

  renderCouponState(summary.couponResult);
}

/**
 * Menambahkan produk ke keranjang sekaligus mengurangi stok tersedia.
 * Stok tidak boleh minus; jumlah dibatasi dengan Math.min().
 */
function addToCart(productId, quantity = 1) {
  const product = getProductById(productId);
  if (!product) return false;

  if (product.stock <= 0) {
    showToast("Stok habis", `${product.name} sedang tidak tersedia.`, "error");
    return false;
  }

  const qtyToAdd = Math.min(Math.max(1, quantity), product.stock);
  const existingItem = state.cart.find((item) => item.productId === productId);

  if (existingItem) {
    existingItem.qty += qtyToAdd;
  } else {
    state.cart.push({ productId, qty: qtyToAdd });
  }

  product.stock -= qtyToAdd;

  renderProducts();
  renderCart();
  animateCartBadge();
  showToast(
    "Ditambahkan ke keranjang",
    `${product.name} · ${qtyToAdd} item.`,
    "success"
  );
  return true;
}

/** Mengubah jumlah item langsung dari drawer keranjang. */
function changeCartQuantity(productId, delta) {
  const item = state.cart.find((cartItem) => cartItem.productId === productId);
  const product = getProductById(productId);
  if (!item || !product) return;

  if (delta > 0) {
    if (product.stock <= 0) {
      showToast("Stok tidak cukup", `Stok ${product.name} sudah habis.`, "error");
      return;
    }
    item.qty += 1;
    product.stock -= 1;
  } else if (delta < 0) {
    if (item.qty === 1) {
      removeCartItem(productId);
      return;
    }
    item.qty -= 1;
    product.stock += 1;
  }

  renderProducts();
  renderCart();
}

/** Menghapus satu produk dan mengembalikan seluruh stoknya. */
function removeCartItem(productId) {
  const itemIndex = state.cart.findIndex((item) => item.productId === productId);
  if (itemIndex === -1) return;

  const item = state.cart[itemIndex];
  const product = getProductById(productId);
  if (product) product.stock += item.qty;

  state.cart.splice(itemIndex, 1);

  if (state.cart.length === 0) {
    state.coupon = null;
    els.couponInput.value = "";
  }

  renderProducts();
  renderCart();
}

/** Handler form kupon dengan validasi input dan respons toast. */
function handleCouponSubmit(event) {
  event.preventDefault();

  if (state.cart.length === 0) {
    showToast("Keranjang kosong", "Tambahkan produk sebelum memakai kupon.", "error");
    return;
  }

  const code = els.couponInput.value.trim().toUpperCase();
  if (!code) {
    els.couponMessage.textContent = "Masukkan kode kupon terlebih dahulu.";
    els.couponMessage.className = "coupon-message is-error";
    els.couponInput.focus();
    return;
  }

  const result = evaluateCoupon(code, getOrderSummary().subtotal);

  if (result.valid) {
    state.coupon = code;
    els.couponInput.value = code;
    renderCart();
  } else {
    state.coupon = null;
    renderCart();
    els.couponInput.value = code;
    els.couponMessage.textContent = result.message;
    els.couponMessage.className = "coupon-message is-error";
  }
}

/** Simulasi checkout: menyimpan total, mengosongkan keranjang, lalu modal sukses. */
function handleCheckout() {
  if (state.cart.length === 0) return;

  const summary = getOrderSummary();
  const orderNumber = `#EDU-${String(Date.now()).slice(-6)}`;

  els.successOrderId.textContent = orderNumber;
  els.successTotal.textContent = formatRupiah(summary.total);

  state.cart = [];
  state.coupon = null;
  els.couponInput.value = "";
  renderCart();
  closeCart(false);
  openSuccessModal();
}

/* =========================================================
   5. MODAL, DRAWER, TOAST, DAN INTERAKSI
   ========================================================= */

let productModalReturnFocus = null;

function syncBodyLock() {
  const hasOpenLayer =
    els.cartDrawer.classList.contains("is-open") ||
    els.productModal.classList.contains("is-open") ||
    els.successModal.classList.contains("is-open");

  document.body.classList.toggle("no-scroll", hasOpenLayer);
  document.body.classList.toggle("cart-is-open", els.cartDrawer.classList.contains("is-open"));
}

function restoreFocus(element, fallback) {
  if (element && element.isConnected) {
    element.focus({ preventScroll: true });
  } else if (fallback && fallback.isConnected) {
    fallback.focus({ preventScroll: true });
  }
}

function openCart() {
  lastFocusedElement = document.activeElement;
  els.toastContainer.replaceChildren();
  els.cartDrawer.classList.add("is-open");
  els.drawerOverlay.classList.add("is-open");
  els.cartDrawer.setAttribute("aria-hidden", "false");
  syncBodyLock();
  window.setTimeout(() => els.closeCart.focus(), 180);
}

function closeCart(shouldRestoreFocus = true) {
  els.cartDrawer.classList.remove("is-open");
  els.drawerOverlay.classList.remove("is-open");
  els.cartDrawer.setAttribute("aria-hidden", "true");
  syncBodyLock();

  if (shouldRestoreFocus) {
    restoreFocus(lastFocusedElement, els.cartButton);
  }
}

function openProductModal(productId) {
  const product = getProductById(productId);
  if (!product) return;

  productModalReturnFocus = document.activeElement;
  activeProductId = productId;
  modalQuantity = product.stock > 0 ? 1 : 0;

  renderProductModal(product);
  els.productModal.classList.add("is-open");
  els.productModal.setAttribute("aria-hidden", "false");
  syncBodyLock();
  window.setTimeout(() => els.closeProductModal.focus(), 160);
}

function closeProductModal() {
  els.productModal.classList.remove("is-open");
  els.productModal.setAttribute("aria-hidden", "true");
  syncBodyLock();
  restoreFocus(productModalReturnFocus, els.searchInput);
}

function renderProductModal(product) {
  const stockMeta = getStockMeta(product.stock);
  const isOut = product.stock <= 0;
  const stockClass = isOut ? "is-out" : product.stock <= 5 ? "is-low" : "";
  const original = product.originalPrice
    ? `<span class="modal-original">${formatRupiah(product.originalPrice)}</span>`
    : "";
  const badgeClass = product.badgeTone ? ` product-badge--${product.badgeTone}` : "";

  els.modalContent.innerHTML = `
    <div class="product-modal__media">
      <img src="${product.image}" alt="${product.name}" width="800" height="600">
      <span class="product-badge${badgeClass}">${product.badge || product.category}</span>
    </div>
    <div class="product-modal__body">
      <span class="modal-category">${product.category}</span>
      <h2 id="modalProductName">${product.name}</h2>
      <div class="modal-rating">
        <span class="rating-stars" style="--rating: ${product.rating * 20}%" aria-hidden="true"></span>
        <strong>${product.rating}</strong>
        <span>/ 5</span>
        <span class="dot-separator" aria-hidden="true">•</span>
        <span class="modal-stock ${stockClass}">${stockMeta.label}</span>
      </div>
      <p class="product-modal__description">${product.description}</p>
      <ul class="feature-list">
        ${product.features.map((feature) => `
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>
            ${feature}
          </li>
        `).join("")}
      </ul>
      <div class="modal-purchase">
        <div class="modal-price-row">
          <div class="modal-price">
            <small>Harga</small>
            <strong>${formatRupiah(product.price)}${original}</strong>
          </div>
          <div class="modal-qty">
            <span>Jumlah</span>
            <div class="qty-stepper">
              <button type="button" data-modal-action="decrease" aria-label="Kurangi jumlah" ${isOut || modalQuantity <= 1 ? "disabled" : ""}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>
              </button>
              <span id="modalQtyValue" aria-live="polite">${modalQuantity}</span>
              <button type="button" data-modal-action="increase" aria-label="Tambah jumlah" ${modalQuantity >= product.stock ? "disabled" : ""}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
              </button>
            </div>
          </div>
        </div>
        <button class="btn btn--primary btn--block" type="button" data-modal-action="add" ${isOut ? "disabled" : ""}>
          ${isOut ? "Stok habis" : "Tambah ke keranjang"}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.6L21 7H6"/><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/></svg>
        </button>
      </div>
    </div>
  `;
}

function updateModalQuantity() {
  const product = getProductById(activeProductId);
  if (!product) return;

  const qtyValue = document.getElementById("modalQtyValue");
  const decreaseButton = els.modalContent.querySelector('[data-modal-action="decrease"]');
  const increaseButton = els.modalContent.querySelector('[data-modal-action="increase"]');

  if (qtyValue) qtyValue.textContent = modalQuantity;
  if (decreaseButton) decreaseButton.disabled = modalQuantity <= 1 || product.stock <= 0;
  if (increaseButton) increaseButton.disabled = modalQuantity >= product.stock;
}

function openSuccessModal() {
  els.successModal.classList.add("is-open");
  els.successModal.setAttribute("aria-hidden", "false");
  syncBodyLock();
  window.setTimeout(() => els.successDone.focus(), 180);
}

function closeSuccessModal() {
  els.successModal.classList.remove("is-open");
  els.successModal.setAttribute("aria-hidden", "true");
  syncBodyLock();
  restoreFocus(els.cartButton, els.searchInput);
}

/** Toast aman: judul dan pesan dimasukkan dengan textContent. */
const TOAST_ICONS = {
  success: '<path d="m5 12 4 4L19 6"/>',
  error: '<path d="M12 8v5M12 16.5v.5"/><circle cx="12" cy="12" r="9"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.5"/>'
};

function showToast(title, message, variant = "success", duration = 3200) {
  while (els.toastContainer.children.length >= 3) {
    els.toastContainer.firstElementChild.remove();
  }

  const toast = document.createElement("div");
  toast.className = `toast toast--${variant}`;
  toast.innerHTML = `
    <span class="toast__icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        ${TOAST_ICONS[variant] || TOAST_ICONS.info}
      </svg>
    </span>
    <div class="toast__content"><strong></strong><p></p></div>
  `;

  toast.querySelector("strong").textContent = title;
  toast.querySelector("p").textContent = message;
  els.toastContainer.appendChild(toast);

  let dismissed = false;
  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    toast.classList.add("is-leaving");
    window.setTimeout(() => toast.remove(), 230);
  };

  toast.addEventListener("click", dismiss);
  window.setTimeout(dismiss, duration);
}

function showCouponInfo() {
  showToast(
    "Promo kampus tersedia",
    "CAMPUS10: diskon 10% min. Rp100.000 · MAHASISWA20: diskon 20% min. Rp250.000.",
    "info",
    5200
  );
}

/** Menjaga fokus keyboard tetap berada di dalam layer yang sedang terbuka. */
function trapFocus(event, container) {
  if (event.key !== "Tab") return;

  const focusables = Array.from(
    container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')
  ).filter((element) => !element.hidden && element.offsetParent !== null);

  if (focusables.length === 0) return;

  const first = focusables[0];
  const last = focusables[focusables.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

/* ---------- Event listeners ---------- */

// Pencarian real-time: setiap ketikan langsung menjalankan sequential search.
els.searchInput.addEventListener("input", () => {
  state.query = els.searchInput.value;
  renderProducts();
});

els.clearSearch.addEventListener("click", () => {
  state.query = "";
  els.searchInput.value = "";
  renderProducts();
  els.searchInput.focus();
});

els.resetFilters.addEventListener("click", () => {
  state.query = "";
  state.category = "Semua";
  state.sort = "recommended";
  els.searchInput.value = "";
  els.sortSelect.value = "recommended";
  updateFilterUI();
  renderProducts();
  els.searchInput.focus();
});

els.sortSelect.addEventListener("change", () => {
  state.sort = els.sortSelect.value;
  renderProducts();
});

// Tombol filter kategori.
document.querySelectorAll(".filter-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    state.category = chip.dataset.category;
    updateFilterUI();
    renderProducts();
  });
});

// Navigasi kategori di header dan footer.
document.querySelectorAll("[data-nav-filter]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    state.category = link.dataset.navFilter;
    updateFilterUI();
    renderProducts();
    document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
  });
});

// Delegasi event untuk tombol detail dan tambah pada kartu produk.
els.productGrid.addEventListener("click", (event) => {
  const actionElement = event.target.closest("[data-action]");
  if (!actionElement) return;

  const productId = Number(actionElement.dataset.productId);

  if (actionElement.dataset.action === "add") {
    addToCart(productId, 1);
  } else if (actionElement.dataset.action === "detail") {
    openProductModal(productId);
  }
});

// Buka/tutup keranjang.
els.cartButton.addEventListener("click", openCart);
els.closeCart.addEventListener("click", () => closeCart());
els.drawerOverlay.addEventListener("click", () => closeCart());

// Delegasi event untuk semua aksi di drawer keranjang.
els.cartItems.addEventListener("click", (event) => {
  const actionElement = event.target.closest("[data-cart-action]");
  if (!actionElement) return;

  const productId = Number(actionElement.dataset.productId);

  switch (actionElement.dataset.cartAction) {
    case "increase":
      changeCartQuantity(productId, 1);
      break;
    case "decrease":
      changeCartQuantity(productId, -1);
      break;
    case "remove":
      removeCartItem(productId);
      break;
    case "continue-shopping":
      closeCart();
      document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
      break;
    default:
      break;
  }
});

els.couponForm.addEventListener("submit", handleCouponSubmit);

els.removeCoupon.addEventListener("click", () => {
  state.coupon = null;
  els.couponInput.value = "";
  renderCart();
  els.couponInput.focus();
});

els.checkoutButton.addEventListener("click", handleCheckout);

// Modal detail produk.
els.closeProductModal.addEventListener("click", closeProductModal);
document.querySelector("[data-close-product-modal]").addEventListener("click", closeProductModal);

els.modalContent.addEventListener("click", (event) => {
  const actionElement = event.target.closest("[data-modal-action]");
  if (!actionElement || !activeProductId) return;

  const product = getProductById(activeProductId);
  if (!product) return;

  switch (actionElement.dataset.modalAction) {
    case "increase":
      if (modalQuantity < product.stock) {
        modalQuantity += 1;
        updateModalQuantity();
      }
      break;
    case "decrease":
      if (modalQuantity > 1) {
        modalQuantity -= 1;
        updateModalQuantity();
      }
      break;
    case "add": {
      const added = addToCart(activeProductId, modalQuantity);
      if (added) closeProductModal();
      break;
    }
    default:
      break;
  }
});

// Modal sukses checkout.
els.successDone.addEventListener("click", () => {
  closeSuccessModal();
  document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
});
document.querySelector("[data-close-success-modal]").addEventListener("click", closeSuccessModal);

// Promo dan bantuan kupon.
els.promoButton.addEventListener("click", showCouponInfo);
document.querySelectorAll("[data-footer-coupon]").forEach((button) => {
  button.addEventListener("click", showCouponInfo);
});

// Escape untuk menutup layer teratas + focus trap saat Tab.
document.addEventListener("keydown", (event) => {
  const productModalOpen = els.productModal.classList.contains("is-open");
  const successModalOpen = els.successModal.classList.contains("is-open");
  const cartOpen = els.cartDrawer.classList.contains("is-open");

  if (event.key === "Escape") {
    if (productModalOpen) {
      closeProductModal();
    } else if (successModalOpen) {
      closeSuccessModal();
    } else if (cartOpen) {
      closeCart();
    }
    return;
  }

  if (event.key === "Tab") {
    if (productModalOpen) {
      trapFocus(event, els.productModal.querySelector(".modal__panel"));
    } else if (successModalOpen) {
      trapFocus(event, els.successModal.querySelector(".modal__panel"));
    } else if (cartOpen) {
      trapFocus(event, els.cartDrawer);
    }
  }
});

/* ---------- Inisialisasi aplikasi ---------- */
function init() {
  renderCategoryCounts();
  updateFilterUI();
  renderProducts();
  renderCart();
}

init();


