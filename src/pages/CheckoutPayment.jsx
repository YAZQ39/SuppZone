import { useEffect, useRef, useState } from "react";
import { getActiveUser, readCart, saveCheckoutOrder, clearCheckoutDraft, checkoutConfirmationKey } from "../services/services_storage.js";
import { calculateTotals, formatPrice } from "../services/checkoutTotals.js";

const infoKey = "suppzone_checkout_info";
const deliveryKey = "suppzone_checkout_delivery";
const discountKey = "suppzone_checkout_discount";

function hasDeliveryDetails() {
    let info;

    try {
        info = JSON.parse(sessionStorage.getItem(infoKey)) || {};
    } catch {
        return false;
    }

    const requiredFields = ["email", "first-name", "last-name", "address", "city", "country"];

    for (const field of requiredFields) {
        if (typeof info[field] !== "string" || info[field].trim() === "") {
            return false;
        }
    }

    return true;
}

export function CheckoutPayment() {
    const [payment, setPayment] = useState("card");
    const [placingOrder, setPlacingOrder] = useState(false);
    const [orderError, setOrderError] = useState("");
    const submitting = useRef(false);
    const checkoutUser = getActiveUser();

    let delivery = "standard";
    if (sessionStorage.getItem(deliveryKey) === "express") {
        delivery = "express";
    }

    const appliedCode = sessionStorage.getItem(discountKey);
    const totals = calculateTotals(readCart(), delivery, appliedCode);
    const isEmpty = totals.count === 0;
    const needsInfo = !hasDeliveryDetails();

    useEffect(function () {
        if (placingOrder) return;

        if (isEmpty) {
            window.location.replace("/cart");
        } else if (needsInfo) {
            window.location.replace("/checkout/info");
        }
    }, [isEmpty, needsInfo, placingOrder]);

    useEffect(function () {
        const previousTitle = document.title;
        const body = document.body;
        const hadHomeClass = body.classList.contains("home-page");

        document.title = "Pay & Confirm | SuppZone";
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

    function changePayment(event) {
        setPayment(event.target.value);
    }

    function uppercaseCardName(event) {
        const input = event.currentTarget;
        const uppercaseName = input.value.toUpperCase();

        if (input.value !== uppercaseName) {
            const start = input.selectionStart;
            const end = input.selectionEnd;
            input.value = uppercaseName;
            input.setSelectionRange(start, end);
        }
    }

    function limitCardDigits(event, maxDigits) {
        const input = event.currentTarget;
        const digits = input.value.replace(/\D/g, "").slice(0, maxDigits);

        if (input.value !== digits) {
            input.value = digits;
        }
    }

    function formatCardExpiry(event) {
        const input = event.currentTarget;
        const digits = input.value.replace(/\D/g, "").slice(0, 4);
        const deleting = event.nativeEvent.inputType?.startsWith("delete");
        let expiry = digits;

        if (digits.length > 2 || (digits.length === 2 && !deleting)) {
            expiry = digits.slice(0, 2) + "/" + digits.slice(2);
        }

        if (input.value !== expiry) {
            input.value = expiry;
        }
    }

    function finishOrder() {
        if (checkoutUser === null || getActiveUser() !== checkoutUser) {
            window.location.replace("/checkout/info");
            return;
        }

        if (!hasDeliveryDetails()) {
            window.location.replace("/checkout/info");
            return;
        }

        const orderTotals = calculateTotals(readCart(), delivery, appliedCode);

        if (orderTotals.count === 0) {
            window.location.replace("/cart");
            return;
        }

        const info = JSON.parse(sessionStorage.getItem(infoKey));

        const address = [
            info.address,
            info["Address 2"],
            info.city,
            info["postal-code"],
            info.country
        ];

        const order = {
            number: "SZ-" + Date.now(),
            date: new Date().toISOString(),
            items: orderTotals.items,
            total: orderTotals.total,
            name: info["first-name"] + " " + info["last-name"],
            address: address.filter(Boolean).join(", "),
            delivery: delivery,
            payment: payment
        };
        const saved = saveCheckoutOrder({
            number: order.number,
            date: order.date,
            items: order.items,
            total: order.total,
            status: "Placed"
        }, checkoutUser);

        if (!saved) {
            window.location.replace("/checkout/info");
            return;
        }

        try {
            const confirmation = { user: checkoutUser, order: order };
            sessionStorage.setItem(checkoutConfirmationKey, JSON.stringify(confirmation));
            clearCheckoutDraft();
        } catch {
            window.location.replace("/order-history#order-" + encodeURIComponent(order.number));
            return;
        }

        window.location.replace("/checkout/confirmation");
    }

    async function placeOrder(event) {
        event.preventDefault();
        if (submitting.current) return;

        submitting.current = true;
        setPlacingOrder(true);
        setOrderError("");

        try {
            if (navigator.locks) {
                await navigator.locks.request("suppzone-checkout:" + checkoutUser, finishOrder);
            } else {
                finishOrder();
            }
        } catch {
            submitting.current = false;
            setPlacingOrder(false);
            setOrderError("Could not save your order. Please try again.");
        }
    }

    if (!placingOrder && (isEmpty || needsInfo)) return null;

    let discountText = formatPrice(totals.discount);
    if (totals.discount > 0) {
        discountText = "−" + discountText;
    }

    const visibleLimit = totals.items.length > 5 ? 4 : 5;
    const visibleItems = totals.items.slice(0, visibleLimit);
    const hiddenCount = totals.items.length - visibleItems.length;

    return (
        <main className="mx-auto flex w-full max-w-[1250px] flex-col gap-14 px-4 py-10 md:px-5 font-[Inter]">

          <div className="mb-0 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

            <div>
              <p className="clarification mb-2 text-[12px] font-bold tracking-[0.25em] text-[#c5f52b]">SECURE CHECKOUT</p>
              <h1 className="mb-2 font-sans text-3xl font-black tracking-tight">Payment &amp; confirmation</h1>
              <p className="mt-2 text-sm text-gray-400">Choose how you would like to pay and complete your order.</p>
            </div>

            <p className="text-xs text-gray-500">
              <span className="text-[#596064]">01</span> Information{" "}
              <span className="mx-2 text-[#596064]">/</span>{" "}
              <span className="text-[#596064]">02</span> Review{" "}
              <span className="mx-2 text-[#596064]">/</span>{" "}
              <span className="clarification text-[#c5f52b]">03</span>{" "} Confirmation
            </p>
          </div>

          <form id="checkout-form" onSubmit={placeOrder} className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(280px,0.85fr)]">

            <section className="space-y-4">

              <section aria-labelledby="payment-heading" className="checkout-card rounded-xl border border-[#30373a] bg-[#1b1f21] p-5 sm:p-6">

                <div className="mb-5">
                  <h2 id="payment-heading" className="mb-2 text-[18px] font-bold text-white">Payment method</h2>
                  <p className="mt-0.5 text-xs text-gray-500"> Select a payment option for your order. </p>
                </div>

                <div className="space-y-2.5">

                  <div className="relative">
                    <input id="payment-card" type="radio" name="payment" value="card" checked={payment === "card"} onChange={changePayment} className="peer absolute left-4 top-6 h-5 w-5 accent-[#c5f52b]" />

                    <label htmlFor="payment-card" className="flex min-h-[63px] cursor-pointer items-center rounded-lg border border-[#363d40] bg-[#101213] py-3.5 pl-12 pr-4 transition peer-checked:border-[#c5f52b] peer-focus-visible:ring-2 peer-focus-visible:ring-[#c5f52b]">
                      <span className="text-xs font-bold text-white"> Credit or debit card </span>
                      <span className="ml-auto text-[10px] font-bold tracking-wide text-gray-500">VISA · MC</span>
                    </label>

                    {payment === "card" && (
                      <div className="checkout-fields mt-3 hidden space-y-4 rounded-lg border border-[#30373a] bg-[#101213] p-4 peer-checked:block">

                        <div>
                          <label htmlFor="card-name" className="mb-1.5 block text-xs font-semibold text-gray-300">Name on card</label>
                          <input id="card-name" type="text" autoComplete="off" autoCapitalize="characters" onChange={uppercaseCardName} required placeholder="Name as shown on card" className="w-full rounded-lg border border-[#363d40] bg-[#101213] px-3.5 py-3 text-sm text-white placeholder:text-gray-600 outline-none transition focus:border-[#c5f52b]" />
                        </div>

                        <div>
                          <label htmlFor="card-number" className="mb-1.5 block text-xs font-semibold text-gray-300">Card number</label>
                          <input id="card-number" type="text" inputMode="numeric" autoComplete="off" onChange={event => limitCardDigits(event, 19)} required pattern="[0-9]{16,19}" title="Enter 16 to 19 digits." placeholder="0000000000000000" className="w-full rounded-lg border border-[#363d40] bg-[#101213] px-3.5 py-3 text-sm text-white placeholder:text-gray-600 outline-none transition focus:border-[#c5f52b]" />
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label htmlFor="card-expiry" className="mb-1.5 block text-xs font-semibold text-gray-300">Expiry date</label>
                            <input id="card-expiry" type="text" inputMode="numeric" autoComplete="off" onChange={formatCardExpiry} required pattern="(0[1-9]|1[0-2])/[0-9]{2}" title="Enter a month from 01 to 12 and a two-digit year." placeholder="MM/YY" className="w-full rounded-lg border border-[#363d40] bg-[#101213] px-3.5 py-3 text-sm text-white placeholder:text-gray-600 outline-none transition focus:border-[#c5f52b]" />
                          </div>

                          <div>
                            <label htmlFor="card-cvc" className="mb-1.5 block text-xs font-semibold text-gray-300">Security code</label>
                            <input id="card-cvc" type="text" inputMode="numeric" autoComplete="off" onChange={event => limitCardDigits(event, 3)} required pattern="[0-9]{3}" title="Enter a three-digit security code." placeholder="CVV" className="w-full rounded-lg border border-[#363d40] bg-[#101213] px-3.5 py-3 text-sm text-white placeholder:text-gray-600 outline-none transition focus:border-[#c5f52b]" />
                          </div>
                        </div>

                        <p className="border-t border-[#30373a] pt-3 text-[11px] leading-relaxed text-gray-500"> Use sample card details.</p>
                      </div>
                    )}
                  </div>

                  <div className="relative">

                    <input id="payment-cash" type="radio" name="payment" value="cash" checked={payment === "cash"} onChange={changePayment} className="peer absolute left-4 top-6 h-5 w-5 accent-[#c5f52b]" />

                    <label htmlFor="payment-cash" className="flex min-h-[63px] cursor-pointer items-center rounded-lg border border-[#363d40] bg-[#101213] py-3.5 pl-12 pr-4 transition peer-checked:border-[#c5f52b] peer-focus-visible:ring-2 peer-focus-visible:ring-[#c5f52b]">
                      <span className="text-xs font-bold text-white"> Cash on delivery
                        <span className="mt-1 block text-[11px] font-normal leading-relaxed text-gray-500"> Pay when your order arrives. No card details needed.</span>
                      </span>
                    </label>
                  </div>
                </div>

                <p className="mt-4 flex items-start gap-2 text-[11px] leading-relaxed text-gray-500"><span aria-hidden="true" className="text-[#c5f52b]"> ● </span>{" "} Make sure your contact and delivery details are correct.</p>
              </section>

              <section aria-label="Order confirmation" className="checkout-card rounded-xl border border-[#30373a] bg-[#1b1f21] p-5 sm:p-6">

                <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-gray-300">
                  <input type="checkbox" required className="mt-0.5 h-4 w-4 shrink-0 accent-[#c5f52b]" />

                  <span>I agree to the{" "}
                    <a href="/terms-of-service" className="clarification text-[#c5f52b] underline">Terms</a>{" "}and{" "}
                    <a href="/privacy-policy" className="clarification text-[#c5f52b] underline">Privacy Policy</a>.
                  </span>
                </label>

                {orderError && <p role="alert" className="mt-4 text-sm text-red-400">{orderError}</p>}
                <button type="submit" disabled={placingOrder} className="mt-5 block w-full rounded-lg bg-[#c5f52b] px-4 py-3.5 text-center text-xs font-black uppercase tracking-wide text-[#101213] no-underline transition hover:bg-[#d4ff45] disabled:opacity-60">{placingOrder ? "Placing order..." : "Place order"}</button>
                <a href="/checkout/review" className="mt-5 flex items-center justify-center gap-2 text-xs font-semibold text-gray-400 no-underline transition hover:text-[#c5f52b]"><span aria-hidden="true">←</span>Back to review</a>
              </section>
            </section>

            <aside className="lg:sticky lg:top-6 lg:self-start">

              <section className="checkout-card flex flex-col rounded-xl border border-[#30373a] bg-[#1b1f21] p-5 sm:p-6">

                <div className="mb-5 flex items-center justify-between">

                  <div>
                    <h2 className="text-lg font-bold text-white">Order summary</h2>
                    <p className="mt-1 text-sm text-gray-400">Your order details</p>
                  </div>

                  <span className="rounded-full border border-[#363d40] px-3 py-1 text-xs text-gray-400"><span id="item-count" className="clarification text-[#c5f52b]"> {totals.count} </span>{" "} {totals.count === 1 ? "item" : "items"} </span>
                </div>

                <div id="order-items" className="border-b border-[#30373a] pb-5">
                  <ul aria-label="Products in your order" className="grid max-w-[380px] grid-cols-5 gap-2">

                    {visibleItems.map(function (item, index) {
                      let image = item.image;
                      if (image && image.startsWith("img/")) { image = "/" + image; }

                      return (
                        <li key={item.id + "-" + index} title={item.name} className="checkout-fields grid aspect-square min-w-0 place-items-center overflow-hidden rounded-lg border border-[#363d40] bg-[#101213] p-0.25">{image ? ( <img src={image} alt={item.name} className="h-full w-full object-contain"/> ) : ( <span className="text-sm text-gray-500">—</span> )}</li>
                      );
                    })}

                    {hiddenCount > 0 && (
                      <li className="checkout-fields grid aspect-square place-items-center rounded-lg border border-[#363d40] bg-[#101213] text-sm font-bold text-white">
                        <span aria-hidden="true">+{hiddenCount}</span>
                        <span className="sr-only">{hiddenCount} more products</span>
                      </li>
                    )}
                  </ul>
                </div>

                <div className="space-y-3 border-b border-[#30373a] py-5">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Subtotal</span>
                    <span id="subtotal" className="text-white"> {formatPrice(totals.subtotal)} </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Shipping</span>
                    <span id="shipping-cost" className="text-white"> {formatPrice(totals.shipping)} </span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Discount</span>
                    <span id="discount" className="clarification text-[#c5f52b]"> {discountText} </span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Taxes</span>
                    <span id="tax" className="text-gray-200"> {formatPrice(totals.tax)} </span>
                  </div>
                </div>

                <div className="mt-auto flex items-end justify-between py-5">
                  <span className="text-sm font-bold text-white">Total</span>
                  <span id="order-total" className="clarification text-xl font-black text-[#c5f52b]"> {formatPrice(totals.total)} </span>
                </div>
              </section>
            </aside>
          </form>
        </main>
    );
}
