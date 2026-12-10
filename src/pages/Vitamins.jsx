export function Vitamins() {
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

                {/* ال article هاد مكرر لكل منتج وبيحتوي على معلومات المنتج مثل الصورة، الاسم، السعر، والتقييم. */}
                {/* اعتمد اول article يا اسلام */}

                <article data-product-id="s0p001" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#647b25]">

                  <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">

                    <a data-product-link href="/product?id=s0p001" aria-label="View Daily Multivitamin">
                      <img data-product-image alt="Daily Multivitamin" className="h-full w-full object-contain" />
                    </a>

                    <button id="add-to-wishlist" data-product-action="wishlist" type="button" aria-label="Add to wishlist" disabled className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition hover:text-[#c6f135] cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
                      <span data-wishlist-heart aria-hidden="true" className="group-hover:hidden">♡</span>
                      <span data-wishlist-heart aria-hidden="true" className="hidden text-red-500 group-hover:inline">♥</span>
                    </button>

                  </div>

                  <div className="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">

                    <div data-product-brand className="text-[10px] font-semibold uppercase tracking-wider text-[#74808c]"></div>

                    <h3 className="text-base font-bold">
                      <a data-product-link data-product-name href="/product?id=s0p001" className="text-white hover:text-[#c6f135]"></a>
                    </h3>

                    <div data-product-rating-row className="flex items-center gap-2 text-sm">
                      <span data-product-stars className="text-amber-400">&starf;&starf;&starf;&starf;&starf;</span>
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

                      <button type="button" aria-label="Compare product"
                        className="rounded-xl border border-[#30363b] px-4 py-3 text-white transition hover:border-[#c6f135]">&rlarr;</button>
                    </div>

                  </div>

                </article>

              </div>
            </section>


            </main>
    );
}
