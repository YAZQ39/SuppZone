import { useState } from "react";
import { saveNewsletterSubscription } from "../services/services_storage.js";

export function Home() {
    const [newsletterStatus, setNewsletterStatus] = useState("");

    function subscribeToNewsletter(event) {
        event.preventDefault();
        const form = event.currentTarget;

        try {
            const saved = saveNewsletterSubscription(form.elements.email.value);

            if (!saved) {
                setNewsletterStatus("This email is already subscribed on this device.");
                return;
            }

            form.reset();
            setNewsletterStatus("Thanks! Your signup was saved on this device.");
        } catch {
            setNewsletterStatus("Could not save your signup. Please try again.");
        }
    }

    return (
    <main className="mx-auto flex w-full max-w-[1250px] flex-col gap-14 px-4 py-10 md:px-5 font-[Inter]">

      <section className="home grid items-center gap-8 rounded-3xl border border-[#30363b] bg-gradient-to-br from-[#1c2024] to-[#15191d] p-6 shadow-xl md:grid-cols-[0.9fr_1.1fr] md:gap-10 md:p-10">

        <div className="space-y-5 md:space-y-7">
          <div className="welcome text-[12px] font-extrabold tracking-[0.2em] text-[#c6f135]">WELCOME TO SUPPZONE</div>
          <h1 className="text-4xl font-bold leading-[1.05] tracking-tight md:text-[72px]">Everything  <span className="clarification text-[#c6f135]">for your active life</span></h1>
          <p className="max-w-xl text-base leading-7 text-[#a0a5ac] md:text-lg">
            Browse a better-organized catalog with separate collections for vitamins,
            sports nutrition, clothing and fitness essentials.
          </p>

          <div className="mt-7 flex flex-wrap gap-4">
            <a href="/shop" className="rounded-xl bg-[#c6f135] px-5 py-3 font-bold text-[#101214] no-underline transition hover:bg-lime-300">Shop Now</a>
            <a href="#categories" className="rounded-xl bg-[#30363b] px-5 py-3 font-bold text-white no-underline transition hover:bg-[#4a5055]">Explore Categories</a>
          </div>
        </div>

        <div className="home-image relative h-[280px] min-h-[280px] overflow-hidden rounded-2xl bg-[#101214] md:h-[400px] md:min-h-[400px]">
          <img alt="Modern fitness training space" src="img\gym-equipment.jpg" className="h-full min-h-[280px] w-full object-cover md:min-h-[400px]" />
          <span className="absolute bottom-5 left-5 text-xs font-extrabold tracking-[0.18em] text-white">MOVE WITH PURPOSE</span>
        </div>
      </section>

      <section id="categories" className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="clarification mb-2 text-xs font-extrabold tracking-[0.18em] text-[#c6f135]">BROWSE COLLECTIONS</div>
            <h2 className="mb-2 font-sans text-3xl font-black tracking-tight">Explore by category</h2>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          <a href="/shop/vitamins" className="group relative flex min-h-[345px] overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] text-white no-underline transition hover:-translate-y-1 hover:border-[#c6f135]">
            <img alt="Vitamins" src="img\exec-f3d774c9-c089-48e7-82f9-b57804fa4791.png" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"/>
            <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/5"></span>
            <span className="relative z-10 mt-auto flex flex-col items-start gap-2 p-5">
              <small className="text-[10px] font-extrabold tracking-[0.18em] text-[#c6f135]">WELLNESS</small>
              <strong className="text-2xl font-bold">Vitamins</strong>
              <span className="text-sm text-white/80">A separate, easy-to-browse collection</span>
              <b className="mt-2 text-sm font-bold text-[#c6f135]">Explore collection ➚</b>
            </span>
          </a>

          <a href="/shop/supplements" className="group relative flex min-h-[345px] overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] text-white no-underline transition hover:-translate-y-1 hover:border-[#c6f135]">
            <img alt="Supplements" src="img\Cinematic Fitness Supplement Still Life-1.png" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"/>
            <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/5"></span>
            <span className="relative z-10 mt-auto flex flex-col items-start gap-2 p-5">
              <small className="text-[10px] font-extrabold tracking-[0.18em] text-[#c6f135]">SPORTS NUTRITION</small>
              <strong className="text-2xl font-bold">Supplements</strong>
              <span className="text-sm text-white/80">Sports nutrition product examples</span>
              <b className="mt-2 text-sm font-bold text-[#c6f135]">Explore collection ➚</b>
            </span>
          </a>

          <a href="/shop/sport-wear" className="group relative flex min-h-[345px] overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] text-white no-underline transition hover:-translate-y-1 hover:border-[#c6f135]">
            <img alt="Sportswear" src="img\exec-4d918a82-f56c-4714-927a-4da2d67db85f.png" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"/>
            <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/5"></span>
            <span className="relative z-10 mt-auto flex flex-col items-start gap-2 p-5">
              <small className="text-[10px] font-extrabold tracking-[0.18em] text-[#c6f135]">APPAREL</small>
              <strong className="text-2xl font-bold" >Sportswear</strong>
              <span className="text-sm text-white/80">Training clothes and everyday activewear</span>
              <b className="mt-2 text-sm font-bold text-[#c6f135]">Explore collection ➚</b>
            </span>
          </a>

          <a href="/shop/equipment" className="group relative flex min-h-[345px] overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] text-white no-underline transition hover:-translate-y-1 hover:border-[#c6f135]">
            <img alt="Equipment" src="img\dumbbell-training.jpg" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"/>
            <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/5"></span>
            <span className="relative z-10 mt-auto flex flex-col items-start gap-2 p-5">
              <small className="text-[10px] font-extrabold tracking-[0.18em] text-[#c6f135]">TRAINING GEAR</small>
              <strong className="text-2xl font-bold">Equipment</strong>
              <span className="text-sm text-white/80">Training and gym gear</span>
              <b className="mt-2 text-sm font-bold text-[#c6f135]">Explore collection ➚</b>
            </span>
          </a>

          <a href="/shop/accessories" className="group relative flex min-h-[345px] overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] text-white no-underline transition hover:-translate-y-1 hover:border-[#c6f135]">
            <img alt="Accessories" src="img\sport accessories.jpg" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"/>
            <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/5"></span>
            <span className="relative z-10 mt-auto flex flex-col items-start gap-2 p-5">
              <small className="text-[10px] font-extrabold tracking-[0.18em] text-[#c6f135]">ACCESSORIES</small>
              <strong className="text-2xl font-bold">Accessories</strong>
              <span className="text-sm text-white/80">Bottles, bags and daily essentials</span>
              <b className="mt-2 text-sm font-bold text-[#c6f135]">Explore collection ➚</b>
            </span>
          </a>

        </div>
      </section>

      {/* Best Sellers */}

      <section id="products-card" className="space-y-5">

        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="clarification mb-2 text-xs font-extrabold tracking-[0.18em] text-[#c6f135]">POPULAR PICKS</div>
            <h2 className="mb-2 font-sans text-3xl font-black tracking-tight">Best sellers</h2>
          </div>
          <a href="/shop" className="view-all rounded-xl border border-[#30363b] px-4 py-2 text-sm font-semibold text-white no-underline transition hover:border-[#c6f135]">View all</a>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <article data-product-id="s1p001" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">

            <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
              <span data-product-sale className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

              <a data-product-link href="/product?id=s1p001" aria-label="">
                <img data-product-image alt="" className="h-full w-full object-contain" />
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

          <article data-product-id="s1p002" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">

            <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">

              <span data-product-sale hidden className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

              <a data-product-link href="/product?id=s1p002" aria-label="">
                <img data-product-image alt="" className="h-full w-full object-contain" />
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

          <article data-product-id="s3p001" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">

            <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">

              <span data-product-sale hidden className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

              <a data-product-link href="/product?id=s3p001" aria-label="">
                <img data-product-image alt="" className="h-full w-full object-contain" />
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

          <article data-product-id="s4p001" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">

            <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">

              <span data-product-sale hidden className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

              <a data-product-link href="/product?id=s4p001" aria-label="">
                <img data-product-image alt="" className="h-full w-full object-contain" />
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

        </div>
      </section>

        {/* Hand Picked */}

      <section id="products-card" className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="clarification mb-2 text-xs font-extrabold tracking-[0.18em] text-[#c6f135]">HAND PICKED</div>
            <h2 className="mb-2 font-sans text-3xl font-black tracking-tight">Featured products</h2>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <article data-product-id="s1p001" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">

            <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
              <span data-product-sale className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

              <a data-product-link href="/product?id=s1p001" aria-label="">
                <img data-product-image alt="" className="h-full w-full object-contain" />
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

          <article data-product-id="s1p002" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">

            <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">

              <span data-product-sale hidden className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

              <a data-product-link href="/product?id=s1p002" aria-label="">
                <img data-product-image alt="" className="h-full w-full object-contain" />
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

          <article data-product-id="s1p003" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">

            <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">

              <span data-product-sale hidden className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

              <a data-product-link href="/product?id=s1p003" aria-label="">
                <img data-product-image alt="" className="h-full w-full object-contain" />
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

          <article data-product-id="s2p001" className="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#c6f135]">

            <div className="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">

              <span data-product-sale hidden className="absolute left-3 top-3 rounded-full bg-[#c6f135] px-3 py-1 text-[10px] font-extrabold text-[#101214]">SALE</span>

              <a data-product-link href="/product?id=s2p001" aria-label="">
                <img data-product-image alt="" className="h-full w-full object-contain" />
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

        </div>
      </section>

    <section id="home-newsletter" className="rounded-2xl border border-[#30363b] bg-[#1c2024] p-6 md:p-8">
        <h2 className="text-xl font-semibold">Join the SuppZone newsletter</h2>
        <p className="mt-2 text-sm text-[#a0a5ac]">Save your newsletter signup on this device.</p>

        <form onSubmit={subscribeToNewsletter} className="mt-6 grid gap-3 sm:grid-cols-2">
          <label htmlFor="newsletter-email" className="sr-only">Your email address</label>
          <input id="newsletter-email" name="email" placeholder="Your email address" type="email" autoComplete="email" required pattern="[^@\s]+@[^@\s]+\.[^@\s]+" title="Enter an email address like name@example.com" onChange={() => setNewsletterStatus("")} className="min-w-0 rounded-xl border border-[#30363b] bg-[#15191d] px-4 py-3 text-white outline-none placeholder:text-[#a0a5ac] focus:border-[#c6f135]" />
          <button type="submit" className="rounded-xl bg-[#c6f135] px-5 py-3 font-bold text-[#101214] transition hover:bg-lime-300">Subscribe</button>
        </form>

        <p id="newsletter-status" role="status" className="mt-3 text-sm text-[#a0a5ac] empty:mt-0">{newsletterStatus}</p>
      </section>

  </main>
    );
}

