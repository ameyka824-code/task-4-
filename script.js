// ===============================
// Image Slider
// ===============================

const images = [
    "images/slide1.jpg",
    "images/slide2.jpg",
    "images/slide3.jpg",
    "images/slide4.jpg"
];

let current = 0;

const slide = document.getElementById("slide");
const prev = document.getElementById("prev");
const next = document.getElementById("next");

function showImage(index) {
    slide.src = images[index];
}

// Next Image
next.addEventListener("click", () => {
    current = (current + 1) % images.length;
    showImage(current);
});

// Previous Image
prev.addEventListener("click", () => {
    current = (current - 1 + images.length) % images.length;
    showImage(current);
});

// Auto Slider
setInterval(() => {
    current = (current + 1) % images.length;
    showImage(current);
}, 3000);

// ===============================
// Dark Mode Toggle
// ===============================

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeBtn.textContent = "☀️ Light Mode";
    } else {
        themeBtn.textContent = "🌙 Dark Mode";
    }

});