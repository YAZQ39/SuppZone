// Header & Footer functions

import { Header } from "./components_header.js";
document.querySelector("#site-header").innerHTML = Header();


const currentPage = window.location.pathname.split("/").pop() || "index.html";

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