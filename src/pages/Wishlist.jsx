export function Wishlist() {
    return (
      <main className="mx-auto flex w-full max-w-[1250px] flex-col gap-14 px-4 py-10 md:px-5 font-[Inter]">
        <section aria-labelledby="wishlist-heading">
            <p className="clarification mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#c6f135]">
                Saved items
            </p>
            <h1 id="wishlist-heading" className="mb-2 font-sans text-4xl font-black tracking-tight">
                My wishlist
            </h1>
            <p className="text-sm text-[#9ca3af]">
                Revisit the products you’ve saved or add them to your cart.
            </p>
        </section>

        <section
          id="wishlist-section"
          className="w-full max-w-[900px] max-h-[600px] max- overflow-y-auto"
        >
          <h2 className="mb-4 text-lg font-bold">Wishlist Items</h2>
          <div id="wishlist-items" className="space-y-3"></div>

          <template id="wishlist-item-template">
            <article className="flex flex-col gap-2 rounded-xl border border-[#30363b] bg-[#1c2024] p-3 sm:p-7 text-white sm:flex-row sm:items-center sm:gap-4">
              <div className="flex min-w-0 flex-1 items-center gap-4">
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    data-wishlist-remove
                    type="button"
                    aria-label="Remove from wishlist"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#363d40] bg-[#15191d] text-sm text-red-500 transition hover:border-red-400 hover:bg-red-500/10 focus-visible:ring-2 focus-visible:ring-red-400"
                  >
                    <span aria-hidden="true">♥</span>
                  </button>

                  <div className="h-24 w-24 sm:h-28 sm:w-32 shrink-0 rounded-lg bg-[#15191d]">
                    <img
                      data-wishlist-image
                      alt=""
                      hidden
                      className="h-full w-full rounded-lg object-contain p-1"
                    />
                  </div>
                </div>

                <div className="min-w-0 space-y-3">
                  <p data-wishlist-brand className="text-xs font-semibold uppercase text-gray-400"></p>

                  <a
                    data-wishlist-name
                    className="block break-words text-base font-bold leading-tight hover:text-[#c6f135]"
                  ></a>

                  <p data-wishlist-rating hidden className="mt-1 text-xs">
                    <span
                      data-wishlist-stars
                      aria-hidden="true"
                      className="mr-1.5 text-amber-400"
                    ></span>
                    <span data-wishlist-score className="mr-1 font-bold"></span>
                    <span
                      data-wishlist-reviews
                      className="text-gray-400"
                    ></span>
                  </p>
                </div>
              </div>

              <div className="ml-[152px] flex flex-wrap items-baseline gap-x-2 border-t border-[#30363b] pt-2 sm:ml-0 sm:min-h-10 sm:w-28 sm:shrink-0 sm:flex-col sm:items-end sm:justify-center sm:border-l sm:border-t-0 sm:pl-3 sm:pt-0">
                <strong
                  data-wishlist-price
                  className="whitespace-nowrap text-lg font-black tabular-nums text-white"
                ></strong>

                <s
                  data-wishlist-old-price
                  hidden
                  className="whitespace-nowrap text-xs text-gray-400"
                ></s>
              </div>
            </article>
          </template>
        </section>

        <section id="empty-wishlist">
          <div className="text-center rounded-xl border border-[#30363b] bg-[#1c2024] p-8">
            <h2 className="text-2xl font-bold mb-2">Empty Wishlist</h2>
            <p className="text-gray-400 mb-4">Your wishlist is empty.</p>
            <a
              href="/shop"
              className="inline-block bg-[#c6f135] text-black font-bold px-6 py-3 rounded-xl"
            >
              Continue Shopping
            </a>
          </div>
        </section>
      </main>
    );
}
