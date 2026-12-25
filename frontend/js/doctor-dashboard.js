
import {
    getProfile,
    getDoctorAppointments,
    confirmAppointment,
    rejectAppointment,
    completeAppointment,
    logoutUser
} from "./api.js";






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






let appointments = [];
let activeFilter = "all";
let messageTimeout = null;






function showMessage(message, color = "#15803D") {

    
    if (messageTimeout) {
        clearTimeout(messageTimeout);
    }

    statusMessage.textContent = message;
    statusMessage.style.color = color;
    statusMessage.style.display = "block";

    
    messageTimeout = setTimeout(() => {

        statusMessage.textContent = "";
        statusMessage.style.display = "none";

        messageTimeout = null;

    }, 3000);

}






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






function renderAppointments() {

    appointmentList.innerHTML = "";

    
    let filteredAppointments = appointments;

    if (activeFilter !== "all") {

        filteredAppointments = appointments.filter(
            appointment => appointment.status === activeFilter
        );

    }

    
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






filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        
        activeFilter = button.dataset.status;

        
        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        
        renderAppointments();

    });

});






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


        

        if (button.classList.contains("confirm-btn")) {

            response = await confirmAppointment(appointmentId);

        }


        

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


        

        if (!response.success) {

            showMessage(
                response.message || "Action failed.",
                "#B91C1C"
            );

            button.disabled = false;
            return;

        }


        

        showMessage(
            response.message || "Appointment updated successfully."
        );


        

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






async function initializeDashboard() {

    await loadDoctorProfile();

    await loadDoctorAppointments();

}

initializeDashboard();
