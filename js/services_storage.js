const storageKey = "suppzone_cart";

export function readCart() {
    try {
        const cart = JSON.parse(localStorage.getItem(storageKey) ?? "[]");

        if (!Array.isArray(cart)) return [];

        return cart.filter(item =>
            typeof item?.id === "string" &&
            Number.isSafeInteger(item.quantity) &&
            item.quantity > 0
        );
    } catch {
        return [];
    }
}

export function saveCart(cart) {
    localStorage.setItem(storageKey, JSON.stringify(cart));
}

const favoriteKey = "suppzone_wishlist";

export function readFavorite() {
    try {
        const ids = JSON.parse(localStorage.getItem(favoriteKey) ?? "[]");

        if (Array.isArray(ids)) {
            return [...new Set(ids.filter(id => typeof id === "string"))];
        }
    } catch {
        return [];
    }

    return [];
}

export function saveFavorite(ids) {
    localStorage.setItem(favoriteKey, JSON.stringify(ids));
}