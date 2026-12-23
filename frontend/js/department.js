
import {
    getDepartments,
    createDepartment,
    deactivateDepartment,
    getDeactivatedDepartments,
    activateDepartment
} from "./api.js";


// DOM ELEMENTS
const departmentList = document.getElementById("departmentList");
const emptyMessage = document.getElementById("emptyMessage");

const deactivatedDepartmentList = document.getElementById("deactivatedDepartmentList");
const deactivatedEmptyMessage = document.getElementById("deactivatedEmptyMessage");

const createBtn = document.getElementById("createBtn");
const createForm = document.getElementById("createForm");
const departmentForm = document.getElementById("departmentForm");

const departmentName = document.getElementById("departmentName");
const departmentDescription = document.getElementById("departmentDescription");

const cancelBtn = document.getElementById("cancelBtn");
const statusMessage = document.getElementById("statusMessage");


// CREATE DEPARTMENT CARD
function createDepartmentCard(department, isActive) {

    const card = document.createElement("div");
    card.classList.add("department-card");

    const name = document.createElement("h3");
    name.textContent = department.name;

    const description = document.createElement("p");
    description.textContent = department.description;

    const actionBtn = document.createElement("button");

    if (isActive) {

        // DEACTIVATE BUTTON
        actionBtn.textContent = "Deactivate";

        actionBtn.addEventListener("click", async () => {

            const confirmed = confirm(
                `Are you sure you want to deactivate ${department.name}?`
            );

            if (!confirmed) return;

            const result = await deactivateDepartment(department._id);

            statusMessage.textContent = result.message;

            if (result.success) {
                await loadDepartments();
            }

        });

    } else {

        // ACTIVATE BUTTON
        actionBtn.textContent = "Activate";

        actionBtn.addEventListener("click", async () => {

            const confirmed = confirm(
                `Are you sure you want to activate ${department.name}?`
            );

            if (!confirmed) return;

            const result = await activateDepartment(department._id);

            statusMessage.textContent = result.message;

            if (result.success) {
                await loadDepartments();
            }

        });

    }

    card.appendChild(name);
    card.appendChild(description);
    card.appendChild(actionBtn);

    return card;
}


// FETCH AND DISPLAY DEPARTMENTS
async function loadDepartments() {

    // FETCH ACTIVE DEPARTMENTS
    const result = await getDepartments();

    if (result.success) {

        const departments = result.data;

        departmentList.innerHTML = "";

        if (departments.length === 0) {

            emptyMessage.style.display = "block";

        } else {

            emptyMessage.style.display = "none";

            departments.forEach((department) => {

                const card = createDepartmentCard(department, true);

                departmentList.appendChild(card);

            });

        }

    } else {

        statusMessage.textContent = result.message;

    }


    // FETCH DEACTIVATED DEPARTMENTS
    const deactivatedResult = await getDeactivatedDepartments();

    if (deactivatedResult.success) {

        const departments = deactivatedResult.data;

        deactivatedDepartmentList.innerHTML = "";

        if (departments.length === 0) {

            deactivatedEmptyMessage.style.display = "block";

        } else {

            deactivatedEmptyMessage.style.display = "none";

            departments.forEach((department) => {

                const card = createDepartmentCard(department, false);

                deactivatedDepartmentList.appendChild(card);

            });

        }

    } else {

        statusMessage.textContent = deactivatedResult.message;

    }

}


// SHOW CREATE FORM
createBtn.addEventListener("click", () => {

    createForm.style.display = "block";

});


// HIDE CREATE FORM
cancelBtn.addEventListener("click", () => {

    createForm.style.display = "none";

    departmentForm.reset();

});


// CREATE DEPARTMENT
departmentForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const name = departmentName.value.trim();

    const description = departmentDescription.value.trim();

    if (!name || !description) {

        statusMessage.textContent = "Please fill in all fields.";

        return;

    }

    const result = await createDepartment(name, description);

    statusMessage.textContent = result.message;

    if (result.success) {

        departmentForm.reset();

        createForm.style.display = "none";

        await loadDepartments();

    }

});


// INITIAL LOAD
loadDepartments();
