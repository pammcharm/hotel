const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");

if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("open");
        navToggle.classList.toggle("open", isOpen);
        navToggle.setAttribute("aria-expanded", String(isOpen));
    });
}

const slides = Array.from(document.querySelectorAll(".hero-slider .slide"));
const dots = Array.from(document.querySelectorAll(".slider-dot"));
let currentSlide = 0;
let slideTimer;

function showSlide(index) {
    if (!slides.length) return;
    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, slideIndex) => {
        slide.classList.toggle("active", slideIndex === currentSlide);
    });

    dots.forEach((dot, dotIndex) => {
        dot.classList.toggle("active", dotIndex === currentSlide);
    });
}

function startSlider() {
    if (slides.length < 2) return;
    slideTimer = window.setInterval(() => {
        showSlide(currentSlide + 1);
    }, 5200);
}

dots.forEach((dot) => {
    dot.addEventListener("click", () => {
        window.clearInterval(slideTimer);
        showSlide(Number(dot.dataset.slide));
        startSlider();
    });
});

startSlider();

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => observer.observe(item));
} else {
    revealItems.forEach((item) => item.classList.add("visible"));
}

document.querySelectorAll(".contact-form").forEach((form) => {
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const status = form.querySelector(".form-status");
        if (status) {
            status.textContent = "Thank you. This demo form is ready to connect to email or a database.";
        }
        form.reset();
    });
});
