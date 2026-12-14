function normalize(text) {
    return text.trim().toLowerCase().replace(/\s+/g, " ");
}

function readCardProduct(card, productsById) {
    if (card.dataset.productId) {
        return productsById.get(card.dataset.productId);
    }

    // Accessories still has some products written directly in JSX.
    const name = card.querySelector("[data-product-name]")?.textContent.trim();
    const brand = card.querySelector("[data-product-brand]")?.textContent.trim();
    const priceText = card.querySelector("[data-product-price]")?.textContent.trim();
    if (!name || !priceText) return;

    const price = Number(priceText.replace("₪", "").replaceAll(",", ""));
    if (!Number.isFinite(price)) return;

    const rating = Number(card.querySelector("[data-product-rating]")?.textContent);
    return { name, brand, price, rating };
}

const sortProducts = {
    "price-low": function (first, second) {
        return first.price - second.price;
    },
    "price-high": function (first, second) {
        return second.price - first.price;
    },
    "name": function (first, second) {
        return first.name.localeCompare(second.name);
    },
    "rating": function (first, second) {
        return second.rating - first.rating;
    }
};

export function setupCatalogFilters(productsById) {
    const controls = document.querySelector(".catalog-filter-box");
    const list = document.querySelector("[data-catalog-list]");
    if (!controls || !list) return;

    const searchField = controls.querySelector("[data-catalog-search]");
    const filterToggle = controls.querySelector(".catalog-filter-toggle");
    const brand = controls.querySelector("#catalog-brand");
    const sort = controls.querySelector("#catalog-sort");
    const count = document.getElementById("catalog-count");
    const empty = document.getElementById("catalog-empty");
    const clear = document.getElementById("catalog-clear");
    const cards = [];
    const brands = new Map();

    for (const card of list.querySelectorAll("article")) {
        const product = readCardProduct(card, productsById);
        if (!product) {
            card.hidden = true;
            continue;
        }

        const brandName = typeof product.brand === "string" ? product.brand.trim() : "";
        const brandValue = normalize(brandName);
        if (brandValue && !brands.has(brandValue)) {
            brands.set(brandValue, brandName);
        }

        cards.push({
            card: card,
            name: product.name,
            brand: brandValue,
            price: product.price,
            rating: Number.isFinite(product.rating) ? product.rating : 0
        });
    }

    const brandOptions = [...brands].sort((a, b) => a[1].localeCompare(b[1]));
    for (const [value, label] of brandOptions) {
        brand.add(new Option(label, value));
    }

    function updateResults() {
        const selectedBrand = brand.value;
        const order = sort.value;
        const results = [...cards];
        let visible = 0;

        if (sortProducts[order]) {
            results.sort(sortProducts[order]);
        }

        for (const product of results) {
            const matchesBrand = !selectedBrand || selectedBrand === product.brand;
            product.card.hidden = !matchesBrand;

            if (matchesBrand) {
                visible++;
            }
            list.append(product.card);
        }

        count.textContent = visible + (visible === 1 ? " product" : " products");
        empty.hidden = visible !== 0;
        clear.hidden = !selectedBrand && order === "recommended";
    }

    function showSearchNotice() {
        window.alert("Product search is still under development.");
    }

    searchField.addEventListener("click", showSearchNotice);
    searchField.addEventListener("keydown", function (event) {
        if (event.key !== "Enter" && event.key !== " ") return;

        event.preventDefault();
        if (!event.repeat) showSearchNotice();
    });

    brand.addEventListener("change", updateResults);
    sort.addEventListener("change", updateResults);

    clear.addEventListener("click", function () {
        brand.value = "";
        sort.value = "recommended";
        updateResults();
        filterToggle.focus();
    });

    updateResults();
}
