export const sessionKey = "suppzone_demo_user";
export const checkoutInfoKey = "suppzone_checkout_info";
export const checkoutDeliveryKey = "suppzone_checkout_delivery";
export const checkoutDiscountKey = "suppzone_checkout_discount";
export const checkoutConfirmationKey = "suppzone_checkout_confirmation";
export const MAX_CART_QUANTITY = 10;

const guestCartKey = "suppzone_cart";
const guestFavoriteKey = "suppzone_wishlist";

export function saveNewsletterSubscription(email) {
    const address = email.trim().toLowerCase();
    const key = "suppzone_newsletter:" + address;

    if (localStorage.getItem(key) !== null) return false;

    localStorage.setItem(key, "subscribed");
    return true;
}

export function accountKey(email) {
    return "suppzone_account:" + email;
}

export function readSaved(key) {
    try {
        const value = localStorage.getItem(key);
        if (value !== null) {
            return JSON.parse(value);
        }
    } catch {
        return null;
    }

    return null;
}

export function getActiveUser() {
    const user = sessionStorage.getItem(sessionKey);

    if (user === null || user === "yes") {
        return user;
    }

    const account = readSaved(accountKey(user));
    if (account && account.profile) {
        return user;
    }

    return null;
}

export function getCartStorageKey(user = getActiveUser()) {
    if (user === null) return guestCartKey;
    return guestCartKey + ":" + user;
}

export function getFavoriteStorageKey(user = getActiveUser()) {
    if (user === null) return guestFavoriteKey;
    return guestFavoriteKey + ":" + user;
}

// Read cart from local storage
export function readCart(user = getActiveUser()) {
    try {
        const cart = readSaved(getCartStorageKey(user));

        if (!Array.isArray(cart)) return [];

        const validItems = [];

        for (const item of cart) {
            if (!item || typeof item.id !== "string") continue;
            if (!Number.isSafeInteger(item.quantity) || item.quantity < 1) continue;

            item.quantity = Math.min(item.quantity, MAX_CART_QUANTITY);
            validItems.push(item);
        }

        return validItems;
    } catch {
        return [];
    }
}

// Save cart to local storage
export function saveCart(cart, user = getActiveUser()) {
    localStorage.setItem(getCartStorageKey(user), JSON.stringify(cart));
}

export function readFavorite(user = getActiveUser()) {
    try {
        const ids = readSaved(getFavoriteStorageKey(user));

        if (!Array.isArray(ids)) return [];

        const favorites = [];
        for (const id of ids) {
            if (typeof id === "string" && !favorites.includes(id)) {
                favorites.push(id);
            }
        }

        return favorites;
    } catch {
        return [];
    }
}

export function saveFavorite(ids, user = getActiveUser()) {
    localStorage.setItem(getFavoriteStorageKey(user), JSON.stringify(ids));
}

export function moveGuestShopping(user) {
    const guestCart = readCart(null);
    if (guestCart.length > 0) {
        const accountCart = readCart(user);

        for (const guestItem of guestCart) {
            const accountItem = accountCart.find(function (item) {
                return item.id === guestItem.id;
            });

            if (accountItem) {
                accountItem.quantity = Math.min(accountItem.quantity + guestItem.quantity, MAX_CART_QUANTITY);
            } else {
                accountCart.push(guestItem);
            }
        }

        saveCart(accountCart, user);
        localStorage.removeItem(guestCartKey);
    }

    const guestFavorites = readFavorite(null);
    if (guestFavorites.length > 0) {
        const accountFavorites = readFavorite(user);

        for (const id of guestFavorites) {
            if (!accountFavorites.includes(id)) accountFavorites.push(id);
        }

        saveFavorite(accountFavorites, user);
        localStorage.removeItem(guestFavoriteKey);
    }
}

function getOrdersStorageKey(user) {
    return "suppzone_orders:" + user;
}

export function readOrders() {
    const user = getActiveUser();
    if (user === null) return [];

    const orders = readSaved(getOrdersStorageKey(user));
    if (Array.isArray(orders)) return orders;

    return [];
}

export function saveCheckoutOrder(order, user) {
    if (user === null || getActiveUser() !== user) return false;

    const key = getOrdersStorageKey(user);
    const previousOrders = localStorage.getItem(key);
    const orders = readOrders();
    orders.unshift(order);
    localStorage.setItem(key, JSON.stringify(orders));

    try {
        localStorage.removeItem(getCartStorageKey(user));
    } catch (error) {
        if (previousOrders === null) {
            localStorage.removeItem(key);
        } else {
            localStorage.setItem(key, previousOrders);
        }
        throw error;
    }

    return true;
}

export function readCheckoutInfo() {
    try {
        return JSON.parse(sessionStorage.getItem(checkoutInfoKey)) || {};
    } catch {
        return {};
    }
}

export function hasDeliveryDetails(info) {
    const requiredFields = ["email", "first-name", "last-name", "address", "city", "country"];

    for (const field of requiredFields) {
        const value = info[field];
        if (typeof value !== "string" || value.trim() === "") return false;
    }

    return true;
}

export function readCheckoutDelivery() {
    if (sessionStorage.getItem(checkoutDeliveryKey) === "express") {
        return "express";
    }

    return "standard";
}

export function saveCheckoutDiscount(code) {
    if (code === "") {
        sessionStorage.removeItem(checkoutDiscountKey);
    } else {
        sessionStorage.setItem(checkoutDiscountKey, code);
    }
}

export function clearCheckoutDraft() {
    sessionStorage.removeItem(checkoutInfoKey);
    sessionStorage.removeItem(checkoutDeliveryKey);
    sessionStorage.removeItem(checkoutDiscountKey);
}