
import {
    getPatientAppointments,
    cancelAppointment
} from "./api.js";

// Fetch logged-in patient's appointments
async function loadPatientAppointments() {

    const result = await getPatientAppointments();

    console.log("Appointment API Response:", result);

    if (!result.success) {
        console.error("Failed to fetch appointments:", result.message);
        return;
    }

    const appointments = result.data;

    // Select HTML elements
    const appointmentList = document.getElementById("appointmentList");
    const emptyMessage = document.getElementById("emptyMessage");

    const totalCount = document.getElementById("totalCount");
    const confirmedCountElement = document.getElementById("confirmedCount");
    const pendingCountElement = document.getElementById("pendingCount");
    const cancelledCountElement = document.getElementById("cancelledCount");

    // Update total appointments
    totalCount.textContent = appointments.length;

    // Calculate appointments by status
    const confirmedCount = appointments.filter(
        (appointment) => appointment.status === "confirmed"
    ).length;

    const pendingCount = appointments.filter(
        (appointment) => appointment.status === "pending"
    ).length;

    const cancelledCount = appointments.filter(
        (appointment) => appointment.status === "cancelled"
    ).length;

    // Update summary counters
    confirmedCountElement.textContent = confirmedCount;
    pendingCountElement.textContent = pendingCount;
    cancelledCountElement.textContent = cancelledCount;

    // Handle empty appointments
    if (appointments.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }

    // Clear previous appointment cards
    appointmentList.innerHTML = "";

    // Dynamically render appointment cards
    appointments.forEach((appointment) => {

        const start = new Date(appointment.startTime);
        const end = new Date(appointment.endTime);

        // Show cancel button only for pending and confirmed appointments
        const cancelButton =
            appointment.status === "pending" ||
            appointment.status === "confirmed"
                ? `<button class="cancel-btn" data-id="${appointment._id}">
                        Cancel Appointment
                   </button>`
                : "";

        appointmentList.innerHTML += `
            <div class="appointment-card">

                <div class="appointment-top">
                    <h3>${appointment.doctorId.userId.name}</h3>

                    <span class="status ${appointment.status}">
                        ${appointment.status.toUpperCase()}
                    </span>
                </div>

                <div class="doctor-details">
                    <p>${appointment.doctorId.specialization}</p>
                    <p>${appointment.doctorId.qualification}</p>
                </div>

                <div class="appointment-info">

                    <div class="info-item">
                        <p>Reason</p>
                        <span>${appointment.reason}</span>
                    </div>

                    <div class="info-item">
                        <p>Date</p>
                        <span>${start.toLocaleDateString()}</span>
                    </div>

                    <div class="info-item">
                        <p>Time</p>
                        <span>
                            ${start.toLocaleTimeString()} -
                            ${end.toLocaleTimeString()}
                        </span>
                    </div>

                </div>

                ${cancelButton}

            </div>
        `;
    });

    console.log("Appointments:", appointments);
    console.log("Total appointments:", appointments.length);
}


// Handle appointment cancellation
const appointmentList = document.getElementById("appointmentList");

appointmentList.addEventListener("click", async (event) => {

    if (!event.target.classList.contains("cancel-btn")) {
        return;
    }

    const button = event.target;
    const appointmentId = button.dataset.id;

    const confirmCancel = confirm(
        "Are you sure you want to cancel this appointment?"
    );

    if (!confirmCancel) {
        return;
    }

    try {

        button.disabled = true;
        button.textContent = "Cancelling...";

        const response = await cancelAppointment(appointmentId);

        if (!response.success) {
            alert(response.message || "Unable to cancel appointment.");

            button.disabled = false;
            button.textContent = "Cancel Appointment";
            return;
        }

        alert("Appointment cancelled successfully!");

        // Fetch updated appointment data
        await loadPatientAppointments();

    } catch (error) {

        console.error("Cancellation error:", error);

        alert("Something went wrong. Please try again.");

        button.disabled = false;
        button.textContent = "Cancel Appointment";
    }
});


// Initial load
loadPatientAppointments();
