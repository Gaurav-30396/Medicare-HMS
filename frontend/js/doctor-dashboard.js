
import {
    getProfile,
    getDoctorAppointments,
    confirmAppointment,
    rejectAppointment,
    completeAppointment,
    logoutUser
} from "./api.js";


// =========================
// DOM ELEMENTS
// =========================

const doctorName = document.getElementById("doctorName");
const logoutBtn = document.getElementById("logoutBtn");

const totalCount = document.getElementById("totalCount");
const pendingCount = document.getElementById("pendingCount");
const confirmedCount = document.getElementById("confirmedCount");
const completedCount = document.getElementById("completedCount");

const appointmentList = document.getElementById("appointmentList");
const emptyMessage = document.getElementById("emptyMessage");
const statusMessage = document.getElementById("statusMessage");

const filterButtons = document.querySelectorAll(".filter-btn");


// =========================
// GLOBAL DATA
// =========================

let appointments = [];
let activeFilter = "all";
let messageTimeout = null;


// =========================
// DISPLAY MESSAGE
// =========================

function showMessage(message, color = "#15803D") {

    // Clear previous timer
    if (messageTimeout) {
        clearTimeout(messageTimeout);
    }

    statusMessage.textContent = message;
    statusMessage.style.color = color;
    statusMessage.style.display = "block";

    // Hide message after 3 seconds
    messageTimeout = setTimeout(() => {

        statusMessage.textContent = "";
        statusMessage.style.display = "none";

        messageTimeout = null;

    }, 3000);

}


// =========================
// LOAD DOCTOR PROFILE
// =========================

async function loadDoctorProfile() {

    try {

        const result = await getProfile();

        if (!result.success) {

            showMessage(
                result.message || "Unable to load doctor profile.",
                "#B91C1C"
            );

            return;
        }

        doctorName.textContent = result.data.name;

    } catch (error) {

        console.error("Doctor profile error:", error);

        showMessage("Unable to load doctor profile.", "#B91C1C");

    }

}


// =========================
// LOAD DOCTOR APPOINTMENTS
// =========================

async function loadDoctorAppointments() {

    appointmentList.innerHTML = "<p>Loading appointments...</p>";

    emptyMessage.hidden = true;

    try {

        const result = await getDoctorAppointments();

        console.log("Doctor Appointments:", result);

        if (!result.success) {

            appointmentList.innerHTML = "";

            showMessage(
                result.message || "Unable to fetch appointments.",
                "#B91C1C"
            );

            return;
        }

        appointments = result.data || [];

        updateAppointmentCounts();
        renderAppointments();

    } catch (error) {

        console.error("Get doctor appointments error:", error);

        appointmentList.innerHTML = "";

        showMessage(
            "Something went wrong while fetching appointments.",
            "#B91C1C"
        );

    }

}


// =========================
// UPDATE SUMMARY COUNTERS
// =========================

function updateAppointmentCounts() {

    totalCount.textContent = appointments.length;

    pendingCount.textContent = appointments.filter(
        appointment => appointment.status === "pending"
    ).length;

    confirmedCount.textContent = appointments.filter(
        appointment => appointment.status === "confirmed"
    ).length;

    completedCount.textContent = appointments.filter(
        appointment => appointment.status === "completed"
    ).length;

}


// =========================
// RENDER APPOINTMENTS
// =========================

function renderAppointments() {

    appointmentList.innerHTML = "";

    // Apply status filter
    let filteredAppointments = appointments;

    if (activeFilter !== "all") {

        filteredAppointments = appointments.filter(
            appointment => appointment.status === activeFilter
        );

    }

    // Handle empty appointments
    if (filteredAppointments.length === 0) {

        emptyMessage.hidden = false;
        return;

    }

    emptyMessage.hidden = true;

    filteredAppointments.forEach(appointment => {

        const start = new Date(appointment.startTime);
        const end = new Date(appointment.endTime);

        const patientName = appointment.patientId?.name || "Unknown Patient";

        const patientEmail = appointment.patientId?.email || "Email unavailable";


        // Generate action buttons based on appointment status

        let actionButtons = "";

        if (appointment.status === "pending") {

            actionButtons = `
                <div class="action-buttons">

                    <button class="confirm-btn"
                        data-id="${appointment._id}">
                        Confirm
                    </button>

                    <button class="reject-btn"
                        data-id="${appointment._id}">
                        Reject
                    </button>

                </div>
            `;

        } else if (appointment.status === "confirmed") {

            actionButtons = `
                <div class="action-buttons">

                    <button class="complete-btn"
                        data-id="${appointment._id}">
                        Complete
                    </button>

                </div>
            `;

        }


        // Create appointment card

        const card = document.createElement("div");

        card.className = "appointment-card";

        card.innerHTML = `

            <div class="appointment-top">

                <h3>${patientName}</h3>

                <span class="status ${appointment.status}">
                    ${appointment.status.toUpperCase()}
                </span>

            </div>


            <div class="patient-details">

                <p>${patientEmail}</p>

            </div>


            <div class="appointment-info">

                <div class="info-item">

                    <p>Reason</p>

                    <span>${appointment.reason || "Not specified"}</span>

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


            ${actionButtons}

        `;

        appointmentList.appendChild(card);

    });

}


// =========================
// FILTER APPOINTMENTS
// =========================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Update active filter
        activeFilter = button.dataset.status;

        // Update active button styling
        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        // Render filtered appointments
        renderAppointments();

    });

});


// =========================
// HANDLE APPOINTMENT ACTIONS
// =========================

appointmentList.addEventListener("click", async (event) => {

    const button = event.target.closest("button");

    if (!button || button.disabled) {
        return;
    }

    const appointmentId = button.dataset.id;

    if (!appointmentId) {
        return;
    }

    let response;


    try {

        button.disabled = true;


        // Confirm appointment

        if (button.classList.contains("confirm-btn")) {

            response = await confirmAppointment(appointmentId);

        }


        // Reject appointment

        else if (button.classList.contains("reject-btn")) {

            const confirmReject = confirm(
                "Are you sure you want to reject this appointment?"
            );

            if (!confirmReject) {

                button.disabled = false;
                return;

            }

            response = await rejectAppointment(appointmentId);

        }


        // Complete appointment

        else if (button.classList.contains("complete-btn")) {

            const confirmComplete = confirm(
                "Are you sure you want to mark this appointment as completed?"
            );

            if (!confirmComplete) {

                button.disabled = false;
                return;

            }

            response = await completeAppointment(appointmentId);

        }


        else {

            button.disabled = false;
            return;

        }


        // Handle unsuccessful response

        if (!response.success) {

            showMessage(
                response.message || "Action failed.",
                "#B91C1C"
            );

            button.disabled = false;
            return;

        }


        // Show success message

        showMessage(
            response.message || "Appointment updated successfully."
        );


        // Fetch fresh data from backend

        await loadDoctorAppointments();

    } catch (error) {

        console.error("Appointment action error:", error);

        showMessage(
            "Something went wrong. Please try again.",
            "#B91C1C"
        );

        button.disabled = false;

    }

});


// =========================
// LOGOUT
// =========================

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


// =========================
// INITIALIZE DASHBOARD
// =========================

async function initializeDashboard() {

    await loadDoctorProfile();

    await loadDoctorAppointments();

}

initializeDashboard();
