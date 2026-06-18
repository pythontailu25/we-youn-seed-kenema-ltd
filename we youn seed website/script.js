// Smooth scrolling for nav links
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
        .scrollIntoView({ behavior: "smooth" });
    });
});
// Animate steps sequentially, then show note box
const steps = document.querySelectorAll('.step');
const noteBox = document.getElementById('framework-note');

steps.forEach((step, index) => {
    setTimeout(() => {
        step.style.animation = 'slideUpFade 0.8s forwards';
    }, index * 300); // stagger animation by 0.3s
});

// Show note after all steps animate
setTimeout(() => {
    noteBox.style.opacity = 1;
    noteBox.style.transform = 'translateY(0)';
}, steps.length * 300 + 500); // after last step + delay