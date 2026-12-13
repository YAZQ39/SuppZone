import { useEffect, useState } from "react";
import { products } from "../../js/data_products.js";
import { readCart, saveCart, getCartStorageKey, MAX_CART_QUANTITY } from "../services/services_storage.js";

export function useCart() {
    const [cart, setCart] = useState(readCart);

    useEffect(function () {
        function syncCart(event) {
            if (event.type === "storage" && event.key !== getCartStorageKey() && event.key !== null) {
                return;
            }

            setCart(readCart());
        }

        window.addEventListener("storage", syncCart);
        window.addEventListener("pageshow", syncCart);

        return function () {
            window.removeEventListener("storage", syncCart);
            window.removeEventListener("pageshow", syncCart);
        };
    }, []);

    const items = [];
    let count = 0;
    let subtotal = 0;

    for (const item of cart) {
        const product = products.find(function (product) {
            return product.id === item.id;
        });

        if (!product || !product.name?.trim() || !Number.isFinite(product.price)) continue;

        const lineTotal = product.price * item.quantity;
        items.push({ id: item.id, quantity: item.quantity, product, lineTotal });

        count += item.quantity;
        subtotal += lineTotal;
    }

    function updateCart(updatedCart) {
        saveCart(updatedCart);
        setCart(updatedCart);
        window.dispatchEvent(new Event("suppzone:cart-updated"));
    }

    function changeQuantity(id, step) {
        const updatedCart = readCart();
        const item = updatedCart.find(function (item) {
            return item.id === id;
        });

        if (!item) return;

        const nextQuantity = item.quantity + step;

        if (!Number.isSafeInteger(nextQuantity) || nextQuantity < 1 || nextQuantity > MAX_CART_QUANTITY) {
            return;
        }

        item.quantity = nextQuantity;
        updateCart(updatedCart);
    }

    function removeItem(id) {
        const updatedCart = readCart().filter(function (item) {
            return item.id !== id;
        });

        updateCart(updatedCart);
    }

    return { items, count, subtotal, changeQuantity, removeItem };
}