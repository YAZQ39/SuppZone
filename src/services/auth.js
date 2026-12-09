const sessionKey = "suppzone_demo_user";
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

function accountKey(email) {
    return "suppzone_account:" + email;
}

function readSaved(key) {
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

function toBase64(bytes) {
    let text = "";

    for (let index = 0; index < bytes.length; index++) {
        text += String.fromCharCode(bytes[index]);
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

export async function login(email, password) {
    email = email.trim().toLowerCase();

    try {
        if (email === demoEmail && password === demoPassword) {
            sessionStorage.setItem(sessionKey, "yes");
            return "";
        }

        const account = readSaved(accountKey(email));
        if (account) {
            const passwordHash = await hashPassword(password, account.salt);

            if (passwordHash === account.passwordHash) {
                sessionStorage.setItem(sessionKey, email);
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
        sessionStorage.setItem(sessionKey, email);
        return "";
    } catch {
        return "Could not create the account. Try again.";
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

        if (isAdmin && (!savedProfile.defaults || savedProfile.defaults[field] !== defaultProfile[field])) {
            continue;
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
}
