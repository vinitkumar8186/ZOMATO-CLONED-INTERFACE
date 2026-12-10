// ======================================
// ZOMATO FRONTEND JAVASCRIPT
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    // ----------------------------------
    // FEATURE CARD SCROLL ANIMATION
    // ----------------------------------

    const cards = document.querySelectorAll(".feature-card");

    const observer = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                }

            });

        },
        {
            threshold: 0.2
        }
    );

    cards.forEach(function (card) {
        observer.observe(card);
    });


    // ----------------------------------
    // NAVIGATION CLICK EFFECT
    // ----------------------------------

    const links = document.querySelectorAll("header a");

    links.forEach(function (link) {

        link.addEventListener("click", function (event) {

            event.preventDefault();

            const text = link.textContent.trim();

            if (text === "Login") {
                alert("Login page will be available soon!");
            }

            else if (text === "Signup") {
                alert("Signup page will be available soon!");
            }

            else if (text === "Add Restraunts") {
                alert("Restaurant registration page will be available soon!");
            }

            else if (text === "Investor Relations") {
                alert("Investor Relations page will be available soon!");
            }

        });

    });


    // ----------------------------------
    // VIDEO SETTINGS
    // ----------------------------------

    const video = document.querySelector("video");

    if (video) {

        video.muted = true;

        video.autoplay = true;

        video.loop = true;

        video.playsInline = true;

        video.controls = false;

        video.play().catch(function () {
            console.log("Autoplay was blocked by the browser.");
        });
    }


    // ----------------------------------
    // HEADER SHADOW ON SCROLL
    // ----------------------------------

    const header = document.querySelector("header");

    window.addEventListener("scroll", function () {

        if (window.scrollY > 50) {
            header.style.boxShadow =
                "0 5px 20px rgba(0, 0, 0, 0.25)";
        } else {
            header.style.boxShadow =
                "0 3px 15px rgba(0, 0, 0, 0.15)";
        }

    });

});