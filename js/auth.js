const sessionKey = "suppzone_demo_user";
const profileKey = "suppzone_demo_profile";
const demoPassword = "SuppZone123";
const defaultProfile = {
    "first-name": "SUPPZONE",
    "last-name": "ADMIN",
    email: "admin@suppzone.test",
    phone: "+1 (000) 000-0000",
};

const loginForm = document.getElementById("login-form");
const profileForm = document.getElementById("profile-form");

function checkSession() {
    const signedIn = sessionStorage.getItem(sessionKey) === "yes";

    if (profileForm && !signedIn) window.location.replace("auth.html");
    if (loginForm && signedIn) window.location.replace("profile.html");

    return signedIn;
}

const signedIn = checkSession();
window.addEventListener("pageshow", event => {
    if (event.persisted) checkSession();
});

if (loginForm && !signedIn) {
    loginForm.addEventListener("submit", event => {
        event.preventDefault();

        const email = loginForm.elements.email.value.trim().toLowerCase();
        const password = loginForm.elements.password.value;

        if (email !== defaultProfile.email || password !== demoPassword) {
            document.getElementById("login-message").textContent = "Incorrect email or password.";
            return;
        }

        sessionStorage.setItem(sessionKey, "yes");
        window.location.replace("profile.html");
    });
}

if (profileForm && signedIn) {
    const fieldNames = Object.keys(defaultProfile);
    const status = document.getElementById("profile-save-status");

    function showProfile(profile) {
        for (const name of fieldNames) {
            profileForm.elements[name].value = profile[name];
        }

        const first = profile["first-name"];
        const last = profile["last-name"];
        document.getElementById("profile-display-name").textContent = first + " " + last;
        document.getElementById("profile-display-email").textContent = profile.email;
        document.getElementById("profile-initials").textContent =
            (first.slice(0, 1) + last.slice(0, 1)).toUpperCase();
    }

    let savedProfile;
    try {
        savedProfile = JSON.parse(localStorage.getItem(profileKey));
    } catch {
        savedProfile = null;
    }

    const profile = { ...defaultProfile };
    for (const name of fieldNames) {
        if (typeof savedProfile?.[name] === "string") profile[name] = savedProfile[name];
    }
    showProfile(profile);

    profileForm.addEventListener("submit", event => {
        event.preventDefault();

        for (const name of fieldNames) {
            profile[name] = profileForm.elements[name].value.trim();
        }

        if (!profile["first-name"] || !profile["last-name"]) {
            status.textContent = "Enter your first and last name.";
            return;
        }

        try {
            localStorage.setItem(profileKey, JSON.stringify(profile));
            showProfile(profile);
            status.textContent = "Changes saved.";
        } catch {
            status.textContent = "Changes could not be saved.";
        }
    });

    document.getElementById("sign-out").addEventListener("click", event => {
        event.preventDefault();
        sessionStorage.removeItem(sessionKey);
        window.location.replace("auth.html");
    });
}
