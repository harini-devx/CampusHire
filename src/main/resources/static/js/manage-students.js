
document.addEventListener("DOMContentLoaded", function () {

    const adminId = sessionStorage.getItem("adminId");

    if (!adminId) {
        window.location.href = "admin-login.html";
        return;
    }

    const tableBody = document.getElementById("studentsTableBody");
    const studentCount = document.getElementById("studentCount");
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

    async function loadStudents() {

        try {
            const response = await fetch("/api/admin/dashboard/students");

            if (!response.ok) {
                throw new Error("Failed to fetch students");
            }

            const students = await response.json();

            studentCount.textContent = `${students.length} Students`;

            if (students.length === 0) {
                tableBody.innerHTML = `
                    <tr>
                        <td colspan="5" class="text-center">
                            No students registered yet.
                        </td>
                    </tr>`;
                return;
            }

            tableBody.innerHTML = students.map(student => `
                <tr>
                    <td>${escapeHTML(student.id)}</td>
                    <td>${escapeHTML(student.name)}</td>
                    <td>${escapeHTML(student.email)}</td>
                    <td>${escapeHTML(student.registerNumber)}</td>
                    <td>${escapeHTML(student.department)}</td>
                </tr>
            `).join("");

        } catch (error) {
            console.error(error);

            message.innerHTML = `
                <div class="alert alert-danger">
                    Unable to load students. Please try again.
                </div>`;

            tableBody.innerHTML = "";
        }
    }

    document.getElementById("logoutButton").addEventListener("click", function (event) {
        event.preventDefault();
        sessionStorage.clear();
        window.location.href = "admin-login.html";
    });

    loadStudents();

});
