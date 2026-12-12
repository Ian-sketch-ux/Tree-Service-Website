
// Find all service cards
const serviceCards = document.querySelectorAll(".service-card");

// Set up animations when elements enter the screen
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

// Watch each service card
serviceCards.forEach((card) => {
    card.classList.add("reveal");
    observer.observe(card);
});
