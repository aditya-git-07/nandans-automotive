
/* ============================================
   NANDANS' — EXCLUSIVE AUTOMOTIVE COLLECTION
   ============================================ */

// 1. AUTOMOBILE DATABASE

const products = [
  {
    id: 1,
    name: "900 ROCKET EDITION",
    brand: "BRABUS",
    category: "SUV",
    price: 85000000,
    badge: "ULTRA EXCLUSIVE",
    description: "An extreme performance interpretation of the iconic G-Class.",
    horsepower: "900 HP",
    topSpeed: "280 km/h",
    image: "assets/brabus-900.jpg"
  },
  {
    id: 2,
    name: "CULLINAN BLACK BADGE",
    brand: "ROLLS-ROYCE",
    category: "SUV",
    price: 100000000,
    badge: "ULTIMATE LUXURY",
    description: "Uncompromising luxury with a darker, more commanding personality.",
    horsepower: "600+ HP",
    topSpeed: "250 km/h",
    image: "assets/cullinan-black-badge.jpg"
  },
  {
    id: 3,
    name: "SPEEDTAIL",
    brand: "MCLAREN",
    category: "HYPERCAR",
    price: 200000000,
    badge: "RARE COLLECTOR",
    description: "A futuristic Hyper-GT created for extraordinary speed and elegance.",
    horsepower: "1,036 HP",
    topSpeed: "403 km/h",
    image: "assets/mclaren-speedtail.jpg"
  },
  {
    id: 4,
    name: "CHIRON SUPER SPORT",
    brand: "BUGATTI",
    category: "HYPERCAR",
    price: 250000000,
    badge: "HYPERCAR ICON",
    description: "A masterpiece of engineering built around extraordinary performance.",
    horsepower: "1,600 HP",
    topSpeed: "440 km/h",
    image: "assets/bugatti-chiron.jpg"
  },
  {
    id: 5,
    name: "REVUELTO",
    brand: "LAMBORGHINI",
    category: "SUPERCAR",
    price: 90000000,
    badge: "V12 HYBRID",
    description: "A dramatic V12 hybrid supercar with unmistakable Italian character.",
    horsepower: "1,001 HP",
    topSpeed: "350 km/h",
    image: "assets/lamborghini-revuelto.jpg"
  },
  {
    id: 6,
    name: "SF90 STRADALE",
    brand: "FERRARI",
    category: "SUPERCAR",
    price: 75000000,
    badge: "TRACK INSPIRED",
    description: "A high-performance hybrid supercar with racing DNA.",
    horsepower: "986 HP",
    topSpeed: "340 km/h",
    image: "assets/ferrari-sf90.jpg"
  },
  {
    id: 7,
    name: "GHOST BLACK BADGE",
    brand: "ROLLS-ROYCE",
    category: "LUXURY",
    price: 85000000,
    badge: "BESPOKE LUXURY",
    description: "A sophisticated expression of contemporary Rolls-Royce luxury.",
    horsepower: "591 HP",
    topSpeed: "250 km/h",
    image: "assets/rolls-royce-ghost.jpg"
  },
  {
    id: 8,
    name: "JESKO ABSOLUT",
    brand: "KOENIGSEGG",
    category: "HYPERCAR",
    price: 180000000,
    badge: "EXTREME PERFORMANCE",
    description: "An extreme aerodynamic hypercar designed around speed.",
    horsepower: "1,600 HP",
    topSpeed: "THEORETICAL 500+ KM/H",
    image: "assets/koenigsegg-jesko.jpg"
  }
];


// 2. DOM ELEMENTS

const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");
const brandFilter = document.getElementById("brand-filter");
const sortFilter = document.getElementById("sort-filter");

const cartPanel = document.getElementById("cart-panel");
const cartBackdrop = document.getElementById("cart-backdrop");
const cartItemsContainer = document.getElementById("cart-items");

const cartCount = document.getElementById("cart-count");
const subtotalElement = document.getElementById("subtotal");
const deliveryElement = document.getElementById("delivery");
const grandTotalElement = document.getElementById("grand-total");

const checkoutButton = document.getElementById("checkout-button");
const checkoutDialog = document.getElementById("checkout-dialog");
const checkoutSummary = document.getElementById("checkout-summary");


// 3. CURRENCY FORMATTER

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

function formatPrice(price) {
  return currencyFormatter.format(price);
}


// 4. RESTORE CART FROM LOCAL STORAGE

let cart = [];

try {
  const savedCart = JSON.parse(
    localStorage.getItem("nandansCart")
  );

  if (Array.isArray(savedCart)) {
    cart = savedCart
      .filter(item =>
        products.some(product => product.id === item.id) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0
      )
      .map(item => ({
        id: item.id,
        quantity: Math.min(item.quantity, 99)
      }));
  }
} catch (error) {
  console.warn("Unable to restore saved cart:", error);
}


