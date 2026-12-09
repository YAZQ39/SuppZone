import { useEffect, useState } from "react";
import { formatPrice } from "../services/checkoutTotals.js";

const confirmationKey = "suppzone_checkout_confirmation";

function readConfirmation() {
    try {
        const order = JSON.parse(sessionStorage.getItem(confirmationKey));

        if (order && Array.isArray(order.items) && order.items.length > 0 && Number.isFinite(order.total)) {
            return order;
        }
    } catch {
        return null;
    }

    return null;
}

export function CheckoutConfirmation() {
    const [order] = useState(readConfirmation);

    useEffect(function () {
        if (!order) {
            window.location.replace("/cart.html");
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
        <main className="mx-auto flex w-full max-w-[1250px] flex-col gap-6 px-4 py-10 md:px-5 font-[Inter]">

            <div>
                <h1>Order Confirmed!</h1>
                <p>Your order has been placed.</p>
            </div>

            <div>
                <span>Order number </span>
                <span id="order-number">
                    {order.number}
                </span>
            </div>

            <div>

                <section>
                    <h2>Order Summary</h2>

                    <div id="confirmation-items">{rows}</div>

                    <div>
                        <span>Total </span>
                        <span id="confirmation-total">
                            {formatPrice(order.total)}
                        </span>
                    </div>
                </section>

                <section>
                    <h2>Delivery Information</h2>

                    <div id="delivery-address">
                        <p>{order.name}</p>
                        <p>{order.address}</p>
                        <p>{delivery}</p>
                    </div>

                    <p>Payment method: {payment}</p>
                </section>

            </div>

            <div>
                <a href="/">Continue Shopping </a>
                <a href="/orders.html">View My Orders</a>
            </div>

        </main>
    );
}