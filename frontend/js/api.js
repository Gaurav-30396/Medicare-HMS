
export async function registerUser(name, email, password) {

    try {
        const response = await fetch(
            "http://127.0.0.1:8000/api/v1/users/register",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name,
                    email,
                    password
                })
            }
        );

        return await response.json();

    } catch (error) {
        console.error("Registration error:", error);

        return {
            success: false,
            message: "Something went wrong. Please try again."
        };
    }
}


export async function loginUser(email, password) {

    try {
        const response = await fetch(
            "http://127.0.0.1:8000/api/v1/users/login",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    email,
                    password
                })
            }
        );

        return await response.json();

    } catch (error) {
        console.error("Login error:", error);

        return {
            success: false,
            message: "Something went wrong. Please try again."
        };
    }
}


export async function getProfile() {

    try {
        const response = await fetch(
            "http://127.0.0.1:8000/api/v1/users/getProfile",
            {
                method: "GET",
                credentials: "include"
            }
        );

        return await response.json();

    } catch (error) {
        console.error("Get profile error:", error);

        return {
            success: false,
            message: "Something went wrong. Please try again."
        };
    }
}


export async function getPatientAppointments() {

    try {
        const response = await fetch(
            "http://127.0.0.1:8000/api/v1/appointments/my-appointments",
            {
                method: "GET",
                credentials: "include"
            }
        );

        return await response.json();

    } catch (error) {
        console.error("Get appointments error:", error);

        return {
            success: false,
            message: "Something went wrong. Please try again."
        };
    }
}


export async function getDoctors() {

    try {
        const response = await fetch(
            "http://127.0.0.1:8000/api/v1/doctors/getDoctors",
            {
                method: "GET",
                credentials: "include"
            }
        );

        return await response.json();

    } catch (error) {
        console.error("Get doctors error:", error);

        return {
            success: false,
            message: "Something went wrong. Please try again."
        };
    }
}


export async function getDepartments() {

    try {
        const response = await fetch(
            "http://127.0.0.1:8000/api/v1/departments/getDepartments",
            {
                method: "GET",
                credentials: "include"
            }
        );

        return await response.json();

    } catch (error) {
        console.error("Get departments error:", error);

        return {
            success: false,
            message: "Something went wrong. Please try again."
        };
    }
}


export async function createDepartment(name, description) {

    try {
        const response = await fetch(
            "http://127.0.0.1:8000/api/v1/departments/createDepartment",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    name,
                    description
                })
            }
        );

        return await response.json();

    } catch (error) {
        console.error("Create department error:", error);

        return {
            success: false,
            message: "Something went wrong. Please try again."
        };
    }
}


export async function deactivateDepartment(departmentId) {

    try {
        const response = await fetch(
            `http://127.0.0.1:8000/api/v1/departments/${departmentId}/deactivate`,
            {
                method: "PATCH",
                credentials: "include"
            }
        );

        return await response.json();

    } catch (error) {
        console.error("Deactivate department error:", error);

        return {
            success: false,
            message: "Something went wrong. Please try again."
        };
    }
}


export async function getDeactivatedDepartments() {

    try {
        const response = await fetch(
            "http://127.0.0.1:8000/api/v1/departments/getDeactivatedDepartments",
            {
                method: "GET",
                credentials: "include"
            }
        );

        return await response.json();

    } catch (error) {
        console.error("Get deactivated departments error:", error);

        return {
            success: false,
            message: "Something went wrong. Please try again."
        };
    }
}


export async function activateDepartment(departmentId) {

    try {
        const response = await fetch(
            `http://127.0.0.1:8000/api/v1/departments/${departmentId}/activate`,
            {
                method: "PATCH",
                credentials: "include"
            }
        );

        return await response.json();

    } catch (error) {
        console.error("Activate department error:", error);

        return {
            success: false,
            message: "Something went wrong. Please try again."
        };
    }
}


export async function createDoctor(
    name,
    email,
    password,
    specialization,
    qualification,
    experience,
    departmentId
) {

    try {
        const response = await fetch(
            "http://127.0.0.1:8000/api/v1/doctors/create-doctor",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    name,
                    email,
                    password,
                    specialization,
                    qualification,
                    experience,
                    departmentId
                })
            }
        );

        return await response.json();

    } catch (error) {
        console.error("Create doctor error:", error);

        return {
            success: false,
            message: "Something went wrong. Please try again."
        };
    }
}


