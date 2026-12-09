import { useEffect, useState } from "react";
import { readCart } from "../services/services_storage.js";
import { calculateTotals, discountCode, formatPrice } from "../services/checkoutTotals.js";

const infoKey = "suppzone_checkout_info";
const deliveryKey = "suppzone_checkout_delivery";
const discountKey = "suppzone_checkout_discount";

function readCheckoutInfo() {
    try {
        return JSON.parse(sessionStorage.getItem(infoKey)) || {};
    } catch {
        return {};
    }
}

function readDiscount() {
    if (sessionStorage.getItem(discountKey) === discountCode) {
        return discountCode;
    }

    return "";
}

function hasDeliveryDetails(info) {
    const requiredFields = ["email", "first-name", "last-name", "address", "city", "country"];

    for (const field of requiredFields) {
        if (typeof info[field] !== "string" || info[field].trim() === "") {
            return false;
        }
    }

    return true;
}

export function CheckoutReview() {
    const [info] = useState(readCheckoutInfo);
    const [code, setCode] = useState(readDiscount);
    const [appliedCode, setAppliedCode] = useState(readDiscount);
    const [discountError, setDiscountError] = useState(false);

    let delivery = "standard";
    let deliveryLabel = "Standard delivery";

    if (sessionStorage.getItem(deliveryKey) === "express") {
        delivery = "express";
        deliveryLabel = "Express delivery";
    }

    const totals = calculateTotals(readCart(), delivery, appliedCode);
    const isEmpty = totals.count === 0;
    const hasInfo = hasDeliveryDetails(info);

    useEffect(function () {
        if (isEmpty) {
            window.location.replace("/cart.html");
        } else if (!hasInfo) {
            window.location.replace("/checkout/info");
        }
    }, [isEmpty, hasInfo]);

    useEffect(function () {
        const previousTitle = document.title;
        const body = document.body;
        const hadHomeClass = body.classList.contains("home-page");

        document.title = "Checkout | SuppZone";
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
    }, []);

    function changeCode(event) {
        setCode(event.target.value);
    }

    function applyDiscount() {
        const enteredCode = code.trim().toUpperCase();

        if (enteredCode !== "" && enteredCode !== discountCode) {
            setDiscountError(true);
            return;
        }

        if (enteredCode === "") {
            sessionStorage.removeItem(discountKey);
        } else {
            sessionStorage.setItem(discountKey, enteredCode);
        }

        setCode(enteredCode);
        setAppliedCode(enteredCode);
        setDiscountError(false);
    }

    function applyOnEnter(event) {
        if (event.key === "Enter") {
            event.preventDefault();
            applyDiscount();
        }
    }

    if (isEmpty || !hasInfo) {
        return null;
    }

    let discountText = formatPrice(totals.discount);
    if (totals.discount > 0) {
        discountText = "−" + discountText;
    }

    let discountMessage = "Use SUPP10 for 10% off products.";
    let discountState;

    if (discountError) {
        discountMessage = "Invalid discount code.";
        discountState = "error";
    } else if (appliedCode === discountCode) {
        discountMessage = "SUPP10 applied. Clear the field and select Apply to remove it.";
    }

    const recipient = info["first-name"] + " " + info["last-name"];
    const addressFields = [info.address, info["Address 2"], info.city, info["postal-code"], info.country];
    const addressParts = [];

    for (const part of addressFields) {
        if (part) addressParts.push(part);
    }

    const rows = [];

    for (const item of totals.items) {
        let image = item.image;

        if (image && image.startsWith("img")) {
            image = "/" + image;
        }

        rows.push(
            <div key={item.id + "-" + rows.length} className="flex items-center gap-3 border-b border-[#30373a] pb-3 last:border-b-0 last:pb-0">
                <img data-item-image src={image || undefined} alt="" className="h-12 w-12 shrink-0 rounded-md object-contain sm:h-14 sm:w-14" />

                <div className="min-w-0 flex-1">
                    <p data-item-name className="break-words text-sm font-semibold text-white">{item.name}</p>
                    <p data-item-quantity className="mt-1 text-xs text-gray-400">Quantity {item.quantity}</p>
                </div>

                <p data-item-total className="shrink-0 text-sm font-bold text-white">{formatPrice(item.lineTotal)}</p>
            </div>
        );
    }

    return (
        <main className="mx-auto flex w-full max-w-[1250px] flex-col gap-14 px-4 py-10 md:px-5 font-[Inter]">

            <div className="mb-0 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <p className="clarification mb-2 text-[12px] font-bold tracking-[0.25em] text-[#c5f52b]">SECURE CHECKOUT</p>
                    <h1 className="text-2xl mb-2 text-[18px] font-black tracking-tight text-white sm:text-3xl">Review your order</h1>
                    <p className="mt-2 text-sm text-gray-400">Review your items before placing your order.</p>
                </div>
                <p className="text-xs text-gray-500"><span className="text-[#596064]">01</span> Information <span className="mx-2 text-[#596064]">/</span> <span className="clarification text-[#c5f52b]">02</span> Review <span className="mx-2 text-[#596064]">/</span> 03 Confirmation</p>
            </div>

            <div id="checkout-form" className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(280px,0.85fr)]">

                <section aria-labelledby="items-heading" className="checkout-card space-y-4 rounded-xl border border-[#30373a] bg-[#1b1f21] p-5 sm:p-6">
                    <div>
                        <h2 id="items-heading" className="text-lg font-bold text-white">Items in your order</h2>
                        <p className="mt-1 text-xs text-gray-400"> Check the products, quantities, and prices in your cart.</p>
                    </div>

                    <div id="order-items" className="space-y-3">{rows}</div>
                    <p id="empty-order-items" className="text-sm text-gray-400" hidden>Your cart is empty.</p>

                    <div className="space-y-2 border-t border-[#30373a] pt-4">
                        <h3 className="text-sm font-bold text-white">Delivery details</h3>
                        <p id="review-recipient" className="text-sm text-white">{recipient}</p>
                        <p id="review-address" className="text-sm text-gray-400">{addressParts.join(", ")}</p>
                        <p id="review-delivery" className="text-sm text-gray-400">{deliveryLabel}</p>
                        <a href="/checkout/info" className="inline-flex text-sm font-semibold text-gray-200 underline underline-offset-4 hover:text-[#c5f52b]">Edit checkout information</a>
                    </div>
                </section>

                <aside aria-labelledby="summary-heading" className="checkout-card flex flex-col rounded-xl border border-[#30373a] bg-[#1b1f21] p-5 sm:p-6 lg:sticky lg:top-5 lg:min-h-[500px]">

                    <div className="mb-5 flex items-center justify-between">

                        <div>
                            <h2 id="summary-heading" className="text-lg font-bold text-white">Order summary</h2>
                            <p className="mt-1 text-sm text-gray-400">Your order details</p>
                        </div>

                        <span className="rounded-full border border-[#363d40] px-3 py-1 text-xs text-gray-400">
                            <span id="item-count" className="clarification text-[#c5f52b]">{totals.count}</span> items
                        </span>
                    </div>

                    <div className="space-y-4 border-b border-[#30373a] pb-5"></div>

                    <div className="space-y-3 border-b border-[#30373a] py-5 text-xs">
                        <div className="flex justify-between text-gray-400"><span>Subtotal</span><span id="subtotal" className="text-gray-200">{formatPrice(totals.subtotal)}</span></div>
                        <div className="flex justify-between text-gray-400"><span>Shipping</span><span id="shipping-cost" className="text-gray-200">{formatPrice(totals.shipping)}</span></div>
                        <div className="flex justify-between text-gray-400"><span>Discount</span><span id="discount" className="clarification text-[#c5f52b]">{discountText}</span></div>
                        <div className="flex justify-between text-gray-400"><span>Taxes</span><span id="tax" className="text-gray-200">{formatPrice(totals.tax)}</span></div>
                    </div>

                    <div className="my-4 flex gap-2">
                       <label htmlFor="discount-code" className="sr-only">Discount code</label>
                       <input id="discount-code" name="discount-code" type="text" value={code} onChange={changeCode} onKeyDown={applyOnEnter} placeholder="Discount code" className="min-w-0 flex-1 rounded-lg border border-[#363d40] bg-[#101213] px-3 py-2.5 text-xs text-white placeholder:text-gray-500 outline-none focus:border-[#c5f52b]" />
                       <button id="apply-discount" type="button" onClick={applyDiscount} className="rounded-lg border border-[#c5f52b] px-4 py-2.5 text-xs font-bold text-[#c5f52b] transition hover:bg-[#c5f52b] hover:text-[#101213]">Apply</button>
                    </div>
                    <p id="discount-message" data-state={discountState} className="text-xs text-gray-400 data-[state=error]:!text-[#e39ca2] [html[data-theme=light]_&]:data-[state=error]:!text-[#a34f57]" role="status">{discountMessage}</p>
                    <div className="mt-auto flex items-end justify-between py-5">
                        <span className="text-sm font-bold text-white">Total</span>
                        <span id="order-total" className="clarification text-xl font-black text-[#c5f52b]">{formatPrice(totals.total)}</span>
                    </div>

                    <a href="/checkout/payment" className="block w-full rounded-lg bg-[#c5f52b] px-4 py-3.5 text-center text-xs font-black uppercase tracking-wide text-[#101213] no-underline transition hover:bg-[#d4ff45]">Continue to payment</a>
                    <a href="/" className="mt-5 flex items-center justify-center gap-2 text-xs font-semibold text-gray-400 no-underline transition hover:text-[#c5f52b]"><span aria-hidden="true">←</span> Continue shopping</a>

                </aside>

            </div>
        </main>
    );
}
