
import { registerUser, loginUser, getProfile } from "./api.js";


// =========================
// NAVIGATION
// =========================

const navLinks = document.querySelectorAll(".nav-links a");

const sections = document.querySelectorAll("main section[id]");


// Highlight clicked navigation link
navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});


// Automatically highlight link based on visible section
if (sections.length > 0 && navLinks.length > 0) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                navLinks.forEach(link => {

                    link.classList.remove("active");

                    if (link.getAttribute("href") === "#" + entry.target.id) {
                        link.classList.add("active");
                    }

                });

            }

        });

    }, {
        threshold: 0.25
    });


    sections.forEach(section => {
        observer.observe(section);
    });

}


// =========================
// SHOW / HIDE PASSWORD
// =========================

const togglePasswordButtons = document.querySelectorAll(".eye-btn");

const eyeIcon = `
<svg xmlns="http://www.w3.org/2000/svg"
     width="20" height="20" viewBox="0 0 24 24"
     fill="none" stroke="currentColor"
     stroke-width="2" stroke-linecap="round"
     stroke-linejoin="round">
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/>
    <circle cx="12" cy="12" r="3"/>
</svg>
`;

const eyeOffIcon = `
<svg xmlns="http://www.w3.org/2000/svg"
     width="20" height="20" viewBox="0 0 24 24"
     fill="none" stroke="currentColor"
     stroke-width="2" stroke-linecap="round"
     stroke-linejoin="round">
    <path d="M3 3l18 18"/>
    <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8"/>
    <path d="M9.9 5.1A10.9 10.9 0 0 1 12 5c5 0 9 4 10 7-0.5 1.5-1.5 2.8-3 3.8"/>
    <path d="M6.6 6.6C4.6 7.6 3 9.1 2 12c1 3 5 7 10 7 1.2 0 2.3-.2 3.3-.6"/>
</svg>
`;


togglePasswordButtons.forEach(button => {

    // Set initial eye icon
    button.innerHTML = eyeIcon;

    button.addEventListener("click", function () {

        const passwordWrapper = this.closest(".password-wrapper");
        const passwordInput = passwordWrapper.querySelector("input");

        const isPassword = passwordInput.type === "password";

        passwordInput.type = isPassword ? "text" : "password";

        this.innerHTML = isPassword ? eyeOffIcon : eyeIcon;

        this.setAttribute(
            "aria-label",
            isPassword ? "Hide password" : "Show password"
        );

    });

});


// =========================
// SIGNUP
// =========================

const signupForm = document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const password = document.getElementById("password");
        const confirmPassword = document.getElementById("confirmPassword");
        const passwordError = document.getElementById("passwordError");

        if (password.value !== confirmPassword.value) {

            passwordError.textContent = "Passwords don't match";
            passwordError.style.color = "red";

            return;

        }

        passwordError.textContent = "";

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const userPassword = password.value;

        const result = await registerUser(name, email, userPassword);

        const signupMessage = document.getElementById("signupMessage");

        if (result.success) {

            signupMessage.textContent = result.message;
            signupMessage.style.color = "green";

            setTimeout(() => {
                window.location.href = "index.html";
            }, 1500);

        } else {

            signupMessage.textContent = result.message;
            signupMessage.style.color = "red";

        }

    });

}


// =========================
// LOGIN
// =========================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const password = document.getElementById("password");
        const email = document.getElementById("email");

        const userEmail = email.value;
        const userPassword = password.value;

        const result = await loginUser(userEmail, userPassword);

        const loginMessage = document.getElementById("loginMessage");

        if (result.success) {

            loginMessage.textContent = result.message;
            loginMessage.style.color = "green";

            setTimeout(() => {

                if (result.data.role === "admin") {
                    window.location.href = "admin.html";
                }
                else if (result.data.role === "doctor") {
                    window.location.href = "doctor-dashboard.html";
                }
                else if (result.data.role === "patient") {
                    window.location.href = "index2.html";
                }

            }, 1500);

        } else {

            loginMessage.textContent = result.message;
            loginMessage.style.color = "red";

        }

    });

}
