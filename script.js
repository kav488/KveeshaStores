tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "surface-container-highest": "#e1e4d5",
        "secondary-container": "#dce9ae",
        "primary-fixed": "#b9efc5",
        "on-secondary": "#f3ffc5",
        background: "#fffdfa",
        "secondary-fixed-dim": "#cedaa1",
        "surface-variant": "#e1e4d5",
        "on-secondary-container": "#4b5629",
        "surface-container-low": "#fff7f2",
        error: "#a83836",
        "tertiary-fixed": "#ffc9ad",
        tertiary: "#8a4e35",
        "secondary-fixed": "#dce9ae",
        primary: "#386948",
        "on-tertiary-fixed": "#271300",
        "on-tertiary": "#fff7f4",
        "on-secondary-fixed-variant": "#556032",
        "on-primary": "#e8ffe9",
        "on-tertiary-fixed-variant": "#53320b",
        "primary-fixed-dim": "#abe1b7",
        "on-primary-container": "#2a5b3b",
        "outline-variant": "#b0b4a5",
        "inverse-on-surface": "#9d9d96",
        "surface-dim": "#d8dccd",
        "on-error-container": "#6e0a12",
        "primary-dim": "#2b5d3c",
        "on-secondary-fixed": "#394318",
        "inverse-primary": "#bef5ca",
        surface: "#fffdfa",
        "surface-container": "#fff4ee",
        "on-surface-variant": "#5c6155",
        "on-background": "#30342a",
        "secondary-dim": "#4d582a",
        "surface-container-lowest": "#ffffff",
        "inverse-surface": "#0d0f0a",
        "tertiary-dim": "#704b23",
        "surface-container-high": "#ffece1",
        "tertiary-container": "#ffc9ad",
        "on-error": "#fff7f6",
        "error-container": "#fa746f",
        "on-primary-fixed": "#15482a",
        "error-dim": "#67040d",
        "primary-container": "#b9efc5",
        secondary: "#596435",
        "on-surface": "#30342a",
        "on-tertiary-container": "#482904",
        outline: "#787c70",
        "on-primary-fixed-variant": "#346544",
        "surface-tint": "#386948",
        "tertiary-fixed-dim": "#ca9a6b",
        "surface-bright": "#fffdfa"
      },
      fontFamily: {
        headline: ["Plus Jakarta Sans"],
        body: ["Manrope"],
        label: ["Manrope"]
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px"
      }
    }
  }
};

