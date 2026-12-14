import { useCart } from "../Hooks/useCart.js";
import { showShopToast } from "./Home.jsx";
import { MAX_CART_QUANTITY } from "../services/services_storage.js";

export function Cart() {
    const { items, count, subtotal, changeQuantity, removeItem } = useCart();
    const isEmpty = items.length === 0;

    function removeProduct(event, id) {
        const button = event.currentTarget;
        const row = button.closest("article");
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        const animateRemoval = row && !reduceMotion;

        function restoreRow() {
            row.inert = false;
            button.disabled = false;
            row.classList.remove("cart-removing", "cart-collapsed");
            row.style.removeProperty("--cart-row-height");
        }

        if (!removeItem(id, animateRemoval ? restoreRow : undefined)) return;

        showShopToast("Removed from your cart.");

        if (!animateRemoval) return;

        button.disabled = true;
        row.inert = true;
        row.style.setProperty("--cart-row-height", row.getBoundingClientRect().height + "px");
        row.classList.add("cart-removing");
        row.getBoundingClientRect();
        row.classList.add("cart-collapsed");
    }

    return (
        <main className="cart-page mx-auto grid w-full max-w-[1250px] grid-cols-1 items-start gap-5 px-4 py-10 md:px-5 font-[Inter,system-ui,sans-serif] lg:grid-cols-[minmax(0,1.55fr)_minmax(280px,0.85fr)]">
          <section aria-labelledby="cart-heading" className="mb-3 lg:col-span-2">
            <p className="clarification mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#c6f135]">Your selection</p>
            <h1 id="cart-heading" className="mb-2 font-sans text-4xl font-black tracking-tight">Shopping cart</h1>
            <p className="text-sm text-[#9ca3af]">Review your products and quantities before checkout.</p>
          </section>

          <section id="cart-section" hidden={isEmpty} className="rounded-xl border border-[#30373a] bg-[#1b1f21] p-5 sm:p-6">
            <h2 className="text-xl font-bold mb-4">Cart Items</h2>
            <div id="cart-items" className="mt-4 divide-y divide-[#30373a] border-t border-[#30373a]">
              {items.map(function (item) {
                const product = item.product;

                return (
                  <article key={item.id} className="flex flex-col gap-4 py-4 last:pb-2 sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-stretch xl:flex-row xl:items-center">

                    <div className="flex items-center gap-4 flex-1 min-w-0">
                      {product.image && (
                        <img data-cart-image src={product.image} alt={product.name} className="h-20 w-20 shrink-0 rounded-lg bg-[#15191d] object-contain p-2" />
                      )}

                      <div>
                        <h3 className="font-bold text-lg sm:text-xl">
                          <a data-cart-name href={"/product?id=" + encodeURIComponent(item.id)} className="hover:text-[#c6f135]">{product.name}</a>
                        </h3>

                        <p data-cart-meta className="mt-1 text-sm text-[#a0a5ac] empty:hidden">{[product.brand, product.category].filter(Boolean).join(" · ")}</p>

                        <p className="mt-2 text-sm text-[#a0a5ac]">
                          Unit price{" "}
                          <span data-cart-unit-price className="font-semibold text-white">{`₪${product.price.toFixed(2)}`}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 justify-between sm:justify-end">
                      <div role="group" aria-label="Quantity" className="flex items-center gap-2">

                        <span className="text-sm text-gray-400">Quantity</span>

                        <button type="button" data-cart-quantity-step="-1" aria-label="Decrease quantity" disabled={item.quantity <= 1} onClick={() => changeQuantity(item.id, -1)} className="h-8 w-8 rounded-lg border border-[#30363b] disabled:opacity-40">−</button>

                        <span data-cart-quantity className="w-8 shrink-0 text-center font-bold tabular-nums">{item.quantity}</span>

                        <button type="button" data-cart-quantity-step="1" aria-label="Increase quantity" disabled={item.quantity >= MAX_CART_QUANTITY} onClick={() => changeQuantity(item.id, 1)} className="h-8 w-8 rounded-lg border border-[#30363b] disabled:opacity-40">+</button>
                      </div>

                      <div className="flex w-28 shrink-0 flex-col gap-1 text-sm">
                        <span className="text-[#a0a5ac]">Item total</span>
                        <strong data-cart-line-total className="text-lg font-bold text-white">{`₪${item.lineTotal.toFixed(2)}`}</strong>
                      </div>

                      <button type="button" data-cart-remove aria-label={"Remove " + product.name + " from cart"} onClick={(event) => removeProduct(event, item.id)} className="text-sm text-red-400 hover:text-red-300 font-semibold transition">Remove</button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <aside id="summary-section" hidden={isEmpty} className="rounded-xl border border-[#30373a] bg-[#1b1f21] p-5 sm:p-6 lg:sticky lg:top-5">
            <div className="mb-5 flex items-center justify-between">

              <div>
                <h2 id="summary-heading" className="text-lg font-bold text-white">Order summary</h2>
                <p className="mt-1 text-sm text-gray-400">Your order details</p>
              </div>

              <span className="rounded-full border border-[#363d40] px-3 py-1 text-xs text-gray-400"><span id="cart-summary-count" className="clarification w-[3ch] text-[#c5f52b]">{count}</span> items</span>
            </div>

            <div id="order-summary" className="mb-5 space-y-3 border-t border-[#30373a] pt-5 text-sm">
              <div className="flex justify-between">

                <span>Subtotal</span>
                <span id="subtotal">{`₪${subtotal.toFixed(2)}`}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span id="shipping" className="text-gray-200">Calculated at checkout</span>
              </div>

              <div className="flex items-baseline justify-between gap-3 border-t border-[#30373a] pt-4 text-sm font-bold">
                <span>Total</span>
                <span id="total" className="clarification text-xl font-black text-[#c5f52b]">{`₪${subtotal.toFixed(2)}`}</span>
              </div>
            </div>
            <a id="proceed-to-checkout" href="/checkout/info" className="block w-full rounded-lg bg-[#c5f52b] px-4 py-3.5 text-center text-xs font-black uppercase tracking-wide text-[#101213] transition hover:bg-[#d4ff45]">Proceed to Checkout</a>
            <a href="/" className="mt-5 flex items-center justify-center gap-2 text-xs font-semibold text-gray-400 no-underline transition hover:text-[#c5f52b]"><span aria-hidden="true">←</span> Continue shopping</a>
          </aside>

          <section id="empty-cart" hidden={!isEmpty} className="lg:col-span-2">
            <div className="text-center rounded-xl border border-[#30363b] p-8">
              <h2 className="text-2xl font-bold mb-2">Empty Cart</h2>
              <p className="text-gray-400 mb-4">Your cart is empty</p>
              <a href="/shop" className=" inline-block font-bold text-black rounded-xl bg-[#c6f135] px-6 py-3">Continue Shopping</a>
            </div>
          </section>
        </main>
    );
}