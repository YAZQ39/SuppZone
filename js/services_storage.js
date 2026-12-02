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