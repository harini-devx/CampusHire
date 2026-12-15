// CampusHire PWA Service Worker Registration

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("/service-worker.js")
            .then(() => {
                console.log("CampusHire PWA is ready!");
            })
            .catch(error => {
                console.error("Service Worker registration failed:", error);
            });
    });
}