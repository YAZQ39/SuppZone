import { formatPrice } from "../services/checkoutTotals.js";
import { useEffect } from "react";
import { readOrders } from "../services/services_storage.js";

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
        <main className="mx-auto flex w-full max-w-[1250px] flex-col gap-14 px-4 py-10 md:px-5 font-[Inter]">
          <div>
            <h1 className="text-3xl font-bold mb-2">My Orders</h1>
            <p className="text-gray-400">View and track your previous orders</p>
          </div>

          <section hidden={orders.length === 0}>
            <h2 className="text-xl font-bold mb-4">Order History</h2>

            <div id="orders-list" className="space-y-4">
              {orders.map((order) => (
                <article key={order.number} id={"order-" + encodeURIComponent(order.number)} className="rounded-xl border border-[#30363b] bg-[#1c2024] p-5">
                  <h3 className="font-bold">Order #{order.number}</h3>
                  <p className="mt-2 text-sm text-gray-400">Date {new Date(order.date).toLocaleDateString("en-GB")}</p>
                  <p className="mt-2 text-sm text-[#c6f135] font-semibold">Status {order.status}</p>

                  <div className="mt-4 flex items-center justify-between border-t border-[#30363b] pt-4">
                    <span className="text-sm text-gray-400">Products {order.items.length}</span>
                    <strong className="text-lg font-bold text-[#c6f135]">{formatPrice(order.total)}</strong>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="empty-orders" hidden={orders.length > 0}>
            <div className="text-center rounded-xl border bg-[#1c2024] p-8">
              <h2 className="text-xl font-bold mb-2">No Orders Yet</h2>
              <p className="text-gray-400 mb-4"> You haven't placed any orders yet. </p>
              <a href="/shop" className="inline-block bg-[#c6f135] py-3 px-6 text-black rounded-xl font-bold"> Start Shopping </a>
            </div>
          </section>
        </main>
    );
}
