function showPage(pageId) {

    // Hide all pages
    document.querySelectorAll(".page-section")
        .forEach(function(page) {
            page.classList.remove("active");
        });

    // Show selected page
    const selectedPage =
        document.getElementById(pageId);

    if (selectedPage &&
        selectedPage.classList.contains("page-section")) {

        void selectedPage.offsetWidth;
        selectedPage.classList.add("active");
    }

    // Scroll to the top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Restart Home animations
    if (pageId === "home") {

        const hero = document.querySelector(".hero-content");

        if (hero) {
            hero.querySelectorAll("h1, p, .page-button")
                .forEach(function(element) {

                    element.style.animation = "none";

                    void element.offsetWidth;

                    element.style.animation = "";
                });
        }
    }

    // Restart About Me animations
    if (pageId === "about") {

        const about = document.getElementById("about");

        if (about) {
            about.querySelectorAll(
                "h2, .about-image, p, .page-button"
            ).forEach(function(element) {

                element.style.animation = "none";

                void element.offsetWidth;

                element.style.animation = "";
            });
        }
    }

    // Restart Contact Me animations
    if (pageId === "contact") {

        const contact = document.getElementById("contact");

        if (contact) {
            contact.querySelectorAll(
                "h2, p, a, .page-button"
            ).forEach(function(element) {

                element.style.animation = "none";

                void element.offsetWidth;

                element.style.animation = "";
            });
        }
    }

    // Update the URL
    if (location.hash !== "#" + pageId) {
        history.pushState(null, "", "#" + pageId);
    }
}


// Browser Back and Forward buttons
window.addEventListener("popstate", function() {

    const pageId = location.hash.substring(1);

    const selectedPage =
        document.getElementById(pageId);

    if (selectedPage &&
        selectedPage.classList.contains("page-section")) {

        showPageWithoutHistory(pageId);

    } else {
        showPageWithoutHistory("home");
    }
});


// Show a page without adding another history entry
function showPageWithoutHistory(pageId) {

    document.querySelectorAll(".page-section")
        .forEach(function(page) {
            page.classList.remove("active");
        });

    const selectedPage =
        document.getElementById(pageId);

    if (selectedPage &&
        selectedPage.classList.contains("page-section")) {

        void selectedPage.offsetWidth;
        selectedPage.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// Open the correct page when loading the website
function initializeWebsite() {

    const pageId = location.hash.substring(1);

    const selectedPage =
        document.getElementById(pageId);

    if (selectedPage &&
        selectedPage.classList.contains("page-section")) {

        showPageWithoutHistory(pageId);

    } else {
        showPageWithoutHistory("home");
    }

    // BUTTON CLICK ANIMATIONS
    // Includes regular buttons, page buttons and navigation links
    document.querySelectorAll(
        "button, .page-button, .nav-links a"
    ).forEach(function(button) {

        // Prevent duplicate listeners
        if (button.dataset.clickEffectAdded === "true") {
            return;
        }

        button.dataset.clickEffectAdded = "true";

        button.addEventListener("click", function() {

            // Add green pressed effect
            button.classList.add("clicked");

            // Remove effect after 500 milliseconds
            setTimeout(function() {
                button.classList.remove("clicked");
            }, 3000);

        });
    });
}


// Initialize after HTML has loaded
if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeWebsite
    );

} else {

    initializeWebsite();

}


// HOBBIES, INTERESTS AND DREAMS NAVIGATION
function nextCard(cardIndex) {

    const cards =
        document.querySelectorAll(".about-card");

    // Hide all cards
    cards.forEach(function(card) {
        card.classList.remove("active-card");
    });

    // Show selected card
    const selectedCard = cards[cardIndex];

    if (selectedCard) {

        void selectedCard.offsetWidth;

        selectedCard.classList.add("active-card");
    }
}
