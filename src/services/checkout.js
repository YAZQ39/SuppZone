import { readCart } from "./services_storage.js";
import { products } from "../../js/data_products.js";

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
let discountHint = "";

if (discountMessage) {
    discountHint = discountMessage.textContent.trim();
}

function formatPrice(agorot) {
    return `₪${(agorot / 100).toFixed(2)}`;
}

function renderOrderSummary() {
  if (orderItems) {
    orderItems.replaceChildren();
  }

  let itemCount = 0;
  let subtotal = 0;

  for (const item of readCart()) {
    let product = null;

    for (const entry of products) {
      if (entry.id === item.id) {
        product = entry;
        break;
      }
    }

    if (!product || !product.name || !product.name.trim() || !Number.isFinite(product.price)) continue;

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
  let method = "standard";

  if (delivery) {
    method = delivery.value;
    sessionStorage.setItem(deliveryKey, method);
  } else {
    const savedMethod = sessionStorage.getItem(deliveryKey);
    if (savedMethod !== null) {
      method = savedMethod;
    }
  }

  let shipping = 0;
  if (itemCount > 0 && shippingPrices[method] !== undefined) {
    shipping = shippingPrices[method];
  }
  const emptyMessage = document.getElementById("empty-order-items");
  if (emptyMessage) emptyMessage.hidden = itemCount > 0;

  document.getElementById("item-count").textContent = itemCount;
  document.getElementById("subtotal").textContent = formatPrice(subtotal);
  document.getElementById("shipping-cost").textContent = formatPrice(shipping);

  const discountApplied = sessionStorage.getItem(discountKey) === discountCode;
  let discount = 0;
  if (discountApplied) {
    discount = Math.round((subtotal * discountPercent) / 100);
  }
  const discountedSubtotal = subtotal - discount;
  const tax = Math.round((discountedSubtotal * taxPercent) / 100);
  const total = discountedSubtotal + shipping + tax;

  const taxOutput = document.getElementById("tax");
  if (taxOutput) taxOutput.textContent = formatPrice(tax);

  const discountOutput = document.getElementById("discount");
  if (discount > 0) {
    discountOutput.textContent = "−" + formatPrice(discount);
  } else {
    discountOutput.textContent = formatPrice(0);
  }

  if (discountMessage) {
    delete discountMessage.dataset.state;

    if (discountApplied) {
      discountMessage.textContent = discountCode + " applied. Clear the field and select Apply to remove it.";
    } else {
      discountMessage.textContent = discountHint;
    }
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
        const savedCode = sessionStorage.getItem(discountKey);
        discountInput.value = savedCode || "";
    }
}

if (discountInput && discountButton) {
    discountButton.addEventListener("click", function () {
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

    discountInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            event.preventDefault();
            discountButton.click();
        }
    });
}

window.addEventListener("pageshow", function (event) {
    if (!event.persisted) return;

    const startFresh = sessionStorage.getItem(deliveryKey) === null;

    setTimeout(function () {
        if (startFresh) {
            const form = document.getElementById("checkout-form");
            if (form) {
                form.reset();
            }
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
        const savedInfo = sessionStorage.getItem(checkoutInfoKey);
        if (savedInfo === null) {
            return null;
        }
        return JSON.parse(savedInfo);
    } catch {
        return null;
    }
}

let infoForm = null;
if (deliveryOptions.length > 0) {
    infoForm = document.getElementById("checkout-form");
}

if (infoForm) {
  const savedInfo = readCheckoutInfo();

  for (const name of infoFields) {
    if (savedInfo && typeof savedInfo[name] === "string") {
      infoForm.elements.namedItem(name).value = savedInfo[name];
    }
  }

  infoForm.addEventListener("submit", function () {
    const info = {};

    for (const name of infoFields) {
      info[name] = infoForm.elements.namedItem(name).value.trim();
    }

    const selectedDelivery = document.querySelector('input[name="delivery"]:checked');
    let method = "standard";
    if (selectedDelivery) {
      method = selectedDelivery.value;
    }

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

  const addressParts = [
    info.address,
    info["Address 2"],
    info.city,
    info["postal-code"],
    info.country,
  ];
  const filledParts = [];
  for (const part of addressParts) {
    if (part) filledParts.push(part);
  }
  address.textContent = filledParts.join(", ");

  if (sessionStorage.getItem(deliveryKey) === "express") {
    delivery.textContent = "Express delivery";
  } else {
    delivery.textContent = "Standard delivery";
  }
}

renderDeliveryDetails();
window.addEventListener("pageshow", renderDeliveryDetails);
