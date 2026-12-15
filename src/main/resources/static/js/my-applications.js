
document.addEventListener("DOMContentLoaded", function () {

    const studentId = sessionStorage.getItem("studentId");

    if (!studentId) {
        window.location.href = "student-login.html";
        return;
    }

    const applicationsContainer =
        document.getElementById("applicationsContainer");

    const logoutButton = document.getElementById("logoutButton");

    // Load applications
    async function loadApplications() {

        try {
            const response = await fetch(
                `/api/applications/student/${studentId}`
            );

            if (!response.ok) {
                throw new Error("Unable to load applications");
            }

            const applications = await response.json();

            await displayApplications(applications);

        } catch (error) {

            applicationsContainer.innerHTML = `
                <tr>
                    <td colspan="4" class="text-center text-danger">
                        Unable to load applications.
                    </td>
                </tr>
            `;

            console.error(error);
        }
    }

    // Fetch job details and display applications
    async function displayApplications(applications) {

        applicationsContainer.innerHTML = "";

        if (!applications || applications.length === 0) {
            applicationsContainer.innerHTML = `
                <tr>
                    <td colspan="4" class="text-center">
                        You haven't applied for any jobs yet.
                    </td>
                </tr>
            `;
            return;
        }

        for (let index = 0; index < applications.length; index++) {

            const application = applications[index];

            let jobTitle = `Job #${application.jobId}`;

            // Fetch the corresponding job details
            try {
                const jobResponse = await fetch(
                    `/api/jobs/${application.jobId}`
                );

                if (jobResponse.ok) {
                    const job = await jobResponse.json();
                    jobTitle = job.jobTitle || jobTitle;
                }

            } catch (error) {
                console.error("Unable to fetch job details:", error);
            }

            const status = application.status || "Pending";

            let badgeClass = "bg-warning text-dark";

            if (status.toLowerCase() === "selected") {
                badgeClass = "bg-success";
            } else if (status.toLowerCase() === "rejected") {
                badgeClass = "bg-danger";
            }

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${index + 1}</td>

                <td>${escapeHTML(jobTitle)}</td>

                <td>${escapeHTML(application.appliedDate)}</td>

                <td>
                    <span class="badge ${badgeClass}">
                        ${escapeHTML(status)}
                    </span>
                </td>
            `;

            applicationsContainer.appendChild(row);
        }
    }

    // Escape HTML
    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, function (character) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[character];
        });
    }

    // Logout
    logoutButton.addEventListener("click", function (event) {
        event.preventDefault();
        sessionStorage.clear();
        window.location.href = "student-login.html";
    });

    loadApplications();

});
