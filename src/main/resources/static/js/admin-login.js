
const adminLoginForm = document.getElementById("adminLoginForm");

adminLoginForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    try {

        const response = await fetch("/api/admin/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email,
                password: password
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
                '<div class="alert alert-success">Admin login successful!</div>';

            // Save admin details
            if (typeof result === "object" && result !== null) {
                sessionStorage.setItem("adminId", result.id);
            }

            setTimeout(function () {
                window.location.href = "admin-dashboard.html";
            }, 1000);

        } else {

            message.textContent = "";

            const alert = document.createElement("div");
            alert.className = "alert alert-danger";
            alert.textContent =
                typeof result === "string" ? result : "Invalid admin credentials!";

            message.appendChild(alert);
        }

    } catch (error) {

        message.innerHTML =
            '<div class="alert alert-danger">Unable to connect to server!</div>';

        console.error(error);
    }

});
