import { useEffect } from "react";
import { readOrders } from "../services/services_storage.js";
import { formatPrice } from "../services/checkoutTotals.js";

export function OrderHistory() {
    const orders = readOrders();

    useEffect(function () {
        const orderId = window.location.hash.slice(1);
        if (!orderId) return;

        const orderCard = document.getElementById(orderId);
        if (orderCard) {
            orderCard.scrollIntoView();
        }
    }, []);

    return (
        <main className="order-history-page mx-auto flex w-full max-w-[1250px] flex-col gap-6 px-4 py-10 text-white md:px-5 font-[Inter]">

          <div>
            <p className="clarification text-xs font-bold uppercase tracking-wider text-[#c6f135]">Orders History</p>
            <h1 className="mb-2 font-sans text-3xl font-black tracking-tight sm:text-4xl">My Orders</h1>
            <p className="order-history-muted text-sm text-gray-400">View your previous orders.</p>
          </div>

          {orders.length > 0 ? (
            <section aria-label="Order history">
              <div id="orders-list" className="space-y-4">

                {orders.map(function (order) {
                    const date = new Date(order.date).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "numeric"
                    });

                    const productCount = order.items.length;

                    return (
                      <article key={order.number} id={"order-" + encodeURIComponent(order.number)} className="order-history-card grid scroll-mt-6 grid-cols-2 items-center gap-4 rounded-2xl border border-[#30363b] bg-[#1c2024] p-4 sm:p-5 lg:grid-cols-12">

                        <div className="col-span-2 min-w-0 lg:col-span-5">
                          <h2 className="break-words text-base font-black sm:text-lg">Order {order.number}</h2>
                          <p className="order-history-muted mt-1 text-sm text-gray-400">{date}</p>
                        </div>

                        <div className="lg:col-span-2">
                          <span className="order-history-status inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-bold">
                            <span aria-hidden="true" className="order-history-status-mark">{order.status === "Placed" ? "✓" : "•"}</span>
                            {order.status}
                          </span>
                        </div>

                        <p className="text-right text-sm font-semibold lg:col-span-2 lg:text-left">
                          {productCount} {productCount === 1 ? "product" : "products"}
                        </p>

                        <div className="order-history-divider col-span-2 flex items-baseline justify-between gap-2 border-t border-[#30363b] pt-3 lg:col-span-3 lg:flex-col lg:items-end lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
                          <span className="order-history-muted text-sm text-gray-400">Total</span>
                          <strong className="order-history-total whitespace-nowrap text-xl font-black text-[#c6f135]">{formatPrice(order.total)}</strong>
                        </div>

                      </article>
                    );
                })}

              </div>
            </section>
          ) : (
            <section id="empty-orders" className="order-history-card rounded-2xl border border-[#30363b] bg-[#1c2024] p-8 text-center">
              <h2 className="text-xl font-bold">No orders yet</h2>
              <p className="order-history-muted mt-2 text-sm text-gray-400">You haven’t placed any orders yet.</p>
            </section>
          )}

          <div className="pt-1 text-center">
            <a href="/shop" className="order-history-shop inline-flex items-center gap-2 px-3 py-2 text-sm font-bold text-gray-400 no-underline transition hover:text-[#c5f52b]">
              Continue shopping
              <span aria-hidden="true">→</span>
            </a>
          </div>

        </main>
    );
}