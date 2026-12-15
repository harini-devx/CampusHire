
document.addEventListener("DOMContentLoaded", function () {

    const studentId = sessionStorage.getItem("studentId");

    if (!studentId) {
        window.location.href = "student-login.html";
        return;
    }

    const jobsContainer = document.getElementById("jobsContainer");
    const searchInput = document.getElementById("searchInput");
    const searchButton = document.getElementById("searchButton");
    const message = document.getElementById("message");
    const logoutButton = document.getElementById("logoutButton");

    let allJobs = [];

    // Load jobs
    async function loadJobs() {
        try {
            const response = await fetch("/api/jobs");

            if (!response.ok) {
                throw new Error("Unable to load jobs");
            }

            allJobs = await response.json();
            displayJobs(allJobs);

        } catch (error) {
            jobsContainer.innerHTML =
                '<div class="col-12 alert alert-danger">Unable to load jobs.</div>';
            console.error(error);
        }
    }

    // Display job cards
    function displayJobs(jobs) {

        jobsContainer.innerHTML = "";

        if (jobs.length === 0) {
            jobsContainer.innerHTML =
                '<div class="col-12 text-center">No jobs found.</div>';
            return;
        }

        jobs.forEach(function (job) {

            const card = document.createElement("div");
            card.className = "col-md-6 col-lg-4";

            card.innerHTML = `
                <div class="card h-100 shadow-sm border-0">
                    <div class="card-body d-flex flex-column">

                        <h5 class="card-title">
                            ${escapeHTML(job.jobTitle)}
                        </h5>

                        <p class="text-primary fw-semibold">
                            ${escapeHTML(job.location)}
                        </p>

                        <p>${escapeHTML(job.description)}</p>

                        <p><strong>Job Type:</strong> ${escapeHTML(job.jobType)}</p>

                        <p><strong>Eligibility:</strong> ${escapeHTML(job.eligibility)}</p>

                        <p><strong>Salary:</strong> ₹${Number(job.salary).toLocaleString("en-IN")}</p>

                        <p><strong>Last Date:</strong> ${escapeHTML(job.lastDate)}</p>

                        <button class="btn btn-primary mt-auto apply-button">
                            Apply Now
                        </button>

                    </div>
                </div>
            `;

            const applyButton = card.querySelector(".apply-button");

            applyButton.addEventListener("click", function () {
                applyForJob(job.id, applyButton);
            });

            jobsContainer.appendChild(card);
        });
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

    // Apply for a job
    async function applyForJob(jobId, button) {

        button.disabled = true;
        button.textContent = "Applying...";

        try {
            const response = await fetch(
                `/api/applications/apply/${studentId}/${jobId}`,
                { method: "POST" }
            );

            const result = await response.text();

            if (response.ok) {
                message.innerHTML =
                    '<div class="alert alert-success">Application submitted successfully!</div>';

                button.textContent = "Applied";

            } else {
                message.innerHTML =
                    `<div class="alert alert-danger">${escapeHTML(result || "Unable to apply.")}</div>`;

                button.disabled = false;
                button.textContent = "Apply Now";
            }

        } catch (error) {
            message.innerHTML =
                '<div class="alert alert-danger">Server connection failed.</div>';

            button.disabled = false;
            button.textContent = "Apply Now";

            console.error(error);
        }
    }

    // Search jobs
    function searchJobs() {

        const searchText = searchInput.value.trim().toLowerCase();

        const filteredJobs = allJobs.filter(function (job) {

            return (
                (job.jobTitle || "").toLowerCase().includes(searchText) ||
                (job.location || "").toLowerCase().includes(searchText)
            );
        });

        displayJobs(filteredJobs);
    }

    searchButton.addEventListener("click", searchJobs);
    searchInput.addEventListener("input", searchJobs);

    // Logout
    logoutButton.addEventListener("click", function (event) {
        event.preventDefault();
        sessionStorage.clear();
        window.location.href = "student-login.html";
    });

    loadJobs();

});