let shopToastTimer;
let shopToastHideTimer;

export function showShopToast(message, action, gmailLink = "") {
    const shopToast = document.getElementById("shop-toast");
    const shopToastMessage = document.getElementById("shop-toast-message");
    const shopToastCart = document.getElementById("shop-toast-cart");
    const shopToastWishlist = document.getElementById("shop-toast-wishlist");
    const shopToastGmail = document.getElementById("shop-toast-gmail");
    if (!shopToast) return;

    window.clearTimeout(shopToastTimer);
    window.clearTimeout(shopToastHideTimer);

    shopToast.dataset.kind = action || "wishlist";
    shopToastMessage.textContent = message;
    shopToastCart.hidden = action !== "cart";
    shopToastWishlist.hidden = action !== "wishlist";
    shopToastGmail.hidden = !gmailLink;

    if (gmailLink) {
        shopToastGmail.href = gmailLink;
    } else {
        shopToastGmail.removeAttribute("href");
    }

    if (shopToast.hidden) {
        shopToast.hidden = false;
        shopToast.getBoundingClientRect();
    }

    shopToast.classList.add("is-visible");

    shopToastTimer = window.setTimeout(function () {
        shopToast.classList.remove("is-visible");

        shopToastHideTimer = window.setTimeout(function () {
            shopToast.hidden = true;
            shopToastGmail.removeAttribute("href");
        }, 220);
    }, gmailLink ? 10000 : 4500);
}

