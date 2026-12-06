console.log("Jeddah Explorer JavaScript is running");

function showMessage(event) {
event.preventDefault();

const name = document.querySelector('input[type="text"]').value.trim();
const message = document.getElementById("formMessage");

if (name === "") {
message.textContent = "Please enter your name.";
} else {
message.textContent = "Thank you, " + name + "! Welcome to Jeddah.";
}
}

const form = document.querySelector("form");

if (form) {
form.addEventListener("submit", showMessage);
}
