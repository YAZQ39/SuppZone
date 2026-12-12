// Header & Footer functions

import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { Header } from "../src/components/header.jsx";

function mountComponent(id, Component) {
    const container = document.getElementById(id);

    if (container && !container.firstElementChild) {
        flushSync(function () {
            createRoot(container).render(createElement(Component));
        });
    }
}

mountComponent("site-header", Header);

const isReactCheckout = window.location.pathname.startsWith("/checkout/");

if (!isReactCheckout) {
    function resetCheckout() {
        sessionStorage.removeItem("suppzone_checkout_info");
        sessionStorage.removeItem("suppzone_checkout_delivery");
        sessionStorage.removeItem("suppzone_checkout_discount");
    }

    resetCheckout();
    window.addEventListener("pageshow", resetCheckout);
}

import { Footer } from "../src/components/footer.jsx";
mountComponent("site-footer", Footer);

//theme toggle

const currentPath = window.location.pathname === "/index.html"
    ? "/"
    : window.location.pathname;

document.body.classList.toggle("wishlist-page", currentPath === "/wishlist");

if (currentPath === "/about" && window.location.hash) {
    const section = document.getElementById(window.location.hash.slice(1));
    if (section) section.scrollIntoView();
}

const navLinks = document.querySelectorAll("#site-header nav a");

for (const link of navLinks) {
    link.classList.remove("text-[#c6f135]", "text-[#a0a5ac]");

    if (link.pathname === currentPath || (link.pathname === "/auth" && currentPath === "/profile")) {
        link.classList.remove("hover:text-white");
        link.classList.add("text-[#c6f135]");
        link.setAttribute("aria-current", "page");
    } else {
        link.classList.add("text-[#a0a5ac]");
        link.removeAttribute("aria-current");
    }
}

const accountLink = document.querySelector('#site-header a.header-action[href="/auth"]');
const cartLink = document.querySelector('#site-header a.header-action[href="/cart"]');

if (accountLink && (currentPath === "/auth" || currentPath === "/profile")) {
    accountLink.setAttribute("aria-current", "page");
}

