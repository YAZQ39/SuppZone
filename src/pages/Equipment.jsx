export function Equipment() {
    return (
        <main className="mx-auto flex w-full max-w-[1250px] flex-col gap-14 px-4 py-10 md:px-5 font-[Inter]">

          <section id="products-card" className="space-y-5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <div className="clarification mb-2 text-xs font-extrabold tracking-[0.18em] text-[#c6f135]">HAND-PICKED</div>
                <h2 className="text-2xl font-semibold md:text-3xl">Featured products</h2>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

              <article data-product-id="s3p001" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#647b25]">

                <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
                  <span data-product-sale className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

                  <a data-product-link href="/product?id=s3p001" aria-label="View Select-A-Weight Adjustable Dumbbells">
                    <img src="/img/NordicTrack Adjustable Dumbbells (1).png" data-product-image alt="Select-A-Weight Adjustable Dumbbells" className="h-full w-full object-contain" />
                  </a>

                  <button id="add-to-wishlist" data-product-action="wishlist" type="button" aria-label="Add to wishlist" disabled className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
                    <span aria-hidden="true" className="font-sans text-[18px] leading-none [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_currentColor] [button[aria-pressed=true]_&]:[-webkit-text-fill-color:#ef4444] [button[aria-pressed=true]_&]:[-webkit-text-stroke-color:#ef4444]"> &hearts;&#xfe0e; </span>
                  </button>
                </div>

                <div className="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">

                  <div data-product-brand className="text-[10px] font-semibold uppercase tracking-wider text-[#74808c]"></div>

                  <h3 className="text-base font-bold">
                    <a data-product-link data-product-name href="/product?id=s3p001" className="text-white hover:text-[#c6f135]">Select-A-Weight Adjustable Dumbbells</a>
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
                    <button type="button" aria-label="Compare product" className="rounded-xl border border-[#30363b] px-4 py-3 text-white transition hover:border-[#c6f135]">⇄</button>
                  </div>
                </div>
              </article>

              <article data-product-id="s3p002" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#647b25]">

                <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
                  <span data-product-sale className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

                  <a data-product-link href="/product?id=s3p002" aria-label="View TRX Exercise Bands">
                    <img src="/img/TRX Exercise Bands (1).png" data-product-image alt="TRX Exercise Bands" className="h-full w-full object-contain" />
                  </a>

                  <button id="add-to-wishlist" data-product-action="wishlist" type="button" aria-label="Add to wishlist" disabled className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
                    <span aria-hidden="true" className="font-sans text-[18px] leading-none [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_currentColor] [button[aria-pressed=true]_&]:[-webkit-text-fill-color:#ef4444] [button[aria-pressed=true]_&]:[-webkit-text-stroke-color:#ef4444]"> &hearts;&#xfe0e; </span>
                  </button>
                </div>

                <div className="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">

                  <div data-product-brand className="text-[10px] font-semibold uppercase tracking-wider text-[#74808c]"></div>

                  <h3 className="text-base font-bold">
                    <a data-product-link data-product-name href="/product?id=s3p002" className="text-white hover:text-[#c6f135]">TRX Exercise Bands</a>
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
                    <button type="button" aria-label="Compare product" className="rounded-xl border border-[#30363b] px-4 py-3 text-white transition hover:border-[#c6f135]">⇄</button>
                  </div>
                </div>
              </article>

              <article data-product-id="s3p003" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#647b25]">

                <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
                  <span data-product-sale className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

                  <a data-product-link href="/product?id=s3p003" aria-label="View Gaiam Yoga Mat">
                    <img src="/img/Gaiam-Yoga-Mat (1).png" data-product-image alt="Gaiam Yoga Mat" className="h-full w-full object-contain" />
                  </a>

                  <button id="add-to-wishlist" data-product-action="wishlist" type="button" aria-label="Add to wishlist" disabled className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
                    <span aria-hidden="true" className="font-sans text-[18px] leading-none [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_currentColor] [button[aria-pressed=true]_&]:[-webkit-text-fill-color:#ef4444] [button[aria-pressed=true]_&]:[-webkit-text-stroke-color:#ef4444]"> &hearts;&#xfe0e; </span>
                  </button>
                </div>

                <div className="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">

                  <div data-product-brand className="text-[10px] font-semibold uppercase tracking-wider text-[#74808c]"></div>

                  <h3 className="text-base font-bold">
                    <a data-product-link data-product-name href="/product?id=s3p003" className="text-white hover:text-[#c6f135]">Gaiam Yoga Mat</a>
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
                    <button type="button" aria-label="Compare product" className="rounded-xl border border-[#30363b] px-4 py-3 text-white transition hover:border-[#c6f135]">⇄</button>
                  </div>
                </div>
              </article>

              <article data-product-id="s3p004" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#647b25]">

                <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
                  <span data-product-sale className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

                  <a data-product-link href="/product?id=s3p004" aria-label="View DEGOL Skipping Rope">
                    <img src="/img/DEGOL Skipping Rope (1).png" data-product-image alt="DEGOL Skipping Rope" className="h-full w-full object-contain" />
                  </a>

                  <button id="add-to-wishlist" data-product-action="wishlist" type="button" aria-label="Add to wishlist" disabled className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
                    <span aria-hidden="true" className="font-sans text-[18px] leading-none [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_currentColor] [button[aria-pressed=true]_&]:[-webkit-text-fill-color:#ef4444] [button[aria-pressed=true]_&]:[-webkit-text-stroke-color:#ef4444]"> &hearts;&#xfe0e; </span>
                  </button>
                </div>

                <div className="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">

                  <div data-product-brand className="text-[10px] font-semibold uppercase tracking-wider text-[#74808c]"></div>

                  <h3 className="text-base font-bold">
                    <a data-product-link data-product-name href="/product?id=s3p004" className="text-white hover:text-[#c6f135]">DEGOL Skipping Rope</a>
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
                    <button type="button" aria-label="Compare product" className="rounded-xl border border-[#30363b] px-4 py-3 text-white transition hover:border-[#c6f135]">⇄</button>
                  </div>
                </div>
              </article>
            </div>
          </section>
        </main>
    );
}
