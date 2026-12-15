
document.addEventListener("DOMContentLoaded", function () {

    const adminId = sessionStorage.getItem("adminId");

    if (!adminId) {
        window.location.href = "admin-login.html";
        return;
    }

    const tableBody = document.getElementById("jobsTableBody");
    const jobCount = document.getElementById("jobCount");
    const message = document.getElementById("message");

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, function (char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[char];
        });
    }

    async function loadJobs() {

        try {
            const response = await fetch("/api/admin/dashboard/jobs");

            if (!response.ok) {
                throw new Error("Failed to fetch jobs");
            }

            const jobs = await response.json();

            jobCount.textContent = `${jobs.length} Jobs`;

            if (jobs.length === 0) {
                tableBody.innerHTML = `
                    <tr>
                        <td colspan="7" class="text-center text-muted py-4">
                            No jobs available.
                        </td>
                    </tr>`;
                return;
            }

            tableBody.innerHTML = jobs.map(job => `
                <tr>
                    <td>${escapeHTML(job.id)}</td>
                    <td>
                        <strong>${escapeHTML(job.jobTitle)}</strong>
                        <br>
                        <small class="text-muted">
                            ${escapeHTML(job.eligibility)}
                        </small>
                    </td>
                    <td>${escapeHTML(job.companyId)}</td>
                    <td>${escapeHTML(job.location)}</td>
                    <td>${escapeHTML(job.jobType)}</td>
                    <td>₹${Number(job.salary).toLocaleString("en-IN")}</td>
                    <td>${escapeHTML(job.lastDate)}</td>
                </tr>
            `).join("");

        } catch (error) {
            console.error(error);

            message.innerHTML = `
                <div class="alert alert-danger">
                    Unable to load jobs. Please try again.
                </div>`;

            tableBody.innerHTML = "";
        }
    }

    document.getElementById("logoutButton").addEventListener("click", function (event) {
        event.preventDefault();
        sessionStorage.clear();
        window.location.href = "admin-login.html";
    });

    loadJobs();

});
