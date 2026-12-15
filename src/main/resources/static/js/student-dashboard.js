
document.addEventListener("DOMContentLoaded", async function () {

    const studentId = sessionStorage.getItem("studentId");

    // Check student login
    if (!studentId) {
        window.location.href = "student-login.html";
        return;
    }

    try {

        // Fetch student profile
        const profileResponse = await fetch(
            `/api/student/dashboard/${studentId}`
        );

        if (!profileResponse.ok) {
            throw new Error("Unable to load student profile");
        }

        const student = await profileResponse.json();

        document.getElementById("studentName").textContent = student.name;
        document.getElementById("studentInitial").textContent =
            student.name.charAt(0).toUpperCase();

        // Fetch student applications
        const applicationResponse = await fetch(
            `/api/applications/student/${studentId}`
        );

        if (!applicationResponse.ok) {
            throw new Error("Unable to load applications");
        }

        const applications = await applicationResponse.json();

        // Calculate application statistics
        const total = applications.length;

        const selected = applications.filter(
            app => app.status === "Selected"
        ).length;

        const pending = applications.filter(
            app => app.status === "Pending"
        ).length;

        document.getElementById("totalApplications").textContent = total;
        document.getElementById("selectedApplications").textContent = selected;
        document.getElementById("pendingApplications").textContent = pending;

    } catch (error) {

        console.error("Dashboard error:", error);
        alert("Unable to load dashboard. Please try again.");

    }

});

// Logout
document.getElementById("logoutButton").addEventListener("click", function (event) {

    event.preventDefault();

    sessionStorage.removeItem("studentId");

    window.location.href = "student-login.html";

});
