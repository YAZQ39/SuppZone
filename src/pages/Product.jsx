import { useEffect } from "react";
import { useSearchParams } from "react-router";
import { products } from "../../js/data_products.js";

export function Product() {
    const searchParams = useSearchParams();
    const id = searchParams[0].get("id");
    let product = null;

    for (const item of products) {
        if (item.id === id && item.name && item.name.trim()) {
            product = item;
            break;
        }
    }

    let title = "Product Details | SuppZone";

    if (product) {
        title = product.name + " | SuppZone";
    }

    useEffect(function () {
        const body = document.body;
        const previousTitle = document.title;
        const hadHomeClass = body.classList.contains("home-page");

        body.classList.remove("home-page");
        body.classList.add("product-details-page");
        document.title = title;

        return function restorePage() {
            body.classList.remove("product-details-page");

            if (hadHomeClass) {
                body.classList.add("home-page");
            }

            document.title = previousTitle;
        };
    }, [title]);

    if (!product) {
        return (
            <section id="product-not-found" className="mx-auto w-full max-w-[1250px] px-4 py-16 md:px-5">
                <h1 className="text-2xl font-bold">Product unavailable</h1>
                <a href="shop.html" className="clarification mt-4 inline-block text-sm font-bold text-[#c6f135]">Back to shop</a>
            </section>
        );
    }

    const categoryPages = {
        Vitamins: "vitamins.html",
        Supplements: "supplements.html",
        Sportswear: "sportswear.html",
        Equipment: "equipment.html",
        Accessories: "accessories.html"
    };

    const categoryPage = categoryPages[product.category];
    const categoryHref = categoryPage || "shop.html";
    const onSale = product.originalPrice > product.price;
    const reviewCount = product.reviewCount || 0;
    const specifications = product.specifications;

    const specificationRows = [];
    if (specifications) {
        const labels = Object.keys(specifications);

        for (const label of labels) {
            const value = specifications[label];
            const row = (
                <div key={label} className="flex justify-between gap-4 py-3">
                    <dt className="text-[#a0a5ac]">{label}</dt>
                    <dd className="font-semibold">{value}</dd>
                </div>
            );

            specificationRows.push(row);
        }
    }

    return (
        <main id="product-page" data-product-id={product.id} className="mx-auto flex w-full max-w-[1250px] flex-col gap-10 px-4 py-10 md:px-5 font-[Inter]">

            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-[#a0a5ac]">

                <a href="index.html" className="hover:text-[#c6f135]">Home</a>
                <span aria-hidden="true">/</span>
                <a href="shop.html" className="hover:text-[#c6f135]">Shop</a>

                <span id="product-category-crumb" hidden={!categoryPage}>

                    <span aria-hidden="true" className="mr-2">/</span>
                    <a id="product-category-link" href={categoryHref} className="hover:text-[#c6f135]">{product.category}</a>

                </span>

                <span aria-hidden="true">/</span>
                <span id="product-breadcrumb-name" aria-current="page" className="text-white">{product.name}</span>

            </nav>

            <section aria-labelledby="product-name" className="grid items-center gap-8 lg:grid-cols-2">

                <div className="product-media relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] p-5 sm:min-h-[420px] sm:p-8">

                    <span id="product-sale-badge" hidden={!onSale} className="absolute left-4 top-4 z-10 rounded-full bg-[#c6f135] px-3 py-1 text-xs font-black uppercase text-[#101214]">Sale</span>

                    <button id="add-to-wishlist" data-product-action="wishlist" type="button" aria-label="Add to wishlist" disabled className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
                        <span aria-hidden="true" className="font-sans text-[18px] leading-none [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_currentColor] [button[aria-pressed=true]_&]:[-webkit-text-fill-color:#ef4444] [button[aria-pressed=true]_&]:[-webkit-text-stroke-color:#ef4444]"> &hearts;&#xfe0e; </span>
                    </button>

                    <div id="product-image" className="grid w-full place-items-center">
                        <img id="product-photo" src={product.image || undefined} alt={product.name} hidden={!product.image} className="h-[300px] w-full object-contain sm:h-[380px]" />
                    </div>

                </div>

                <div>
                    <p id="product-brand" className="clarification mb-2 text-sm font-bold text-[#c6f135]">{product.brand || ""}</p>

                    <h1 id="product-name" className="text-3xl font-black tracking-tight sm:text-4xl">{product.name}</h1>

                    <p id="product-rating-row" hidden={!product.rating} className="mt-3 text-sm">
                        <span aria-hidden="true" className="text-amber-400">★</span>
                        <span id="product-rating" className="font-bold">{product.rating}</span>
                        <span id="product-review-count" className="ml-2 text-[#a0a5ac]">({reviewCount} reviews)</span>
                    </p>

                    <div className="mt-5 flex flex-wrap items-baseline gap-3">
                        <span id="product-price" className="text-2xl font-black">{product.price} ₪</span>
                        <span id="product-old-price" hidden={!onSale} className="text-sm text-[#a0a5ac] line-through">{product.originalPrice} ₪</span>
                    </div>

                    <p id="product-description" className="mt-4 text-sm leading-7 text-[#a0a5ac]">{product.description || ""}</p>

                    <div className="mt-6 border-t border-[#30363b] pt-5">

                        <label htmlFor="product-quantity" className="mb-2 block text-sm font-semibold"> Quantity </label>
                        <input id="product-quantity" name="quantity" type="number" min="1" max="10" defaultValue="1" className="w-24 rounded-lg border border-[#30363b] bg-[#1c2024] px-3 py-2.5 text-center focus:border-[#c6f135] focus:outline-none" />

                        <button id="add-to-cart" data-product-action="add-to-cart" disabled className="mt-4 w-full rounded-xl bg-[#c6f135] px-5 py-3.5 text-[16px] font-black tracking-wide text-[#101214] enabled:hover:bg-lime-300 cursor-pointer">
                            🛒 Add to Cart
                        </button>

                        <button id="add-to-compare" data-product-action="compare" type="button" disabled className="mt-2 py-2 text-sm font-semibold text-[#a0a5ac] enabled:hover:text-[#c6f135]">
                            <span aria-hidden="true" className="clarification mr-1 text-[#c6f135]">⇄</span>
                            <span className="no-underline cursor-pointer transition-colors hover:text-white ">Add to compare</span>
                        </button>

                        <p id="product-action-message" role="status" className="sr-only"></p>
                    </div>
                </div>

            </section>

            <section className="grid gap-8 border-t border-[#30363b] pt-8 lg:grid-cols-2">

                <div id="product-information">
                    <h2 className="text-xl font-bold">Product information</h2>
                    <p id="product-ingredients" className="mt-3 text-sm leading-7 text-[#a0a5ac]">{product.ingredients || ""}</p>
                    <p id="product-warnings" hidden className="mt-4 border-l-2 border-[#c6f135] pl-3 text-sm leading-6 text-[#a0a5ac]"></p>
                </div>

                <div id="product-specifications-section">
                    <h2 className="text-xl font-bold">Specifications</h2>
                    <dl id="product-specifications" className="mt-3 divide-y divide-[#30363b] text-sm">{specificationRows}</dl>
                </div>

            </section>

            <section id="related-products-section" aria-labelledby="related-products-heading" hidden>
                <h2 id="related-products-heading" className="mb-5 text-xl font-bold">Related products</h2>
                <div id="related-products" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"></div>
            </section>

        </main>
    );
}
