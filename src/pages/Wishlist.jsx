import { useWishlist } from "../Hooks/useWishlist.js";
import { showShopToast } from "./Home.jsx";

export function Wishlist() {
    const { items, removeItem, addAllToCart } = useWishlist();
    const count = items.length;
    const isEmpty = count === 0;

    function removeProduct(event, id) {
        const button = event.currentTarget;
        const card = button.closest("article");
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        const animateRemoval = card && !reduceMotion;

        function restoreRow() {
            button.disabled = false;
            card.classList.remove("wishlist-removing", "wishlist-collapsed");
            card.style.removeProperty("--wishlist-row-height");
        }

        if (!removeItem(id, animateRemoval ? restoreRow : undefined)) return;

        showShopToast("Removed from your wishlist.");

        if (!animateRemoval) return;

        button.disabled = true;
        card.style.setProperty("--wishlist-row-height", card.getBoundingClientRect().height + "px");
        card.classList.add("wishlist-removing");
        card.getBoundingClientRect();
        card.classList.add("wishlist-collapsed");
    }

    function moveSavedItems() {
        const movedCount = addAllToCart();
        window.dispatchEvent(new CustomEvent("suppzone:wishlist-moved", { detail: movedCount }));

        if (movedCount > 0) {
            window.location.assign("/cart");
        }
    }

    return (
        <main className="mx-auto grid w-full max-w-[1250px] grid-cols-1 items-start gap-5 px-4 py-10 md:px-5 font-[Inter,system-ui,sans-serif] lg:grid-cols-[minmax(0,1.55fr)_minmax(280px,0.85fr)]">
          <section aria-labelledby="wishlist-heading" className="mb-3 lg:col-span-2">
            <p className="clarification mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#c6f135]">Saved items</p>
            <h1 id="wishlist-heading" className="mb-2 font-sans text-4xl font-black tracking-tight">My wishlist</h1>
            <p className="text-sm text-[#9ca3af]">Revisit the products you’ve saved or add them to your cart.</p>
          </section>

          <section id="wishlist-section" hidden={isEmpty} className="min-w-0 rounded-xl border border-[#30373a] bg-[#1b1f21] p-5 sm:p-6">
            <h2 className="mb-4 text-lg font-bold">Wishlist Items</h2>

            <div id="wishlist-items" className="divide-y divide-[#30373a] border-t border-[#30373a]">
              {items.map(function (product) {
                const hasRating = Number.isFinite(product.rating) && product.rating > 0;
                const stars = hasRating ? Math.min(5, Math.round(product.rating)) : 0;
                const onSale = Number.isFinite(product.originalPrice) && product.originalPrice > product.price;

                return (
                  <article key={product.id} className="flex flex-col gap-3 py-4 text-white last:pb-0 sm:flex-row sm:items-center sm:gap-5">
                    <div className="flex min-w-0 flex-1 items-center gap-4">
                      <div className="flex shrink-0 items-center gap-2">
                        <button data-wishlist-remove type="button" aria-label={"Remove " + product.name + " from wishlist"} onClick={(event) => removeProduct(event, product.id)} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#363d40] bg-[#15191d] text-sm text-red-500 transition hover:border-red-400 hover:bg-red-500/10 focus-visible:ring-2 focus-visible:ring-red-400">
                          <span aria-hidden="true">♥</span>
                        </button>

                        <div className="h-24 w-24 sm:h-28 sm:w-32 shrink-0 rounded-lg bg-[#15191d]">
                          <img data-wishlist-image src={product.image || undefined} alt="" hidden={!product.image} className="h-full w-full rounded-lg object-contain p-1" />
                        </div>
                      </div>

                      <div className="min-w-0 space-y-3">
                        <p data-wishlist-brand className="text-xs font-semibold uppercase text-gray-400">{product.brand || ""}</p>

                        <a data-wishlist-name href={"/product?id=" + encodeURIComponent(product.id)} className="block break-words text-base font-bold leading-tight hover:text-[#c6f135]">{product.name}</a>

                        <p data-wishlist-rating hidden={!hasRating} className="mt-1 text-xs">
                          <span data-wishlist-stars aria-hidden="true" className="mr-1.5 text-amber-400">{hasRating && ("★".repeat(stars) + "☆".repeat(5 - stars))}</span>
                          <span data-wishlist-score className="mr-1 font-bold">{hasRating && product.rating.toFixed(1)}</span>
                          <span data-wishlist-reviews className="text-gray-400">{hasRating && ("(" + (product.reviewCount ?? 0) + " reviews)")}</span>
                        </p>
                      </div>
                    </div>

                    <div className="ml-[152px] flex flex-wrap items-baseline gap-x-2 border-t border-[#30363b] pt-2 sm:ml-0 sm:min-h-10 sm:w-28 sm:shrink-0 sm:flex-col sm:items-end sm:justify-center sm:border-l sm:border-t-0 sm:pl-3 sm:pt-0">
                      <strong data-wishlist-price className="whitespace-nowrap text-lg font-black tabular-nums text-white">{"₪" + product.price.toFixed(2)}</strong>

                      <s data-wishlist-old-price hidden={!onSale} className="whitespace-nowrap text-xs text-gray-400">{onSale && ("₪" + product.originalPrice.toFixed(2))}</s>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <aside id="wishlist-summary" hidden={isEmpty} aria-labelledby="wishlist-summary-heading" className="rounded-xl border border-[#30373a] bg-[#1b1f21] p-5 sm:p-6 lg:sticky lg:top-5">
            <h2 id="wishlist-summary-heading" className="text-lg font-bold text-white">Wishlist summary</h2>

            <div className="my-5 flex items-center justify-between border-b border-[#30373a] pb-4 text-sm">
              <span className="text-gray-400">Saved items</span>
              <span id="wishlist-summary-count" aria-live="polite" className="font-bold text-white">{count}</span>
            </div>

            <button id="add-all-to-cart" type="button" onClick={moveSavedItems} className="w-full rounded-lg bg-[#c5f52b] px-4 py-3.5 text-sm font-bold text-[#101213] transition hover:bg-[#d4ff45]">Add all to cart</button>

            <a href="/shop" className="mt-5 block text-center text-sm text-gray-400 transition hover:text-[#c5f52b]">← Continue shopping</a>
          </aside>

          <section id="empty-wishlist" hidden={!isEmpty} className="lg:col-span-2">
            <div className="text-center rounded-xl border border-[#30363b] bg-[#1c2024] p-8">
              <h2 className="text-2xl font-bold mb-2">Empty Wishlist</h2>
              <p className="text-gray-400 mb-4">Your wishlist is empty.</p>
              <a href="/shop" className="inline-block bg-[#c6f135] text-black font-bold px-6 py-3 rounded-xl">Continue Shopping</a>
            </div>
          </section>
        </main>
    );
}