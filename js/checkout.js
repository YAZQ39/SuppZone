import { readCart } from "./services_storage.js";
import { products } from "./data_products.js";

const orderItems = document.getElementById("order-items");
const itemTemplate = document.getElementById("checkout-item-template");
const deliveryOptions = document.querySelectorAll('input[name="delivery"]');
const deliveryKey = "suppzone_checkout_delivery";
const shippingPrices = { standard: 2500, express: 4000 };

const discountCode = "SUPP10";
const discountPercent = 10;
const taxPercent = 1;
const discountKey = "suppzone_checkout_discount";

const discountInput = document.getElementById("discount-code");
const discountButton = document.getElementById("apply-discount");
const discountMessage = document.getElementById("discount-message");
const discountHint = discountMessage?.textContent.trim() ?? "";

function formatPrice(agorot) {
    return `₪${(agorot / 100).toFixed(2)}`;
}

function renderOrderSummary() {
  orderItems?.replaceChildren();

  let itemCount = 0;
  let subtotal = 0;

  for (const item of readCart()) {
    const product = products.find((product) => product.id === item.id);
    if (!product?.name?.trim() || !Number.isFinite(product.price)) continue;

    const lineTotal = Math.round(product.price * 100) * item.quantity;
    itemCount += item.quantity;
    subtotal += lineTotal;

    if (!orderItems || !itemTemplate) continue;

    const row = itemTemplate.content.cloneNode(true);
    row.querySelector("[data-item-name]").textContent = product.name;
    row.querySelector("[data-item-quantity]").textContent =
      `Quantity ${item.quantity}`;
    row.querySelector("[data-item-total]").textContent = formatPrice(lineTotal);

    const image = row.querySelector("[data-item-image]");
    if (product.image) {
      image.src = product.image;
      image.hidden = false;
    }

    orderItems.append(row);
  }

  const delivery = document.querySelector('input[name="delivery"]:checked');
  const method =
    delivery?.value ?? sessionStorage.getItem(deliveryKey) ?? "standard";
  if (delivery) sessionStorage.setItem(deliveryKey, method);

  const shipping = itemCount > 0 ? (shippingPrices[method] ?? 0) : 0;
  const emptyMessage = document.getElementById("empty-order-items");
  if (emptyMessage) emptyMessage.hidden = itemCount > 0;

  document.getElementById("item-count").textContent = itemCount;
  document.getElementById("subtotal").textContent = formatPrice(subtotal);
  document.getElementById("shipping-cost").textContent = formatPrice(shipping);

  const discountApplied = sessionStorage.getItem(discountKey) === discountCode;
  const discount = discountApplied
    ? Math.round((subtotal * discountPercent) / 100)
    : 0;
  const discountedSubtotal = subtotal - discount;
  const tax = Math.round((discountedSubtotal * taxPercent) / 100);
  const total = discountedSubtotal + shipping + tax;

  const taxOutput = document.getElementById("tax");
  if (taxOutput) taxOutput.textContent = formatPrice(tax);

  document.getElementById("discount").textContent =
    discount > 0 ? `−${formatPrice(discount)}` : formatPrice(0);

  if (discountMessage) {
    delete discountMessage.dataset.state;

    discountMessage.textContent = discountApplied
        ? `${discountCode} applied. Clear the field and select Apply to remove it.`
        : discountHint;
}

  document.getElementById("order-total").textContent = formatPrice(total);
}

const savedDelivery = sessionStorage.getItem(deliveryKey);

for (const option of deliveryOptions) {
    if (option.value === savedDelivery) option.checked = true;
    option.addEventListener("change", renderOrderSummary);
}

function restoreDiscountInput() {
    if (discountInput) {
        discountInput.value = sessionStorage.getItem(discountKey) ?? "";
    }
}

if (discountInput && discountButton) {
    discountButton.addEventListener("click", () => {
        const code = discountInput.value.trim().toUpperCase();

        if (code && code !== discountCode) {
            discountMessage.dataset.state = "error";
            discountMessage.textContent = "Invalid discount code.";
            return;
        }

        if (code) {
            sessionStorage.setItem(discountKey, code);
        } else {
            sessionStorage.removeItem(discountKey);
        }

        restoreDiscountInput();
        renderOrderSummary();
    });

    discountInput.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            event.preventDefault();
            discountButton.click();
        }
    });
}

window.addEventListener("pageshow", event => {
    if (!event.persisted) return;

    const startFresh = sessionStorage.getItem(deliveryKey) === null;

    setTimeout(() => {
        if (startFresh) {
            document.getElementById("checkout-form")?.reset();
        }

        restoreDiscountInput();
        renderOrderSummary();
    }, 0);
});

restoreDiscountInput();
renderOrderSummary();

const checkoutInfoKey = "suppzone_checkout_info";

const infoFields = [
    "email", "first-name", "last-name", "phone",
    "address", "Address 2", "city", "postal-code", "country"
];

function readCheckoutInfo() {
    try {
        return JSON.parse(sessionStorage.getItem(checkoutInfoKey) ?? "null");
    } catch {
        return null;
    }
}

const infoForm = deliveryOptions.length > 0
    ? document.getElementById("checkout-form")
    : null;

if (infoForm) {
  const savedInfo = readCheckoutInfo();

  for (const name of infoFields) {
    if (typeof savedInfo?.[name] === "string") {
      infoForm.elements.namedItem(name).value = savedInfo[name];
    }
  }

  infoForm.addEventListener("submit", () => {
    const info = {};

    for (const name of infoFields) {
      info[name] = infoForm.elements.namedItem(name).value.trim();
    }

    const method =
      document.querySelector('input[name="delivery"]:checked')?.value ??
      "standard";

    sessionStorage.setItem(deliveryKey, method);
    sessionStorage.setItem(checkoutInfoKey, JSON.stringify(info));
  });
}

function renderDeliveryDetails() {
  const recipient = document.getElementById("review-recipient");
  if (!recipient) return;

  const info = readCheckoutInfo();
  const address = document.getElementById("review-address");
  const delivery = document.getElementById("review-delivery");

  if (!info) {
    recipient.textContent = "Please complete your delivery information.";
    address.textContent = "";
    delivery.textContent = "";
    return;
  }

  recipient.textContent = [info["first-name"], info["last-name"]].join(" ");

  address.textContent = [
    info.address,
    info["Address 2"],
    info.city,
    info["postal-code"],
    info.country,
  ]
    .filter(Boolean)
    .join(", ");

  delivery.textContent =
    sessionStorage.getItem(deliveryKey) === "express"
      ? "Express delivery"
      : "Standard delivery";
}

renderDeliveryDetails();
window.addEventListener("pageshow", renderDeliveryDetails);