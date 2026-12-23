
import {
    getAllAppointments,
    logoutUser
} from "./api.js";

const logoutBtn = document.getElementById("logoutBtn");
const appointmentCount = document.getElementById("appointmentCount");
const appointmentList = document.getElementById("appointmentList");
const emptyMessage = document.getElementById("emptyMessage");
const statusMessage = document.getElementById("statusMessage");


async function loadAppointments() {

    try {

        statusMessage.textContent = "Loading appointments...";
        emptyMessage.hidden = true;
        appointmentList.innerHTML = "";

        const response = await getAllAppointments();

        if (!response.success) {
            statusMessage.textContent = response.message || "Unable to fetch appointments.";
            return;
        }

        const appointments = response.data;

        appointmentCount.textContent = appointments.length;

        if (appointments.length === 0) {
            statusMessage.textContent = "";
            emptyMessage.hidden = false;
            return;
        }

        statusMessage.textContent = "";

        appointments.forEach((appointment) => {

            const patientName = appointment.patientId?.name || "Unknown Patient";
            const patientEmail = appointment.patientId?.email || "N/A";

            const doctorName = appointment.doctorId?.userId?.name || "Unknown Doctor";
            const doctorSpecialization = appointment.doctorId?.specialization || "N/A";

            const startTime = new Date(appointment.startTime).toLocaleString();
            const endTime = new Date(appointment.endTime).toLocaleString();

            const card = document.createElement("div");
            card.classList.add("appointment-card");

            card.innerHTML = `
                <div class="appointment-header">
                    <h3>${patientName}</h3>
                    <span class="appointment-status ${appointment.status}">
                        ${appointment.status}
                    </span>
                </div>

                <div class="appointment-details">
                    <p><strong>Patient Email:</strong> ${patientEmail}</p>
                    <p><strong>Doctor:</strong> ${doctorName}</p>
                    <p><strong>Specialization:</strong> ${doctorSpecialization}</p>
                    <p><strong>Start Time:</strong> ${startTime}</p>
                    <p><strong>End Time:</strong> ${endTime}</p>
                    <p><strong>Reason:</strong> ${appointment.reason}</p>
                </div>
            `;

            appointmentList.appendChild(card);

        });

    } catch (error) {

        console.error("Load appointments error:", error);
        statusMessage.textContent = "Something went wrong while loading appointments.";

    }

}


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


loadAppointments();
