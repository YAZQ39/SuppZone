export function Cart() {
    return (
        <main className="mx-auto flex w-full max-w-[1250px] flex-col gap-14 px-4 py-10 md:px-5 font-[Inter]">
        <section aria-labelledby="cart-heading">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#c6f135]">
                Your selection
            </p>
            <h1 id="cart-heading" className="mb-2 font-sans text-4xl font-black tracking-tight">
                Shopping cart
            </h1>
            <p className="text-sm text-[#9ca3af]">
                Review your products and quantities before checkout.
            </p>
        </section>

        <section id="cart-section">
            <h2  className="text-xl font-bold mb-4">Cart Items</h2>
            <div id="cart-items" className="mt-4 space-y-3"></div>

            <template id="cart-item-template">
                <article className="border border-[#30363b] rounded-xl bg-[#1c2024] p-4 flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center sm:p-6">

                    <div className="flex items-center gap-4 flex-1 min-w-0">
                        <img data-cart-image alt="" hidden className="h-20 w-20 shrink-0 rounded-lg bg-[#15191d] object-contain p-2" />

                        <div>
                            <h3 className="font-bold text-lg sm:text-xl">
                                <a data-cart-name className="hover:text-[#c6f135]"></a>
                            </h3>
                            <p data-cart-meta className="mt-1 text-sm text-[#a0a5ac] empty:hidden"></p>
                            <p className="mt-2 text-sm text-[#a0a5ac]">Unit price <span data-cart-unit-price className="font-semibold text-white"></span></p>

                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 justify-between sm:justify-end">

                        <div role="group" aria-label="Quantity" className="flex items-center gap-2">

                            <span className="text-sm text-gray-400">Quantity</span>
                            <button type="button" data-cart-quantity-step="-1" aria-label="Decrease quantity" className="h-8 w-8 rounded-lg border border-[#30363b] disabled:opacity-40">−</button>

                            <span data-cart-quantity className="min-w-6 text-center font-bold"></span>

                            <button type="button" data-cart-quantity-step="1" aria-label="Increase quantity" className="h-8 w-8 rounded-lg border border-[#30363b] disabled:opacity-40">+</button>
                        </div>

                        <div className="text-sm flex flex-col gap-1 ">
                            <span className="text-[#a0a5ac]">Item total</span>
                            <strong data-cart-line-total className="text-lg font-bold text-[#c6f135]"></strong>
                        </div>

                        <button type="button" data-cart-remove className="text-sm text-red-400 hover:text-red-300 font-semibold transition">Remove</button>
                    </div>
                </article>
            </template>

        </section>

        <section id="summary-section">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            <div id="order-summary" className="space-y-4 mb-6">
            <div className="flex justify-between">

            <span>Subtotal</span>
            <span id="subtotal">0₪</span>
            </div>

            <div className="flex justify-between">
            <span>Shipping</span>
            <span id="shipping" className="text-gray-200">Calculated at checkout</span>
            </div>

            <div className="flex justify-between border-t border-[#30363b] pt-4 text-lg font-bold">
            <span>Estimated Total</span>
            <span id="total">0₪</span>
            </div>
        </div>
        <a id="proceed-to-checkout" href="/checkout/info" className="block font-bold text-black text-center rounded-xl py-3 bg-[#c6f135] w-full">Proceed to Checkout</a>
        </section>

        <section id="empty-cart">
            <div  className="text-center rounded-xl border border-[#30363b] p-8">
                <h2 className="text-2xl font-bold mb-2">Empty Cart</h2>
                <p className="text-gray-400 mb-4">Your cart is empty</p>
                <a href="/shop" className=" inline-block font-bold text-black rounded-xl bg-[#c6f135] px-6 py-3">Continue Shopping</a>
            </div>
        </section>

        </main>
    );
}
