import { initFooterDate, initNavToggle } from "./shared.js";

document.addEventListener("DOMContentLoaded", () => {
    initFooterDate();
    initNavToggle();

    const params = new URLSearchParams(window.location.search);

    const fields = {
        "out-name": params.get("name"),
        "out-email": params.get("email"),
        "out-resourceName": params.get("resourceName"),
        "out-resourceUrl": params.get("resourceUrl"),
        "out-category": params.get("category"),
        "out-message": params.get("message") || "None provided",
        "out-timestamp": params.get("timestamp")
    };

    Object.entries(fields).forEach(([id, value]) => {
        const el = document.getElementById(id);
        if (el) {
            el.textContent = value && value.trim() !== "" ? value : "Not provided";
        }
    });
});