if (cartLink && currentPath === "/cart") {
    cartLink.setAttribute("aria-current", "page");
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
    let product = null;

    for (const item of products) {
        if (item.id === card.dataset.productId) {
            product = item;
            break;
        }
    }

    if (!product || !product.name || !product.name.trim() || !Number.isFinite(product.price)) continue;

    function get(field) {
        return card.querySelector("[data-product-" + field + "]");
    }

    function setText(field, value) {
        const element = get(field);
        if (element) {
            if (value === undefined || value === null) {
                element.textContent = "";
            } else {
                element.textContent = value;
            }
        }
    }

    setText("name", product.name);
    setText("brand", product.brand);
    setText("category", product.category);
    setText("price", `₪${product.price.toFixed(2)}`);

    const image = get("image");
    if (image && product.image) {
        image.src = product.image;
        image.alt = product.name;
    }

    for (const link of card.querySelectorAll("[data-product-link]")) {

      link.href = "/product?id=" + encodeURIComponent(product.id);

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
    let rating = product.rating;

    if (rating === undefined || rating === null) {
        rating = 0;
    }

    if (ratingRow) {
        ratingRow.hidden = rating <= 0;
        ratingRow.classList.toggle("flex", rating > 0);

        if (rating > 0) {
            const stars = Math.min(5, Math.round(rating));
            setText("stars", "★".repeat(stars) + "☆".repeat(5 - stars));
            setText("rating", rating.toFixed(1));
            let reviewCount = product.reviewCount;
            if (reviewCount === undefined || reviewCount === null) {
                reviewCount = 0;
            }
            setText("review-count", "(" + reviewCount + ")");
        }
    }
}

//create cart count

import { readCart, saveCart, MAX_CART_QUANTITY } from "../src/services/services_storage.js";

const cartProducts = new Map();

for (const product of products) {
    if (product.name && product.name.trim() && Number.isFinite(product.price)) {
        cartProducts.set(product.id, product);
    }
}

function cloneItemTemplate(template) {
    if (template.content.childElementCount > 0) {
        return template.content.cloneNode(true);
    }

    const fragment = document.createDocumentFragment();

    for (const item of template.children) {
        fragment.append(item.cloneNode(true));
    }

    return fragment;
}

function renderCart() {
    const cart = [];
    let count = 0;

    for (const item of readCart()) {
        if (cartProducts.has(item.id)) {
            cart.push(item);
            count += item.quantity;
        }
    }

    const badge = document.getElementById("cart-count");

    if (badge) badge.textContent = count;

    const checkoutLink = document.getElementById("proceed-to-checkout");

    if (checkoutLink) {
      checkoutLink.hidden = cart.length === 0;
    }

    const list = document.getElementById("cart-items");
    if (!list) return;

    const template = document.getElementById("cart-item-template");
    list.replaceChildren();
    let subtotal = 0;

    for (const item of cart) {
      const product = cartProducts.get(item.id);
      const lineTotal = product.price * item.quantity;
      subtotal += lineTotal;
      const row = cloneItemTemplate(template);

      const image = row.querySelector("[data-cart-image]");
      if (product.image) {
        image.src = product.image;
        image.hidden = false;
      }

      const name = row.querySelector("[data-cart-name]");
      name.textContent = product.name;
      name.href = "/product?id=" + encodeURIComponent(item.id);

      const details = [];
      if (product.brand) details.push(product.brand);
      if (product.category) details.push(product.category);
      row.querySelector("[data-cart-meta]").textContent = details.join(" · ");

      row.querySelector("[data-cart-unit-price]").textContent =
        `₪${product.price.toFixed(2)}`;

      row.querySelector("[data-cart-line-total]").textContent =
        `₪${lineTotal.toFixed(2)}`;

      row.querySelector("[data-cart-quantity]").textContent = item.quantity;

      for (const button of row.querySelectorAll("[data-cart-quantity-step]")) {
        const step = Number(button.dataset.cartQuantityStep);
        if (step === -1) {
          button.disabled = item.quantity <= 1;
        } else {
          button.disabled = item.quantity >= MAX_CART_QUANTITY;
        }

        button.addEventListener("click", function () {
          const updatedCart = readCart();
          let cartItem = null;
          for (const entry of updatedCart) {
            if (entry.id === item.id) {
              cartItem = entry;
              break;
            }
          }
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

      removeButton.addEventListener("click", function () {
        const updatedCart = [];
        for (const entry of readCart()) {
          if (entry.id !== item.id) updatedCart.push(entry);
        }
        saveCart(updatedCart);
        renderCart();
      });

      list.append(row);
    }

    document.getElementById("empty-cart").hidden = cart.length > 0;
    document.getElementById("cart-section").hidden = cart.length === 0;
    document.getElementById("summary-section").hidden = cart.length === 0;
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
    
    if (action === "cart") {
        shopToast.dataset.kind = "cart";
    } else {
        shopToast.dataset.kind = "wishlist";
    }
    shopToast.hidden = false;
    shopToastMessage.textContent = message;
    shopToastCart.hidden = action !== "cart";
    shopToastWishlist.hidden = action !== "wishlist";

    shopToastTimer = window.setTimeout(function () {
        shopToast.hidden = true;
    }, 4500);
}

for (const button of document.querySelectorAll('[data-product-action="add-to-cart"]')) {
    const card = button.closest("[data-product-id]");
    let id;
    if (card) id = card.dataset.productId;

    button.disabled = !cartProducts.has(id);
    if (button.disabled) continue;

    button.addEventListener("click", function () {
        const quantityInput = card.querySelector("#product-quantity");
        if (quantityInput && !quantityInput.reportValidity()) return;

        let quantity = 1;
        if (quantityInput && quantityInput.valueAsNumber) {
          quantity = quantityInput.valueAsNumber;
        }

        const cart = readCart();
        let item = null;
        for (const entry of cart) {
          if (entry.id === id) {
            item = entry;
            break;
          }
        }
        if (item && item.quantity >= MAX_CART_QUANTITY) return;

        if (item) {
          item.quantity = Math.min(item.quantity + quantity, MAX_CART_QUANTITY);
        } else {
          cart.push({ id: id, quantity: Math.min(quantity, MAX_CART_QUANTITY) });
        }

        saveCart(cart);
        renderCart();
        showShopToast(`${cartProducts.get(id).name} added to your cart.`, "cart");
    });
}

renderCart();

//create favorite count

import { readFavorite, saveFavorite } from "../src/services/services_storage.js";

const favoriteButtons = document.querySelectorAll(
    'button[data-product-action="wishlist"]'
);

function renderFavorite() {
    const ids = [];

    for (const id of readFavorite()) {
        if (cartProducts.has(id)) ids.push(id);
    }

    const badge = document.getElementById("favorite-count");

    if (badge) badge.textContent = ids.length;

    for (const button of favoriteButtons) {
        const card = button.closest("[data-product-id]");
        let id;
        if (card) id = card.dataset.productId;

        const isFavorite = ids.includes(id);

        button.disabled = !cartProducts.has(id);
        button.setAttribute("aria-pressed", String(isFavorite));

        const heart = button.querySelector("[data-wishlist-heart]");
        if (heart) {
            if (isFavorite) {
                heart.textContent = "♥";
                heart.classList.add("text-red-500");
            } else {
                heart.textContent = "♡";
                heart.classList.remove("text-red-500");
            }
        }
    }

        const list = document.getElementById("wishlist-items");
    const template = document.getElementById("wishlist-item-template");
    if (!list || !template) return;

    list.replaceChildren();

    for (const id of ids) {
        const product = cartProducts.get(id);
        const row = cloneItemTemplate(template);

        const name = row.querySelector("[data-wishlist-name]");
        name.href = "/product?id=" + encodeURIComponent(id);
        name.textContent = product.name;

        const image = row.querySelector("[data-wishlist-image]");
        if (product.image) {
            image.src = product.image;
            image.hidden = false;
        }

        row.querySelector("[data-wishlist-brand]").textContent = product.brand || "";
        row.querySelector("[data-wishlist-price]").textContent = "₪" + product.price.toFixed(2);

                const oldPrice = row.querySelector("[data-wishlist-old-price]");
        if (Number.isFinite(product.originalPrice) && product.originalPrice > product.price) {
            oldPrice.textContent = "₪" + product.originalPrice.toFixed(2);
            oldPrice.hidden = false;
        }

        if (Number.isFinite(product.rating) && product.rating > 0) {
            const stars = Math.min(5, Math.round(product.rating));

            row.querySelector("[data-wishlist-stars]").textContent =
                "★".repeat(stars) + "☆".repeat(5 - stars);
            row.querySelector("[data-wishlist-score]").textContent =
                product.rating.toFixed(1);
            row.querySelector("[data-wishlist-reviews]").textContent =
                "(" + (product.reviewCount ?? 0) + " reviews)";
            row.querySelector("[data-wishlist-rating]").hidden = false;
        }

        const removeButton = row.querySelector("[data-wishlist-remove]");
        removeButton.setAttribute("aria-label", "Remove " + product.name + " from wishlist");

        removeButton.addEventListener("click", function () {
            const remaining = readFavorite().filter(function (savedId) {
                return savedId !== id;
            });

            saveFavorite(remaining);
            renderFavorite();
        });

        list.append(row);
    }

    document.getElementById("empty-wishlist").hidden = ids.length > 0;
    document.getElementById("wishlist-section").hidden = ids.length === 0;

}

for (const button of favoriteButtons) {
    button.addEventListener("click", function () {
        const card = button.closest("[data-product-id]");
        let id;
        if (card) id = card.dataset.productId;

        if (!cartProducts.has(id)) return;

        const ids = readFavorite();

        if (ids.includes(id)) {
          const updatedIds = [];
          for (const savedId of ids) {
            if (savedId !== id) updatedIds.push(savedId);
          }
          saveFavorite(updatedIds);
          showShopToast("Removed from your wishlist.");
        } else {
          ids.push(id);
          saveFavorite(ids);
          showShopToast("Saved to your wishlist.", "wishlist");
        }

        renderFavorite();
    });
}

renderFavorite();

window.addEventListener("pageshow", function (event) {
    if (event.persisted) {
        renderFavorite();
    }
});

window.addEventListener("storage", function (event) {
    if (event.key === "suppzone_wishlist") {
        renderFavorite();
    }
});
