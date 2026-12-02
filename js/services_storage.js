// Read cart from local storage
const storageKey = "suppzone_cart";
export const MAX_CART_QUANTITY = 10;

export function readCart() {
    try {
      const cart = JSON.parse(localStorage.getItem(storageKey) ?? "[]");

      if (!Array.isArray(cart)) return [];

      return cart.filter(
          (item) => typeof item?.id === "string" && Number.isSafeInteger(item.quantity) && item.quantity > 0,
        )
        .map((item) => ({...item,quantity: Math.min(item.quantity, MAX_CART_QUANTITY),}));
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