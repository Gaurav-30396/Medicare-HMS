
import { getPatients } from "./api.js";

const patientCount = document.getElementById("patientCount");
const patientList = document.getElementById("patientList");
const emptyMessage = document.getElementById("emptyMessage");
const statusMessage = document.getElementById("statusMessage");

async function loadPatients() {
    try {
        statusMessage.textContent = "Loading patients...";
        patientList.innerHTML = "";
        emptyMessage.style.display = "none";

        const response = await getPatients();

        if (!response.success) {
            statusMessage.textContent = response.message || "Unable to load patients.";
            patientCount.textContent = "0";
            return;
        }

        const patients = response.data;

        patientCount.textContent = patients.length;

        if (patients.length === 0) {
            statusMessage.textContent = "";
            emptyMessage.style.display = "block";
            return;
        }

        statusMessage.textContent = "";

        patients.forEach((patient) => {
            const patientCard = document.createElement("div");
            patientCard.classList.add("patient-card");

            const name = document.createElement("h3");
            name.textContent = patient.name;

            const email = document.createElement("p");
            email.textContent = `Email: ${patient.email}`;

            patientCard.append(name, email);

            patientList.appendChild(patientCard);
        });

    } catch (error) {
        console.error("Error loading patients:", error);
        statusMessage.textContent = "Something went wrong while loading patients.";
        patientCount.textContent = "0";
    }
}

loadPatients();
