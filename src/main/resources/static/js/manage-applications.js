
document.addEventListener("DOMContentLoaded", function () {

    const adminId = sessionStorage.getItem("adminId");

    if (!adminId) {
        window.location.href = "admin-login.html";
        return;
    }

    const tableBody = document.getElementById("applicationsTableBody");
    const applicationCount = document.getElementById("applicationCount");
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

    async function loadApplications() {
        try {
            const [applicationResponse, studentResponse, jobResponse] =
                await Promise.all([
                    fetch("/api/admin/dashboard/applications"),
                    fetch("/api/admin/dashboard/students"),
                    fetch("/api/admin/dashboard/jobs")
                ]);

            if (!applicationResponse.ok || !studentResponse.ok || !jobResponse.ok) {
                throw new Error("Unable to fetch data");
            }

            const applications = await applicationResponse.json();
            const students = await studentResponse.json();
            const jobs = await jobResponse.json();

            applicationCount.textContent =
                `${applications.length} Applications`;

            if (applications.length === 0) {
                tableBody.innerHTML = `
                    <tr>
                        <td colspan="7" class="text-center text-muted py-4">
                            No applications available.
                        </td>
                    </tr>`;
                return;
            }

            tableBody.innerHTML = applications.map(application => {

                const student = students.find(
                    s => s.id === application.studentId
                );

                const job = jobs.find(
                    j => j.id === application.jobId
                );

                const currentStatus = application.status || "Pending";

                return `
                    <tr>
                        <td>${escapeHTML(application.id)}</td>

                        <td>
                            ${escapeHTML(student?.name || "Unknown")}
                            <br>
                            <small class="text-muted">
                                ID: ${escapeHTML(application.studentId)}
                            </small>
                        </td>

                        <td>${escapeHTML(application.jobId)}</td>

                        <td>${escapeHTML(job?.jobTitle || "Unknown Job")}</td>

                        <td>${escapeHTML(application.appliedDate)}</td>

                        <td>
                            <span class="badge ${
                                currentStatus === "Selected"
                                    ? "bg-success"
                                    : currentStatus === "Rejected"
                                    ? "bg-danger"
                                    : "bg-warning text-dark"
                            }">
                                ${escapeHTML(currentStatus)}
                            </span>
                        </td>

                        <td>
                            <select class="form-select form-select-sm status-select"
                                id="status-${application.id}">
                                <option value="Pending"
                                    ${currentStatus === "Pending" ? "selected" : ""}>
                                    Pending
                                </option>

                                <option value="Selected"
                                    ${currentStatus === "Selected" ? "selected" : ""}>
                                    Selected
                                </option>

                                <option value="Rejected"
                                    ${currentStatus === "Rejected" ? "selected" : ""}>
                                    Rejected
                                </option>
                            </select>

                            <button class="btn btn-sm btn-primary mt-2"
                                onclick="updateApplicationStatus(${application.id})">
                                Update
                            </button>
                        </td>
                    </tr>
                `;
            }).join("");

        } catch (error) {
            console.error(error);

            message.innerHTML = `
                <div class="alert alert-danger">
                    Unable to load applications. Please try again.
                </div>`;

            tableBody.innerHTML = "";
        }
    }

    window.updateApplicationStatus = async function (applicationId) {

        const statusSelect = document.getElementById(
            `status-${applicationId}`
        );

        const newStatus = statusSelect.value;

        try {
            const response = await fetch(
                `/api/applications/${applicationId}/status?status=${encodeURIComponent(newStatus)}`,
                { method: "PUT" }
            );

            const result = await response.text();

            if (response.ok) {
                message.innerHTML = `
                    <div class="alert alert-success">
                        Application status updated successfully!
                    </div>`;

                loadApplications();
            } else {
                message.innerHTML = `
                    <div class="alert alert-danger">
                        ${escapeHTML(result || "Unable to update status.")}
                    </div>`;
            }

        } catch (error) {
            console.error(error);

            message.innerHTML = `
                <div class="alert alert-danger">
                    Server connection failed.
                </div>`;
        }
    };

    document.getElementById("logoutButton").addEventListener("click", function (event) {
        event.preventDefault();
        sessionStorage.clear();
        window.location.href = "admin-login.html";
    });

    loadApplications();

});
