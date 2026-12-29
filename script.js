const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", function () {

    navLinks.classList.toggle("open");

    const menuIsOpen = navLinks.classList.contains("open");

    menuButton.setAttribute("aria-expanded", menuIsOpen);

});


