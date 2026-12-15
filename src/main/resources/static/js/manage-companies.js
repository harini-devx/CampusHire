
document.addEventListener("DOMContentLoaded", function () {

    const adminId = sessionStorage.getItem("adminId");

    if (!adminId) {
        window.location.href = "admin-login.html";
        return;
    }

    const tableBody = document.getElementById("companiesTableBody");
    const companyCount = document.getElementById("companyCount");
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

    async function loadCompanies() {

        try {
            const response = await fetch("/api/admin/dashboard/companies");

            if (!response.ok) {
                throw new Error("Failed to fetch companies");
            }

            const companies = await response.json();

            companyCount.textContent = `${companies.length} Companies`;

            if (companies.length === 0) {
                tableBody.innerHTML = `
                    <tr>
                        <td colspan="4" class="text-center text-muted py-4">
                            No companies registered yet.
                        </td>
                    </tr>`;
                return;
            }

            tableBody.innerHTML = companies.map(company => `
                <tr>
                    <td>${escapeHTML(company.id)}</td>
                    <td>${escapeHTML(company.companyName || company.name)}</td>
                    <td>${escapeHTML(company.email)}</td>
                    <td>${escapeHTML(company.location)}</td>
                </tr>
            `).join("");

        } catch (error) {
            console.error(error);

            message.innerHTML = `
                <div class="alert alert-danger">
                    Unable to load companies. Please try again.
                </div>`;

            tableBody.innerHTML = "";
        }
    }

    document.getElementById("logoutButton").addEventListener("click", function (event) {
        event.preventDefault();
        sessionStorage.clear();
        window.location.href = "admin-login.html";
    });

    loadCompanies();

});
