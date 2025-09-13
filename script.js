// Show alert when clicking the "Get Started" button
function showAlert() {
    alert("Welcome! Let's start your fitness journey!");
}

// Handle contact form submission
function handleForm(event) {
    event.preventDefault();
    alert("Thank you for contacting us! We will get back to you soon.");
    event.target.reset();
}
function openModal(title, description) {
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-description").textContent = description;
    document.getElementById("modal").style.display = "flex";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}