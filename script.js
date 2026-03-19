// SELECT FORM
const form = document.getElementById("contactForm");

// ADD EVENT
form.addEventListener("submit", function(e) {
    e.preventDefault();

    // GET VALUES
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const error = document.getElementById("error");
    const success = document.getElementById("success");

    // RESET
    error.textContent = "";
    success.textContent = "";

    // VALIDATION
    if (name === "" || email === "" || message === "") {
        error.textContent = "All fields are required!";
        return;
    }

    if (!email.includes("@")) {
        error.textContent = "Enter a valid email!";
        return;
    }

    // SUCCESS
    success.textContent = "Message sent successfully!";

    // CLEAR FORM
    form.reset();
});
