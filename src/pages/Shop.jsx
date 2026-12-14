import { CatalogFilterBox } from "../components/CatalogFilterBox.jsx";
export function Shop() {
    return (
        <main className="mx-auto flex w-full max-w-[1250px] flex-col gap-14 px-4 py-10 md:px-5 font-[Inter]">

          <nav aria-label="Breadcrumb" class="mb-5 flex flex-wrap items-center gap-2 text-sm text-[#74808c]">
            <a href="/" class="hover:text-[#c6f135]">Home</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Shop</span>
          </nav>

          <section aria-labelledby="catalog-products-heading">
            <form id="catalog-controls" role="search" className="grid items-end gap-4 rounded-2xl border border-[#30363b] bg-[#1c2024] p-4 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr]">

              <label htmlFor="catalog-search" className="grid gap-1.5 text-sm font-semibold sm:col-span-2 lg:col-span-1"> Search products
                <input id="catalog-search" type="search" placeholder="Product or brand" className="min-h-[44px] min-w-0 rounded-lg border border-[#30363b] bg-[#f8fafc] px-3 py-2 font-medium text-[#101214] placeholder:text-[#74808c]" />
              </label>

              <label htmlFor="catalog-brand" className="grid gap-1.5 text-sm font-semibold">
                Brand
                <select id="catalog-brand" className="min-h-[44px] min-w-0 rounded-lg border border-[#30363b] bg-[#15191d] px-3 py-2 font-medium text-white">
                  <option className="bg-[#15191d] text-white" value="">All brands</option>
                  <option className="bg-[#15191d] text-white" value="NutriCore">NutriCore</option>
                  <option className="bg-[#15191d] text-white" value="WellSpring">WellSpring</option>
                  <option className="bg-[#15191d] text-white" value="VitaBalance">VitaBalance</option>
                  <option className="bg-[#15191d] text-white" value="DailyWell">DailyWell</option>
                  <option className="bg-[#15191d] text-white" value="Optimum Nutrition">Optimum Nutrition</option>
                  <option className="bg-[#15191d] text-white" value="Kaged">Kaged</option>
                  <option className="bg-[#15191d] text-white" value="NordicTrack">NordicTrack</option>
                  <option className="bg-[#15191d] text-white" value="TRX">TRX</option>
                  <option className="bg-[#15191d] text-white" value="Gaiam">Gaiam</option>
                  <option className="bg-[#15191d] text-white" value="DEGOL">DEGOL</option>
                </select>
              </label>

              <label htmlFor="catalog-sort" className="grid gap-1.5 text-sm font-semibold">
                Sort by
                <select id="catalog-sort" className="min-h-[44px] min-w-0 rounded-lg border border-[#30363b] bg-[#15191d] px-3 py-2 font-medium text-white">
                  <option className="bg-[#15191d] text-white" value="recommended">Recommended</option>
                  <option className="bg-[#15191d] text-white" value="price-low">Price: low to high</option>
                  <option className="bg-[#15191d] text-white" value="price-high">Price: high to low</option>
                  <option className="bg-[#15191d] text-white" value="name">Name: A to Z</option>
                  <option className="bg-[#15191d] text-white" value="rating">Highest rated</option>
                </select>
              </label>
            </form>

            <div className="mb-4 mt-7 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 id="catalog-products-heading" className="text-2xl font-bold">Shop Products</h2>
                <p id="catalog-count" role="status" className="mt-1 text-sm text-[#74808c]">20 products</p>
              </div>

              <button id="catalog-clear" type="button"  className="min-h-[40px] rounded-lg border border-[#30363b] px-3 py-2 text-sm font-semibold hover:border-[#c6f135]">Clear filters</button>
            </div>
          </section>

          <section id="products-card" className="space-y-5">

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"></div>

<<<<<<< HEAD
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

              <article data-product-id="s0p001" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#647b25]">
=======
              <article data-product-id="s0p001" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">
>>>>>>> 17f742c39962f962aadabda24b3766cf5dd06b32

                <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
                  <span data-product-sale hidden className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

                  <a data-product-link href="/product?id=s0p001" aria-label="View Daily Multivitamin">
                    <img data-product-image src="/img/Daily-Multivitamin-(1).png" alt="Daily Multivitamin" className="h-full w-full object-contain" />
                  </a>

                  <button data-product-action="wishlist" type="button" aria-label="Add to wishlist" disabled className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
                    <span aria-hidden="true" className="font-sans text-[18px] leading-none [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_currentColor] [button[aria-pressed=true]_&]:[-webkit-text-fill-color:#ef4444] [button[aria-pressed=true]_&]:[-webkit-text-stroke-color:#ef4444]"> &hearts;&#xfe0e; </span>
                  </button>
                </div>

                <div className="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">

                  <div data-product-brand className="text-[10px] font-semibold uppercase tracking-wider text-[#74808c]"></div>

                  <h3 className="text-base font-bold">
                    <a data-product-link data-product-name href="/product?id=s0p001" className="text-white hover:text-[#c6f135]">Daily Multivitamin</a>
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
              <article data-product-id="s0p002" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#647b25]">
=======
              <article data-product-id="s0p002" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">
>>>>>>> 17f742c39962f962aadabda24b3766cf5dd06b32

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

<<<<<<< HEAD
              <article data-product-id="s0p003" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#647b25]">
=======
              <article data-product-id="s0p003" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">
>>>>>>> 17f742c39962f962aadabda24b3766cf5dd06b32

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

<<<<<<< HEAD
              <article data-product-id="s0p004" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#647b25]">
=======
              <article data-product-id="s0p004" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">
>>>>>>> 17f742c39962f962aadabda24b3766cf5dd06b32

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

<<<<<<< HEAD
              <article data-product-id="s1p001" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#647b25]">
=======
              <article data-product-id="s1p001" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">
>>>>>>> 17f742c39962f962aadabda24b3766cf5dd06b32

                <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
                  <span data-product-sale className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

                  <a data-product-link href="/product?id=s1p001" aria-label="View Whey Protein 2kg">
                    <img data-product-image src="/img/eOYwo0EkRt8Sf2lTZOIHVBaz6pwUgp9sXR6pvrFa-cutout.png" alt="Whey Protein 2kg" className="h-full w-full object-contain" />
                  </a>

                  <button data-product-action="wishlist" type="button" aria-label="Add to wishlist" disabled className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
                    <span aria-hidden="true" className="font-sans text-[18px] leading-none [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_currentColor] [button[aria-pressed=true]_&]:[-webkit-text-fill-color:#ef4444] [button[aria-pressed=true]_&]:[-webkit-text-stroke-color:#ef4444]"> &hearts;&#xfe0e; </span>
                  </button>
                </div>

                <div className="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">

                  <div data-product-brand className="text-[10px] font-semibold uppercase tracking-wider text-[#74808c]"></div>

                  <h3 className="text-base font-bold">
                    <a data-product-link data-product-name href="/product?id=s1p001" className="text-white hover:text-[#c6f135]">Whey Protein 2kg</a>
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
              <article data-product-id="s1p002" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#647b25]">
=======
              <article data-product-id="s1p002" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">
>>>>>>> 17f742c39962f962aadabda24b3766cf5dd06b32

                <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
                  <span data-product-sale hidden className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

                  <a data-product-link href="/product?id=s1p002" aria-label="View Creatine Monohydrate">
                    <img data-product-image src="/img/on creatine.png" alt="Creatine Monohydrate" className="h-full w-full object-contain" />
                  </a>

                  <button data-product-action="wishlist" type="button" aria-label="Add to wishlist" disabled className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
                    <span aria-hidden="true" className="font-sans text-[18px] leading-none [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_currentColor] [button[aria-pressed=true]_&]:[-webkit-text-fill-color:#ef4444] [button[aria-pressed=true]_&]:[-webkit-text-stroke-color:#ef4444]"> &hearts;&#xfe0e; </span>
                  </button>
                </div>

                <div className="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">

                  <div data-product-brand className="text-[10px] font-semibold uppercase tracking-wider text-[#74808c]"></div>

                  <h3 className="text-base font-bold">
                    <a data-product-link data-product-name href="/product?id=s1p002" className="text-white hover:text-[#c6f135]">Creatine Monohydrate</a>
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
              <article data-product-id="s1p003" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#647b25]">
=======
              <article data-product-id="s1p003" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">
>>>>>>> 17f742c39962f962aadabda24b3766cf5dd06b32

                <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
                  <span data-product-sale hidden className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

                  <a data-product-link href="/product?id=s1p003" aria-label="View BCAA Powder">
                    <img data-product-image src="/img/Optimum-Nutrition-BCAA-Powder (1).png" alt="BCAA Powder" className="h-full w-full object-contain" />
                  </a>

                  <button data-product-action="wishlist" type="button" aria-label="Add to wishlist" disabled className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
                    <span aria-hidden="true" className="font-sans text-[18px] leading-none [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_currentColor] [button[aria-pressed=true]_&]:[-webkit-text-fill-color:#ef4444] [button[aria-pressed=true]_&]:[-webkit-text-stroke-color:#ef4444]"> &hearts;&#xfe0e; </span>
                  </button>
                </div>

                <div className="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">

                  <div data-product-brand className="text-[10px] font-semibold uppercase tracking-wider text-[#74808c]"></div>

                  <h3 className="text-base font-bold">
                    <a data-product-link data-product-name href="/product?id=s1p003" className="text-white hover:text-[#c6f135]">BCAA Powder</a>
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
              <article data-product-id="s1p004" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#647b25]">
=======
              <article data-product-id="s1p004" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">
>>>>>>> 17f742c39962f962aadabda24b3766cf5dd06b32

                <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
                  <span data-product-sale hidden className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

                  <a data-product-link href="/product?id=s1p004" aria-label="View Pre-Workout">
                    <img data-product-image src="/img/Kaged-PRE-WORKOUT (1).png" alt="Pre-Workout" className="h-full w-full object-contain" />
                  </a>

                  <button data-product-action="wishlist" type="button" aria-label="Add to wishlist" disabled className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
                    <span aria-hidden="true" className="font-sans text-[18px] leading-none [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_currentColor] [button[aria-pressed=true]_&]:[-webkit-text-fill-color:#ef4444] [button[aria-pressed=true]_&]:[-webkit-text-stroke-color:#ef4444]"> &hearts;&#xfe0e; </span>
                  </button>
                </div>

                <div className="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">

                  <div data-product-brand className="text-[10px] font-semibold uppercase tracking-wider text-[#74808c]"></div>

                  <h3 className="text-base font-bold">
                    <a data-product-link data-product-name href="/product?id=s1p004" className="text-white hover:text-[#c6f135]">Pre-Workout</a>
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
              <article data-product-id="s3p001" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#647b25]">
=======
              <article data-product-id="s3p001" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">
>>>>>>> 17f742c39962f962aadabda24b3766cf5dd06b32

                <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
                  <span data-product-sale hidden className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

                  <a data-product-link href="/product?id=s3p001" aria-label="View Weight Adjustable Dumbbells">
                    <img data-product-image src="/img/NordicTrack Adjustable Dumbbells (1).png" alt="Weight Adjustable Dumbbells" className="h-full w-full object-contain" />
                  </a>

                  <button data-product-action="wishlist" type="button" aria-label="Add to wishlist" disabled className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
                    <span aria-hidden="true" className="font-sans text-[18px] leading-none [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_currentColor] [button[aria-pressed=true]_&]:[-webkit-text-fill-color:#ef4444] [button[aria-pressed=true]_&]:[-webkit-text-stroke-color:#ef4444]"> &hearts;&#xfe0e; </span>
                  </button>
                </div>

                <div className="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">

                  <div data-product-brand className="text-[10px] font-semibold uppercase tracking-wider text-[#74808c]"></div>

                  <h3 className="text-base font-bold">
                    <a data-product-link data-product-name href="/product?id=s3p001" className="text-white hover:text-[#c6f135]">Weight Adjustable Dumbbells</a>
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
              <article data-product-id="s3p002" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#647b25]">
=======
              <article data-product-id="s3p002" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">
>>>>>>> 17f742c39962f962aadabda24b3766cf5dd06b32

                <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
                  <span data-product-sale hidden className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

                  <a data-product-link href="/product?id=s3p002" aria-label="View TRX Exercise Bands">
                    <img data-product-image src="/img/TRX Exercise Bands (1).png" alt="TRX Exercise Bands" className="h-full w-full object-contain" />
                  </a>

                  <button data-product-action="wishlist" type="button" aria-label="Add to wishlist" disabled className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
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
                    <button type="button" data-product-action="compare" aria-label="Compare product" className="rounded-xl border border-[#30363b] px-4 py-3 text-white transition hover:border-[#c6f135]">⇄</button>
                  </div>
                </div>
              </article>

<<<<<<< HEAD
              <article data-product-id="s3p003" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#647b25]">
=======
              <article data-product-id="s3p003" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">
>>>>>>> 17f742c39962f962aadabda24b3766cf5dd06b32

                <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
                  <span data-product-sale hidden className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

                  <a data-product-link href="/product?id=s3p003" aria-label="View Gaiam Yoga Mat">
                    <img data-product-image src="/img/Gaiam-Yoga-Mat (1).png" alt="Gaiam Yoga Mat" className="h-full w-full object-contain" />
                  </a>

                  <button data-product-action="wishlist" type="button" aria-label="Add to wishlist" disabled className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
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
                    <button type="button" data-product-action="compare" aria-label="Compare product" className="rounded-xl border border-[#30363b] px-4 py-3 text-white transition hover:border-[#c6f135]">⇄</button>
                  </div>
                </div>
              </article>

<<<<<<< HEAD
              <article data-product-id="s3p004" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#647b25]">
=======
              <article data-product-id="s3p004" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">
>>>>>>> 17f742c39962f962aadabda24b3766cf5dd06b32

                <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
                  <span data-product-sale hidden className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

                  <a data-product-link href="/product?id=s3p004" aria-label="View DEGOL Skipping Rope">
                    <img data-product-image src="/img/DEGOL Skipping Rope (1).png" alt="DEGOL Skipping Rope" className="h-full w-full object-contain" />
                  </a>

                  <button data-product-action="wishlist" type="button" aria-label="Add to wishlist" disabled className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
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
                    <button type="button" data-product-action="compare" aria-label="Compare product" className="rounded-xl border border-[#30363b] px-4 py-3 text-white transition hover:border-[#c6f135]">⇄</button>
                  </div>
                </div>
              </article>

<<<<<<< HEAD
              <article data-product-id="s2p001" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#647b25]">
=======
              <article data-product-id="s2p001" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">
>>>>>>> 17f742c39962f962aadabda24b3766cf5dd06b32

                <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
                  <span data-product-sale hidden className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

                  <a data-product-link href="/product?id=s2p001" aria-label="View Training T-Shirt">
                    <img data-product-image src="/img/Training T-Shirt.jpg" alt="Training T-Shirt" className="h-full w-full object-contain" />
                  </a>

                  <button data-product-action="wishlist" type="button" aria-label="Add to wishlist" disabled className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
                    <span aria-hidden="true" className="font-sans text-[18px] leading-none [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_currentColor] [button[aria-pressed=true]_&]:[-webkit-text-fill-color:#ef4444] [button[aria-pressed=true]_&]:[-webkit-text-stroke-color:#ef4444]"> &hearts;&#xfe0e; </span>
                  </button>
                </div>

                <div className="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">

                  <div data-product-brand className="text-[10px] font-semibold uppercase tracking-wider text-[#74808c]"></div>

                  <h3 className="text-base font-bold">
                    <a data-product-link data-product-name href="/product?id=s2p001" className="text-white hover:text-[#c6f135]">Training T-Shirt</a>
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