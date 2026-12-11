export function Vitamins() {
    return (
        <main class="mx-auto flex w-full max-w-[1250px] flex-col gap-14 px-4 py-10 md:px-5 font-[Inter]">

        <section id="products-card" class="space-y-5">
      <div class="flex items-end justify-between gap-4">
        <div>
          <div class="clarification mb-2 text-xs font-extrabold tracking-[0.18em] text-[#c6f135]">HAND-PICKED</div>
          <h2 class="text-2xl font-semibold md:text-3xl">Featured products</h2>
        </div>
      </div>

      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            <article data-product-id="s0p001" class="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#647b25]">
            
              <div class="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
            
                <a data-product-link href="product.html?id=s0p001" aria-label="View Daily Multivitamin">
                  <img data-product-image alt="Daily Multivitamin" class="h-full w-full object-contain"/>
                </a>
            
                <button id="add-to-wishlist" data-product-action="wishlist" type="button" aria-label="Add to wishlist" disabled class="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition hover:text-[#c6f135] cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">
                  <span data-wishlist-heart aria-hidden="true" class="group-hover:hidden">♡</span>
                  <span data-wishlist-heart aria-hidden="true" class="hidden text-red-500 group-hover:inline">♥</span>
                </button>
            
              </div>
            
              <div class="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">
            
                <div data-product-brand class="text-[10px] font-semibold uppercase tracking-wider text-[#74808c]"></div>
            
                <h3 class="text-base font-bold">
                  <a data-product-link data-product-name href="product.html?id=s0p001" class="text-white hover:text-[#c6f135]"></a>
                </h3>
            
                <div data-product-rating-row class="flex items-center gap-2 text-sm">
                  <span data-product-stars class="text-amber-400">&starf;&starf;&starf;&starf;&starf;</span>
                  <span data-product-rating></span>
                  <small data-product-review-count class="text-xs text-[#74808c]"></small>
                </div>
            
                <div data-product-category class="text-xs text-[#74808c]"></div>
            
                <div class="flex items-center gap-2 text-lg font-bold">
                  <strong data-product-price></strong>
                  <span data-product-old-price class="ml-1 text-sm font-normal text-[#74808c] line-through"></span>
                </div>
            
                <div class="flex gap-2">
                  <button type="button" data-product-action="add-to-cart" disabled class="flex-1 rounded-xl bg-[#c6f135] px-3 py-3 text-sm font-bold text-[#101214] transition hover:bg-lime-300">🛒 Add to Cart</button>
                    
                  <button type="button" aria-label="Compare product"
                    class="rounded-xl border border-[#30363b] px-4 py-3 text-white transition hover:border-[#c6f135]">&rlarr;</button>
                </div>
            
              </div>
            
            </article>
            
            <article
              class="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#647b25]">
              <div class="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
                <a href="product.html?id=s0p002" class="block h-full w-full">
                  <img alt="Vitamin C" src="img\Vitamin_C (1).png" class="h-full w-full object-contain" />
                </a>
                <button aria-label="Add to wishlist" type="button"
                  class="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition hover:text-[#c6f135] cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">♡</button>
              </div>
        
              <div class="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">
                <div class="text-[10px] font-semibold uppercase tracking-wider text-[#74808c]">Optimum Nutrition</div>
                <h3 class="text-base font-bold">
                  <a href="product.html?id=s0p002" class="text-white hover:text-[#c6f135]">Vitamin C</a>
                </h3>
                <div class="flex items-center gap-2 text-sm"><span
                    class="text-amber-400">&starf;&starf;&starf;&starf;&starf;</span> 4.7 <small
                    class="text-xs text-[#74808c]">(84)</small></div>
                <div class="text-xs text-[#74808c]">Vitamins</div>
                <div class="flex items-center gap-2 text-lg font-bold"><strong>₪119.99</strong></div>
        
                <div class="flex gap-2">
                  <button type="button" data-product-action="add-to-cart" disabled class="flex-1 rounded-xl bg-[#c6f135] px-3 py-3 text-sm font-bold text-[#101214] transition hover:bg-lime-300">🛒 Add to Cart</button>
                  <button type="button"
                    class="rounded-xl border border-[#30363b] px-4 py-3 text-white transition hover:border-[#c6f135]">&rlarr;</button>
                </div>
              </div>
            </article>
        
            <article
              class="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#647b25]">
              <div class="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
                <a href="product.html?id=s0p003" class="block h-full w-full">
                  <img alt="Vitamin D" src="img\Vitamin_D (1).png"
                    class="h-full w-full object-contain" />
                </a>
                <button aria-label="Add to wishlist" type="button"
                  class="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition hover:text-[#c6f135] cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">♡</button>
              </div>
        
              <div class="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">
                <div class="text-[10px] font-semibold uppercase tracking-wider text-[#74808c]">Nuun</div>
                <h3 class="text-base font-bold">
                  <a href="product.html?id=s0p003" class="text-white hover:text-[#c6f135]">Vitamin D</a>
                </h3>
                <div class="flex items-center gap-2 text-sm"><span
                    class="text-amber-400">&starf;&starf;&starf;&starf;&star;</span> 4.4 <small
                    class="text-xs text-[#74808c]">(31)</small></div>
                <div class="text-xs text-[#74808c]">Vitamins</div>
                <div class="flex items-center gap-3 text-lg font-bold"><strong class="font-bold text-white">₪69.99</strong>
                </div>
        
                <div class="flex gap-2">
                  <button type="button" data-product-action="add-to-cart" disabled class="flex-1 rounded-xl bg-[#c6f135] px-3 py-3 text-sm font-bold text-[#101214] transition hover:bg-lime-300">🛒 Add to Cart</button>
                  <button type="button" class="rounded-xl border border-[#30363b] px-4 py-3 text-white transition hover:border-[#c6f135]">&rlarr;</button>
                </div>
              </div>
            </article>
        
            <article
              class="overflow-hidden rounded-2xl border border-[#30363b] bg-[#1c2024] transition hover:-translate-y-1 hover:border-[#647b25]">
              <div class="relative flex h-[280px] items-center justify-center overflow-hidden bg-[#15191d] p-4 md:h-[340px]">
                <a href="product.html?id=s0p004" class="block h-full w-full">
                  <img alt="Vitamin B Complex" src="img\Vitamin_B_Complex (1).png" class="h-full w-full object-contain" />
                </a>
                <button aria-label="Add to wishlist" type="button"
                  class="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#30363b] bg-[#1c2024] text-lg text-white transition hover:text-[#c6f135] cursor-pointer text-base font-semibold text-white no-underline transition hover:border-[#c6f135]">♡</button>
              </div>
        
              <div class="space-y-3 border-t border-[#30363b] p-4 md:p-[18px]">
                <div class="text-[10px] font-semibold uppercase tracking-wider text-[#74808c]">Under Armour</div>
                <h3 class="text-base font-bold">
                  <a href="product.html?id=s0p004" class="text-white hover:text-[#c6f135]">Vitamin B Complex</a>
                </h3>
                <div class="flex items-center gap-2 text-sm"><span
                    class="text-amber-400">&starf;&starf;&starf;&starf;&starf;</span> 4.6 <small
                    class="text-xs text-[#74808c]">(42)</small></div>
                <div class="text-xs text-[#74808c]">Vitamins</div>
                <div class="flex items-center gap-3 text-lg font-bold"><strong class="font-bold text-white">₪89.99</strong>
                </div>
        
                <div class="flex gap-2">
                  <button type="button" data-product-action="add-to-cart" disabled class="flex-1 rounded-xl bg-[#c6f135] px-3 py-3 text-sm font-bold text-[#101214] transition hover:bg-lime-300">🛒 Add to Cart</button>
                  <button type="button"
                    class="rounded-xl border border-[#30363b] px-4 py-3 text-white transition hover:border-[#c6f135]">&rlarr;</button>
                </div>
              </div>
            </article>
        
          </div>
        </section>
        
        </main>
    );
}
