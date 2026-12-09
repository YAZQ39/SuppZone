const sessionKey = "suppzone_demo_user";
const profileKey = "suppzone_demo_profile";
const demoPassword = "SuppZone123";

const defaultProfile = {
    "first-name": "SUPPZONE",
    "last-name": "ADMIN",
    email: "admin@suppzone.test",
    phone: "+1 (000) 000-0000"
};

const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const profileForm = document.getElementById("profile-form");
const demoEmail = defaultProfile.email.trim().toLowerCase();
const profileFields = Object.keys(defaultProfile);

function accountKey(email) {
    return "suppzone_account:" + email;
}

function readSaved(key) {
    try {
        const savedText = localStorage.getItem(key);
        if (savedText !== null) {
            return JSON.parse(savedText);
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

    const encoder = new TextEncoder();
    const passwordBytes = encoder.encode(password);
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

function startSession(user) {
    sessionStorage.setItem(sessionKey, user);
    window.location.replace("profile.html");
}

function checkSession() {
    let user = sessionStorage.getItem(sessionKey);

    if (user !== null && user !== "yes") {
        const account = readSaved(accountKey(user));

        if (account === null || !account.profile) {
            user = null;
        }
    }

    if (profileForm && user === null) {
        window.location.replace("auth.html");
    }

    if (loginForm && user !== null) {
        window.location.replace("profile.html");
    }

    return user;
}

async function login(event) {
    event.preventDefault();

    const email = loginForm.elements.email.value.trim().toLowerCase();
    const password = loginForm.elements.password.value;
    const message = document.getElementById("login-message");
    message.textContent = "";

    try {
        if (email === demoEmail && password === demoPassword) {
            startSession("yes");
            return;
        }

        const account = readSaved(accountKey(email));

        if (account !== null) {
            const passwordHash = await hashPassword(password, account.salt);

            if (passwordHash === account.passwordHash) {
                startSession(email);
                return;
            }
        }

        message.textContent = "Incorrect email or password.";
    } catch {
        message.textContent = "Sign in is unavailable right now.";
    }
}

async function register(event) {
    event.preventDefault();

    const name = registerForm.elements.name.value.trim();
    const email = registerForm.elements.email.value.trim().toLowerCase();
    const password = registerForm.elements.password.value;
    const message = document.getElementById("register-message");
    const key = accountKey(email);
    message.textContent = "";

    if (name === "") {
        message.textContent = "Enter your name.";
        return;
    }

    if (password.length < 8) {
        message.textContent = "Use at least 8 characters for your password.";
        return;
    }

    if (email === demoEmail || readSaved(key) !== null) {
        message.textContent = "An account with this email already exists.";
        return;
    }

    const nameParts = name.split(/\s+/);
    const firstName = nameParts[0];
    const lastName = nameParts.slice(1).join(" ");

    const profile = {
        "first-name": firstName,
        "last-name": lastName,
        email: email,
        phone: ""
    };

    const button = registerForm.querySelector('button[type="submit"]');
    button.disabled = true;

    try {
        const randomBytes = new Uint8Array(16);
        crypto.getRandomValues(randomBytes);

        const salt = toBase64(randomBytes);
        const passwordHash = await hashPassword(password, salt);

        if (readSaved(key) !== null) {
            message.textContent = "An account with this email already exists.";
            return;
        }

        const account = {
            salt: salt,
            passwordHash: passwordHash,
            profile: profile
        };

        localStorage.setItem(key, JSON.stringify(account));
        startSession(email);
    } catch {
        message.textContent = "Could not create the account. Try again.";
    } finally {
        button.disabled = false;
    }
}

function loadProfile(user) {
    const profile = {};
    const isAdmin = user === "yes";
    let savedProfile;

    if (isAdmin) {
        savedProfile = readSaved(profileKey);
    } else {
        const account = readSaved(accountKey(user));
        savedProfile = account.profile;
    }

    for (const field of profileFields) {
        profile[field] = defaultProfile[field];

        if (!savedProfile || typeof savedProfile[field] !== "string") {
            continue;
        }

        // The Admin gets a new default when that field changes in this file.
        if (isAdmin) {
            if (!savedProfile.defaults || savedProfile.defaults[field] !== defaultProfile[field]) {
                continue;
            }
        }

        profile[field] = savedProfile[field];
    }

    return profile;
}

function showProfile(profile) {
    for (const field of profileFields) {
        profileForm.elements[field].value = profile[field];
    }

    const firstName = profile["first-name"];
    const lastName = profile["last-name"];
    const fullName = firstName + " " + lastName;
    const initials = firstName.charAt(0) + lastName.charAt(0);

    document.getElementById("profile-display-name").textContent = fullName;
    document.getElementById("profile-display-email").textContent = profile.email;
    document.getElementById("profile-initials").textContent = initials.toUpperCase();
}

function saveProfile(event) {
    event.preventDefault();

    const profile = {};
    const message = document.getElementById("profile-save-status");

    for (const field of profileFields) {
        profile[field] = profileForm.elements[field].value.trim();
    }

    if (profile["first-name"] === "" || profile.email === "") {
        message.textContent = "Enter your first name and email.";
        return;
    }

    try {
        if (activeUser === "yes") {
            profile.defaults = defaultProfile;
            localStorage.setItem(profileKey, JSON.stringify(profile));
        } else {
            const key = accountKey(activeUser);
            const account = readSaved(key);
            account.profile = profile;
            localStorage.setItem(key, JSON.stringify(account));
        }

        showProfile(profile);
        message.textContent = "Changes saved.";
    } catch {
        message.textContent = "Changes could not be saved.";
    }
}

function signOut(event) {
    event.preventDefault();
    sessionStorage.removeItem(sessionKey);
    window.location.replace("auth.html");
}

const activeUser = checkSession();

if (loginForm && activeUser === null) {
    loginForm.addEventListener("submit", login);
}

if (registerForm && activeUser === null) {
    registerForm.addEventListener("submit", register);
}

if (profileForm && activeUser !== null) {
    showProfile(loadProfile(activeUser));
    profileForm.addEventListener("submit", saveProfile);
    document.getElementById("sign-out").addEventListener("click", signOut);
}

window.addEventListener("pageshow", function (event) {
    if (!event.persisted) {
        return;
    }

    const user = checkSession();

    if (profileForm && user !== null && user !== activeUser) {
        window.location.reload();
    }
});
