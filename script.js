const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", () => {
        const isOpen = navbar.classList.toggle("open");
        menuToggle.classList.toggle("open", isOpen);
        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });
    const navLinks = navbar.querySelectorAll("a");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navbar.classList.remove("open");
            menuToggle.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        });

    });

}
const themeToggle = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("websiteTheme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
}

function updateThemeButton() {

    if (!themeToggle) return;

    const isDark = document.body.classList.contains("dark-theme");

    themeToggle.textContent = isDark ? "☀" : "☾";

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );

}

updateThemeButton();

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("dark-theme");

        const isDark = document.body.classList.contains("dark-theme");
        localStorage.setItem(
            "websiteTheme",
            isDark ? "dark" : "light"
        );

        updateThemeButton();

    });

}
const contactForm = document.getElementById("contact-form");

if (contactForm) {

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const messageError = document.getElementById("message-error");

    const successMessage = document.getElementById("success-message");
    function setError(input, errorElement, message) {

        errorElement.textContent = message;

        input.classList.toggle("invalid", Boolean(message));

        input.setAttribute(
            "aria-invalid",
            message ? "true" : "false"
        );

    }
    function validateName() {

        const name = nameInput.value.trim();

        if (name === "") {
            return "Please enter your name.";
        }

        if (name.length < 2) {
            return "Name must contain at least 2 characters.";
        }

        return "";

    }
    function validateEmail() {

        const email = emailInput.value.trim();

        if (email === "") {
            return "Please enter your email address.";
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        if (!emailPattern.test(email)) {
            return "Please enter a valid email address.";
        }

        return "";

    }
    function validateMessage() {

        const message = messageInput.value.trim();

        if (message === "") {
            return "Please enter your message.";
        }

        if (message.length < 10) {
            return "Message must contain at least 10 characters.";
        }

        return "";

    }
    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        successMessage.textContent = "";

        const nameProblem = validateName();
        const emailProblem = validateEmail();
        const messageProblem = validateMessage();

        setError(nameInput, nameError, nameProblem);

        setError(emailInput, emailError, emailProblem);

        setError(messageInput, messageError, messageProblem);

        if (nameProblem || emailProblem || messageProblem) {

            const firstInvalidField =
                contactForm.querySelector(".invalid");

            if (firstInvalidField) {
                firstInvalidField.focus();
            }

            return;

        }
        successMessage.textContent =
            "Thank you! Your message has been validated successfully.";

        contactForm.reset();
        [nameInput, emailInput, messageInput].forEach(input => {

            input.classList.remove("invalid");

            input.setAttribute("aria-invalid", "false");

        });

    });

    nameInput.addEventListener("input", () => {

        if (nameInput.classList.contains("invalid")) {
            setError(nameInput, nameError, validateName());
        }

    });

    emailInput.addEventListener("input", () => {

        if (emailInput.classList.contains("invalid")) {
            setError(emailInput, emailError, validateEmail());
        }

    });

    messageInput.addEventListener("input", () => {

        if (messageInput.classList.contains("invalid")) {
            setError(messageInput, messageError, validateMessage());
        }

    });

}