// 5. SAVE CART

function saveCart() {
  localStorage.setItem(
    "nandansCart",
    JSON.stringify(cart)
  );
}


// 6. IMAGE CREATION

function createCarImage(product, className = "") {
  const image = document.createElement("img");

  image.src = product.image;
  image.alt = `${product.brand} ${product.name}`;
  image.loading = "lazy";
  image.className = className;

  image.addEventListener("error", () => {
    image.classList.add("image-unavailable");
    image.alt = `${product.brand} ${product.name} image unavailable`;
  }, { once: true });

  return image;
}


// 7. RENDER PRODUCTS

function renderProducts(productList) {
  productGrid.replaceChildren();

  if (productList.length === 0) {
    const message = document.createElement("p");
    message.className = "no-results";
    message.textContent = "No automobiles match your search.";

    productGrid.appendChild(message);
    return;
  }

  productList.forEach((product, index) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.style.animationDelay = `${index * 0.06}s`;

    const imageWrapper = document.createElement("div");
    imageWrapper.className = "product-image";

    const image = createCarImage(product);
    imageWrapper.appendChild(image);

    const badge = document.createElement("span");
    badge.className = "product-badge";
    badge.textContent = product.badge;

    imageWrapper.appendChild(badge);

    const details = document.createElement("div");
    details.className = "product-details";

    const brand = document.createElement("p");
    brand.className = "product-brand";
    brand.textContent = product.brand;

    const name = document.createElement("h3");
    name.className = "product-name";
    name.textContent = product.name;

    const description = document.createElement("p");
    description.className = "product-description";
    description.textContent = product.description;

    const specs = document.createElement("div");
    specs.className = "product-specs";

    [product.horsepower, product.topSpeed, product.category]
      .forEach(value => {
        const span = document.createElement("span");
        span.textContent = value;
        specs.appendChild(span);
      });

    const bottom = document.createElement("div");
    bottom.className = "product-bottom";

    const priceWrapper = document.createElement("div");

    const priceLabel = document.createElement("span");
    priceLabel.className = "product-price-label";
    priceLabel.textContent = "STARTING PRICE";

    const price = document.createElement("strong");
    price.className = "product-price";
    price.textContent = formatPrice(product.price);

    priceWrapper.append(priceLabel, price);

    const addButton = document.createElement("button");
    addButton.className = "add-cart-button";
    addButton.type = "button";
    addButton.textContent = "ADD TO BAG +";

    addButton.addEventListener("click", () => {
      addToCart(product.id);
    });

    bottom.append(priceWrapper, addButton);

    details.append(
      brand,
      name,
      description,
      specs,
      bottom
    );

    card.append(imageWrapper, details);
    productGrid.appendChild(card);
  });
}


// 8. BRAND FILTER

function populateBrandFilter() {
  const brands = [
    ...new Set(products.map(product => product.brand))
  ];

  brands.forEach(brand => {
    const option = document.createElement("option");
    option.value = brand;
    option.textContent = brand;

    brandFilter.appendChild(option);
  });
}


// 9. SEARCH, FILTER AND SORT

function updateCatalogue() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedBrand = brandFilter.value;
  const sortValue = sortFilter.value;

  let filteredProducts = products.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm) ||
      product.brand.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm);

    const matchesBrand =
      selectedBrand === "all" ||
      product.brand === selectedBrand;

    return matchesSearch && matchesBrand;
  });

  if (sortValue === "low-high") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sortValue === "high-low") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  renderProducts(filteredProducts);
}

searchInput.addEventListener("input", updateCatalogue);
brandFilter.addEventListener("change", updateCatalogue);
sortFilter.addEventListener("change", updateCatalogue);


// 10. CART OPERATIONS

function addToCart(productId) {
  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    if (existingItem.quantity >= 99) {
      alert("Maximum quantity reached.");
      return;
    }

    existingItem.quantity++;
  } else {
    cart.push({
      id: productId,
      quantity: 1
    });
  }

  saveCart();
  renderCart();
  openCart();
}

function changeQuantity(productId, amount) {
  const item = cart.find(item => item.id === productId);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    removeFromCart(productId);
    return;
  }

  item.quantity = Math.min(item.quantity, 99);

  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);

  saveCart();
  renderCart();
}


// 11. CALCULATE TOTALS USING REDUCE

function calculateTotals() {
  const subtotal = cart.reduce((total, item) => {
    const product = products.find(
      product => product.id === item.id
    );

    return total + (
      product ? product.price * item.quantity : 0
    );
  }, 0);

  const delivery =
    subtotal === 0 ? 0 :
    subtotal < 500 ? 40 : 0;

  return {
    subtotal,
    delivery,
    grandTotal: subtotal + delivery
  };
}


// 12. RENDER CART

