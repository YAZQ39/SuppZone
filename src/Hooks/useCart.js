import { useEffect, useRef, useState } from "react";
import { products } from "../../js/data_products.js";
import { readCart, saveCart, getCartStorageKey, MAX_CART_QUANTITY } from "../services/services_storage.js";

export function useCart() {
    const [cart, setCart] = useState(readCart);
    const removalTimers = useRef(new Map());

    function showCart(savedCart) {
        const removingIds = new Set(removalTimers.current.keys());

        if (removingIds.size === 0) {
            setCart(savedCart);
            return;
        }

        setCart(function (currentCart) {
            const savedItems = new Map(savedCart.map(item => [item.id, item]));
            const visibleCart = [];

            for (const item of currentCart) {
                if (savedItems.has(item.id)) {
                    visibleCart.push(savedItems.get(item.id));
                    savedItems.delete(item.id);
                } else if (removingIds.has(item.id)) {
                    visibleCart.push(item);
                }
            }

            return visibleCart.concat([...savedItems.values()]);
        });
    }

    useEffect(function () {
        const timers = removalTimers.current;

        function syncCart(event) {
            if (event.type === "storage" && event.key !== getCartStorageKey() && event.key !== null) {
                return;
            }

            showCart(readCart());
        }

        window.addEventListener("storage", syncCart);
        window.addEventListener("pageshow", syncCart);

        return function () {
            window.removeEventListener("storage", syncCart);
            window.removeEventListener("pageshow", syncCart);

            for (const timer of timers.values()) {
                window.clearTimeout(timer);
            }
            timers.clear();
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
        showCart(updatedCart);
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

    function removeItem(id, restoreRow) {
        const timers = removalTimers.current;
        if (timers.has(id)) return false;

        const savedCart = readCart();
        const updatedCart = savedCart.filter(function (item) {
            return item.id !== id;
        });

        if (updatedCart.length === savedCart.length) {
            showCart(savedCart);
            return false;
        }

        if (!restoreRow) {
            updateCart(updatedCart);
            return true;
        }

        saveCart(updatedCart);

        const timer = window.setTimeout(function () {
            timers.delete(id);
            const latestCart = readCart();

            if (latestCart.some(item => item.id === id)) restoreRow();
            showCart(latestCart);
        }, 240);

        timers.set(id, timer);
        window.dispatchEvent(new Event("suppzone:cart-updated"));
        return true;
    }

    return { items, count, subtotal, changeQuantity, removeItem };
}