import { useEffect, useState } from "react";
import { calculateTotals, discountCode, formatPrice } from "../services/checkoutTotals.js";
import { readCart } from "../services/services_storage.js";

const infoKey = "suppzone_checkout_info";
const deliveryKey = "suppzone_checkout_delivery";
const discountKey = "suppzone_checkout_discount";

const infoFields = [
    "email", "first-name", "last-name", "phone",
    "address", "Address 2", "city", "postal-code", "country"
];

function readCheckoutInfo() {
    try {
        return JSON.parse(sessionStorage.getItem(infoKey)) || {};
    } catch {
        return {};
    }
}

function readDelivery() {
    if (sessionStorage.getItem(deliveryKey) === "express") {
        return "express";
    }

    return "standard";
}

function readDiscount() {
    if (sessionStorage.getItem(discountKey) === discountCode) {
        return discountCode;
    }

    return "";
}

function filterInput(input, keepAllowedCharacters) {
    const original = input.value;
    const filtered = keepAllowedCharacters(original);

    if (filtered === original) return;

    const cursor = keepAllowedCharacters(original.slice(0, input.selectionStart)).length;
    input.value = filtered;
    input.setSelectionRange(cursor, cursor);
}

function filterName(event) {
    if (event.nativeEvent.isComposing) return;

    filterInput(event.currentTarget, value => value.replace(/[^\p{L}\p{M} '’\-]/gu, ""));
}

function filterPhone(event) {
    filterInput(event.currentTarget, function (value) {
        const prefix = value.trimStart().startsWith("+") ? "+" : "";
        const digits = value.replace(/[^0-9]/g, "").slice(0, 12);

        return prefix + digits;
    });
}

function filterCity(event) {
    if (event.nativeEvent.isComposing) return;

    filterInput(event.currentTarget, value => value.replace(/\p{Nd}/gu, ""));
}

function filterPostalCode(event) {
    filterInput(event.currentTarget, value => value.replace(/[^0-9]/g, ""));
}

export function CheckoutInfo() {
    const [savedInfo] = useState(readCheckoutInfo);
    const [delivery, setDelivery] = useState(readDelivery);
    const [code, setCode] = useState(readDiscount);
    const [appliedCode, setAppliedCode] = useState(readDiscount);
    const [discountError, setDiscountError] = useState(false);

    const totals = calculateTotals(readCart(), delivery, appliedCode);
    const isEmpty = totals.count === 0;

    useEffect(function () {
        if (isEmpty) {
            window.location.replace("/cart");
        }
    }, [isEmpty]);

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

    function changeDelivery(event) {
        const method = event.target.value;
        setDelivery(method);
        setDiscountError(false);
        sessionStorage.setItem(deliveryKey, method);
    }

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

    function continueToReview(event) {
        event.preventDefault();

        if (calculateTotals(readCart(), delivery, appliedCode).count === 0) {
            window.location.replace("/cart");
            return;
        }

        const form = new FormData(event.currentTarget);
        const info = {};

        for (const field of infoFields) {
            info[field] = String(form.get(field) || "").trim();
        }

        sessionStorage.setItem(infoKey, JSON.stringify(info));
        sessionStorage.setItem(deliveryKey, delivery);
        window.location.assign("/checkout/review");
    }

    if (isEmpty) {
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

    return (
        <main className="mx-auto flex w-full max-w-[1250px] flex-col gap-14 px-4 py-10 md:px-5 font-[Inter]">

          <div className="mb-0 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="clarification mb-2 text-[12px] font-bold tracking-[0.25em] text-[#c5f52b]">SECURE CHECKOUT</p>
              <h1 className="mb-2 font-sans text-3xl font-black tracking-tight">Complete your order</h1>
              <p className="mt-2 text-sm text-gray-400">Review your details and get your essentials on the way.</p>
            </div>
            <p className="text-xs text-gray-500"><span className="clarification text-[#c5f52b]">01</span> Information <span className="mx-2 text-[#596064]">/</span> 02 Review <span className="mx-2 text-[#596064]">/</span> 03 Confirmation</p>
          </div>

          <form id="checkout-form" method="post" onSubmit={continueToReview} className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(280px,0.85fr)]">
            <div className="space-y-4">

              <section aria-labelledby="contact-heading" className="checkout-card rounded-xl border border-[#30373a] bg-[#1b1f21] p-5 sm:p-6">

                <div className="mb-5 flex items-center gap-3">

                  <span className="checkout-step flex h-7 w-7 items-center justify-center rounded-full bg-[#c5f52b]/10 text-xs font-black text-[#c5f52b]">1</span>
                  <div>
                    <h2 id="contact-heading" className="mb-2 text-[18px] font-bold text-white">Contact information</h2>
                    <p className="mt-0.4 text-xs text-gray-400">Where we can send your order updates.</p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">

                  <div className="sm:col-span-2">
                    <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-gray-300">Email address</label>
                    <input id="email" name="email" defaultValue={savedInfo["email"] || ""} type="email" autoComplete="email" placeholder="you@example.com" required pattern="[^@\s]+@[^@\s]+\.[^@\s]+" title="Enter an email address like name@example.com." className="w-full rounded-lg border border-[#363d40] bg-[#101213] px-3.5 py-3 text-sm text-white placeholder:text-gray-600 outline-none transition focus:border-[#c5f52b]" />
                  </div>

                  <div>
                    <label htmlFor="first-name" className="mb-1.5 block text-xs font-semibold text-gray-300">First name</label>
                    <input id="first-name" name="first-name" defaultValue={savedInfo["first-name"] || ""} type="text" autoComplete="given-name" onInput={filterName} onCompositionEnd={filterName} placeholder="First name" required pattern="\p{L}[\p{L}\p{M}]*(?:[ '\-’]\p{L}[\p{L}\p{M}]*)*" title="Use letters, with spaces, hyphens or apostrophes in names." className="w-full rounded-lg border border-[#363d40] bg-[#101213] px-3.5 py-3 text-sm text-white placeholder:text-gray-600 outline-none transition focus:border-[#c5f52b]" />
                  </div>

                  <div>
                    <label htmlFor="last-name" className="mb-1.5 block text-xs font-semibold text-gray-300">Last name</label>
                    <input id="last-name" name="last-name" defaultValue={savedInfo["last-name"] || ""} type="text" autoComplete="family-name" onInput={filterName} onCompositionEnd={filterName} placeholder="Last name" required pattern="\p{L}[\p{L}\p{M}]*(?:[ '\-’]\p{L}[\p{L}\p{M}]*)*" title="Use letters, with spaces, hyphens or apostrophes in names." className="w-full rounded-lg border border-[#363d40] bg-[#101213] px-3.5 py-3 text-sm text-white placeholder:text-gray-600 outline-none transition focus:border-[#c5f52b]" />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold text-gray-300">Phone number</label>
                    <input id="phone" name="phone" defaultValue={savedInfo["phone"] || ""} type="tel" inputMode="tel" autoComplete="tel" onInput={filterPhone} pattern="\+?[0-9]{7,12}" title="Use 7 to 12 digits. A plus sign is allowed at the start." placeholder="+970599123456" className="w-full rounded-lg border border-[#363d40] bg-[#101213] px-3.5 py-3 text-sm text-white placeholder:text-gray-600 outline-none transition focus:border-[#c5f52b]" />
                  </div>
                </div>
              </section>

              <section aria-labelledby="shipping-heading" className="checkout-card rounded-xl border border-[#30373a] bg-[#1b1f21] p-5 sm:p-6">

                <div className="mb-5 flex items-center gap-3">

                  <span className="checkout-step flex h-7 w-7 items-center justify-center rounded-full bg-[#c5f52b]/10 text-xs font-black text-[#c5f52b]">2</span>
                  <div>
                    <h2 id="shipping-heading" className="mb-2 text-[18px] font-bold text-white">Shipping address</h2>
                    <p className="mt-0.5 text-xs text-gray-500">Enter the address where you'd like your order delivered.</p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">

                  <div className="sm:col-span-2">
                    <label htmlFor="address" className="mb-1.5 block text-xs font-semibold text-gray-300">Street address</label>
                    <input id="address" name="address" defaultValue={savedInfo["address"] || ""} type="text" autoComplete="street-address" placeholder="Street, building, apartment" required className="w-full rounded-lg border border-[#363d40] bg-[#101213] px-3.5 py-3 text-sm text-white placeholder:text-gray-600 outline-none transition focus:border-[#c5f52b]" />
                  </div>

                  <div>
                    <label htmlFor="Address 2" className="mb-1.5 block text-xs font-semibold text-gray-300">Address line 2 <span className="font-normal text-gray-500">(optional)</span></label>
                    <input id="Address 2" name="Address 2" defaultValue={savedInfo["Address 2"] || ""} type="text" autoComplete="address-level1" placeholder="Street, building, apartment" className="w-full rounded-lg border border-[#363d40] bg-[#101213] px-3.5 py-3 text-sm text-white placeholder:text-gray-600 outline-none transition focus:border-[#c5f52b]" />
                  </div>

                  <div>
                    <label htmlFor="country" className="mb-1.5 block text-xs font-semibold text-gray-300">Country</label>
                    <select id="country" name="country" defaultValue={savedInfo["country"] || ""} autoComplete="country-name" required className="w-full rounded-lg border border-[#363d40] bg-[#101213] px-3.5 py-3 text-sm text-gray-300 placeholder:text-gray-600 outline-none transition focus:border-[#c5f52b]">
                      <option value="" disabled>Select country</option>
                      <option>Palestine</option>
                      <option>Jordan</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="postal-code" className="mb-1.5 block text-xs font-semibold text-gray-300">Postal code <span className="font-normal text-gray-500">(optional)</span></label>
                    <input id="postal-code" name="postal-code" defaultValue={savedInfo["postal-code"] || ""} type="text" inputMode="numeric" autoComplete="postal-code" onInput={filterPostalCode} pattern="[0-9]+" title="Use digits only." placeholder="Postal code" className="w-full rounded-lg border border-[#363d40] bg-[#101213] px-3.5 py-3 text-sm text-white placeholder:text-gray-600 outline-none transition focus:border-[#c5f52b]" />
                  </div>

                  <div>
                    <label htmlFor="city" className="mb-1.5 block text-xs font-semibold text-gray-300">City</label>
                    <input id="city" name="city" defaultValue={savedInfo["city"] || ""} type="text" autoComplete="address-level2" onInput={filterCity} onCompositionEnd={filterCity} placeholder="Your city" required pattern="[^\p{Nd}]+" title="Enter a city name without numbers." className="w-full rounded-lg border border-[#363d40] bg-[#101213] px-3.5 py-3 text-sm text-white placeholder:text-gray-600 outline-none transition focus:border-[#c5f52b]" />
                  </div>
                </div>
              </section>

              <section aria-labelledby="delivery-heading" className="checkout-card rounded-xl border border-[#30373a] bg-[#1b1f21] p-5 sm:p-6">

                <div className="mb-5 flex items-center gap-3">
                  <span className="checkout-step flex h-7 w-7 items-center justify-center rounded-full bg-[#c5f52b]/10 text-xs font-black text-[#c5f52b]">3</span>

                  <div>
                    <h2 id="delivery-heading" className="mb-2 text-[18px] font-bold text-white">Delivery method</h2>
                    <p className="mt-0.5 text-xs text-gray-500">Choose the option that works best for you.</p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border bg-[#101213] p-3.5 border-[#363d40] transition has-[:checked]:border-[#c5f52b]">

                    <span className="flex items-center gap-3">

                      <input type="radio" name="delivery" value="standard" checked={delivery === "standard"} onChange={changeDelivery} className="h-4 w-4 accent-[#c5f52b]" />
                      <span><span className="block text-xs font-bold text-white">Standard delivery</span><span className="mt-1 block text-[11px] text-gray-500">3–5 business days</span></span>
                    </span>

                    <span className="text-xs font-bold text-gray-200">₪25.00</span>
                  </label>

                  <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border bg-[#101213] p-3.5 border-[#363d40] transition has-[:checked]:border-[#c5f52b]">

                    <span className="flex items-center gap-3">

                      <input type="radio" name="delivery" value="express" checked={delivery === "express"} onChange={changeDelivery} className="h-4 w-4 accent-[#c5f52b]" />
                      <span><span className="block text-xs font-bold text-white">Express delivery</span><span className="mt-1 block text-[11px] text-gray-500">1–2 business days</span></span>
                    </span>

                    <span className="text-xs font-bold text-gray-200">₪40.00</span>
                  </label>
                </div>
              </section>
            </div>

            <aside aria-labelledby="summary-heading" className="checkout-card flex flex-col rounded-xl border border-[#30373a] bg-[#1b1f21] p-5 sm:p-6 lg:sticky lg:top-5 lg:min-h-[500px]">

              <div className="mb-5 flex items-center justify-between">

                <div>
                  <h2 id="summary-heading" className="text-lg font-bold text-white">Order summary</h2>
                  <p className="mt-1 text-sm text-gray-400">Your order details</p>
                </div>

                <span className="rounded-full border border-[#363d40] px-3 py-1 text-xs text-gray-400"><span id="item-count" className="clarification text-[#c5f52b]">{totals.count}</span> items</span>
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

              <button type="submit" className="block w-full rounded-lg bg-[#c5f52b] px-4 py-3.5 text-center text-xs font-black uppercase tracking-wide text-[#101213] transition hover:bg-[#d4ff45]">Continue to Review</button>
              <a href="/" className="mt-5 flex items-center justify-center gap-2 text-xs font-semibold text-gray-400 no-underline transition hover:text-[#c5f52b]"><span aria-hidden="true">←</span> Continue shopping</a>
            </aside>
          </form>
        </main>
    );
}
