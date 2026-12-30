const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

function setMenu(open) {

    navLinks.classList.toggle("open", open);

    menuButton.setAttribute("aria-expanded", open);
    menuButton.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");

}

menuButton.addEventListener("click", function () {

    setMenu(!navLinks.classList.contains("open"));

});

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && navLinks.classList.contains("open")) {
        setMenu(false);
        menuButton.focus();
    }

});


// Contact form (only on contact.html)
const contactForm = document.querySelector(".contact-form");

if (contactForm) {

    const submitButton = contactForm.querySelector(".contact-submit");
    const formStatus = contactForm.querySelector(".form-status");

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        submitButton.disabled = true;
        formStatus.className = "form-status";
        formStatus.textContent = "Sending…";

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                headers: { "Accept": "application/json" },
                body: new FormData(contactForm)
            });

            const result = await response.json();

            if (!result.success) {
                throw new Error(result.message);
            }

            contactForm.reset();
            formStatus.classList.add("success");
            formStatus.textContent = "Thank you! Your message has been sent.";

        } catch (error) {
            console.error("Contact form error:", error);
            formStatus.classList.add("error");
            formStatus.textContent = "Sorry, your message wasn't sent. Please try again or email me directly.";

        } finally {
            submitButton.disabled = false;
        }

    });

}
