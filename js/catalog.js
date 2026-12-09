import { products } from "./data_products.js";

function get(id) {
    return document.getElementById(id);
}

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");
let product = null;

for (const item of products) {
    if (item.id === productId && item.name && item.name.trim()) {
        product = item;
        break;
    }
}

if (!product) {
    get("product-page").classList.remove("flex");
    get("product-page").hidden = true;
    get("product-not-found").hidden = false;
} else {
    document.title = product.name + " | SuppZone";
    get("product-page").dataset.productId = product.id;

    get("product-name").textContent = product.name;
    get("product-breadcrumb-name").textContent = product.name;
    get("product-brand").textContent = product.brand || "";
    get("product-price").textContent = product.price + " ₪";
    get("product-description").textContent = product.description || "";
    get("product-ingredients").textContent = product.ingredients || "";

    const categoryPages = {
        Vitamins: "vitamins.html",
        Supplements: "supplements.html",
        Sportswear: "sportswear.html",
        Equipment: "equipment.html",
        Accessories: "accessories.html"
    };

    if (categoryPages[product.category]) {
        const categoryLink = get("product-category-link");
        categoryLink.textContent = product.category;
        categoryLink.href = categoryPages[product.category];
        get("product-category-crumb").hidden = false;
    }

    if (product.image) {
        const photo = get("product-photo");
        photo.src = product.image;
        photo.alt = product.name;
        photo.hidden = false;
    }

    if (product.originalPrice > product.price) {
        const oldPrice = get("product-old-price");
        oldPrice.textContent = product.originalPrice + " ₪";
        oldPrice.hidden = false;
        get("product-sale-badge").hidden = false;
    }

    if (product.rating) {
        const reviewCount = product.reviewCount || 0;

        get("product-rating").textContent = product.rating;
        get("product-review-count").textContent = "(" + reviewCount + " reviews)";
        get("product-rating-row").hidden = false;
    }

    const specifications = get("product-specifications");
    const rowTemplate = get("specification-row");

    if (product.specifications) {
        const labels = Object.keys(product.specifications);

        for (const label of labels) {
            const row = rowTemplate.content.cloneNode(true);
            row.querySelector("[data-label]").textContent = label;
            row.querySelector("[data-value]").textContent = product.specifications[label];
            specifications.append(row);
        }
    }
}