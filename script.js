
// Portfolio website loaded successfully!

console.log("Welcome to my Portfolio!");

const currentYear = new Date().getFullYear();

document.querySelector("footer p").textContent =
    `© ${currentYear} Your Name. All Rights Reserved.`;
function showSkill(skill) {

    const details = {
        HTML: "HTML creates the structure of websites. You can learn headings, paragraphs, images, links, forms and tables.",

        CSS: "CSS controls website design. You can learn colors, layouts, animations, spacing and responsive design.",

        JavaScript: "JavaScript makes websites interactive. You can learn buttons, events, functions and dynamic content.",

        Java: "Java is a programming language used to build applications and learn object-oriented programming.",

        GitHub: "GitHub helps you store, manage and share your coding projects."
    };

    document.getElementById("skill-title").textContent = skill;

    document.getElementById("skill-description").textContent =
        details[skill];

    document.getElementById("skill-details").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

/* ===== MOBILE NAVIGATION ===== */

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {

        navMenu.classList.toggle("show");

        const isOpen = navMenu.classList.contains("show");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    navMenu.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navMenu.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";
        });
    });
}
