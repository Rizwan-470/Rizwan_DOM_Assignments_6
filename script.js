const form = document.getElementById("myForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const message = document.getElementById("message");
const resetBtn = document.getElementById("resetBtn");

// Form Submit Event
form.addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent page reload

    const nameValue = nameInput.value.trim();
    const emailValue = emailInput.value.trim();
    const passwordValue = passwordInput.value;

    // Name Validation
    if (nameValue === "") {
        message.innerText = "Name is required";
        message.style.color = "red";
        return;
    }

    // Email Validation
    if (!emailValue.includes("@")) {
        message.innerText = "Invalid Email";
        message.style.color = "red";
        return;
    }

    // Password Length Check
    if (passwordValue.length < 6) {
        message.innerText = "Password must be at least 6 characters";
        message.style.color = "red";
        return;
    }

    // Success Message
    message.innerText = "Form Submitted Successfully";
    message.style.color = "green";
});


// Clear error message when user types correct input
nameInput.addEventListener("input", function() {
    if (nameInput.value.trim() !== "") {
        message.innerText = "";
    }
});

emailInput.addEventListener("input", function() {
    if (emailInput.value.includes("@")) {
        message.innerText = "";
    }
});

passwordInput.addEventListener("input", function() {
    if (passwordInput.value.length >= 6) {
        message.innerText = "";
    }
});


// Reset Button
resetBtn.addEventListener("click", function() {
    nameInput.value = "";
    emailInput.value = "";
    passwordInput.value = "";
    message.innerText = "";
});