
import { getDoctors, createAppointment } from "./api.js";

const doctorList = document.getElementById("doctorList");
const emptyMessage = document.getElementById("emptyMessage");

// Booking form elements
const bookingFormSection = document.getElementById("bookingFormSection");
const selectedDoctor = document.getElementById("selectedDoctor");
const appointmentForm = document.getElementById("appointmentForm");
const cancelBookingBtn = document.getElementById("cancelBookingBtn");
const formMessage = document.getElementById("formMessage");

// Store the selected doctor's ID
let selectedDoctorId = null;


// Load available doctors
async function loadDoctors() {

    try {

        doctorList.innerHTML = "<p>Loading doctors...</p>";
        emptyMessage.style.display = "none";

        const result = await getDoctors();

        console.log("Doctors API Response:", result);

        if (!result.success) {
            doctorList.innerHTML = "";
            emptyMessage.textContent =
                result.message || "Unable to load doctors.";
            emptyMessage.style.display = "block";
            return;
        }

        const doctors = result.data;

        if (doctors.length === 0) {
            doctorList.innerHTML = "";
            emptyMessage.textContent =
                "No doctors are currently available.";
            emptyMessage.style.display = "block";
            return;
        }

        doctorList.innerHTML = "";

        doctors.forEach((doctor) => {

            const card = document.createElement("div");
            card.classList.add("doctor-card");

            const doctorName = document.createElement("h3");
            doctorName.textContent =
                doctor.userId?.name || "Unknown Doctor";

            const specialization = document.createElement("p");
            specialization.textContent =
                `Specialization: ${doctor.specialization || "N/A"}`;

            const qualification = document.createElement("p");
            qualification.textContent =
                `Qualification: ${doctor.qualification || "N/A"}`;

            const experience = document.createElement("p");
            experience.textContent =
                `Experience: ${doctor.experience ?? "N/A"} years`;

            const bookButton = document.createElement("button");
            bookButton.classList.add("book-btn");
            bookButton.textContent = "Book Appointment";

            // Open booking form when clicked
            bookButton.addEventListener("click", () => {

                selectedDoctorId = doctor._id;

                bookingFormSection.hidden = false;

                selectedDoctor.textContent =
                    `Booking appointment with Dr. ${doctor.userId?.name || "Unknown Doctor"}`;

                formMessage.textContent = "";

                appointmentForm.reset();

                console.log("Selected Doctor ID:", selectedDoctorId);

                bookingFormSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            });

            card.append(
                doctorName,
                specialization,
                qualification,
                experience,
                bookButton
            );

            doctorList.appendChild(card);

        });

    } catch (error) {

        console.error("Load doctors error:", error);

        doctorList.innerHTML = "";
        emptyMessage.textContent =
            "Something went wrong while loading doctors.";
        emptyMessage.style.display = "block";

    }

}


// Cancel booking
cancelBookingBtn.addEventListener("click", () => {

    bookingFormSection.hidden = true;

    appointmentForm.reset();

    selectedDoctorId = null;

    formMessage.textContent = "";

});


// Submit appointment form
appointmentForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    // Get form values
    const startTime = document.getElementById("startTime").value;
    const endTime = document.getElementById("endTime").value;
    const reason = document.getElementById("reason").value.trim();

    // Check selected doctor
    if (!selectedDoctorId) {
        formMessage.textContent = "Please select a doctor first.";
        return;
    }

    // Convert dates into Date objects
    const startDate = new Date(startTime);
    const endDate = new Date(endTime);
    const currentDate = new Date();

    // Validate start time
    if (startDate <= currentDate) {
        formMessage.textContent =
            "Appointment must be scheduled in the future.";
        return;
    }

    // Validate end time
    if (endDate <= startDate) {
        formMessage.textContent =
            "End time must be after start time.";
        return;
    }

    // Validate reason
    if (!reason) {
        formMessage.textContent =
            "Please enter the reason for your appointment.";
        return;
    }

    const submitButton = appointmentForm.querySelector(
        'button[type="submit"]'
    );

    try {

        submitButton.disabled = true;
        submitButton.textContent = "Booking...";

        formMessage.textContent = "";

        // Send appointment details to backend
        const result = await createAppointment(
            selectedDoctorId,
            startDate.toISOString(),
            endDate.toISOString(),
            reason
        );

        console.log("Appointment Response:", result);

        if (!result.success) {
            formMessage.textContent =
                result.message || "Appointment booking failed.";
            return;
        }

        formMessage.textContent =
            "Appointment booked successfully!";

        appointmentForm.reset();

        selectedDoctorId = null;

    } catch (error) {

        console.error("Appointment booking error:", error);

        formMessage.textContent =
            "Something went wrong. Please try again.";

    } finally {

        submitButton.disabled = false;
        submitButton.textContent = "Confirm Appointment";

    }

});


// Initial function call
loadDoctors();
