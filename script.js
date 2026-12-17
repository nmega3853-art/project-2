
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");

    themeBtn.textContent =
        document.body.classList.contains("light")
        ? "🌙" : "☀";
});

const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const response = document.getElementById("response");

    if (!name || !email || !message) {
        response.textContent = "Please fill all fields!";
        response.style.color = "orange";
        return;
    }

    response.textContent = "Thank you, " + name + "! Message submitted.";
    response.style.color = "#22c55e";

    form.reset();
});
