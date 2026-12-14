import { useEffect, useState } from "react";
import { formatPrice } from "../services/checkoutTotals.js";

import { getActiveUser, checkoutConfirmationKey } from "../services/services_storage.js";

function readConfirmation() {
    try {
        const user = getActiveUser();
        const confirmation = JSON.parse(sessionStorage.getItem(checkoutConfirmationKey));
        if (user === null || !confirmation || confirmation.user !== user) return null;

        const order = confirmation.order;
        if (!order || !Array.isArray(order.items)) return null;
        if (order.items.length === 0 || !Number.isFinite(order.total)) return null;

        return order;
    } catch {
        return null;
    }
}

export function CheckoutConfirmation() {
    const [order] = useState(readConfirmation);

    useEffect(function () {
        if (!order) {
            window.location.replace("/cart");
            return;
        }

        const previousTitle = document.title;
        const body = document.body;
        const hadHomeClass = body.classList.contains("home-page");

        document.title = "Order Confirmation | SuppZone";
        body.classList.remove("home-page");
        body.classList.add("checkout-page");

        function reloadRestoredPage(event) {
            if (event.persisted) {
                window.location.reload();
            }
        }

        window.addEventListener("pageshow", reloadRestoredPage);

        return function () {
            window.removeEventListener("pageshow", reloadRestoredPage);
            body.classList.remove("checkout-page");

            if (hadHomeClass) {
                body.classList.add("home-page");
            }

            document.title = previousTitle;
        };
    }, [order]);

    if (!order) return null;

    let delivery = "Standard delivery";
    if (order.delivery === "express") {
        delivery = "Express delivery";
    }

    let payment = "Cash on delivery";
    if (order.payment === "card") {
        payment = "Credit or debit card";
    }

    const rows = [];

    for (const item of order.items) {
        rows.push(
            <div key={item.id + "-" + rows.length} className="flex items-center justify-between gap-4 border-b border-[#30373a] py-3 last:border-b-0">
                <div className="min-w-0">
                    <p className="break-words text-sm font-semibold text-white">{item.name}</p>
                    <p className="mt-1 text-xs text-gray-400">Quantity {item.quantity}</p>
                </div>

                <p className="shrink-0 text-sm font-bold text-white">
                    {formatPrice(item.lineTotal)}
                </p>
            </div>
        );
    }

    return (
        <main className="about-page mx-auto flex w-full max-w-[1250px] flex-col gap-6 px-4 py-10 md:px-5 font-[Inter]">

            <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-[#c6f135] text-black mx-auto flex items-center justify-center text-3xl mb-4" > ✓ </div>
                <h1 className="mb-2 font-sans text-3xl font-black tracking-tight">Order Confirmed!</h1>
                <p className="text-gray-400 mt-2">Your order has been placed.</p>
            </div>

            <div className="checkout-card text-center bg-[#1c2024] py-5 rounded-xl border border-[#30363b]">
                <span className="text-gray-400 text-sm">Order number </span>
                <span id="order-number" className="clarification font-bold  block mt-2 ">
                    <span className="about-highlight"><span className="text-[#c6f135]">{order.number}</span></span>
                </span>
            </div>

            <div className="grid gap-6 md:grid-cols-2">

                <section className="checkout-card bg-[#1c2024] rounded-xl border border-[#30363b] p-5">
                    <h2 className="text-xl font-bold mb-4">Order Summary</h2>

                    <div id="confirmation-items">{rows}</div>

                    <div className="flex justify-between items-center border-t border-[#30363b]  mt-4 pt-4 ">
                        <span className="font-bold">Total </span>
                        <span id="confirmation-total" className="clarification text-xl font-bold text-[#c6f135]">
                            {formatPrice(order.total)}
                        </span>
                    </div>
                </section>

                <section className="checkout-card bg-[#1c2024] rounded-xl border border-[#30363b] p-5">
                    <h2 className="text-xl font-bold mb-4">Delivery Information</h2>

                    <div id="delivery-address" className="space-y-2 text-sm text-gray-300">
                        <p className="font-semibold text-white">{order.name}</p>
                        <p className="break-words">{order.address}</p>
                        <p>{delivery}</p>
                    </div>

                    <p className="mt-5 border-t border-[#30363b] pt-4 text-sm text-gray-400">Payment method :<span className="font-semibold text-white ml-2">{payment}</span></p>
                </section>

            </div>

            <div className="mt-8 flex flex-col items-center gap-3">
                <a href="/" className="bg-[#c6f135] text-black font-bold rounded-xl px-6 py-3 text-center transition-colors hover:bg-[#d4ff55]">Continue Shopping </a>
                <a href="/order-history" className="shop-again border border-[#30363b] text-white font-bold rounded-xl px-4 py-2 text-center text-sm">
                    View My Orders
                </a>
            </div>

        </main>
    );
}