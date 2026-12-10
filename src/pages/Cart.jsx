export function Cart() {
    return (
        <main className="mx-auto flex w-full max-w-[1250px] flex-col gap-14 px-4 py-10 md:px-5">
        <div>
        <h1>Shopping Cart</h1>
        <p>Review your items before checkout</p>
        </div>

        <section>
            <h2>Cart Items</h2>
            <div id="cart-items" className="mt-4 space-y-3"></div>

            <template id="cart-item-template">
                <article>

                    <div className="flex items-center gap-4">
                        <img data-cart-image alt="" hidden className="h-20 w-20 shrink-0 rounded-lg bg-[#15191d] object-contain p-2" />

                        <div>
                            <h3 className="font-bold">
                                <a data-cart-name className="hover:text-[#c6f135]"></a>
                            </h3>
                            <p data-cart-meta className="mt-1 text-sm text-[#a0a5ac] empty:hidden"></p>
                            <p className="mt-2 text-sm text-[#a0a5ac]">Unit price <span data-cart-unit-price className="font-semibold text-white"></span></p>

                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">

                        <div role="group" aria-label="Quantity" className="flex items-center gap-2">

                            <span className="text-sm text-gray-400">Quantity</span>
                            <button type="button" data-cart-quantity-step="-1" aria-label="Decrease quantity" className="h-8 w-8 rounded-lg border border-[#30363b] disabled:opacity-40">−</button>

                            <span data-cart-quantity className="min-w-6 text-center font-bold"></span>

                            <button type="button" data-cart-quantity-step="1" aria-label="Increase quantity" className="h-8 w-8 rounded-lg border border-[#30363b] disabled:opacity-40">+</button>
                        </div>

                        <div className="text-sm">
                            <span className="text-[#a0a5ac]">Item total</span>
                            <strong data-cart-line-total></strong>
                        </div>

                        <button type="button" data-cart-remove className="text-sm text-red-400">Remove</button>
                    </div>
                </article>
            </template>

        </section>

        <section>
            <h2>Order Summary</h2>
            <div id="order-summary">
            <div>

            <span>Subtotal</span>
            <span id="subtotal">0₪</span>
            </div>

            <div>
            <span>Shipping</span>
            <span id="shipping" className="text-gray-200">Proceed to Checkout</span>
            </div>

            <div>
            <span>Total</span>
            <span id="total">0₪</span>
            </div>
        </div>
        <a id="proceed-to-checkout" href="/checkout/info">Proceed to Checkout</a>
        </section>

        <section>
            <div id="empty-cart">
                <h2>Empty Cart</h2>
                <p>Your cart is empty</p>
                <a href="/shop">Continue Shopping</a>
            </div>
        </section>

        </main>
    );
}
