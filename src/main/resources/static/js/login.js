
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    try {
        const response = await fetch("/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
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
                '<div class="alert alert-success">Login successful!</div>';

            sessionStorage.setItem("studentId", result.id);

            setTimeout(() => {
                window.location.href = "student-dashboard.html";
            }, 1000);

        } else {
            message.innerHTML =
                `<div class="alert alert-danger">${typeof result === "string" ? result : "Login failed!"}</div>`;
        }

    } catch (error) {
        message.innerHTML =
            '<div class="alert alert-danger">Unable to connect to server!</div>';

        console.error(error);
    }
});
