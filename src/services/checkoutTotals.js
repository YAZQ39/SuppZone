import { products } from "../../js/data_products.js";
import { checkoutDiscountKey } from "./services_storage.js";

export const discountCode = "SUPP10";
const shippingPrices = { standard: 2500, express: 4000 };

export function readCheckoutDiscount() {
    if (sessionStorage.getItem(checkoutDiscountKey) === discountCode) {
        return discountCode;
    }

    return "";
}

export function formatPrice(amount) {
    return "₪" + (amount / 100).toFixed(2);
}

export function calculateTotals(cart, delivery, appliedCode) {
    const items = [];
    let count = 0;
    let subtotal = 0;

    for (const item of cart) {
        const product = products.find(function (entry) {
            return entry.id === item.id;
        });

        if (!product || !product.name || !product.name.trim()) continue;
        if (!Number.isFinite(product.price)) continue;

        const lineTotal = Math.round(product.price * 100) * item.quantity;
        count += item.quantity;
        subtotal += lineTotal;

        items.push({
            id: item.id,
            name: product.name,
            image: product.image,
            quantity: item.quantity,
            lineTotal: lineTotal
        });
    }

    let shipping = 0;
    if (count > 0) {
        shipping = shippingPrices[delivery];
    }

    let discount = 0;
    if (appliedCode === discountCode) {
        discount = Math.round(subtotal * 10 / 100);
    }

    const subtotalAfterDiscount = subtotal - discount;
    const tax = Math.round(subtotalAfterDiscount * 1 / 100);
    const total = subtotalAfterDiscount + shipping + tax;

    return { items, count, subtotal, shipping, discount, tax, total };
}
