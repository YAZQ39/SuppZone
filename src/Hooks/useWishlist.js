import { useEffect, useRef, useState } from "react";
import { products } from "../../js/data_products.js";
import { readCart, saveCart, readFavorite, saveFavorite, getFavoriteStorageKey, MAX_CART_QUANTITY } from "../services/services_storage.js";

function findProduct(id) {
    const product = products.find(function (product) {
        return product.id === id;
    });

    if (!product || !product.name || !product.name.trim()) return null;
    if (!Number.isFinite(product.price)) return null;

    return product;
}

export function useWishlist() {
    const [ids, setIds] = useState(readFavorite);
    const removalTimers = useRef(new Map());

    useEffect(function () {
        const timers = removalTimers.current;

        function syncWishlist(event) {
            if (event.type === "storage") {
                const favoriteKey = getFavoriteStorageKey();
                if (event.key !== favoriteKey && event.key !== null) return;
            }

            setIds(readFavorite());
        }

        window.addEventListener("storage", syncWishlist);
        window.addEventListener("pageshow", syncWishlist);

        return function () {
            window.removeEventListener("storage", syncWishlist);
            window.removeEventListener("pageshow", syncWishlist);

            for (const timer of timers.values()) {
                window.clearTimeout(timer);
            }
            timers.clear();
        };
    }, []);

    const items = [];

    for (const id of ids) {
        const product = findProduct(id);
        if (product) items.push(product);
    }

    function removeItem(id, restoreRow) {
        const timers = removalTimers.current;
        if (timers.has(id)) return false;

        const savedIds = readFavorite();
        const remaining = savedIds.filter(function (savedId) {
            return savedId !== id;
        });

        if (remaining.length === savedIds.length) {
            setIds(remaining);
            return false;
        }

        saveFavorite(remaining);
        window.dispatchEvent(new Event("suppzone:wishlist-removing"));

        function finishRemoval() {
            timers.delete(id);

            const wasAddedAgain = readFavorite().includes(id);
            if (wasAddedAgain) {
                if (restoreRow) restoreRow();
            } else {
                setIds(function (currentIds) {
                    return currentIds.filter(function (savedId) {
                        return savedId !== id;
                    });
                });
            }

            window.dispatchEvent(new Event("suppzone:wishlist-updated"));
        }

        if (restoreRow) {
            const timer = window.setTimeout(finishRemoval, 240);
            timers.set(id, timer);
        } else {
            finishRemoval();
        }

        return true;
    }

    function addAllToCart() {
        const savedIds = readFavorite();
        const cart = readCart();
        const movedIds = [];

        for (const id of savedIds) {
            if (!findProduct(id)) continue;

            const item = cart.find(function (item) {
                return item.id === id;
            });

            if (item) {
                if (item.quantity >= MAX_CART_QUANTITY) continue;
                item.quantity += 1;
            } else {
                cart.push({ id: id, quantity: 1 });
            }

            movedIds.push(id);
        }

        if (movedIds.length === 0) return 0;

        const remaining = savedIds.filter(function (id) {
            return !movedIds.includes(id);
        });

        saveCart(cart);
        saveFavorite(remaining);
        setIds(remaining);

        return movedIds.length;
    }

    return { items, removeItem, addAllToCart };
}
