
import {
    getDoctors,
    getDepartments,
    createDoctor,
    deactivateDoctor
} from "./api.js";

const addDoctorBtn = document.getElementById("addDoctorBtn");
const doctorFormSection = document.getElementById("doctorFormSection");
const doctorForm = document.getElementById("doctorForm");
const cancelBtn = document.getElementById("cancelBtn");

const departmentSelect = document.getElementById("department");
const doctorName = document.getElementById("doctorName");
const doctorEmail = document.getElementById("doctorEmail");
const doctorPassword = document.getElementById("doctorPassword");
const specialization = document.getElementById("specialization");
const qualification = document.getElementById("qualification");
const experience = document.getElementById("experience");

const statusMessage = document.getElementById("statusMessage");
const doctorList = document.getElementById("doctorList");
const emptyMessage = document.getElementById("emptyMessage");

let messageTimeout;

function showMessage(message) {
    statusMessage.textContent = message;

    clearTimeout(messageTimeout);

    messageTimeout = setTimeout(() => {
        statusMessage.textContent = "";
    }, 3000);
}

addDoctorBtn.addEventListener("click", () => {
    doctorFormSection.style.display = "block";
});

cancelBtn.addEventListener("click", () => {
    doctorFormSection.style.display = "none";
    doctorForm.reset();
    statusMessage.textContent = "";
    clearTimeout(messageTimeout);
});

async function loadDepartments() {
    try {
        const response = await getDepartments();

        if (!response.success) {
            showMessage(response.message);
            return;
        }

        departmentSelect.innerHTML = `
            <option value="">Select Department</option>
        `;

        response.data.forEach((department) => {
            const option = document.createElement("option");

            option.value = department._id;
            option.textContent = department.name;

            departmentSelect.appendChild(option);
        });

    } catch (error) {
        console.error("Error loading departments:", error);
        showMessage("Unable to load departments.");
    }
}

doctorForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    statusMessage.textContent = "";
    clearTimeout(messageTimeout);

    const name = doctorName.value.trim();
    const email = doctorEmail.value.trim();
    const password = doctorPassword.value;
    const doctorSpecialization = specialization.value.trim();
    const doctorQualification = qualification.value.trim();
    const doctorExperience = Number(experience.value);
    const departmentId = departmentSelect.value;

    if (
        !name ||
        !email ||
        !password ||
        !doctorSpecialization ||
        !doctorQualification ||
        !experience.value ||
        !departmentId
    ) {
        showMessage("Please fill all fields.");
        return;
    }

    if (
        !Number.isInteger(doctorExperience) ||
        doctorExperience < 0
    ) {
        showMessage("Please enter valid experience in whole years.");
        return;
    }

    try {
        statusMessage.textContent = "Creating doctor...";

        const response = await createDoctor(
            name,
            email,
            password,
            doctorSpecialization,
            doctorQualification,
            doctorExperience,
            departmentId
        );

        if (!response.success) {
            showMessage(response.message);
            return;
        }

        doctorForm.reset();
        doctorFormSection.style.display = "none";
        await loadDoctors();

        showMessage("Doctor created successfully!");

    } catch (error) {
        console.error("Create doctor error:", error);
        showMessage("Something went wrong. Please try again.");
    }
});
async function loadDoctors() {
    try {
        const response = await getDoctors();

        if (!response.success) {
            showMessage(response.message);
            return;
        }

        doctorList.innerHTML = "";

        if (response.data.length === 0) {
            emptyMessage.style.display = "block";
            return;
        }

        emptyMessage.style.display = "none";

        response.data.forEach((doctor) => {
            const doctorCard = document.createElement("div");
            doctorCard.classList.add("doctor-card");

            const doctorName = document.createElement("h3");
            doctorName.textContent = doctor.userId?.name || "N/A";

            const doctorEmail = document.createElement("p");
            doctorEmail.textContent = `Email: ${doctor.userId?.email || "N/A"}`;

            const doctorSpecialization = document.createElement("p");
            doctorSpecialization.textContent = `Specialization: ${doctor.specialization}`;

            const doctorQualification = document.createElement("p");
            doctorQualification.textContent = `Qualification: ${doctor.qualification}`;

            const doctorExperience = document.createElement("p");
            doctorExperience.textContent = `Experience: ${doctor.experience} years`;

            const doctorDepartment = document.createElement("p");
            doctorDepartment.textContent = `Department: ${doctor.department?.name || "N/A"}`;

            doctorCard.append(
                doctorName,
                doctorEmail,
                doctorSpecialization,
                doctorQualification,
                doctorExperience,
                doctorDepartment
            );

            doctorList.appendChild(doctorCard);
        });

    } catch (error) {
        console.error("Error loading doctors:", error);
        showMessage("Unable to load doctors.");
    }
}

loadDepartments();
loadDoctors();