const STORE_PRODUCTS = [
  { id: "rice-red", name: "Red Rice", category: "rice", unit: "1kg", price: 280, image: "https://images.unsplash.com/photo-1586201375761-83865001e31b?auto=format&fit=crop&w=900&q=80" },
  { id: "rice-white", name: "Nadu White Rice", category: "rice", unit: "1kg", price: 310, image: "https://images.unsplash.com/photo-1536304447766-da0ed4ce1b73?auto=format&fit=crop&w=900&q=80" },
  { id: "dryfish-sprats", name: "Dry Fish Sprats", category: "dry-fish", unit: "250g", price: 620, image: "https://images.unsplash.com/photo-1604908177453-7462950a6a3b?auto=format&fit=crop&w=900&q=80" },
  { id: "dryfish-katta", name: "Katta Dry Fish", category: "dry-fish", unit: "250g", price: 700, image: "https://images.unsplash.com/photo-1544943910-4c1dc44aab44?auto=format&fit=crop&w=900&q=80" },
  { id: "dhal-mysore", name: "Mysore Dhal", category: "dhal", unit: "500g", price: 340, image: "https://images.unsplash.com/photo-1515543904379-3d757afe72e6?auto=format&fit=crop&w=900&q=80" },
  { id: "sugar-brown", name: "Brown Sugar", category: "sugar", unit: "1kg", price: 265, image: "https://images.unsplash.com/photo-1628556270448-4d4e4148e7a5?auto=format&fit=crop&w=900&q=80" },
  { id: "spice-curry", name: "Curry Powder", category: "spices", unit: "100g", price: 180, image: "https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&w=900&q=80" },
  { id: "spice-chilli", name: "Chilli Powder", category: "spices", unit: "100g", price: 210, image: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=900&q=80" },
  { id: "coconut", name: "Fresh Coconut", category: "coconut", unit: "1 unit", price: 140, image: "https://images.unsplash.com/photo-1529563021893-cc83c992d75d?auto=format&fit=crop&w=900&q=80" },
  { id: "milk-powder", name: "Milk Powder", category: "milk-powder", unit: "400g", price: 980, image: "https://images.unsplash.com/photo-1576186726580-a6f54f4d0f22?auto=format&fit=crop&w=900&q=80" },
  { id: "milk-choco", name: "Chocolate Milk Packet", category: "milk-flavor", unit: "180ml", price: 120, image: "https://images.unsplash.com/photo-1559563458-527698bf5295?auto=format&fit=crop&w=900&q=80" },
  { id: "milk-vanilla", name: "Vanilla Milk Packet", category: "milk-flavor", unit: "180ml", price: 120, image: "https://images.unsplash.com/photo-1629316207038-5fb3bce6f95b?auto=format&fit=crop&w=900&q=80" },
  { id: "biscuit-marie", name: "Marie Biscuits", category: "biscuits", unit: "Pack", price: 160, image: "https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?auto=format&fit=crop&w=900&q=80" },
  { id: "water-bottle", name: "Drinking Water", category: "drinks", unit: "1L", price: 90, image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=900&q=80" },
  { id: "juice-orange", name: "Orange Fruit Juice", category: "drinks", unit: "1L", price: 420, image: "https://images.unsplash.com/photo-1600271886742-f049cd5bba3f?auto=format&fit=crop&w=900&q=80" },
  { id: "cola", name: "Coca Cola", category: "soft-drinks", unit: "1.5L", price: 420, image: "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?auto=format&fit=crop&w=900&q=80" },
  { id: "sprite", name: "Sprite", category: "soft-drinks", unit: "1.5L", price: 410, image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&w=900&q=80" },
  { id: "pepsi", name: "Pepsi", category: "soft-drinks", unit: "1.5L", price: 410, image: "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=900&q=80" },
  { id: "soap", name: "Laundry Soap", category: "household", unit: "Pack", price: 220, image: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=900&q=80" },
  { id: "dishwash", name: "Dish Wash Liquid", category: "household", unit: "500ml", price: 540, image: "https://images.unsplash.com/photo-1610552050890-fe99536c261a?auto=format&fit=crop&w=900&q=80" }
];

const CATEGORIES = [
  { key: "rice", label: "Rice", icon: "grain" },
  { key: "dry-fish", label: "Dry Fish", icon: "set_meal" },
  { key: "dhal", label: "Dhal", icon: "nutrition" },
  { key: "sugar", label: "Sugar", icon: "cookie" },
  { key: "spices", label: "Spices", icon: "local_fire_department" },
  { key: "coconut", label: "Coconut", icon: "eco" },
  { key: "biscuits", label: "Biscuits", icon: "bakery_dining" },
  { key: "drinks", label: "Drinks", icon: "local_drink" },
  { key: "soft-drinks", label: "Soft Drinks", icon: "sports_bar" },
  { key: "milk-flavor", label: "Milk Flavors", icon: "emoji_food_beverage" },
  { key: "milk-powder", label: "Milk Powder", icon: "egg" },
  { key: "household", label: "Household", icon: "cleaning_services" }
];

const CART_KEY = "kaveesha_cart_v1";
const ORDER_KEY = "kaveesha_last_order_v1";
const FALLBACK_IMAGE = "https://picsum.photos/seed/kaveeshastore/1200/800";

function formatPrice(value) {
  return `Rs. ${value.toLocaleString("en-LK", { minimumFractionDigits: 2 })}`;
}

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const cart = getCart();
  const total = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  document.querySelectorAll("[data-cart-count]").forEach(el => {
    el.textContent = String(total);
  });
}

function addToCart(productId, qty = 1) {
  const cart = getCart();
  cart[productId] = (cart[productId] || 0) + qty;
  saveCart(cart);
}

function setCartQty(productId, qty) {
  const cart = getCart();
  if (qty <= 0) {
    delete cart[productId];
  } else {
    cart[productId] = qty;
  }
  saveCart(cart);
}

function createProductCard(product) {
  return `
    <article class="product-card" data-reveal>
      <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
      <div class="product-card-body">
        <h3 class="font-headline text-lg font-bold">${product.name}</h3>
        <p class="product-meta">${product.unit} • ${CATEGORIES.find(c => c.key === product.category)?.label || "General"}</p>
        <p class="product-price">${formatPrice(product.price)}</p>
        <button class="add-cart-btn" data-add-cart="${product.id}" type="button">Add to Cart</button>
      </div>
    </article>
  `;
}

function renderHomeCategories() {
  const categoryGrid = document.getElementById("categoryGrid");
  const categorySections = document.getElementById("categorySections");
  if (!categoryGrid || !categorySections) {
    return;
  }

  categoryGrid.innerHTML = CATEGORIES.map(cat => `
    <a href="#cat-${cat.key}" class="category-pill">
      <span class="material-symbols-outlined text-emerald-700">${cat.icon}</span>
      <p class="font-semibold mt-1 text-sm md:text-base">${cat.label}</p>
    </a>
  `).join("");

  categorySections.innerHTML = CATEGORIES.map(cat => {
    const items = STORE_PRODUCTS.filter(item => item.category === cat.key).slice(0, 4);
    if (items.length === 0) {
      return "";
    }
    return `
      <section id="cat-${cat.key}" data-reveal>
        <div class="flex items-center justify-between mb-4">
          <h3 class="font-headline text-2xl md:text-3xl font-bold">${cat.label}</h3>
          <a href="products.html" class="text-emerald-700 font-semibold">More</a>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          ${items.map(createProductCard).join("")}
        </div>
      </section>
    `;
  }).join("");
}

function renderProductsPage() {
  const grid = document.getElementById("productsGrid");
  const filters = document.getElementById("productFilters");
  if (!grid || !filters) {
    return;
  }

  let activeCategory = "all";
  const filterList = [{ key: "all", label: "All" }, ...CATEGORIES];

  function drawFilters() {
    filters.innerHTML = filterList.map(item => `
      <button
        type="button"
        data-filter="${item.key}"
        class="px-4 py-2 rounded-full border ${activeCategory === item.key ? "bg-emerald-700 text-white border-emerald-700" : "bg-white text-zinc-700 border-emerald-100"}">
        ${item.label}
      </button>
    `).join("");
  }

  function drawProducts() {
    const list = activeCategory === "all"
      ? STORE_PRODUCTS
      : STORE_PRODUCTS.filter(item => item.category === activeCategory);
    grid.innerHTML = list.map(createProductCard).join("");
  }

  drawFilters();
  drawProducts();

  filters.addEventListener("click", event => {
    const target = event.target.closest("[data-filter]");
    if (!target) {
      return;
    }
    activeCategory = target.getAttribute("data-filter") || "all";
    drawFilters();
    drawProducts();
    bindAddCartButtons();
  });
}

function renderCartPage() {
  const cartItems = document.getElementById("cartItems");
  const cartSummary = document.getElementById("cartSummary");
  if (!cartItems || !cartSummary) {
    return;
  }

  const cart = getCart();
  const entries = Object.entries(cart)
    .map(([id, qty]) => {
      const product = STORE_PRODUCTS.find(item => item.id === id);
      return product ? { product, qty } : null;
    })
    .filter(Boolean);

  if (entries.length === 0) {
    cartItems.innerHTML = `
      <div class="rounded-3xl bg-white p-10 editorial-shadow text-center">
        <p class="text-xl font-semibold">Your cart is empty.</p>
        <a href="products.html" class="inline-flex mt-4 px-6 py-3 rounded-full bg-emerald-700 text-white font-semibold">Start Shopping</a>
      </div>
    `;
    cartSummary.innerHTML = `<p class="text-zinc-600">No items yet.</p>`;
    return;
  }

  let subtotal = 0;
  cartItems.innerHTML = entries.map(entry => {
    const line = entry.product.price * entry.qty;
    subtotal += line;
    return `
      <article class="rounded-3xl bg-white p-4 md:p-5 editorial-shadow flex flex-col sm:flex-row gap-4 items-center">
        <img src="${entry.product.image}" alt="${entry.product.name}" class="w-full sm:w-28 h-28 rounded-2xl object-cover" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
        <div class="flex-1 w-full">
          <h3 class="font-headline font-bold text-xl">${entry.product.name}</h3>
          <p class="text-zinc-600">${entry.product.unit}</p>
          <p class="text-emerald-700 font-bold mt-1">${formatPrice(entry.product.price)}</p>
        </div>
        <div class="flex items-center gap-2">
          <button class="h-10 w-10 rounded-full bg-emerald-100" type="button" data-qty-change="-1" data-product-id="${entry.product.id}">-</button>
          <span class="font-bold w-7 text-center">${entry.qty}</span>
          <button class="h-10 w-10 rounded-full bg-emerald-100" type="button" data-qty-change="1" data-product-id="${entry.product.id}">+</button>
        </div>
      </article>
    `;
  }).join("");

  const delivery = subtotal > 4000 ? 0 : 350;
  const total = subtotal + delivery;
  cartSummary.innerHTML = `
    <div class="space-y-2 text-sm">
      <div class="flex justify-between"><span>Subtotal</span><strong>${formatPrice(subtotal)}</strong></div>
      <div class="flex justify-between"><span>Delivery</span><strong>${delivery === 0 ? "Free" : formatPrice(delivery)}</strong></div>
      <div class="h-px bg-zinc-200 my-2"></div>
      <div class="flex justify-between text-base"><span>Total</span><strong>${formatPrice(total)}</strong></div>
    </div>
  `;

  cartItems.addEventListener("click", event => {
    const button = event.target.closest("[data-qty-change]");
    if (!button) {
      return;
    }
    const productId = button.getAttribute("data-product-id");
    const change = Number(button.getAttribute("data-qty-change"));
    if (!productId || Number.isNaN(change)) {
      return;
    }
    const currentQty = getCart()[productId] || 0;
    setCartQty(productId, currentQty + change);
    renderCartPage();
  }, { once: true });
}

function getCartEntries() {
  const cart = getCart();
  return Object.entries(cart)
    .map(([id, qty]) => {
      const product = STORE_PRODUCTS.find(item => item.id === id);
      return product ? { product, qty } : null;
    })
    .filter(Boolean);
}

function calculateOrderTotals(entries) {
  const subtotal = entries.reduce((sum, entry) => sum + (entry.product.price * entry.qty), 0);
  const delivery = subtotal > 4000 ? 0 : subtotal > 0 ? 350 : 0;
  const total = subtotal + delivery;
  return { subtotal, delivery, total };
}

function renderCheckoutPage() {
  const checkoutSummary = document.getElementById("checkoutSummary");
  const checkoutForm = document.getElementById("checkoutForm");
  if (!checkoutSummary || !checkoutForm) {
    return;
  }

  const entries = getCartEntries();
  if (entries.length === 0) {
    checkoutSummary.innerHTML = `
      <p class="text-zinc-600">Your cart is empty.</p>
      <a href="products.html" class="inline-flex mt-3 px-5 py-2 rounded-full bg-emerald-700 text-white font-semibold">Add Products</a>
    `;
    checkoutForm.querySelector("button[type='submit']")?.setAttribute("disabled", "true");
    return;
  }

  const totals = calculateOrderTotals(entries);
  checkoutSummary.innerHTML = `
    <div class="space-y-3">
      ${entries.map(entry => `
        <div class="flex items-center justify-between text-sm">
          <span>${entry.product.name} x ${entry.qty}</span>
          <strong>${formatPrice(entry.product.price * entry.qty)}</strong>
        </div>
      `).join("")}
      <div class="h-px bg-zinc-200"></div>
      <div class="flex items-center justify-between text-sm"><span>Subtotal</span><strong>${formatPrice(totals.subtotal)}</strong></div>
      <div class="flex items-center justify-between text-sm"><span>Delivery</span><strong>${totals.delivery === 0 ? "Free" : formatPrice(totals.delivery)}</strong></div>
      <div class="h-px bg-zinc-200"></div>
      <div class="flex items-center justify-between"><span>Total</span><strong>${formatPrice(totals.total)}</strong></div>
    </div>
  `;

  checkoutForm.addEventListener("submit", event => {
    event.preventDefault();
    const form = new FormData(checkoutForm);
    const order = {
      orderId: `KS-${Date.now().toString().slice(-6)}`,
      customerName: String(form.get("customerName") || ""),
      customerPhone: String(form.get("customerPhone") || ""),
      customerAddress: String(form.get("customerAddress") || ""),
      customerCity: String(form.get("customerCity") || ""),
      deliveryNote: String(form.get("deliveryNote") || ""),
      paymentMethod: String(form.get("paymentMethod") || "Cash on Delivery"),
      items: entries,
      totals,
      placedAt: new Date().toISOString()
    };

    sessionStorage.setItem(ORDER_KEY, JSON.stringify(order));
    localStorage.removeItem(CART_KEY);
    window.location.href = "confirmation.html";
  });
}

function renderConfirmationPage() {
  const container = document.getElementById("confirmationDetails");
  if (!container) {
    return;
  }

  let order = null;
  try {
    order = JSON.parse(sessionStorage.getItem(ORDER_KEY) || "null");
  } catch {
    order = null;
  }

  if (!order) {
    container.innerHTML = `
      <p class="font-semibold">No recent order details found.</p>
      <p class="text-sm text-zinc-600 mt-1">Please continue shopping and place a new order.</p>
    `;
    return;
  }

  container.innerHTML = `
    <div class="space-y-3 text-sm">
      <p><strong>Order ID:</strong> ${order.orderId}</p>
      <p><strong>Customer:</strong> ${order.customerName}</p>
      <p><strong>Phone:</strong> ${order.customerPhone}</p>
      <p><strong>Address:</strong> ${order.customerAddress}, ${order.customerCity}</p>
      <p><strong>Payment:</strong> ${order.paymentMethod}</p>
      <div class="h-px bg-emerald-200 my-2"></div>
      ${order.items.map(entry => `<div class="flex justify-between"><span>${entry.product.name} x ${entry.qty}</span><strong>${formatPrice(entry.product.price * entry.qty)}</strong></div>`).join("")}
      <div class="h-px bg-emerald-200 my-2"></div>
      <div class="flex justify-between text-base"><span>Total Paid</span><strong>${formatPrice(order.totals.total)}</strong></div>
    </div>
  `;
}

function bindAddCartButtons() {
  document.querySelectorAll("[data-add-cart]").forEach(button => {
    if (button.getAttribute("data-bound") === "1") {
      return;
    }
    button.setAttribute("data-bound", "1");
    button.addEventListener("click", () => {
      const id = button.getAttribute("data-add-cart");
      if (!id) {
        return;
      }
      addToCart(id, 1);
      button.textContent = "Added";
      setTimeout(() => {
        button.textContent = "Add to Cart";
      }, 700);
    });
  });
}

function initRevealAnimation() {
  const revealItems = document.querySelectorAll("[data-reveal]");
  revealItems.forEach((item, index) => {
    if (!item.style.transitionDelay) {
      item.style.transitionDelay = `${Math.min(index * 60, 420)}ms`;
    }
  });

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealItems.forEach(item => io.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }
}

function initMenu() {
  const menuButton = document.getElementById("menuButton");
  const mobileMenu = document.getElementById("mobileMenu");
  const menuIcon = document.getElementById("menuIcon");
  if (!menuButton || !mobileMenu) {
    return;
  }
  menuButton.addEventListener("click", () => {
    const isHidden = mobileMenu.classList.toggle("hidden");
    if (!isHidden) {
      requestAnimationFrame(() => {
        mobileMenu.classList.remove("opacity-0", "-translate-y-2");
        mobileMenu.classList.add("opacity-100", "translate-y-0");
      });
      if (menuIcon) {
        menuIcon.textContent = "close";
      }
    } else {
      mobileMenu.classList.add("opacity-0", "-translate-y-2");
      mobileMenu.classList.remove("opacity-100", "translate-y-0");
      if (menuIcon) {
        menuIcon.textContent = "menu";
      }
    }
    menuButton.setAttribute("aria-expanded", String(!isHidden));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  initMenu();
  renderHomeCategories();
  renderProductsPage();
  renderCartPage();
  renderCheckoutPage();
  renderConfirmationPage();
  bindAddCartButtons();
  initRevealAnimation();
});
