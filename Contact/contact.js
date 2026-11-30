
const form = document.getElementById("contact_form");
const status = document.getElementById("form_status");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    const mailto = `mailto:yourname@email.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\n${message}`
    )}`;

    status.textContent = "Opening your email application of choice!";

    window.location.href = mailto;
});
