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

              <article className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1">
                <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
                  <img src="/img/the-full-skincare-setskincare-sets-1240537.webp" alt="Skincare Products" className="h-full w-full object-contain" />
                  <button type="button" aria-label="Add to wishlist" className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white hover:border-[#c6f135]">♡</button>
                </div>

                <div className="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">
                  <p data-product-brand className="text-[10px] font-semibold uppercase tracking-wider">SUPPZONE</p>
                  <h3 data-product-name className="text-base font-bold">Skincare Products</h3>

                  <p className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="text-amber-400">★★★★★</span>
                    <strong data-product-rating>4.8</strong>
                    <small data-product-review-count className="text-xs">(101)</small>
                  </p>

                  <p data-product-category className="text-xs">Accessories</p>
                  <p className="text-lg font-bold"><strong data-product-price>₪35</strong></p>

                  <div className="flex gap-2">
                    <button type="button" className="flex-1 rounded-xl bg-[#c6f135] px-3 py-3 text-sm font-bold text-[#101214] transition hover:bg-lime-300">🛒 Add to Cart</button>
                    <button type="button" data-product-action="compare" aria-label="Compare product" className="rounded-xl border border-[#30363b] px-4 py-3 text-white transition hover:border-[#c6f135]">⇄</button>
                  </div>
                </div>
              </article>

              <article className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1">
                <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
                  <img src="/img/GUEST_5beaff22-882d-4d15-be5b-85123ce3fecc.avif" alt="Sports Backpack" className="h-full w-full object-contain" />
                  <button type="button" aria-label="Add to wishlist" className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white hover:border-[#c6f135]">♡</button>
                </div>

                <div className="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">
                  <p data-product-brand className="text-[10px] font-semibold uppercase tracking-wider">NIKE</p>
                  <h3 data-product-name className="text-base font-bold">Sports Backpack</h3>

                  <p className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="text-amber-400">★★★★★</span>
                    <strong data-product-rating>4.6</strong>
                    <small data-product-review-count className="text-xs">(28)</small>
                  </p>

                  <p data-product-category className="text-xs">Accessories</p>
                  <p className="text-lg font-bold"><strong data-product-price>₪149</strong></p>

                  <div className="flex gap-2">
                    <button type="button" className="flex-1 rounded-xl bg-[#c6f135] px-3 py-3 text-sm font-bold text-[#101214] transition hover:bg-lime-300">🛒 Add to Cart</button>
                    <button type="button" data-product-action="compare" aria-label="Compare product" className="rounded-xl border border-[#30363b] px-4 py-3 text-white transition hover:border-[#c6f135]">⇄</button>
                  </div>
                </div>
              </article>

              <article className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1">
                <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
                  <img src="/img/67b50e20_49b8_49ad_8802_5f1e12b7892c.webp" alt="Sportswear Shirt" className="h-full w-full object-contain" />
                  <button type="button" aria-label="Add to wishlist" className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white hover:border-[#c6f135]">♡</button>
                </div>

                <div className="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">
                  <p data-product-brand className="text-[10px] font-semibold uppercase tracking-wider">EVERLAST</p>
                  <h3 data-product-name className="text-base font-bold">Sportswear Shirt</h3>

                  <p className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="text-amber-400">★★★★☆</span>
                    <strong data-product-rating>4.3</strong>
                    <small data-product-review-count className="text-xs">(17)</small>
                  </p>

                  <p data-product-category className="text-xs">Accessories</p>
                  <p className="text-lg font-bold"><strong data-product-price>₪49</strong></p>

                  <div className="flex gap-2">
                    <button type="button" className="flex-1 rounded-xl bg-[#c6f135] px-3 py-3 text-sm font-bold text-[#101214] transition hover:bg-lime-300">🛒 Add to Cart</button>
                    <button type="button" data-product-action="compare" aria-label="Compare product" className="rounded-xl border border-[#30363b] px-4 py-3 text-white transition hover:border-[#c6f135]">⇄</button>
                  </div>
                </div>
              </article>

              <article className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1">
                <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
                  <img src="/img/S21CSX346-studiot.webp" alt="Water Bottle" className="h-full w-full object-contain" />
                  <button type="button" aria-label="Add to wishlist" className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white hover:border-[#c6f135]">♡</button>
                </div>

                <div className="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">
                  <p data-product-brand className="text-[10px] font-semibold uppercase tracking-wider">HYDRO FLASK</p>
                  <h3 data-product-name className="text-base font-bold">Water Bottle</h3>

                  <p className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="text-amber-400">★★★★★</span>
                    <strong data-product-rating>4.5</strong>
                    <small data-product-review-count className="text-xs">(35)</small>
                  </p>

                  <p data-product-category className="text-xs">Accessories</p>
                  <p className="text-lg font-bold"><strong data-product-price>₪79</strong></p>

                  <div className="flex gap-2">
                    <button type="button" className="flex-1 rounded-xl bg-[#c6f135] px-3 py-3 text-sm font-bold text-[#101214] transition hover:bg-lime-300">🛒 Add to Cart</button>
                    <button type="button" data-product-action="compare" aria-label="Compare product" className="rounded-xl border border-[#30363b] px-4 py-3 text-white transition hover:border-[#c6f135]">⇄</button>
                  </div>
                </div>
              </article>
            </div>
          </section>
        </main>
    );
}
