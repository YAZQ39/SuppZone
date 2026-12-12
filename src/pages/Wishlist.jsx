export function Wishlist() {
    return (
        <main className="mx-auto flex w-full max-w-[1250px] flex-col gap-14 px-4 py-10 md:px-5 font-[Inter]">
            <div>
                <h1 className="text-3xl font-bold mb-2">My Wishlist</h1>
                <p className="text-gray-400">Your favorite products in one place</p>
            </div>

            <section id="wishlist-section" >
                <h2 className="mb-4 text-lg font-bold">Wishlist Items</h2>
                <div id="wishlist-items" className="space-y-3"></div>

                <template id="wishlist-item-template">
                    <article className="flex flex-col gap-4 rounded-3xl border border-[#30363b] bg-[#1c2024] p-4 text-white sm:min-h-[192px] sm:flex-row sm:items-center sm:gap-6 sm:p-6">

                        <div className="flex min-w-0 flex-1 items-center gap-4 sm:gap-6">
                            <button data-wishlist-remove type="button" aria-label="Remove from wishlist" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#363d40] bg-[#15191d] text-xl text-red-500 transition hover:border-red-400 hover:bg-red-500/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-400">
                               <span aria-hidden="true" className="text-red-500">♥</span>
                            </button>
                            <img data-wishlist-image alt="" hidden className="h-24 w-24 shrink-0 rounded-lg bg-[#15191d] p-2 object-contain sm:h-36 sm:w-36 sm:p-3" />

                            <div className="min-w-0">
                                <a data-wishlist-name className="text-lg font-bold hover:text-[#c6f135] sm:text-xl"></a>
                                <p data-wishlist-brand className="mt-1 text-sm text-gray-400"></p>

                                <p data-wishlist-rating hidden className="mt-3 text-sm">
                                    <span data-wishlist-stars aria-hidden="true" className="mr-2 text-amber-400"></span>
                                    <span data-wishlist-score className="font-bold"></span>
                                    <span data-wishlist-reviews className="text-gray-400"></span>
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center justify-between gap-4 border-t border-[#30363b] pt-4 sm:justify-end sm:border-0 sm:pt-0">
                            <div className="flex flex-col sm:text-right">
                                <strong data-wishlist-price className="text-2xl font-black tabular-nums text-[#c6f135]"></strong>
                                <s data-wishlist-old-price hidden className="text-sm text-gray-400"></s>
                            </div>

                        </div>

                    </article>
                </template>
                </section>

            <section id="empty-wishlist">
                <div className="text-center rounded-xl border border-[#30363b] bg-[#1c2024] p-8">
                    <h2 className="text-2xl font-bold mb-2">Empty Wishlist</h2>
                    <p className="text-gray-400 mb-4">Your wishlist is empty.</p>
                    <a href="/shop" className="inline-block bg-[#c6f135] text-black font-bold px-6 py-3 rounded-xl">
                        Continue Shopping
                    </a>
                </div>
            </section>


        </main>
    );
}
