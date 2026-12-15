
const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const registerNumber = document.getElementById("registerNumber").value.trim();
    const department = document.getElementById("department").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const message = document.getElementById("message");

    if (password !== confirmPassword) {
        message.innerHTML =
            '<div class="alert alert-danger">Passwords do not match!</div>';
        return;
    }

    try {
        const response = await fetch("/api/auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                registerNumber,
                department,
                password
            })
        });

        const responseText = await response.text();

        let result;

        try {
            result = JSON.parse(responseText);
        } catch {
            result = responseText;
        }

        if (response.ok) {
            message.innerHTML =
                '<div class="alert alert-success">Registration successful! Redirecting to login...</div>';

            registerForm.reset();

            setTimeout(() => {
                window.location.href = "student-login.html";
            }, 1500);

        } else {
            const errorMessage =
                typeof result === "string"
                    ? result
                    : (result.message || "Registration failed!");

            message.innerHTML =
                `<div class="alert alert-danger">${errorMessage}</div>`;
        }

    } catch (error) {
        console.error("Registration error:", error);

        message.innerHTML =
            '<div class="alert alert-danger">Unable to connect to server!</div>';
    }
});
