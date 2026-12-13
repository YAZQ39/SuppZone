import { useState } from "react";

const formEndpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT?.trim();
const supportEmail = "support@suppzone.com";

export function useContactForm() {
    const [feedback, setFeedback] = useState({ message: "" });
    const [sending, setSending] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        if (sending) return;

        const form = event.currentTarget;
        const name = form.elements.name.value.trim();
        const email = form.elements.email.value.trim();
        const message = form.elements.message.value.trim();

        if (!name || !email || !message) {
            setFeedback({ message: "All fields are required!" });
            return;
        }

        if (!form.elements.email.validity.valid) {
            setFeedback({ message: "Enter a valid email address!" });
            return;
        }

        if (!formEndpoint) {
            const subject = form.elements.subject;
            const title = subject ? subject.options[subject.selectedIndex].text : "SuppZone support request";
            const body = name + " (" + email + ")\n\n" + message;
            const emailLink = "mailto:" + supportEmail + "?subject=" + encodeURIComponent(title) + "&body=" + encodeURIComponent(body);

            setFeedback({ message: "Your email draft is ready.", emailLink: emailLink });
            return;
        }

        const data = new FormData(form);
        data.set("name", name);
        data.set("email", email);
        data.set("message", message);

        setSending(true);
        setFeedback({ message: "Sending your message..." });

        try {
            const response = await fetch(formEndpoint, {
                method: "POST",
                headers: { Accept: "application/json" },
                body: data
            });

            if (!response.ok) {
                setFeedback({ message: "Could not send your message. Please try again." });
                return;
            }

            form.reset();
            setFeedback({ message: "Thanks! Your message was sent." });
        } catch {
            setFeedback({ message: "Could not send your message. Please try again." });
        } finally {
            setSending(false);
        }
    }

    return { feedback, sending, handleSubmit };
}