function renderCart() {
  cartItemsContainer.replaceChildren();

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  cartCount.textContent = totalItems;

  if (cart.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "empty-cart";
    emptyMessage.textContent =
      "Your collection is currently empty.";

    cartItemsContainer.appendChild(emptyMessage);
  }

  cart.forEach(item => {
    const product = products.find(
      product => product.id === item.id
    );

    if (!product) return;

    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";

    const image = createCarImage(product);
    image.alt = product.name;

    const info = document.createElement("div");
    info.className = "cart-item-info";

    const name = document.createElement("h3");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.textContent = formatPrice(product.price);

    const actions = document.createElement("div");
    actions.className = "cart-item-actions";

    const decrease = document.createElement("button");
    decrease.className = "quantity-button";
    decrease.type = "button";
    decrease.textContent = "−";
    decrease.setAttribute("aria-label", "Decrease quantity");
    decrease.addEventListener("click", () => {
      changeQuantity(product.id, -1);
    });

    const quantity = document.createElement("span");
    quantity.className = "quantity-value";
    quantity.textContent = item.quantity;

    const increase = document.createElement("button");
    increase.className = "quantity-button";
    increase.type = "button";
    increase.textContent = "+";
    increase.setAttribute("aria-label", "Increase quantity");
    increase.addEventListener("click", () => {
      changeQuantity(product.id, 1);
    });

    const remove = document.createElement("button");
    remove.className = "remove-button";
    remove.type = "button";
    remove.textContent = "REMOVE";
    remove.addEventListener("click", () => {
      removeFromCart(product.id);
    });

    actions.append(decrease, quantity, increase, remove);
    info.append(name, price, actions);
    cartItem.append(image, info);

    cartItemsContainer.appendChild(cartItem);
  });

  const totals = calculateTotals();

  subtotalElement.textContent =
    formatPrice(totals.subtotal);

  deliveryElement.textContent =
    formatPrice(totals.delivery);

  grandTotalElement.textContent =
    formatPrice(totals.grandTotal);

  checkoutButton.disabled = cart.length === 0;
}


// 13. OPEN AND CLOSE CART

function openCart() {
  cartPanel.classList.add("active");
  cartBackdrop.classList.add("active");
  document.body.classList.add("cart-open");
}

function closeCart() {
  cartPanel.classList.remove("active");
  cartBackdrop.classList.remove("active");
  document.body.classList.remove("cart-open");
}

document.getElementById("cart-toggle")
  .addEventListener("click", openCart);

document.getElementById("close-cart")
  .addEventListener("click", closeCart);

cartBackdrop.addEventListener("click", closeCart);


// 14. CHECKOUT PREVIEW

function openCheckout() {
  if (cart.length === 0) return;

  const totals = calculateTotals();

  checkoutSummary.replaceChildren();

  cart.forEach(item => {
    const product = products.find(
      product => product.id === item.id
    );

    if (!product) return;

    const row = document.createElement("div");
    row.className = "checkout-row";

    const description = document.createElement("span");
    description.textContent =
      `${product.name} × ${item.quantity}`;

    const price = document.createElement("strong");
    price.textContent =
      formatPrice(product.price * item.quantity);

    row.append(description, price);
    checkoutSummary.appendChild(row);
  });

  const summaryRows = [
    ["SUBTOTAL", totals.subtotal],
    ["DELIVERY", totals.delivery],
    ["GRAND TOTAL", totals.grandTotal]
  ];

  summaryRows.forEach(([label, amount]) => {
    const row = document.createElement("div");
    row.className = "checkout-row";

    if (label === "GRAND TOTAL") {
      row.classList.add("checkout-total");
    }

    const text = document.createElement("span");
    text.textContent = label;

    const value = document.createElement("strong");
    value.textContent = formatPrice(amount);

    row.append(text, value);
    checkoutSummary.appendChild(row);
  });

  closeCart();
  checkoutDialog.showModal();
}

checkoutButton.addEventListener("click", openCheckout);


// 15. CONFIRM DEMONSTRATION ENQUIRY

document.getElementById("confirm-order")
  .addEventListener("click", () => {
    if (cart.length === 0) return;

    alert(
      "Your demonstration enquiry has been confirmed!\n\n" +
      "Thank you for exploring NANDANS'.\n\n" +
      "No actual purchase or payment has been made."
    );

    cart = [];

    saveCart();
    renderCart();

    checkoutDialog.close();
  });


// 16. CLOSE CHECKOUT

document.getElementById("close-dialog")
  .addEventListener("click", () => {
    checkoutDialog.close();
  });

checkoutDialog.addEventListener("click", event => {
  if (event.target === checkoutDialog) {
    checkoutDialog.close();
  }
});


// 17. INITIALIZE WEBSITE

populateBrandFilter();
renderProducts(products);
renderCart();

console.log(
  "NANDANS' Automotive Marketplace loaded successfully."
);
