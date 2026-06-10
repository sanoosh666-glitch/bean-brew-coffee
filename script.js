document.body.classList.add("loading");

const loader = document.querySelector(".loader");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const scrollTopButton = document.querySelector(".scroll-top");

const hideLoader = () => {
    if (!loader) return;

    loader.classList.add("hidden");
    document.body.classList.remove("loading");
};

window.addEventListener("load", () => {
    setTimeout(hideLoader, 450);
});

setTimeout(hideLoader, 1800);

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");
        menuToggle.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

const revealTargets = document.querySelectorAll(
    ".hero-content, .hero-image, .drinks h2, .card, .about-image, .about-content, .why-header, .feature-card, .testimonials .section-tag, .testimonials h2, .section-desc, .testimonial-card, .stat-box, footer .footer-container > div"
);

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        });
    }, {
        threshold:0.15,
        rootMargin:"0px 0px -60px 0px"
    });

    revealTargets.forEach((target, index) => {
        target.classList.add("reveal");
        target.style.transitionDelay = `${Math.min(index % 4, 3) * 80}ms`;
        revealObserver.observe(target);
    });
} else {
    revealTargets.forEach((target) => {
        target.classList.add("visible");
    });
}

const updateScrollButton = () => {
    if (!scrollTopButton) return;

    scrollTopButton.classList.toggle("show", window.scrollY > 520);
};

window.addEventListener("scroll", updateScrollButton, { passive:true });
updateScrollButton();

if (scrollTopButton) {
    scrollTopButton.addEventListener("click", () => {
        window.scrollTo({
            top:0,
            behavior:"smooth"
        });
    });
}
