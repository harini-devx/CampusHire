
document.addEventListener("DOMContentLoaded", async function () {

    const studentId = sessionStorage.getItem("studentId");
    const message = document.getElementById("message");
    const profileForm = document.getElementById("profileForm");

    // Check login
    if (!studentId) {
        window.location.href = "student-login.html";
        return;
    }

    // Load student details
    try {
        const response = await fetch(`/api/student/dashboard/${studentId}`);

        if (!response.ok) {
            throw new Error("Unable to load profile");
        }

        const student = await response.json();

        document.getElementById("name").value = student.name || "";
        document.getElementById("email").value = student.email || "";
        document.getElementById("registerNumber").value =
            student.registerNumber || "";
        document.getElementById("department").value =
            student.department || "";

    } catch (error) {
        message.innerHTML =
            '<div class="alert alert-danger">Unable to load profile.</div>';
        console.error(error);
    }

    // Update student details
    profileForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const studentData = {
            name: document.getElementById("name").value.trim(),
            email: document.getElementById("email").value.trim(),
            registerNumber:
                document.getElementById("registerNumber").value.trim(),
            department: document.getElementById("department").value
        };

        try {
            const response = await fetch(
                `/api/student/dashboard/${studentId}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(studentData)
                }
            );

            const result = await response.text();

            if (response.ok) {
                message.innerHTML =
                    '<div class="alert alert-success">Profile updated successfully!</div>';
            } else {
                message.innerHTML =
                    `<div class="alert alert-danger">${result}</div>`;
            }

        } catch (error) {
            message.innerHTML =
                '<div class="alert alert-danger">Unable to update profile.</div>';
            console.error(error);
        }
    });

    // Logout
    document.getElementById("logoutButton").addEventListener("click", function (event) {
        event.preventDefault();
        sessionStorage.removeItem("studentId");
        window.location.href = "student-login.html";
    });

});
