import { sessionKey, accountKey, readSaved, moveGuestShopping, clearCheckoutDraft, checkoutConfirmationKey } from "./services_storage.js";

export { getActiveUser } from "./services_storage.js";

const profileKey = "suppzone_demo_profile";
const demoPassword = "SuppZone123";

const defaultProfile = {
    "first-name": "SUPPZONE",
    "last-name": "ADMIN",
    email: "admin@suppzone.test",
    phone: "+1 (000) 000-0000"
};

const demoEmail = defaultProfile.email.trim().toLowerCase();
export const profileFields = Object.keys(defaultProfile);

function toBase64(bytes) {
    let text = "";

    for (const byte of bytes) {
        text += String.fromCharCode(byte);
    }

    return btoa(text);
}

async function hashPassword(password, salt) {
    const saltText = atob(salt);
    const saltBytes = new Uint8Array(saltText.length);

    for (let index = 0; index < saltText.length; index++) {
        saltBytes[index] = saltText.charCodeAt(index);
    }

    const passwordBytes = new TextEncoder().encode(password);
    const key = await crypto.subtle.importKey(
        "raw", passwordBytes, "PBKDF2", false, ["deriveBits"]
    );

    const settings = {
        name: "PBKDF2",
        hash: "SHA-256",
        salt: saltBytes,
        iterations: 100000
    };

    const result = await crypto.subtle.deriveBits(settings, key, 256);
    return toBase64(new Uint8Array(result));
}

function clearCheckoutSession() {
    clearCheckoutDraft();
    sessionStorage.removeItem(checkoutConfirmationKey);
}

async function startSession(user) {
    function finishSignIn() {
        const previousUser = sessionStorage.getItem(sessionKey);
        sessionStorage.setItem(sessionKey, user);

        try {
            clearCheckoutSession();
            moveGuestShopping(user);
        } catch (error) {
            if (previousUser === null) {
                sessionStorage.removeItem(sessionKey);
            } else {
                sessionStorage.setItem(sessionKey, previousUser);
            }
            throw error;
        }
    }

    if (navigator.locks) {
        await navigator.locks.request("suppzone-guest-shopping", finishSignIn);
    } else {
        finishSignIn();
    }

    window.dispatchEvent(new Event("suppzone:shopping-account-changed"));
}

export async function login(email, password) {
    email = email.trim().toLowerCase();

    try {
        if (email === demoEmail && password === demoPassword) {
            await startSession("yes");
            return "";
        }

        const account = readSaved(accountKey(email));
        if (account) {
            const passwordHash = await hashPassword(password, account.salt);

            if (passwordHash === account.passwordHash) {
                await startSession(email);
                return "";
            }
        }

        return "Incorrect email or password.";
    } catch {
        return "Sign in is unavailable right now.";
    }
}

export async function register(name, email, password) {
    name = name.trim();
    email = email.trim().toLowerCase();
    const key = accountKey(email);

    if (name === "") {
        return "Enter your name.";
    }

    if (password.length < 8) {
        return "Use at least 8 characters for your password.";
    }

    if (email === demoEmail || readSaved(key) !== null) {
        return "An account with this email already exists.";
    }

    const parts = name.split(/\s+/);
    const profile = {
        "first-name": parts[0],
        "last-name": parts.slice(1).join(" "),
        email: email,
        phone: ""
    };

    try {
        const bytes = new Uint8Array(16);
        crypto.getRandomValues(bytes);

        const salt = toBase64(bytes);
        const passwordHash = await hashPassword(password, salt);

        if (readSaved(key) !== null) {
            return "An account with this email already exists.";
        }

        const account = { salt, passwordHash, profile };
        localStorage.setItem(key, JSON.stringify(account));
    } catch {
        return "Could not create the account. Try again.";
    }

    try {
        await startSession(email);
        return "";
    } catch {
        return "Your account was created. Log in to finish moving your saved items.";
    }
}

export function loadProfile(user) {
    const profile = {};
    const isAdmin = user === "yes";
    let savedProfile;

    if (isAdmin) {
        savedProfile = readSaved(profileKey);
    } else {
        const account = readSaved(accountKey(user));

        if (!account || !account.profile) {
            return null;
        }

        savedProfile = account.profile;
    }

    for (const field of profileFields) {
        profile[field] = defaultProfile[field];

        if (!savedProfile || typeof savedProfile[field] !== "string") {
            continue;
        }

        if (isAdmin) {
            const originalAdmin = savedProfile.defaults;
            if (!originalAdmin || originalAdmin[field] !== defaultProfile[field]) continue;
        }

        profile[field] = savedProfile[field];
    }

    return profile;
}

export function saveProfile(user, profile) {
    if (profile["first-name"] === "" || profile.email === "") {
        return "Enter your first name and email.";
    }

    try {
        if (user === "yes") {
            const saved = {};
            for (const field of profileFields) {
                saved[field] = profile[field];
            }

            saved.defaults = defaultProfile;
            localStorage.setItem(profileKey, JSON.stringify(saved));
        } else {
            const key = accountKey(user);
            const account = readSaved(key);

            if (!account || !account.profile) {
                return "Changes could not be saved.";
            }

            account.profile = profile;
            localStorage.setItem(key, JSON.stringify(account));
        }

        return "";
    } catch {
        return "Changes could not be saved.";
    }
}

export function signOut() {
    sessionStorage.removeItem(sessionKey);
    clearCheckoutSession();
    window.dispatchEvent(new Event("suppzone:shopping-account-changed"));
}
