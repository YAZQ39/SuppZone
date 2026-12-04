import { readCart } from "./services_storage.js";
import { products } from "./data_products.js";

const orderItems = document.getElementById("order-items");
const itemTemplate = document.getElementById("checkout-item-template");
const deliveryOptions = document.querySelectorAll('input[name="delivery"]');
const deliveryKey = "suppzone_checkout_delivery";
const shippingPrices = { standard: 2500, express: 4000 };

function formatPrice(agorot) {
    return `₪${(agorot / 100).toFixed(2)}`;
}

function renderOrderSummary() {
    orderItems?.replaceChildren();

    let itemCount = 0;
    let subtotal = 0;

    for (const item of readCart()) {
        const product = products.find(product => product.id === item.id);
        if (!product?.name?.trim() || !Number.isFinite(product.price)) continue;

        const lineTotal = Math.round(product.price * 100) * item.quantity;
        itemCount += item.quantity;
        subtotal += lineTotal;

        if (!orderItems || !itemTemplate) continue;

        const row = itemTemplate.content.cloneNode(true);
        row.querySelector("[data-item-name]").textContent = product.name;
        row.querySelector("[data-item-quantity]").textContent = `Quantity ${item.quantity}`;
        row.querySelector("[data-item-total]").textContent = formatPrice(lineTotal);

        const image = row.querySelector("[data-item-image]");
        if (product.image) {
            image.src = product.image;
            image.hidden = false;
        }

        orderItems.append(row);
    }

    const delivery = document.querySelector('input[name="delivery"]:checked');
    const method = delivery?.value ?? sessionStorage.getItem(deliveryKey) ?? "standard";
    if (delivery) sessionStorage.setItem(deliveryKey, method);

    const shipping = itemCount > 0 ? (shippingPrices[method] ?? 0) : 0;
    const emptyMessage = document.getElementById("empty-order-items");
    if (emptyMessage) emptyMessage.hidden = itemCount > 0;

    document.getElementById("item-count").textContent = itemCount;
    document.getElementById("subtotal").textContent = formatPrice(subtotal);
    document.getElementById("shipping-cost").textContent = formatPrice(shipping);
    document.getElementById("order-total").textContent = formatPrice(subtotal + shipping);
}

const savedDelivery = sessionStorage.getItem(deliveryKey);

for (const option of deliveryOptions) {
    if (option.value === savedDelivery) option.checked = true;
    option.addEventListener("change", renderOrderSummary);
}

window.addEventListener("pageshow", event => {
    if (event.persisted) renderOrderSummary();
});

renderOrderSummary();