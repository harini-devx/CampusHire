
document.addEventListener("DOMContentLoaded", function () {

    const adminId = sessionStorage.getItem("adminId");

    if (!adminId) {
        window.location.href = "admin-login.html";
        return;
    }

    const totalStudents = document.getElementById("totalStudents");
    const totalCompanies = document.getElementById("totalCompanies");
    const totalJobs = document.getElementById("totalJobs");
    const totalApplications = document.getElementById("totalApplications");

    // Load dashboard statistics
    async function loadDashboard() {

        try {

            const response = await fetch("/api/admin/dashboard");

            if (!response.ok) {
                throw new Error("Unable to load dashboard statistics");
            }

            const data = await response.json();

            totalStudents.textContent = data.totalStudents ?? 0;
            totalCompanies.textContent = data.totalCompanies ?? 0;
            totalJobs.textContent = data.totalJobs ?? 0;
            totalApplications.textContent = data.totalApplications ?? 0;

        } catch (error) {

            console.error(error);

            alert("Unable to load dashboard statistics. Please try again.");

        }
    }

    // Logout
    document.getElementById("logoutButton").addEventListener("click", function (event) {

        event.preventDefault();

        sessionStorage.removeItem("adminId");

        window.location.href = "admin-login.html";

    });

    loadDashboard();

});
