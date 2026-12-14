export function SportWear() {
    return (
        <main className="mx-auto flex w-full max-w-[1250px] flex-col gap-14 px-4 py-10 md:px-5 font-[Inter]">

          <div className="eyebrow">STORE</div>

          <h1 className="page-title">Sportswear</h1>

          <p className="muted">Browse the Sportswear collection.</p>

          <div className="toolbar shop-toolbar">

            <input type="search" id="search" placeholder="Search products or brands" aria-label="Search products or brands" />

            <select id="category" aria-label="Filter by category" defaultValue="Sportswear">

              <option value="">All categories</option>
              <option value="Vitamins">Vitamins</option>
              <option value="Supplements">Supplements</option>
              <option value="Sportswear">Sportswear</option>
              <option value="Equipment">Equipment</option>
              <option value="Accessories">Accessories</option>
            </select>

            <select id="brand" aria-label="Filter by brand">

              <option value="">All brands</option>
              <option>UNDER ARMOUR</option>
              <option>ADIDAS</option>
              <option>MOTIONLAB</option>
            </select>

            <select id="sort" aria-label="Sort products">

              <option value="">Featured order</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
              <option value="name">Name A-Z</option>
            </select>
          </div>

          <div className="shop-intro-strip">

            <span>Showing a curated demo catalog</span>

            <span>3 products</span>
          </div>

          <section id="products-card" className="space-y-5">

            <div className="flex items-end justify-between gap-4">
              <div>
                <div className="clarification mb-2 text-xs font-extrabold tracking-[0.18em] text-[#c6f135]">POPULAR PICKS</div>
                <h2 className="clarificationtext-2xl font-semibold md:text-3xl">Best sellers</h2>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

<<<<<<< HEAD
              <article data-product-id="s1p001" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#647b25]">
=======
              <article data-product-id="s2p001" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">
>>>>>>> 17f742c39962f962aadabda24b3766cf5dd06b32

                <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
                  <span data-product-sale hidden className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

<<<<<<< HEAD
                  <a data-product-link href="/product?id=s1p001" aria-label="View">
                    <img data-product-image alt="" className="h-full w-full object-contain" />
=======
                  <a data-product-link href="/product?id=s2p001" aria-label="View Training T-Shirt">
                    <img data-product-image src="/img/Training T-Shirt.jpg" alt="Training T-Shirt" className="h-full w-full object-contain" />
>>>>>>> 17f742c39962f962aadabda24b3766cf5dd06b32
                  </a>

                  <button data-product-action="wishlist" type="button" aria-label="Add to wishlist" disabled className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
                    <span aria-hidden="true" className="font-sans text-[18px] leading-none [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_currentColor] [button[aria-pressed=true]_&]:[-webkit-text-fill-color:#ef4444] [button[aria-pressed=true]_&]:[-webkit-text-stroke-color:#ef4444]"> &hearts;&#xfe0e; </span>
                  </button>
                </div>

                <div className="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">

                  <div data-product-brand className="text-[10px] font-semibold uppercase tracking-wider text-[#74808c]"></div>

                  <h3 className="text-base font-bold">
<<<<<<< HEAD
                    <a data-product-link data-product-name href="/product?id=s1p001" className="text-white hover:text-[#c6f135]"></a>
=======
                    <a data-product-link data-product-name href="/product?id=s2p001" className="text-white hover:text-[#c6f135]">Training T-Shirt</a>
>>>>>>> 17f742c39962f962aadabda24b3766cf5dd06b32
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

<<<<<<< HEAD
              <article data-product-id="s2p002" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#647b25]">
=======
              <article data-product-id="s2p002" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">
>>>>>>> 17f742c39962f962aadabda24b3766cf5dd06b32

                <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">

                  <span data-product-sale hidden className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

                  <a data-product-link href="/product?id=s2p002" aria-label="View product">
                    <img data-product-image alt="" className="h-full w-full object-contain" />
                  </a>

                  <button data-product-action="wishlist" type="button" aria-label="Add to wishlist" disabled className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
                    <span aria-hidden="true" className="font-sans text-[18px] leading-none [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_currentColor] [button[aria-pressed=true]_&]:[-webkit-text-fill-color:#ef4444] [button[aria-pressed=true]_&]:[-webkit-text-stroke-color:#ef4444]"> &hearts;&#xfe0e; </span>
                  </button>
                </div>

                <div className="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">

                  <div data-product-brand className="text-[10px] font-semibold uppercase tracking-wider text-[#74808c]"></div>

                  <h3 className="text-base font-bold">
                    <a data-product-link data-product-name href="/product?id=s2p002" className="text-white hover:text-[#c6f135]"></a>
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

<<<<<<< HEAD
              <article data-product-id="s2p003" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#647b25]">
=======
              <article data-product-id="s2p003" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">
>>>>>>> 17f742c39962f962aadabda24b3766cf5dd06b32

                <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">

                  <span data-product-sale hidden className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

                  <a data-product-link href="/product?id=s2p003" aria-label="View product">
                    <img data-product-image alt="" className="h-full w-full object-contain" />
                  </a>

                  <button data-product-action="wishlist" type="button" aria-label="Add to wishlist" disabled className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
                    <span aria-hidden="true" className="font-sans text-[18px] leading-none [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_currentColor] [button[aria-pressed=true]_&]:[-webkit-text-fill-color:#ef4444] [button[aria-pressed=true]_&]:[-webkit-text-stroke-color:#ef4444]"> &hearts;&#xfe0e; </span>
                  </button>
                </div>

                <div className="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">

                  <div data-product-brand className="text-[10px] font-semibold uppercase tracking-wider text-[#74808c]"></div>

                  <h3 className="text-base font-bold">
                    <a data-product-link data-product-name href="/product?id=s2p003" className="text-white hover:text-[#c6f135]"></a>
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

<<<<<<< HEAD
              <article data-product-id="s2p004" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#647b25]">
=======
              <article data-product-id="s2p004" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">
>>>>>>> 17f742c39962f962aadabda24b3766cf5dd06b32

                <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">

                  <span data-product-sale hidden className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

                  <a data-product-link href="/product?id=s2p004" aria-label="View product">
                    <img data-product-image alt="" className="h-full w-full object-contain" />
                  </a>

                  <button data-product-action="wishlist" type="button" aria-label="Add to wishlist" disabled className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
                    <span aria-hidden="true" className="font-sans text-[18px] leading-none [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_currentColor] [button[aria-pressed=true]_&]:[-webkit-text-fill-color:#ef4444] [button[aria-pressed=true]_&]:[-webkit-text-stroke-color:#ef4444]"> &hearts;&#xfe0e; </span>
                  </button>
                </div>

                <div className="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">

                  <div data-product-brand className="text-[10px] font-semibold uppercase tracking-wider text-[#74808c]"></div>

                  <h3 className="text-base font-bold">
                    <a data-product-link data-product-name href="/product?id=s2p004" className="text-white hover:text-[#c6f135]"></a>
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