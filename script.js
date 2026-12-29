const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
const closeMenu = document.querySelector(".close-menu");

const menuOverlay = document.querySelector(".menu-overlay");
function openMenu() {
    mobileMenu.classList.add("active");
    menuOverlay.classList.add("active");
    menuToggle.setAttribute("aria-expanded", "true");
}

function closeMobileMeno() {
    mobileMenu.classList.remove("active");
    menuOverlay.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", openMenu);
closeMenu.addEventListener("click", closeMobileMeno);
menuOverlay.addEventListener("click", closeMobileMeno);
const menuLinks = mobileMenu.querySelectorAll("a");
menuLinks.forEach(link => {
    link.addEventListener("click", closeMobileMeno);
});