export function HomeToast() {
    return (
        <div id="shop-toast" hidden className="group pointer-events-none fixed left-4 right-8 bottom-6 z-50">
            <div className="pointer-events-auto ml-auto flex w-full max-w-[392px] group-data-[kind=wishlist]:max-w-[316px] flex-wrap items-center gap-x-4 gap-y-1 rounded-2xl border border-[#363d40] border-l-4 border-l-[#c6f135] bg-[#1b1f21] px-4 py-4 text-base text-white shadow-lg [html[data-theme=light]_&]:border-[#c7d8e6] [html[data-theme=light]_&]:border-l-[#c6f135] [html[data-theme=light]_&]:bg-[#e2f1fc] [html[data-theme=light]_&]:text-[#26343b]">
                <p id="shop-toast-message" role="status"></p>
                <a id="shop-toast-cart" href="/cart" hidden className="text-[#c6f135] underline underline-offset-2 [html[data-theme=light]_&]:text-[#5f6873]">View cart</a>
                <a id="shop-toast-wishlist" href="/wishlist" hidden className="text-[#c6f135] underline underline-offset-2 [html[data-theme=light]_&]:text-[#5f6873]">View wishlist</a>
                <a id="shop-toast-gmail" target="_blank" rel="noopener noreferrer" hidden className="text-[#c6f135] underline underline-offset-2 [html[data-theme=light]_&]:text-[#5f6873]">Open in Gmail</a>

            </div>
        </div>
    );
}