export async function deactivateDoctor(doctorId) {

    try {
        const response = await fetch(
            `http://127.0.0.1:8000/api/v1/doctors/${doctorId}/deactivate`,
            {
                method: "PATCH",
                credentials: "include"
            }
        );

        return await response.json();

    } catch (error) {
        console.error("Deactivate doctor error:", error);

        return {
            success: false,
            message: "Something went wrong. Please try again."
        };
    }
}


export async function getPatients() {

    try {
        const response = await fetch(
            "http://127.0.0.1:8000/api/v1/users/getPatients",
            {
                method: "GET",
                credentials: "include"
            }
        );

        return await response.json();

    } catch (error) {
        console.error("Get patients error:", error);

        return {
            success: false,
            message: "Unable to fetch patients."
        };
    }
}


export async function logoutUser() {

    try {
        const response = await fetch(
            "http://127.0.0.1:8000/api/v1/users/logout",
            {
                method: "POST",
                credentials: "include"
            }
        );

        return await response.json();

    } catch (error) {
        console.error("Logout error:", error);

        return {
            success: false,
            message: "Unable to logout. Please try again."
        };
    }
}


export async function getAllAppointments() {

    try {
        const response = await fetch(
            "http://127.0.0.1:8000/api/v1/appointments/admin/all",
            {
                method: "GET",
                credentials: "include"
            }
        );

        return await response.json();

    } catch (error) {
        console.error("Get all appointments error:", error);

        return {
            success: false,
            message: "Unable to fetch appointments."
        };
    }
}


// Book appointment
export async function createAppointment(
    doctorId,
    startTime,
    endTime,
    reason
) {

    try {
        const response = await fetch(
            "http://127.0.0.1:8000/api/v1/appointments/book",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    doctorId,
                    startTime,
                    endTime,
                    reason
                })
            }
        );

        return await response.json();

    } catch (error) {
        console.error("Book appointment error:", error);

        return {
            success: false,
            message: "Unable to book appointment."
        };
    }
}

// Cancel appointment
export async function cancelAppointment(appointmentId) {

    try {
        const response = await fetch(
            `http://127.0.0.1:8000/api/v1/appointments/${appointmentId}/cancel`,
            {
                method: "PATCH",
                credentials: "include"
            }
        );

        return await response.json();

    } catch (error) {
        console.error("Cancel appointment error:", error);

        return {
            success: false,
            message: "Unable to cancel appointment."
        };
    }
}



// Get doctor's appointments
export async function getDoctorAppointments() {

    try {
        const response = await fetch(
            "http://127.0.0.1:8000/api/v1/appointments/doctor/my-appointments",
            {
                method: "GET",
                credentials: "include"
            }
        );

        return await response.json();

    } catch (error) {
        console.error("Get doctor appointments error:", error);

        return {
            success: false,
            message: "Unable to fetch appointments."
        };
    }
}


// Confirm appointment
export async function confirmAppointment(appointmentId) {

    try {
        const response = await fetch(
            `http://127.0.0.1:8000/api/v1/appointments/${appointmentId}/confirm`,
            {
                method: "PATCH",
                credentials: "include"
            }
        );

        return await response.json();

    } catch (error) {
        console.error("Confirm appointment error:", error);

        return {
            success: false,
            message: "Unable to confirm appointment."
        };
    }
}


// Reject appointment
export async function rejectAppointment(appointmentId) {

    try {
        const response = await fetch(
            `http://127.0.0.1:8000/api/v1/appointments/${appointmentId}/reject`,
            {
                method: "PATCH",
                credentials: "include"
            }
        );

        return await response.json();

    } catch (error) {
        console.error("Reject appointment error:", error);

        return {
            success: false,
            message: "Unable to reject appointment."
        };
    }
}


// Complete appointment
export async function completeAppointment(appointmentId) {

    try {
        const response = await fetch(
            `http://127.0.0.1:8000/api/v1/appointments/${appointmentId}/complete`,
            {
                method: "PATCH",
                credentials: "include"
            }
        );

        return await response.json();

    } catch (error) {
        console.error("Complete appointment error:", error);

        return {
            success: false,
            message: "Unable to complete appointment."
        };
    }
}

