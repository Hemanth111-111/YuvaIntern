// =============================
// Dark / Light Mode Toggle
// =============================

const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector("i");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeIcon.classList.replace("fa-sun", "fa-moon");
    } else {
        themeIcon.classList.replace("fa-moon", "fa-sun");
    }
});


// =============================
// Contact Form Validation
// =============================

const contactForm = document.querySelector(".contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const emailValue = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    formMessage.classList.remove("error", "success");

    if (emailValue === "") {
        formMessage.textContent = "Error: Please enter your email address.";
        formMessage.classList.add("error");
        emailInput.focus();
        return;
    }

    if (!emailPattern.test(emailValue)) {
        formMessage.textContent = "Error: Please enter a valid email address (e.g., name@example.com).";
        formMessage.classList.add("error");
        emailInput.focus();
        return;
    }

    if (nameInput.value.trim() === "" || messageInput.value.trim() === "") {
        formMessage.textContent = "Error: Please fill out your name and message.";
        formMessage.classList.add("error");
        return;
    }

    formMessage.textContent = "Message validated successfully! Thank you for reaching out.";
    formMessage.classList.add("success");
    contactForm.reset();
});
