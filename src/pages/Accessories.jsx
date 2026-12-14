import { CatalogFilterBox } from "../components/CatalogFilterBox.jsx";

export function Accessories() {
    return (
        <main className="catalog-page mx-auto flex w-full max-w-[1250px] flex-col gap-6 px-4 py-10 md:px-5 font-[Inter]" id="app">

          <section>

            <p className="catalog-eyebrow">STORE</p>

            <h1>Accessories</h1>

            <p className="catalog-muted">Browse the Accessories collection.</p>
          </section>

          <section>

            <form role="search">
              <CatalogFilterBox searchId="accessories-search" searchName="search" placeholder="Search products or brands" />
            </form>
          </section>

          <section id="products-card" className="space-y-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <p className="catalog-muted flex flex-wrap gap-x-2">
                  Showing a curated demo catalog
                  <span id="catalog-count" role="status">4 products</span>
                </p>
                <button id="catalog-clear" type="button" hidden className="ml-auto min-h-[40px] rounded-lg border border-[#30363b] px-3 py-2 text-sm font-semibold hover:border-[#c6f135]">Clear filters</button>
              </div>
              <h2>Products</h2>
            </div>

            <div data-catalog-list className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <p id="catalog-empty" hidden className="col-span-full text-sm text-[#74808c]">No products match your filters.</p>

              <article data-product-id="s4p001" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">

                <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
                  <span data-product-sale hidden className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

                  <a data-product-link href="/product?id=s4p001" aria-label="View Premium Shaker Bottle">
                    <img data-product-image src="/img/C101268_Image_01_aligned.png" alt="Premium Shaker Bottle" className="h-full w-full object-contain" />
                  </a>

                  <button data-product-action="wishlist" type="button" aria-label="Add to wishlist" disabled className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
                    <span aria-hidden="true" className="font-sans text-[18px] leading-none [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_currentColor] [button[aria-pressed=true]_&]:[-webkit-text-fill-color:#ef4444] [button[aria-pressed=true]_&]:[-webkit-text-stroke-color:#ef4444]"> &hearts;&#xfe0e; </span>
                  </button>

                </div>

                <div className="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">

                  <div data-product-brand className="text-[10px] font-semibold uppercase tracking-wider text-[#74808c]"></div>

                    <h3 className="text-base font-bold">
                      <a data-product-link data-product-name href="/product?id=s4p001" className="text-white hover:text-[#c6f135]">Premium Shaker Bottle</a>
                    </h3>

                  <div data-product-rating-row className="flex items-center gap-2 text-sm">
                      <span data-product-stars className="text-amber-400"></span>
                      <span data-product-rating></span>
                      <small data-product-review-count className="text-xs text-[#74808c]"></small>
                  </div>

                  <div data-product-category className="text-xs text-[#74808c]"></div>

                  <div className="flex items-center gap-2 text-lg font-bold">
                    <strong data-product-price></strong>
                    <span data-product-old-price className="ml-1 text-sm font-normal text-[#74808c] line-through"></span>
                  </div>

                  <div className="flex gap-2">
                    <button type="button" data-product-action="add-to-cart" disabled className="flex-1 rounded-xl bg-[#c6f135] px-3 py-3 text-sm font-bold text-[#101214] transition hover:bg-lime-300">🛒 Add to Cart</button>
                    <button type="button" data-product-action="compare" aria-label="Compare product" className="rounded-xl border border-[#30363b] px-4 py-3 text-white transition hover:border-[#c6f135]">⇄</button>
                  </div>

                </div>

              </article>

              <article data-product-id="s4p002" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">

                <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
                  <span data-product-sale hidden className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

                  <a data-product-link href="/product?id=s4p002" aria-label="View product">
                    <img data-product-image alt="" className="h-full w-full object-contain" />
                  </a>

                  <button data-product-action="wishlist" type="button" aria-label="Add to wishlist" disabled className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
                    <span aria-hidden="true" className="font-sans text-[18px] leading-none [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_currentColor] [button[aria-pressed=true]_&]:[-webkit-text-fill-color:#ef4444] [button[aria-pressed=true]_&]:[-webkit-text-stroke-color:#ef4444]"> &hearts;&#xfe0e; </span>
                  </button>

                </div>

                <div className="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">

                  <div data-product-brand className="text-[10px] font-semibold uppercase tracking-wider text-[#74808c]"></div>

                    <h3 className="text-base font-bold">
                      <a data-product-link data-product-name href="/product?id=s4p002" className="text-white hover:text-[#c6f135]"></a>
                    </h3>

                  <div data-product-rating-row className="flex items-center gap-2 text-sm">
                      <span data-product-stars className="text-amber-400"></span>
                      <span data-product-rating></span>
                      <small data-product-review-count className="text-xs text-[#74808c]"></small>
                  </div>

                  <div data-product-category className="text-xs text-[#74808c]"></div>

                  <div className="flex items-center gap-2 text-lg font-bold">
                    <strong data-product-price></strong>
                    <span data-product-old-price className="ml-1 text-sm font-normal text-[#74808c] line-through"></span>
                  </div>

                  <div className="flex gap-2">
                    <button type="button" data-product-action="add-to-cart" disabled className="flex-1 rounded-xl bg-[#c6f135] px-3 py-3 text-sm font-bold text-[#101214] transition hover:bg-lime-300">🛒 Add to Cart</button>
                    <button type="button" data-product-action="compare" aria-label="Compare product" className="rounded-xl border border-[#30363b] px-4 py-3 text-white transition hover:border-[#c6f135]">⇄</button>
                  </div>

                </div>

              </article>

              <article data-product-id="s4p003" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">

                <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
                  <span data-product-sale hidden className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

                  <a data-product-link href="/product?id=s4p003" aria-label="View product">
                    <img data-product-image alt="" className="h-full w-full object-contain" />
                  </a>

                  <button data-product-action="wishlist" type="button" aria-label="Add to wishlist" disabled className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
                    <span aria-hidden="true" className="font-sans text-[18px] leading-none [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_currentColor] [button[aria-pressed=true]_&]:[-webkit-text-fill-color:#ef4444] [button[aria-pressed=true]_&]:[-webkit-text-stroke-color:#ef4444]"> &hearts;&#xfe0e; </span>
                  </button>

                </div>

                <div className="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">

                  <div data-product-brand className="text-[10px] font-semibold uppercase tracking-wider text-[#74808c]"></div>

                    <h3 className="text-base font-bold">
                      <a data-product-link data-product-name href="/product?id=s4p003" className="text-white hover:text-[#c6f135]"></a>
                    </h3>

                  <div data-product-rating-row className="flex items-center gap-2 text-sm">
                      <span data-product-stars className="text-amber-400"></span>
                      <span data-product-rating></span>
                      <small data-product-review-count className="text-xs text-[#74808c]"></small>
                  </div>

                  <div data-product-category className="text-xs text-[#74808c]"></div>

                  <div className="flex items-center gap-2 text-lg font-bold">
                    <strong data-product-price></strong>
                    <span data-product-old-price className="ml-1 text-sm font-normal text-[#74808c] line-through"></span>
                  </div>

                  <div className="flex gap-2">
                    <button type="button" data-product-action="add-to-cart" disabled className="flex-1 rounded-xl bg-[#c6f135] px-3 py-3 text-sm font-bold text-[#101214] transition hover:bg-lime-300">🛒 Add to Cart</button>
                    <button type="button" data-product-action="compare" aria-label="Compare product" className="rounded-xl border border-[#30363b] px-4 py-3 text-white transition hover:border-[#c6f135]">⇄</button>
                  </div>

                </div>

              </article>

              <article data-product-id="s4p004" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">

                <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
                  <span data-product-sale hidden className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

                  <a data-product-link href="/product?id=s4p004" aria-label="View product">
                    <img data-product-image alt="" className="h-full w-full object-contain" />
                  </a>

                  <button data-product-action="wishlist" type="button" aria-label="Add to wishlist" disabled className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
                    <span aria-hidden="true" className="font-sans text-[18px] leading-none [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_currentColor] [button[aria-pressed=true]_&]:[-webkit-text-fill-color:#ef4444] [button[aria-pressed=true]_&]:[-webkit-text-stroke-color:#ef4444]"> &hearts;&#xfe0e; </span>
                  </button>

                </div>

                <div className="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">

                  <div data-product-brand className="text-[10px] font-semibold uppercase tracking-wider text-[#74808c]"></div>

                    <h3 className="text-base font-bold">
                      <a data-product-link data-product-name href="/product?id=s4p004" className="text-white hover:text-[#c6f135]"></a>
                    </h3>

                  <div data-product-rating-row className="flex items-center gap-2 text-sm">
                      <span data-product-stars className="text-amber-400"></span>
                      <span data-product-rating></span>
                      <small data-product-review-count className="text-xs text-[#74808c]"></small>
                  </div>

                  <div data-product-category className="text-xs text-[#74808c]"></div>

                  <div className="flex items-center gap-2 text-lg font-bold">
                    <strong data-product-price></strong>
                    <span data-product-old-price className="ml-1 text-sm font-normal text-[#74808c] line-through"></span>
                  </div>

                  <div className="flex gap-2">
                    <button type="button" data-product-action="add-to-cart" disabled className="flex-1 rounded-xl bg-[#c6f135] px-3 py-3 text-sm font-bold text-[#101214] transition hover:bg-lime-300">🛒 Add to Cart</button>
                    <button type="button" data-product-action="compare" aria-label="Compare product" className="rounded-xl border border-[#30363b] px-4 py-3 text-white transition hover:border-[#c6f135]">⇄</button>
                  </div>

                </div>

              </article>

              <article data-product-id="s0p002" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">

                <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
                  <span data-product-sale hidden className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

                  <a data-product-link href="/product?id=s0p002" aria-label="View Vitamin C">
                    <img data-product-image src="/img/Vitamin_C (1).png" alt="Vitamin C" className="h-full w-full object-contain" />
                  </a>

                  <button data-product-action="wishlist" type="button" aria-label="Add to wishlist" disabled className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
                    <span aria-hidden="true" className="font-sans text-[18px] leading-none [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_currentColor] [button[aria-pressed=true]_&]:[-webkit-text-fill-color:#ef4444] [button[aria-pressed=true]_&]:[-webkit-text-stroke-color:#ef4444]"> &hearts;&#xfe0e; </span>
                  </button>
                </div>

                <div className="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">

                  <div data-product-brand className="text-[10px] font-semibold uppercase tracking-wider text-[#74808c]"></div>

                  <h3 className="text-base font-bold">
                    <a data-product-link data-product-name href="/product?id=s0p002" className="text-white hover:text-[#c6f135]">Vitamin C</a>
                  </h3>

                  <div data-product-rating-row className="flex items-center gap-2 text-sm">
                    <span data-product-stars className="text-amber-400"></span>
                    <span data-product-rating></span>
                    <small data-product-review-count className="text-xs text-[#74808c]"></small>
                  </div>

                  <div data-product-category className="text-xs text-[#74808c]"></div>

                  <div className="flex items-center gap-2 text-lg font-bold">
                    <strong data-product-price></strong>
                    <span data-product-old-price className="ml-1 text-sm font-normal text-[#74808c] line-through"></span>
                  </div>

                  <div className="flex gap-2">
                    <button type="button" data-product-action="add-to-cart" disabled className="flex-1 rounded-xl bg-[#c6f135] px-3 py-3 text-sm font-bold text-[#101214] transition hover:bg-lime-300">🛒 Add to Cart</button>
                    <button type="button" data-product-action="compare" aria-label="Compare product" className="rounded-xl border border-[#30363b] px-4 py-3 text-white transition hover:border-[#c6f135]">⇄</button>
                  </div>
                </div>
              </article>

              <article data-product-id="s0p003" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">

                <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
                  <span data-product-sale hidden className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

                  <a data-product-link href="/product?id=s0p003" aria-label="View Vitamin D">
                    <img data-product-image src="/img/Vitamin_D (1).png" alt="Vitamin D" className="h-full w-full object-contain" />
                  </a>

                  <button data-product-action="wishlist" type="button" aria-label="Add to wishlist" disabled className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
                    <span aria-hidden="true" className="font-sans text-[18px] leading-none [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_currentColor] [button[aria-pressed=true]_&]:[-webkit-text-fill-color:#ef4444] [button[aria-pressed=true]_&]:[-webkit-text-stroke-color:#ef4444]"> &hearts;&#xfe0e; </span>
                  </button>
                </div>

                <div className="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">

                  <div data-product-brand className="text-[10px] font-semibold uppercase tracking-wider text-[#74808c]"></div>

                  <h3 className="text-base font-bold">
                    <a data-product-link data-product-name href="/product?id=s0p003" className="text-white hover:text-[#c6f135]">Vitamin D</a>
                  </h3>

                  <div data-product-rating-row className="flex items-center gap-2 text-sm">
                    <span data-product-stars className="text-amber-400"></span>
                    <span data-product-rating></span>
                    <small data-product-review-count className="text-xs text-[#74808c]"></small>
                  </div>

                  <div data-product-category className="text-xs text-[#74808c]"></div>

                  <div className="flex items-center gap-2 text-lg font-bold">
                    <strong data-product-price></strong>
                    <span data-product-old-price className="ml-1 text-sm font-normal text-[#74808c] line-through"></span>
                  </div>

                  <div className="flex gap-2">
                    <button type="button" data-product-action="add-to-cart" disabled className="flex-1 rounded-xl bg-[#c6f135] px-3 py-3 text-sm font-bold text-[#101214] transition hover:bg-lime-300">🛒 Add to Cart</button>
                    <button type="button" data-product-action="compare" aria-label="Compare product" className="rounded-xl border border-[#30363b] px-4 py-3 text-white transition hover:border-[#c6f135]">⇄</button>
                  </div>
                </div>
              </article>

              <article data-product-id="s0p004" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">

                <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
                  <span data-product-sale hidden className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

                  <a data-product-link href="/product?id=s0p004" aria-label="View Vitamin B Complex">
                    <img data-product-image src="/img/Vitamin_B_Complex (1).png" alt="Vitamin B Complex" className="h-full w-full object-contain" />
                  </a>

                  <button data-product-action="wishlist" type="button" aria-label="Add to wishlist" disabled className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
                    <span aria-hidden="true" className="font-sans text-[18px] leading-none [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_currentColor] [button[aria-pressed=true]_&]:[-webkit-text-fill-color:#ef4444] [button[aria-pressed=true]_&]:[-webkit-text-stroke-color:#ef4444]"> &hearts;&#xfe0e; </span>
                  </button>
                </div>

                <div className="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">

                  <div data-product-brand className="text-[10px] font-semibold uppercase tracking-wider text-[#74808c]"></div>

                  <h3 className="text-base font-bold">
                    <a data-product-link data-product-name href="/product?id=s0p004" className="text-white hover:text-[#c6f135]">Vitamin B Complex</a>
                  </h3>

                  <div data-product-rating-row className="flex items-center gap-2 text-sm">
                    <span data-product-stars className="text-amber-400"></span>
                    <span data-product-rating></span>
                    <small data-product-review-count className="text-xs text-[#74808c]"></small>
                  </div>

                  <div data-product-category className="text-xs text-[#74808c]"></div>

                  <div className="flex items-center gap-2 text-lg font-bold">
                    <strong data-product-price></strong>
                    <span data-product-old-price className="ml-1 text-sm font-normal text-[#74808c] line-through"></span>
                  </div>

                  <div className="flex gap-2">
                    <button type="button" data-product-action="add-to-cart" disabled className="flex-1 rounded-xl bg-[#c6f135] px-3 py-3 text-sm font-bold text-[#101214] transition hover:bg-lime-300">🛒 Add to Cart</button>
                    <button type="button" data-product-action="compare" aria-label="Compare product" className="rounded-xl border border-[#30363b] px-4 py-3 text-white transition hover:border-[#c6f135]">⇄</button>
                  </div>
                </div>
              </article>
            </div>
          </section>
        </main>
    );
}
