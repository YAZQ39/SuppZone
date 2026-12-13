import { useState } from "react";
import { useContactForm } from "./useContactForm";

// ضع هنا رابط النموذج الخاص بك من formspree.io
const FORM_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";

export function useContactForm() {
    const [status, setStatus] = useState("idle"); // idle | sending | sent | error

    async function handleSubmit(event) {
        event.preventDefault();
        const form = event.currentTarget;
        setStatus("sending");

        try {
            const response = await fetch(FORM_ENDPOINT, {
                method: "POST",
                headers: { Accept: "application/json" },
                body: new FormData(form),
            });

            if (!response.ok) throw new Error("Request failed: " + response.status);

            form.reset();
            setStatus("sent");
        } catch (error) {
            console.error(error);
            setStatus("error");
        
        }
    }

    return { status, handleSubmit };
}