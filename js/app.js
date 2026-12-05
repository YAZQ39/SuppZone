// Header & Footer functions

import { Header } from "./components_header.js";
document.querySelector("#site-header").innerHTML = Header();


const currentPage = window.location.pathname.split("/").pop() || "index.html";

const checkoutPages = ["checkoutinfo.html", "checkoutrev.html", "checkoutconf.html"];

if (!checkoutPages.includes(currentPage)) {
    function resetCheckout() {
        sessionStorage.removeItem("suppzone_checkout_info");
        sessionStorage.removeItem("suppzone_checkout_delivery");
        sessionStorage.removeItem("suppzone_checkout_discount");
    }

    resetCheckout();
    window.addEventListener("pageshow", resetCheckout);
}

document.querySelectorAll("#site-header nav a").forEach((link) => {
  const isActive = link.getAttribute("href") === currentPage;

  link.classList.remove("text-[#c6f135]", "text-[#a0a5ac]");
  link.classList.add(isActive ? "text-[#c6f135]" : "text-[#a0a5ac]");
});


import { Footer } from "./components_footer.js";
document.querySelector("#site-footer").innerHTML = Footer();

//theme toggle

const navLinks = document.querySelectorAll("#site-header nav a");

for (let i = 0; i < navLinks.length; i++) {
  const link = navLinks[i];
  const linkPage = link.getAttribute("href");

  link.classList.remove("text-[#c6f135]", "text-[#a0a5ac]");

  if (linkPage === currentPage) {
    link.classList.add("text-[#c6f135]");
    link.setAttribute("aria-current", "page");
  } else {
    link.classList.add("text-[#a0a5ac]");
  }
}

const themeButton = document.getElementById("theme-toggle");
const page = document.documentElement;
const themeKey = "suppzone_theme";

function applyTheme(theme) {
  page.dataset.theme = theme;

  if (theme === "light") {
    themeButton.textContent = "☾";
    themeButton.setAttribute("aria-label", "Switch to dark theme");
  } else {
    themeButton.textContent = "☼";
    themeButton.setAttribute("aria-label", "Switch to light theme");
  }
}

const savedTheme = localStorage.getItem(themeKey);

if (savedTheme === "light") {
  applyTheme("light");
} else {
  applyTheme("dark");
}

themeButton.addEventListener("click", function () {
  let nextTheme;

  if (page.dataset.theme === "light") {
    nextTheme = "dark";
  } else {
    nextTheme = "light";
  }

  applyTheme(nextTheme);
  localStorage.setItem(themeKey, nextTheme);
});

//main minu card data

import { products } from "./data_products.js";

for (const card of document.querySelectorAll("article[data-product-id]")) {
    const product = products.find(item => item.id === card.dataset.productId);
    if (!product?.name?.trim() || !Number.isFinite(product.price)) continue;

    const get = field => card.querySelector(`[data-product-${field}]`);

    function setText(field, value) {
        const element = get(field);
        if (element) element.textContent = value;
    }

    setText("name", product.name);
    setText("brand", product.brand ?? "");
    setText("category", product.category ?? "");
    setText("price", `₪${product.price.toFixed(2)}`);

    const image = get("image");
    if (image && product.image) {
        image.src = product.image;
        image.alt = product.name;
    }

    for (const link of card.querySelectorAll("[data-product-link]")) {
        link.href = `product.html?id=${encodeURIComponent(product.id)}`;

        if (link.hasAttribute("aria-label")) {
            link.setAttribute("aria-label", `View ${product.name}`);
        }
    }

    const onSale = product.originalPrice > product.price;
    const oldPrice = get("old-price");
    const sale = get("sale");

    if (oldPrice) {
        oldPrice.hidden = !onSale;
        if (onSale) oldPrice.textContent = `₪${product.originalPrice.toFixed(2)}`;
    }

    if (sale) sale.hidden = !onSale;

    const ratingRow = get("rating-row");
    const rating = product.rating ?? 0;

    if (ratingRow) {
        ratingRow.hidden = rating <= 0;
        ratingRow.classList.toggle("flex", rating > 0);

        if (rating > 0) {
            const stars = Math.min(5, Math.round(rating));
            setText("stars", "★".repeat(stars) + "☆".repeat(5 - stars));
            setText("rating", rating.toFixed(1));
            setText("review-count", `(${product.reviewCount ?? 0})`);
        }
    }
}

//create cart count

import { readCart, saveCart, MAX_CART_QUANTITY } from "./services_storage.js";

const cartProducts = new Map(
    products
        .filter(product => product.name?.trim() && Number.isFinite(product.price))
        .map(product => [product.id, product])
);

