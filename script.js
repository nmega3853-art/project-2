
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

// AUTO TEXT ANIMATION

const words = ["Digital", "Creative", "Future"];
let wordIndex = 0;

const animatedText = document.querySelector(".hero h1 span");

setInterval(() => {
    wordIndex = (wordIndex + 1) % words.length;

    animatedText.style.opacity = "0";

    setTimeout(() => {
        animatedText.textContent = words[wordIndex];
        animatedText.style.opacity = "1";
    }, 300);

}, 2500);

animatedText.style.transition = "opacity 0.3s ease";

// MOUSE FOLLOW ANIMATION

const cursor = document.createElement("div");
cursor.className = "cursor-glow";
document.body.appendChild(cursor);

let lastParticle = 0;

document.addEventListener("pointermove", (e) => {

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

    document.body.style.setProperty(
        "--mouse-x", e.clientX + "px"
    );

    document.body.style.setProperty(
        "--mouse-y", e.clientY + "px"
    );

    // CREATE PARTICLES

    if (e.pointerType === "touch") return;

    if (Date.now() - lastParticle > 45) {

        const particle = document.createElement("div");

        particle.className = "mouse-particle";

        particle.style.left = e.clientX + "px";
        particle.style.top = e.clientY + "px";

        document.body.appendChild(particle);

        setTimeout(() => particle.remove(), 700);

        lastParticle = Date.now();
    }
});
