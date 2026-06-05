document.addEventListener("DOMContentLoaded", () => {

    // ===== Contact Form =====
    const form = document.getElementById("contact-form");

    if (form) {
        form.addEventListener("submit", async (e) => {
            e.preventDefault();

            const formData = new FormData(form);

            try {
                const response = await fetch(form.action, {
                    method: "POST",
                    body: formData
                });

                if (response.ok) {
                    const successMessage =
                        document.getElementById("success-message");

                    successMessage.style.display = "block";

                    form.reset();

                    setTimeout(() => {
                        successMessage.style.display = "none";
                    }, 3000);
                }
            } catch (error) {
                alert("Failed to send message. Please try again.");
            }
        });
    }

});