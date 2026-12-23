import { getProfile, logoutUser } from "./api.js";

const result = await getProfile();

if (!result.success) {
    window.location.href = "login.html";
} else {
    const user = result.data;

    document.getElementById("profileName").textContent = user.name;
    document.getElementById("nameInput").value = user.name;
    document.getElementById("emailInput").value = user.email;

    document.getElementById("avatarInitial").textContent =
        user.name.charAt(0).toUpperCase();
}
const appointmentBtn = document.getElementById("appointmentBtn");

appointmentBtn.addEventListener("click", () => {
    window.location.href = "appointment.html";
});
const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", async () => {

    logoutBtn.disabled = true;
    logoutBtn.textContent = "Logging out...";

    try {

        const response = await logoutUser();

        if (!response.success) {
            alert(response.message || "Logout failed.");

            logoutBtn.disabled = false;
            logoutBtn.textContent = "Logout";

            return;
        }

        window.location.href = "index.html";

    } catch (error) {

        console.error("Logout error:", error);

        alert("Something went wrong. Please try again.");

        logoutBtn.disabled = false;
        logoutBtn.textContent = "Logout";

    }

});