function renderCart() {
    const cart = readCart().filter(item => cartProducts.has(item.id));
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badge = document.getElementById("cart-count");

    if (badge) badge.textContent = count;

    const list = document.getElementById("cart-items");
    if (!list) return;

    const template = document.getElementById("cart-item-template");
    list.replaceChildren();
    let subtotal = 0;

    for (const item of cart) {
      const product = cartProducts.get(item.id);
      const lineTotal = product.price * item.quantity;
      subtotal += lineTotal;
      const row = template.content.cloneNode(true);

      const image = row.querySelector("[data-cart-image]");
      if (product.image) {
        image.src = product.image;
        image.hidden = false;
      }

      const name = row.querySelector("[data-cart-name]");
      name.textContent = product.name;
      name.href = `product.html?id=${encodeURIComponent(item.id)}`;

      row.querySelector("[data-cart-meta]").textContent = [
        product.brand,
        product.category,
      ]
        .filter(Boolean)
        .join(" · ");

      row.querySelector("[data-cart-unit-price]").textContent =
        `₪${product.price.toFixed(2)}`;

      row.querySelector("[data-cart-line-total]").textContent =
        `₪${lineTotal.toFixed(2)}`;

      row.querySelector("[data-cart-quantity]").textContent = item.quantity;

      for (const button of row.querySelectorAll("[data-cart-quantity-step]")) {
        const step = Number(button.dataset.cartQuantityStep);
        button.disabled = step === -1 ? item.quantity <= 1 : item.quantity >= MAX_CART_QUANTITY;

        button.addEventListener("click", () => {
          const updatedCart = readCart();
          const cartItem = updatedCart.find((entry) => entry.id === item.id);
          if (!cartItem) return;

          const nextQuantity = cartItem.quantity + step;
          if (!Number.isSafeInteger(nextQuantity) || nextQuantity < 1 || nextQuantity > MAX_CART_QUANTITY) return;

          cartItem.quantity = nextQuantity;
          saveCart(updatedCart);
          renderCart();
        });
      }

      const removeButton = row.querySelector("[data-cart-remove]");
      removeButton.setAttribute(
        "aria-label",
        `Remove ${product.name} from cart`,
      );

      removeButton.addEventListener("click", () => {
        const updatedCart = readCart().filter((entry) => entry.id !== item.id);
        saveCart(updatedCart);
        renderCart();
      });

      list.append(row);
    }

    document.getElementById("empty-cart").hidden = cart.length > 0;
    document.getElementById("subtotal").textContent = `₪${subtotal.toFixed(2)}`;
    document.getElementById("total").textContent = `₪${subtotal.toFixed(2)}`;
}

const shopToast = document.getElementById("shop-toast");
const shopToastMessage = document.getElementById("shop-toast-message");
const shopToastCart = document.getElementById("shop-toast-cart");
const shopToastWishlist = document.getElementById("shop-toast-wishlist");
let shopToastTimer;

function showShopToast(message, action) {
    if (!shopToast) return;

    window.clearTimeout(shopToastTimer);
    
    shopToast.dataset.kind = action === "cart" ? "cart" : "wishlist";
    shopToast.hidden = false;
    shopToastMessage.textContent = message;
    shopToastCart.hidden = action !== "cart";
    shopToastWishlist.hidden = action !== "wishlist";

    shopToastTimer = window.setTimeout(() => {
        shopToast.hidden = true;
    }, 4500);
}

for (const button of document.querySelectorAll('[data-product-action="add-to-cart"]')) {
    const card = button.closest("[data-product-id]");
    const id = card?.dataset.productId;

    button.disabled = !cartProducts.has(id);
    if (button.disabled) continue;

    button.addEventListener("click", () => {
        const quantityInput = card.querySelector("#product-quantity");
        if (quantityInput && !quantityInput.reportValidity()) return;

        const quantity = quantityInput?.valueAsNumber || 1;
        const cart = readCart();
        const item = cart.find(entry => entry.id === id);
        if (item && item.quantity >= MAX_CART_QUANTITY) return;

        if (item) {
          item.quantity = Math.min(item.quantity + quantity, MAX_CART_QUANTITY);
        } else {
          cart.push({ id, quantity: Math.min(quantity, MAX_CART_QUANTITY) });
        }

        saveCart(cart);
        renderCart();
        showShopToast(`${cartProducts.get(id).name} added to your cart.`, "cart");
    });
}

renderCart();

//create favorite count

import { readFavorite, saveFavorite } from "./services_storage.js";

const favoriteButtons = document.querySelectorAll(
    'button[data-product-action="wishlist"]'
);

function renderFavorite() {
    const ids = readFavorite().filter(id => cartProducts.has(id));
    const badge = document.getElementById("favorite-count");

    if (badge) badge.textContent = ids.length;

    for (const button of favoriteButtons) {
        const id = button.closest("[data-product-id]")?.dataset.productId;
        const isFavorite = ids.includes(id);

        button.disabled = !cartProducts.has(id);
        button.setAttribute("aria-pressed", String(isFavorite));

        const heart = button.querySelector("[data-wishlist-heart]");
        if (heart) {
            heart.textContent = isFavorite ? "♥" : "♡";
            heart.classList.toggle("text-red-500", isFavorite);
        }
    }

    const list = document.getElementById("wishlist-items");
    if (!list) return;

    list.replaceChildren();

    for (const id of ids) {
        const product = cartProducts.get(id);
        const row = document.createElement("p");
        const link = document.createElement("a");

        link.href = `product.html?id=${encodeURIComponent(id)}`;
        link.textContent = `${product.name} — ₪${product.price.toFixed(2)}`;
        row.append(link);
        list.append(row);
    }

    document.getElementById("empty-wishlist").hidden = ids.length > 0;
}

for (const button of favoriteButtons) {
    button.addEventListener("click", () => {
        const id = button.closest("[data-product-id]")?.dataset.productId;
        if (!cartProducts.has(id)) return;

        const ids = readFavorite();

        if (ids.includes(id)) {
          saveFavorite(ids.filter((savedId) => savedId !== id));
          showShopToast("Removed from your wishlist.");
        } else {
          saveFavorite([...ids, id]);
          showShopToast("Saved to your wishlist.", "wishlist");
        }

        renderFavorite();
    });
}

renderFavorite();