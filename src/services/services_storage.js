// Read cart from local storage
const storageKey = "suppzone_cart";
export const MAX_CART_QUANTITY = 10;

export function readCart() {
    try {
        const cart = JSON.parse(localStorage.getItem(storageKey));

        if (!Array.isArray(cart)) {
            return [];
        }

        const validItems = [];

        for (const item of cart) {
            if (item && typeof item.id === "string" &&
                Number.isSafeInteger(item.quantity) && item.quantity > 0) {

                if (item.quantity > MAX_CART_QUANTITY) {
                    item.quantity = MAX_CART_QUANTITY;
                }

                validItems.push(item);
            }
        }

        return validItems;
    } catch {
        return [];
    }
}

// Save cart to local storage
export function saveCart(cart) {
    localStorage.setItem(storageKey, JSON.stringify(cart));
}

const favoriteKey = "suppzone_wishlist";

export function readFavorite() {
    try {
        const ids = JSON.parse(localStorage.getItem(favoriteKey));

        if (Array.isArray(ids)) {
            const favorites = [];

            for (const id of ids) {
                if (typeof id === "string" && !favorites.includes(id)) {
                    favorites.push(id);
                }
            }

            return favorites;
        }
    } catch {
        return [];
    }

    return [];
}

export function saveFavorite(ids) {
    localStorage.setItem(favoriteKey, JSON.stringify(ids));
}

export function readOrders() {
    try {
        const orders = JSON.parse(localStorage.getItem("suppzone_orders") || "[]");
        if (Array.isArray(orders)) return orders;
    } catch {
        return [];
    }

    return [];
}