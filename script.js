document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contact-form");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const formData = new FormData(form);

        try {
            const response = await fetch(form.action, {
                method: "POST",
                body: formData
            });

            if (response.ok) {
                document.getElementById("success-message").style.display = "block";
                form.reset();

                setTimeout(() => {
                    document.getElementById("success-message").style.display = "none";
                }, 3000);
            }
        } catch (error) {
            alert("Failed to send message.");
        }
    });
});