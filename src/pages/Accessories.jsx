export function Accessories() {
    return (
        <main className="mx-auto flex w-full max-w-[1250px] flex-col gap-14 px-4 py-10 md:px-5 font-[Inter]" id="app">

          <section>

            <p>STORE</p>

            <h1>Accessories</h1>

            <p>Browse the Accessories collection.</p>
          </section>

          <section>

            <form>

              <input type="search" name="search" placeholder="Search products or brands" />

              <select name="category">

                <option>Accessories</option>
                <option>Supplements</option>
                <option>Sportswear</option>
                <option>Equipment</option>
              </select>

              <select name="brand">

                <option>All brands</option>
                <option>SUPPZONE</option>
                <option>NIKE</option>
                <option>EVERLAST</option>
                <option>HYDRO FLASK</option>
              </select>

              <select name="sort">

                <option>Featured order</option>
                <option>Price: low to high</option>
                <option>Price: high to low</option>
                <option>Highest rated</option>
              </select>
            </form>
          </section>

          <section>

            <p>
              Showing a curated demo catalog
              <span>4 products</span>
            </p>
          </section>

          <section>

            <h2>Products</h2>

             <article data-product-id="s4p001" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#647b25]">

            <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
              <span data-product-sale className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

              <a data-product-link href="/product?id=s4p001" aria-label="View">
                <img data-product-image alt="" className="h-full w-full object-contain"/>
              </a>

              <button id="add-to-wishlist" data-product-action="wishlist" type="button" aria-label="Add to wishlist" disabled className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
                <span aria-hidden="true" className="font-sans text-[18px] leading-none [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_currentColor] [button[aria-pressed=true]_&]:[-webkit-text-fill-color:#ef4444] [button[aria-pressed=true]_&]:[-webkit-text-stroke-color:#ef4444]"> &hearts;&#xfe0e; </span>
              </button>

            </div>

            <div className="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">

              <div data-product-brand className="text-[10px] font-semibold uppercase tracking-wider text-[#74808c]"></div>

                <h3 className="text-base font-bold">
                  <a data-product-link data-product-name href="/product?id=s4p001" className="text-white hover:text-[#c6f135]"></a>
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

            <article data-product-id="s4p001" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#647b25]">

            <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
              <span data-product-sale className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

              <a data-product-link href="/product?id=s4p001" aria-label="View">
                <img data-product-image alt="" className="h-full w-full object-contain"/>
              </a>

              <button id="add-to-wishlist" data-product-action="wishlist" type="button" aria-label="Add to wishlist" disabled className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
                <span aria-hidden="true" className="font-sans text-[18px] leading-none [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_currentColor] [button[aria-pressed=true]_&]:[-webkit-text-fill-color:#ef4444] [button[aria-pressed=true]_&]:[-webkit-text-stroke-color:#ef4444]"> &hearts;&#xfe0e; </span>
              </button>

              <article data-product-id="s4p001" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">

<<<<<<< HEAD
              <article data-product-id="s4p001" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">

=======
>>>>>>> 805525bae68e3ebc8b45574750680fd7ec08a9f8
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
            </div>

            <div className="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">

              <div data-product-brand className="text-[10px] font-semibold uppercase tracking-wider text-[#74808c]"></div>

                <h3 className="text-base font-bold">
                  <a data-product-link data-product-name href="/product?id=s4p001" className="text-white hover:text-[#c6f135]"></a>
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

           <article data-product-id="s4p001" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#647b25]">

            <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
              <span data-product-sale className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

              <a data-product-link href="/product?id=s4p001" aria-label="View">
                <img data-product-image alt="" className="h-full w-full object-contain"/>
              </a>

              <button id="add-to-wishlist" data-product-action="wishlist" type="button" aria-label="Add to wishlist" disabled className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
                <span aria-hidden="true" className="font-sans text-[18px] leading-none [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_currentColor] [button[aria-pressed=true]_&]:[-webkit-text-fill-color:#ef4444] [button[aria-pressed=true]_&]:[-webkit-text-stroke-color:#ef4444]"> &hearts;&#xfe0e; </span>
              </button>

            </div>

            <div className="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">

              <div data-product-brand className="text-[10px] font-semibold uppercase tracking-wider text-[#74808c]"></div>

                <h3 className="text-base font-bold">
                  <a data-product-link data-product-name href="/product?id=s4p001" className="text-white hover:text-[#c6f135]"></a>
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
          </section>
        </main>
    );
}