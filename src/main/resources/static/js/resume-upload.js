
document.addEventListener("DOMContentLoaded", function () {

    const studentId = sessionStorage.getItem("studentId");

    if (!studentId) {
        window.location.href = "student-login.html";
        return;
    }

    const resumeForm = document.getElementById("resumeForm");
    const resumeFile = document.getElementById("resumeFile");
    const message = document.getElementById("message");
    const logoutButton = document.getElementById("logoutButton");

    // Upload resume
    resumeForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const file = resumeFile.files[0];

        if (!file) {
            showMessage("Please select your resume.", "danger");
            return;
        }

        // Check PDF format
        const allowedExtensions = [".pdf", ".doc", ".docx"];

const fileName = file.name.toLowerCase();

const isValidFile = allowedExtensions.some(extension =>
    fileName.endsWith(extension)
);

if (!isValidFile) {
    showMessage("Please upload a PDF or Word document.", "danger");
    return;
}

        const formData = new FormData();
        formData.append("file", file);

        const uploadButton = resumeForm.querySelector("button[type='submit']");

        uploadButton.disabled = true;
        uploadButton.textContent = "Uploading...";

        try {
            const response = await fetch(
                `/api/student/resume/upload/${studentId}`,
                {
                    method: "POST",
                    body: formData
                }
            );

            const result = await response.text();

            if (response.ok) {
                showMessage(
                    result || "Resume uploaded successfully!",
                    "success"
                );

                resumeForm.reset();

            } else {
                showMessage(
                    result || "Resume upload failed.",
                    "danger"
                );
            }

        } catch (error) {

            showMessage(
                "Unable to connect to the server.",
                "danger"
            );

            console.error(error);

        } finally {
            uploadButton.disabled = false;
            uploadButton.textContent = "Upload Resume";
        }
    });

    // Display messages
    function showMessage(text, type) {
        const alert = document.createElement("div");
        alert.className = `alert alert-${type}`;
        alert.textContent = text;

        message.replaceChildren(alert);
    }

    // Logout
    logoutButton.addEventListener("click", function (event) {
        event.preventDefault();
        sessionStorage.clear();
        window.location.href = "student-login.html";
    });

});
