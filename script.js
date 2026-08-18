// =========================================
// CUSTOM CURSOR
// =========================================

const cursor = document.querySelector(".cursor");
const cursorDot = document.querySelector(".cursor-dot");

document.addEventListener("mousemove", (event) => {

    if (!cursor || !cursorDot) return;

    cursor.style.left = event.clientX + "px";
    cursor.style.top = event.clientY + "px";

    cursorDot.style.left = event.clientX + "px";
    cursorDot.style.top = event.clientY + "px";

});


// =========================================
// CURSOR HOVER EFFECT
// =========================================

const clickableElements = document.querySelectorAll(
    "a, button, .interest, .contact-card, .stat"
);

clickableElements.forEach((element) => {

    element.addEventListener("mouseenter", () => {

        if (!cursor) return;

        cursor.style.width = "50px";
        cursor.style.height = "50px";

    });

    element.addEventListener("mouseleave", () => {

        if (!cursor) return;

        cursor.style.width = "30px";
        cursor.style.height = "30px";

    });

});


// =========================================
// SCROLL REVEAL
// =========================================

const revealElements = document.querySelectorAll(
    ".section, .hero-left, .hero-right"
);

const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },

    {
        threshold: 0.12
    }

);

revealElements.forEach((element) => {

    observer.observe(element);

});


// =========================================
// PROFILE CARD PARALLAX
// =========================================

const profileCard = document.querySelector(".profile-card");

document.addEventListener("mousemove", (event) => {

    if (!profileCard || window.innerWidth < 900) return;

    const x =
        (window.innerWidth / 2 - event.clientX) / 80;

    const y =
        (window.innerHeight / 2 - event.clientY) / 80;

    profileCard.style.transform =
        `rotate(3deg)
         perspective(1000px)
         rotateY(${x}deg)
         rotateX(${y}deg)`;

});


// =========================================
// RESET CARD
// =========================================

document.addEventListener("mouseleave", () => {

    if (!profileCard) return;

    profileCard.style.transform =
        "rotate(3deg)";

});


// =========================================
// ACTIVE NAVIGATION
// =========================================

const navLinks = document.querySelectorAll(".navbar nav a");

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.forEach((item) => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


// =========================================
// PREVENT BROKEN INSTAGRAM LINK
// =========================================

const instagram = document.querySelector(
    'a[href*="instagram.com"]'
);

if (instagram) {

    instagram.addEventListener("click", () => {

        console.log("Opening Jay's Instagram profile...");

    });

}