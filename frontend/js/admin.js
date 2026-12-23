
import {
    logoutUser,
    getDoctors,
    getPatients,
    getDepartments,
    getAllAppointments
} from "./api.js";

const logoutBtn = document.getElementById("logoutBtn");

const doctorCount = document.getElementById("doctorCount");
const patientCount = document.getElementById("patientCount");
const appointmentCount = document.getElementById("appointmentCount");
const departmentCount = document.getElementById("departmentCount");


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


async function loadDashboardCounts() {

    try {

        const [
            doctorsResponse,
            patientsResponse,
            departmentsResponse,
            appointmentsResponse
        ] = await Promise.all([
            getDoctors(),
            getPatients(),
            getDepartments(),
            getAllAppointments()
        ]);

        if (doctorsResponse.success) {
            doctorCount.textContent = doctorsResponse.data.length;
        }

        if (patientsResponse.success) {
            patientCount.textContent = patientsResponse.data.length;
        }

        if (departmentsResponse.success) {
            departmentCount.textContent = departmentsResponse.data.length;
        }

        if (appointmentsResponse.success) {
            appointmentCount.textContent = appointmentsResponse.data.length;
        }

    } catch (error) {
        console.error("Dashboard counts error:", error);
    }

}


loadDashboardCounts();
