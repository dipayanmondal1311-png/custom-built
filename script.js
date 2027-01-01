
/* =========================================================
   HEERA PHOTOGRAPHY JAIPUR
   WEBSITE INTERACTIONS
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* -------------------- 01. PRELOADER -------------------- */

    const preloader = document.querySelector(".preloader");

    function hidePreloader() {
        if (preloader) {
            preloader.classList.add("loaded");
        }
    }

    window.addEventListener("load", hidePreloader);

    // Fallback in case the load event has already fired.
    if (document.readyState === "complete") {
        hidePreloader();
    }


    /* -------------------- 02. MOBILE NAVIGATION -------------------- */

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    function closeMenu() {
        if (!menuToggle || !navLinks) return;

        menuToggle.classList.remove("active");
        navLinks.classList.remove("open");
        document.body.classList.remove("menu-open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    }

    if (menuToggle && navLinks) {

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");

            menuToggle.classList.toggle("active", isOpen);
            document.body.classList.toggle("menu-open", isOpen);

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 780) {
                closeMenu();
            }
        });
    }


/* =========================================================
   03. HEERA — ALL PAGES PREMIUM SCROLL ANIMATIONS
   ========================================================= */

const revealSelectors = [
    /* HOME */
    ".love-story-image",
    ".love-story-content",
    ".intro-top",
    ".intro-heading",
    ".intro-bottom",
    ".section-header",
    ".portfolio-card",
    ".service-card",
    ".about-image-wrapper",
    ".about-content",
    ".ai-visual-wrapper",
    ".ai-content",
    ".testimonial-card",
    ".booking-content",

    /* ABOUT */
    ".about-hero-content",
    ".story-heading",
    ".story-content",
    ".founder-container",
    ".vision-heading",
    ".vision-card",
    ".team-heading",
    ".team-image-wrapper",
    ".team-description",
    ".values-heading",
    ".value-item",
    ".about-cta-content",

    /* SERVICES */
    ".services-hero-content",
    ".services-intro",
    ".services-main-heading",
    ".service-detail-card",
    ".services-cta-content",

    /* TESTIMONIALS */
    ".testimonial-hero-content",
    ".featured-intro",
    ".featured-testimonial-card",
    ".reviews-heading",
    ".client-review-card",
    ".review-card",
    ".statistics-heading",
    ".statistic-item",
    ".testimonial-emotion-content",
    ".testimonial-cta-content",

    /* CONTACT */
    ".contact-hero-content",
    ".contact-intro .section-heading",
    ".contact-information",
    ".contact-form-wrapper",
    ".map-heading",
    ".map-container",
    ".contact-cta-content",
    /* WEDDING */
    ".wedding-hero-content",
    ".wedding-intro-container",
    ".wedding-types-container",
    ".wedding-story-content",
    ".wedding-gallery-container",
    ".wedding-approach-container",
    ".wedding-cta-content",
   
/* OTHER SERVICES PAGE */

'.other-services-intro',
'.other-services-locations',
'.other-services-approach',
'.other-services-cta',
'.other-services-gallery',
   
    /* FOOTERS */
    ".footer-column",
    ".footer-main"
];

/* Add reveal classes */
revealSelectors.forEach(selector => {
    document.querySelectorAll(selector).forEach(element => {
        element.classList.add("reveal");
    });
});

/* Stagger animation groups */
const staggerGroups = [
    ".portfolio-grid",
    ".services-grid",
    ".testimonial-grid",
    ".vision-grid",
    ".values-grid",
    ".client-reviews-grid",
    ".statistics-grid",
   ".other-services-style-grid",
   ".other-services-gallery"
];

staggerGroups.forEach(selector => {
    document.querySelectorAll(selector).forEach(group => {
        Array.from(group.children).forEach((card, index) => {
            card.classList.add("reveal");

            card.style.setProperty(
                "--reveal-delay",
                `${Math.min(index * 120, 600)}ms`
            );
        });
    });
});
/* WEDDING CARD STAGGER */

const weddingStaggerSelectors = [
    ".wedding-type-item",
    ".wedding-story-highlight",
    ".wedding-gallery-item",
    ".wedding-approach-card"
];

weddingStaggerSelectors.forEach(selector => {
    document.querySelectorAll(selector).forEach((card, index) => {
        card.classList.add("reveal");

        card.style.setProperty(
            "--reveal-delay",
            `${Math.min(index * 100, 500)}ms`
        );
    });
});
/* Intersection Observer */
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -45px 0px"
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}


    /* -------------------- 04. CONTACT FORM -------------------- */

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        const ownerWhatsAppNumber = "918209825535";

        const nameInput = document.getElementById("fullName");
        const phoneInput = document.getElementById("phone");
        const emailInput = document.getElementById("email");
        const serviceInput = document.getElementById("service");
        const dateInput = document.getElementById("eventDate");
        const locationInput = document.getElementById("eventLocation");
        const budgetInput = document.getElementById("budget");
        const messageInput = document.getElementById("message");
        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        // Prevent visitors from selecting a past event date.
        if (dateInput) {

            const today = new Date();
            const localToday = new Date(
                today.getTime() - today.getTimezoneOffset() * 60000
            ).toISOString().split("T")[0];

            dateInput.min = localToday;
        }


        contactForm.addEventListener("submit", event => {

            event.preventDefault();

            // Run the browser's built-in validation.
            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }

            const fullName = nameInput.value.trim();
            const phone = phoneInput.value.trim();
            const email = emailInput.value.trim();
            const service = serviceInput.value;
            const eventDate = dateInput.value;
            const eventLocation = locationInput.value.trim();
            const budget = budgetInput.value;
            const message = messageInput.value.trim();

            // Additional basic phone-number validation.
            const cleanPhone = phone.replace(/[\s\-+]/g, "");

            if (!/^\d{10,15}$/.test(cleanPhone)) {
                phoneInput.setCustomValidity(
                    "Please enter a valid phone number."
                );

                phoneInput.reportValidity();
                phoneInput.setCustomValidity("");
                return;
            }

            // Format date for a readable WhatsApp message.
            let formattedDate = "Not specified";

            if (eventDate) {
                const dateParts = eventDate.split("-");

                formattedDate = `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}`;
            }

            // Create a professional enquiry message.
            const whatsappMessage = `
*NEW WEBSITE ENQUIRY*
*HEERA PHOTOGRAPHY JAIPUR*

Hello! A new enquiry has been received through your website.

*CLIENT DETAILS*
Name: ${fullName}
Phone: ${phone}
Email: ${email || "Not provided"}

*PROJECT DETAILS*
Service: ${service}
Event Date: ${formattedDate}
Event Location: ${eventLocation || "Not specified"}
Estimated Budget: ${budget || "Not specified"}

*ADDITIONAL MESSAGE*
${message}

--------------------------------
Enquiry received through the official website.
            `.trim();

            const encodedMessage = encodeURIComponent(whatsappMessage);

            const whatsappURL =
                `https://wa.me/${ownerWhatsAppNumber}?text=${encodedMessage}`;

            // Open WhatsApp with the enquiry message.
            const whatsappWindow = window.open(
                whatsappURL,
                "_blank",
                "noopener,noreferrer"
            );

            // If the browser blocks the new tab, use the current tab.
            if (!whatsappWindow) {
                window.location.href = whatsappURL;
            }

        });

    }


    /* -------------------- 05. SMOOTH INTERNAL LINKS -------------------- */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", event => {

            const targetId = anchor.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    });


    /* -------------------- 06. CURRENT YEAR -------------------- */

    document.querySelectorAll("[data-current-year]").forEach(element => {
        element.textContent = new Date().getFullYear();
    });

});

// Featured Testimonial Animation
document.addEventListener("DOMContentLoaded", function () {

    const featuredCard = document.querySelector(".featured-testimonial-card");

    if (!featuredCard) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                featuredCard.classList.add("visible");
                observer.unobserve(featuredCard);
            }
        });
    }, {
        threshold: 0.1
    });

    observer.observe(featuredCard);

});


// PREMIUM GOLDEN CURSOR GLOW

document.addEventListener("DOMContentLoaded", function () {

    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        return;
    }

    const glow = document.createElement("div");
    glow.className = "cursor-glow";
    document.body.appendChild(glow);

    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;

    document.addEventListener("mousemove", function (e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
        glow.classList.add("active");
    });

    document.addEventListener("mouseleave", function () {
        glow.classList.remove("active");
    });

    function animateGlow() {
        currentX += (mouseX - currentX) * 0.12;
        currentY += (mouseY - currentY) * 0.12;

        glow.style.transform =
            `translate3d(${currentX - 80}px, ${currentY - 80}px, 0)`;

        requestAnimationFrame(animateGlow);
    }

    animateGlow();

});

/* ==========================================
   LOVE STORY — MOUSE FOLLOWING GLOW
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const section = document.querySelector(".love-story-section");
    const image = document.querySelector(".love-story-image");

    if (!section || !image) return;

    // Desktop mouse devices only
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        return;
    }

    // Background glow tracking
    section.addEventListener("mousemove", function (event) {

        const rect = section.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        section.style.setProperty("--section-glow-x", x + "px");
        section.style.setProperty("--section-glow-y", y + "px");

        section.classList.add("glow-active");
    });

    section.addEventListener("mouseleave", function () {
        section.classList.remove("glow-active");
    });

    // Photograph glow tracking
    image.addEventListener("mousemove", function (event) {

        const rect = image.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        image.style.setProperty("--image-glow-x", x + "px");
        image.style.setProperty("--image-glow-y", y + "px");

        image.classList.add("glow-active");
    });

    image.addEventListener("mouseleave", function () {
        image.classList.remove("glow-active");
    });

});

/* =========================================
   ABOUT PAGE — SCROLL RESPONSIVE BACKGROUND
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const aboutMain = document.querySelector(".about-page-main");

    if (!aboutMain) return;

    function updateHeritageZoom() {

        const rect = aboutMain.getBoundingClientRect();

        const totalScrollable = aboutMain.offsetHeight - window.innerHeight;

        if (totalScrollable <= 0) return;

        const scrolled = Math.max(
            0,
            Math.min(totalScrollable, -rect.top)
        );

        const progress = scrolled / totalScrollable;

        const zoom = 1 + (progress * 0.30);

        aboutMain.style.setProperty(
            "--heritage-zoom",
            zoom.toFixed(3)
        );
    }

    window.addEventListener("scroll", updateHeritageZoom, {
        passive: true
    });

    window.addEventListener("resize", updateHeritageZoom);

    updateHeritageZoom();

});



/* ==========================================
   HOME PAGE — SCROLL RESPONSIVE BACKGROUND ZOOM
   CINEMATIC HERO EXCLUDED
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const backgroundSections = [
        {
            section: ".intro-section",
            image: ".intro-heritage-background img",
            base: 1.06
        },
        {
            section: ".services-section",
            image: ".services-heritage-background img",
            base: 1.06
        },
        {
            section: ".testimonials-section",
            image: ".testimonial-hero-background img",
            base: 1.00
        },
        {
            section: ".booking-section",
            image: ".booking-background img",
            base: 1.04
        }
    ];

    const targets = backgroundSections
        .map(item => ({
            ...item,
            sectionElement: document.querySelector(item.section),
            imageElement: document.querySelector(item.image)
        }))
        .filter(item => item.sectionElement && item.imageElement);

    if (!targets.length) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (reducedMotion.matches) return;

    let ticking = false;

    function updateBackgroundZoom() {

        const viewportHeight = window.innerHeight;

        targets.forEach(item => {

            const rect = item.sectionElement.getBoundingClientRect();

            const progress = Math.max(
                0,
                Math.min(
                    1,
                    (viewportHeight - rect.top) /
                    (viewportHeight + rect.height)
                )
            );

            const zoom = item.base + (progress * 0.12);

            item.imageElement.style.setProperty(
                "--home-scroll-zoom",
                zoom.toFixed(3)
            );

        });

        ticking = false;
    }

    function requestZoomUpdate() {

        if (!ticking) {
            window.requestAnimationFrame(updateBackgroundZoom);
            ticking = true;
        }

    }

    window.addEventListener("scroll", requestZoomUpdate, {
        passive: true
    });

    window.addEventListener("resize", requestZoomUpdate);

    updateBackgroundZoom();

});


/* ==========================================
   PREWEDDING — SCROLL RESPONSIVE BACKGROUND
   SCROLL DOWN = ZOOM OUT
   SCROLL UP = ZOOM IN
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const preweddingBackground = document.querySelector(
        ".prewedding-shared-bg"
    );

    if (!preweddingBackground) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (reducedMotion.matches) return;

    let ticking = false;

    function updatePreweddingBackgroundZoom() {

        const rect = preweddingBackground.getBoundingClientRect();

        const viewportHeight = window.innerHeight;

        const totalDistance = viewportHeight + rect.height;

        const progress = Math.max(
            0,
            Math.min(
                1,
                (viewportHeight - rect.top) / totalDistance
            )
        );

        // Start zoom: 100%
        // End zoom: 140%
       const zoom = 100 + (progress * 40);

        preweddingBackground.style.setProperty(
            "--prewedding-bg-size",
            `${zoom.toFixed(2)}%`
        );

        ticking = false;
    }

    function requestZoomUpdate() {

        if (!ticking) {

            window.requestAnimationFrame(
                updatePreweddingBackgroundZoom
            );

            ticking = true;
        }
    }

    window.addEventListener("scroll", requestZoomUpdate, {
        passive: true
    });

    window.addEventListener("resize", requestZoomUpdate);

    updatePreweddingBackgroundZoom();

});

/* ==========================================
   WEDDING — SCROLL RESPONSIVE BACKGROUND ZOOM
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const weddingIntro = document.querySelector(
        ".wedding-introduction"
    );

    const weddingCTA = document.querySelector(
        ".wedding-cta-section"
    );

    if (!weddingIntro || !weddingCTA) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (reducedMotion.matches) return;

    let ticking = false;

    function updateWeddingBackgroundZoom() {

        const start =
            weddingIntro.getBoundingClientRect().top +
            window.scrollY;

        const end =
            weddingCTA.getBoundingClientRect().top +
            window.scrollY +
            weddingCTA.offsetHeight;

        const scrollPosition = window.scrollY;

        const progress = Math.max(
            0,
            Math.min(
                1,
                (scrollPosition - start) /
                (end - start)
            )
        );

        const zoom = 1 + (progress * 0.40);

        document.body.style.setProperty(
            "--wedding-bg-zoom",
            zoom.toFixed(3)
        );

        ticking = false;
    }

    function requestZoomUpdate() {

        if (!ticking) {

            window.requestAnimationFrame(
                updateWeddingBackgroundZoom
            );

            ticking = true;
        }
    }

    window.addEventListener("scroll", requestZoomUpdate, {
        passive: true
    });

    window.addEventListener("resize", requestZoomUpdate);

    updateWeddingBackgroundZoom();

});


/* ==========================================
   EVENTS PAGE — REVEAL & SCROLL BACKGROUND
   APPEND TO EXISTING GLOBAL script.js
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* EVENTS REVEAL ANIMATIONS */

    const eventsSelectors = [
        ".events-hero-content",
        ".events-intro-inner",
        ".events-section-heading",
        ".events-highlights-content",
        ".events-highlight-item",
        ".events-approach-intro",
        ".events-cta"
    ];

    eventsSelectors.forEach(selector => {
        document.querySelectorAll(selector).forEach(el => {
            el.classList.add("reveal");
        });
    });


    /* EVENTS STAGGER */

    const eventsStaggerSelectors = [
        ".events-type-card",
        ".events-gallery-item",
        ".events-approach-card"
    ];

    eventsStaggerSelectors.forEach(selector => {

        document.querySelectorAll(selector).forEach((el, index) => {

            el.classList.add("reveal");

            el.style.setProperty(
                "--reveal-delay",
                `${Math.min(index * 100, 500)}ms`
            );

        });

    });


    /* EVENTS REVEAL OBSERVER */

    const eventsRevealElements = document.querySelectorAll(
        ".events-page .reveal"
    );

    if ("IntersectionObserver" in window) {

        const eventsRevealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -45px 0px"
            }
        );

        eventsRevealElements.forEach(el => {
            eventsRevealObserver.observe(el);
        });

    } else {

        eventsRevealElements.forEach(el => {
            el.classList.add("visible");
        });

    }


    /* EVENTS SCROLL RESPONSIVE BACKGROUND */

    const shared = document.querySelector(".events-shared-bg");

    if (!shared) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (reducedMotion.matches) return;

    let ticking = false;

    function updateEventsZoom() {

        const rect = shared.getBoundingClientRect();

        const total = window.innerHeight + rect.height;

        const progress = Math.max(
            0,
            Math.min(
                1,
                (window.innerHeight - rect.top) / total
            )
        );

        const zoom = 100 + (progress * 40);

        shared.style.setProperty(
            "--events-bg-size",
            `${zoom.toFixed(2)}%`
        );

        ticking = false;

    }


    function requestUpdate() {

        if (!ticking) {

            requestAnimationFrame(updateEventsZoom);

            ticking = true;

        }

    }


    window.addEventListener("scroll", requestUpdate, {
        passive: true
    });

    window.addEventListener("resize", requestUpdate);

    updateEventsZoom();

});

/* ==========================================
   PORTRAIT PAGE — REVEAL & SCROLL BACKGROUND
   APPEND TO EXISTING GLOBAL script.js
========================================== */

document.addEventListener("DOMContentLoaded", () => {


    /* PORTRAIT REVEAL ANIMATIONS */

    const portraitSelectors = [

        ".portrait-hero-content",
        ".portrait-intro-inner",
        ".portrait-section-heading",
        ".portrait-perspective-content",
        ".portrait-perspective-item",
        ".portrait-approach-intro",
        ".portrait-cta"

    ];


    portraitSelectors.forEach(selector => {

        document.querySelectorAll(selector).forEach(el => {

            el.classList.add("reveal");

        });

    });


    /* PORTRAIT STAGGER */

    const portraitStaggerSelectors = [

        ".portrait-style-card",
        ".portrait-gallery-item",
        ".portrait-approach-card"

    ];


    portraitStaggerSelectors.forEach(selector => {

        document.querySelectorAll(selector).forEach((el, index) => {

            el.classList.add("reveal");

            el.style.setProperty(
                "--reveal-delay",
                `${Math.min(index * 100, 500)}ms`
            );

        });

    });


    /* PORTRAIT REVEAL OBSERVER */

    const portraitRevealElements = document.querySelectorAll(
        ".portrait-page .reveal"
    );


    if ("IntersectionObserver" in window) {


        const portraitRevealObserver = new IntersectionObserver(

            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12,

                rootMargin: "0px 0px -45px 0px"
            }

        );


        portraitRevealElements.forEach(el => {

            portraitRevealObserver.observe(el);

        });


    } else {


        portraitRevealElements.forEach(el => {

            el.classList.add("visible");

        });

    }


    /* PORTRAIT SCROLL RESPONSIVE BACKGROUND */

    const shared = document.querySelector(".portrait-shared-bg");


    if (!shared) return;


    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    if (reducedMotion.matches) return;


    let ticking = false;


    function updatePortraitZoom() {


        const rect = shared.getBoundingClientRect();


        const total = window.innerHeight + rect.height;


        const progress = Math.max(

            0,

            Math.min(

                1,

                (window.innerHeight - rect.top) / total

            )

        );


        const zoom = 100 + (progress * 40);


        shared.style.setProperty(

            "--portrait-bg-size",

            `${zoom.toFixed(2)}%`

        );


        ticking = false;

    }


    function requestUpdate() {


        if (!ticking) {

            requestAnimationFrame(updatePortraitZoom);

            ticking = true;

        }

    }


    window.addEventListener("scroll", requestUpdate, {

        passive: true

    });


    window.addEventListener("resize", requestUpdate);


    updatePortraitZoom();


});


/* ==========================================
   OTHER SERVICES — SCROLL RESPONSIVE BACKGROUND
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const otherServicesBackground = document.querySelector(
        ".other-services-shared-bg"
    );

    if (!otherServicesBackground) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (reducedMotion.matches) return;

    let ticking = false;

    function updateOtherServicesBackgroundZoom() {

        const rect = otherServicesBackground.getBoundingClientRect();

        const viewportHeight = window.innerHeight;

        const totalDistance = viewportHeight + rect.height;

        const progress = Math.max(
            0,
            Math.min(
                1,
                (viewportHeight - rect.top) / totalDistance
            )
        );

        const zoom = 100 + (progress * 40);

        otherServicesBackground.style.setProperty(
            "--other-services-bg-size",
            `${zoom.toFixed(2)}%`
        );

        ticking = false;
    }

    function requestZoomUpdate() {

        if (!ticking) {

            window.requestAnimationFrame(
                updateOtherServicesBackgroundZoom
            );

            ticking = true;
        }
    }

    window.addEventListener("scroll", requestZoomUpdate, {
        passive: true
    });

    window.addEventListener("resize", requestZoomUpdate);

    updateOtherServicesBackgroundZoom();

});


/* ==========================================
   STATISTICS COUNTER ANIMATION
========================================== */

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;
        const target = Number(counter.dataset.target);
        const decimals = Number(counter.dataset.decimals || 0);
        const suffix = counter.dataset.suffix || "";

        const duration = 2000;
        const startTime = performance.now();

        function updateCounter(currentTime) {

            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            const easedProgress = 1 - Math.pow(1 - progress, 3);

            const currentValue = target * easedProgress;

            counter.textContent =
                currentValue.toFixed(decimals) + suffix;

            if (progress < 1) {

                requestAnimationFrame(updateCounter);

            } else {

                counter.textContent = target.toFixed(decimals) + suffix;

            }
        }

        requestAnimationFrame(updateCounter);

        observer.unobserve(counter);

    });

}, {
    threshold: 0.5
});

counters.forEach(counter => {
    counterObserver.observe(counter);
});



/* ==========================================
   12. FAQ ACCORDION
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const faqItems = document.querySelectorAll(".hp-faq-item");

    faqItems.forEach(function (item) {

        const question = item.querySelector(".hp-faq-question");
        const answer = item.querySelector(".hp-faq-answer");
        const icon = item.querySelector(".hp-faq-icon");

        question.addEventListener("click", function () {

            const isOpen = item.classList.contains("active");

            // Close all other FAQs

            faqItems.forEach(function (otherItem) {

                otherItem.classList.remove("active");

                const otherQuestion =
                    otherItem.querySelector(".hp-faq-question");

                const otherAnswer =
                    otherItem.querySelector(".hp-faq-answer");

                const otherIcon =
                    otherItem.querySelector(".hp-faq-icon");

                otherQuestion.setAttribute("aria-expanded", "false");
                otherAnswer.setAttribute("aria-hidden", "true");
                otherIcon.textContent = "+";

            });

            // Toggle clicked FAQ

            if (!isOpen) {

                item.classList.add("active");

                question.setAttribute("aria-expanded", "true");
                answer.setAttribute("aria-hidden", "false");

                icon.textContent = "−";

            }

        });

    });

});


/* ==========================================
   HEERA — WEDDING PORTFOLIO GALLERY
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const galleryGrid = document.getElementById("hpGalleryGrid");
    const filterButtons = document.querySelectorAll(".hp-gallery-filter");

    const lightbox = document.getElementById("hpGalleryLightbox");
    const preview = document.getElementById("hpGalleryPreview");

    const closeButton = document.getElementById("hpGalleryClose");
    const prevButton = document.getElementById("hpGalleryPrev");
    const nextButton = document.getElementById("hpGalleryNext");

    if (!galleryGrid) return;


    // 12 IMAGE SLOTS FOR EACH CATEGORY

    const categories = {
        couple: 12,
        bride: 12,
        groom: 12,
        family: 12
    };

    let currentCategory = "couple";
    let currentIndex = 0;
    let currentImages = [];


    // CREATE IMAGE PATHS AUTOMATICALLY

    function getImages(category) {

        return Array.from(
            { length: categories[category] },
            (_, index) => {

                const number = String(index + 1).padStart(2, "0");

                return {
                    src: `images/gallery/${category}-${number}.jpg`,
                    label: `${category} ${number}`,
                    number
                };

            }
        );

    }


    // DISPLAY GALLERY

    function renderGallery(category) {

        currentCategory = category;
        currentImages = getImages(category);

        galleryGrid.innerHTML = "";

        currentImages.forEach((item, index) => {

            const card = document.createElement("button");

            card.type = "button";
            card.className = "hp-gallery-card";

            card.setAttribute(
                "aria-label",
                `View ${category} photograph ${item.number}`
            );

            const img = document.createElement("img");

            img.src = item.src;
            img.alt = `${category} wedding photography ${item.number}`;
            img.loading = "lazy";

            const label = document.createElement("span");

            label.className = "hp-gallery-card-label";
            label.textContent = item.label;

            const placeholder = document.createElement("span");

            placeholder.className = "hp-gallery-placeholder";
            placeholder.textContent = `PHOTO ${item.number}`;

            img.addEventListener("error", () => {
                card.classList.add("image-missing");
            });

            img.addEventListener("load", () => {
                card.classList.remove("image-missing");
            });

            card.append(img, label, placeholder);

            card.addEventListener("click", () => {

                if (!img.complete || img.naturalWidth === 0) return;

                openLightbox(index);

            });

            galleryGrid.appendChild(card);

        });

    }


    // FILTER BUTTONS

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const category = button.dataset.category;

            filterButtons.forEach(item => {

                const active = item === button;

                item.classList.toggle("active", active);
                item.setAttribute("aria-pressed", String(active));

            });

            renderGallery(category);

        });

    });


    // OPEN LIGHTBOX

    function openLightbox(index) {

        currentIndex = index;

        const image = currentImages[currentIndex];

        preview.src = image.src;
        preview.alt = image.label;

        lightbox.hidden = false;
        document.body.style.overflow = "hidden";

    }


    // CLOSE LIGHTBOX

    function closeLightbox() {

        lightbox.hidden = true;
        preview.src = "";

        document.body.style.overflow = "";

    }


    // CHANGE IMAGE

    function changeImage(direction) {

        currentIndex =
            (currentIndex + direction + currentImages.length)
            % currentImages.length;

        const image = currentImages[currentIndex];

        preview.src = image.src;
        preview.alt = image.label;

    }


    closeButton.addEventListener("click", closeLightbox);

    prevButton.addEventListener("click", () => {
        changeImage(-1);
    });

    nextButton.addEventListener("click", () => {
        changeImage(1);
    });


    // CLOSE ON BACKGROUND CLICK

    lightbox.addEventListener("click", event => {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });


    // KEYBOARD CONTROLS

    document.addEventListener("keydown", event => {

        if (lightbox.hidden) return;

        if (event.key === "Escape") closeLightbox();

        if (event.key === "ArrowLeft") changeImage(-1);

        if (event.key === "ArrowRight") changeImage(1);

    });


    // INITIAL GALLERY

    renderGallery("couple");

});



/* ==========================================
   NAVBAR WHATSAPP DROPDOWN
========================================== */

const whatsappDropdown = document.getElementById(
    "navWhatsappDropdown"
);

const whatsappTrigger = document.getElementById(
    "navWhatsappTrigger"
);

const whatsappMenuToggle = document.getElementById(
    "menuToggle"
);

if (whatsappDropdown && whatsappTrigger) {

    function closeWhatsappDropdown() {

        whatsappDropdown.classList.remove("active");

        whatsappTrigger.setAttribute(
            "aria-expanded",
            "false"
        );

    }

    // Toggle Dropdown

    whatsappTrigger.addEventListener("click", function (event) {

        event.stopPropagation();

        const isOpen = whatsappDropdown.classList.toggle("active");

        whatsappTrigger.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

    // Prevent clicks inside dropdown from closing it

    whatsappDropdown.addEventListener("click", function (event) {
        event.stopPropagation();
    });

    // Close when clicking outside

    document.addEventListener("click", function (event) {

        if (!whatsappDropdown.contains(event.target)) {
            closeWhatsappDropdown();
        }

    });

    // Close with Escape key

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeWhatsappDropdown();
        }

    });

    // Close after selecting WhatsApp or Call

    whatsappDropdown.querySelectorAll(".nav-whatsapp-menu a")
        .forEach(link => {

            link.addEventListener("click", function () {
                closeWhatsappDropdown();
            });

        });

    // Close when mobile navigation toggle is clicked

    if (whatsappMenuToggle) {

        whatsappMenuToggle.addEventListener(
            "click",
            closeWhatsappDropdown
        );

    }

}


/* ==========================================
   MOBILE FLOATING WHATSAPP POSITION
========================================== */

(function () {

    const whatsappDropdown = document.getElementById(
        "navWhatsappDropdown"
    );

    const navLinks = document.getElementById("navLinks");

    if (!whatsappDropdown || !navLinks) return;

    const originalParent = whatsappDropdown.parentElement;
    const originalNextSibling = whatsappDropdown.nextElementSibling;

    const mobileQuery = window.matchMedia("(max-width: 780px)");

    function updateWhatsappPosition() {

        if (mobileQuery.matches) {

            // Move WhatsApp outside mobile navigation
            document.body.appendChild(whatsappDropdown);

            whatsappDropdown.classList.add(
                "whatsapp-floating-mobile"
            );

        } else {

            // Restore original Navbar position
            whatsappDropdown.classList.remove(
                "whatsapp-floating-mobile"
            );

            if (originalNextSibling &&
                originalNextSibling.parentElement === originalParent) {

                originalParent.insertBefore(
                    whatsappDropdown,
                    originalNextSibling
                );

            } else {

                originalParent.appendChild(whatsappDropdown);

            }

        }

    }

    // Initial positioning
    updateWhatsappPosition();

    // Update when screen size changes
    if (mobileQuery.addEventListener) {

        mobileQuery.addEventListener(
            "change",
            updateWhatsappPosition
        );

    } else {

        mobileQuery.addListener(updateWhatsappPosition);

    }

})();


/* ==========================================
   WHY CHOOSE US — PREMIUM SCROLL REVEAL
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const whySection = document.querySelector(
        ".hp-why-section"
    );

    if (!whySection) return;


    const revealElements = [

        whySection.querySelector(".hp-why-header"),

        ...whySection.querySelectorAll(".hp-why-card"),

        whySection.querySelector(".hp-why-bottom")

    ].filter(Boolean);


    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* RESPECT REDUCED MOTION */

    if (reducedMotion.matches) return;


    /* ADD REVEAL CLASSES */

    revealElements.forEach((element, index) => {

        element.classList.add("hp-why-reveal");

        element.style.setProperty(
            "--hp-why-delay",
            `${index === 0 ? 0 : Math.min(index * 110, 650)}ms`
        );

    });


    /* INTERSECTION OBSERVER */

    if ("IntersectionObserver" in window) {

        const whyObserver = new IntersectionObserver(

            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "hp-why-visible"
                        );

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }

        );


        revealElements.forEach(element => {

            whyObserver.observe(element);

        });

    } else {

        revealElements.forEach(element => {

            element.classList.add("hp-why-visible");

        });

    }

});


/* =====================================================
   HEERA PHOTOGRAPHY JAIPUR
   GLOBAL PREMIUM WINTER ENGINE
   Runs automatically on EVERY HTML page
===================================================== */

(() => {

    "use strict";

    function initHeeraWinter() {

        /* Prevent duplicate initialization */

        if (document.getElementById("hpWinterSnow")) return;


        /* ==========================================
           SETTINGS
        ========================================== */

        const SETTINGS = {
            snowCount: window.innerWidth < 768 ? 48 : 85,
            minSize: 1.3,
            maxSize: 3.2,
            minSpeed: 0.45,
            maxSpeed: 1.5,
            wind: 0.25,
            opacity: 0.75
        };


        /* ==========================================
           ACCESSIBILITY
        ========================================== */

        const motionPreference = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        if (motionPreference.matches) return;


        /* ==========================================
           CREATE CANVAS AUTOMATICALLY
        ========================================== */

        const canvas = document.createElement("canvas");

        canvas.id = "hpWinterSnow";

        canvas.setAttribute("aria-hidden", "true");

        document.body.appendChild(canvas);

        const ctx = canvas.getContext("2d");

        if (!ctx) {
            canvas.remove();
            return;
        }


        /* ==========================================
           VARIABLES
        ========================================== */

        let width = 0;
        let height = 0;

        let snowflakes = [];

        let animationFrame = null;

        let isPaused = false;


        /* ==========================================
           RANDOM FUNCTION
        ========================================== */

        function random(min, max) {
            return Math.random() * (max - min) + min;
        }


        /* ==========================================
           CANVAS RESIZE
        ========================================== */

        function resizeCanvas() {

            const dpr = Math.min(
                window.devicePixelRatio || 1,
                1.5
            );

            width = window.innerWidth;

            height = window.innerHeight;

            canvas.width = width * dpr;

            canvas.height = height * dpr;

            canvas.style.width = width + "px";

            canvas.style.height = height + "px";

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            createSnowflakes();

        }


        /* ==========================================
           CREATE SNOW PARTICLES
        ========================================== */

        function createSnowflakes() {

            snowflakes = [];

            const count = SETTINGS.snowCount;

            for (let i = 0; i < count; i++) {

                snowflakes.push({

                    x: random(0, width),

                    y: random(-height, height),

                    size: random(
                        SETTINGS.minSize,
                        SETTINGS.maxSize
                    ),

                    speed: random(
                        SETTINGS.minSpeed,
                        SETTINGS.maxSpeed
                    ),

                    opacity: random(
                        0.3,
                        SETTINGS.opacity
                    ),

                    wind: random(-0.25, 0.25),

                    phase: random(0, Math.PI * 2),

                    swing: random(0.2, 0.65)

                });

            }

        }


        /* ==========================================
           DRAW SNOW
        ========================================== */

        function drawSnowflake(snow) {

            ctx.beginPath();

            ctx.arc(
                snow.x,
                snow.y,
                snow.size,
                0,
                Math.PI * 2
            );

            ctx.fillStyle =
                `rgba(255,255,255,${snow.opacity})`;

            ctx.shadowBlur = snow.size * 2.5;

            ctx.shadowColor =
                "rgba(225,240,255,0.45)";

            ctx.fill();

        }


        /* ==========================================
           UPDATE SNOW POSITION
        ========================================== */

        function updateSnowflake(snow, time) {

            snow.y += snow.speed;

            snow.x +=
                SETTINGS.wind +
                snow.wind +
                Math.sin(
                    time * 0.0007 + snow.phase
                ) * snow.swing;


            if (snow.y > height + 10) {

                snow.y = -10;

                snow.x = random(0, width);

            }


            if (snow.x > width + 10) {

                snow.x = -10;

            }

            if (snow.x < -10) {

                snow.x = width + 10;

            }

        }


        /* ==========================================
           ANIMATION ENGINE
        ========================================== */

        function animate(time) {

            if (isPaused) return;

            ctx.clearRect(0, 0, width, height);

            snowflakes.forEach(snow => {

                updateSnowflake(snow, time);

                drawSnowflake(snow);

            });

            ctx.shadowBlur = 0;

            animationFrame =
                requestAnimationFrame(animate);

        }


        /* ==========================================
           AUTO SNOW ACCUMULATION ON BUTTONS
        ========================================== */

        function addButtonSnow() {

            const buttons = document.querySelectorAll(
                ".btn, .nav-contact-btn, button[type='submit']"
            );

            buttons.forEach(button => {

                if (button.classList.contains("hp-winter-button")) {
                    return;
                }

                button.classList.add("hp-winter-button");

                const snowCap = document.createElement("span");

                snowCap.className = "hp-snow-cap";

                snowCap.setAttribute("aria-hidden", "true");

                button.appendChild(snowCap);

            });

        }


        /* ==========================================
           NAVBAR FROST
        ========================================== */

        document.querySelectorAll(".navbar").forEach(navbar => {

            navbar.classList.add("hp-winter-frost");

        });


        /* ==========================================
           SELECTED CARD FROST
        ========================================== */

        document.querySelectorAll(
            ".service-card, .portfolio-card, .testimonial-card"
        ).forEach(card => {

            card.classList.add("hp-winter-card");

        });


        /* ==========================================
           INITIALIZE BUTTONS
        ========================================== */

        addButtonSnow();


        /* ==========================================
           HANDLE PAGE VISIBILITY
        ========================================== */

        function handleVisibility() {

            if (document.hidden) {

                isPaused = true;

                cancelAnimationFrame(animationFrame);

            } else {

                isPaused = false;

                cancelAnimationFrame(animationFrame);

                animationFrame =
                    requestAnimationFrame(animate);

            }

        }


        /* ==========================================
           RESPONSIVE RESIZE
        ========================================== */

        let resizeTimer;

        window.addEventListener("resize", () => {

            clearTimeout(resizeTimer);

            resizeTimer = setTimeout(() => {

                SETTINGS.snowCount =
                    window.innerWidth < 768 ? 48 : 85;

                resizeCanvas();

            }, 150);

        }, { passive: true });


        /* ==========================================
           START WINTER EXPERIENCE
        ========================================== */

        resizeCanvas();

        animationFrame =
            requestAnimationFrame(animate);

        document.addEventListener(
            "visibilitychange",
            handleVisibility
        );


        /* ==========================================
           ACCESSIBILITY LIVE CHANGE
        ========================================== */

        motionPreference.addEventListener("change", event => {

            if (event.matches) {

                isPaused = true;

                cancelAnimationFrame(animationFrame);

                canvas.remove();

            } else {

                if (!canvas.isConnected) {

                    document.body.appendChild(canvas);

                }

                isPaused = false;

                resizeCanvas();

                animationFrame =
                    requestAnimationFrame(animate);

            }

        });

    }


 /* ==========================================
   DRAW REALISTIC SNOWFLAKES
========================================== */

function drawSnowflake(snow) {

    ctx.save();

    ctx.translate(snow.x, snow.y);

    // Slight rotation for natural appearance
    const rotation =
        snow.phase + performance.now() * 0.00015;

    ctx.rotate(rotation);

    const radius = snow.size * 2.2;

    ctx.strokeStyle =
        `rgba(255,255,255,${snow.opacity})`;

    ctx.lineWidth = Math.max(0.65, snow.size * 0.22);

    ctx.lineCap = "round";

    ctx.shadowBlur = snow.size * 2;

    ctx.shadowColor =
        "rgba(225,240,255,0.55)";


    // Six main snowflake arms
    for (let i = 0; i < 6; i++) {

        const angle = (Math.PI / 3) * i;

        const endX = Math.cos(angle) * radius;
        const endY = Math.sin(angle) * radius;

        // Main branch
        ctx.beginPath();

        ctx.moveTo(0, 0);

        ctx.lineTo(endX, endY);

        ctx.stroke();


        // Small side branches
        const branchLength = radius * 0.38;

        const branchStart = 0.55;

        for (let side of [-1, 1]) {

            const bx =
                Math.cos(angle) * radius * branchStart;

            const by =
                Math.sin(angle) * radius * branchStart;

            const branchAngle =
                angle + side * Math.PI / 3.5;

            ctx.beginPath();

            ctx.moveTo(bx, by);

            ctx.lineTo(
                bx + Math.cos(branchAngle) * branchLength,
                by + Math.sin(branchAngle) * branchLength
            );

            ctx.stroke();

        }

    }

    ctx.restore();

}

/* ==========================================
   HEERA — GLOBAL SANTA FLIGHT SYSTEM
   Works across every website page
========================================== */

(() => {

    function initHeeraSanta() {

        // Prevent duplicate Santa
        if (document.getElementById("hpSantaFlight")) {
            return;
        }

        // Respect reduced motion preference
        if (
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches
        ) {
            return;
        }

        const santa = document.createElement("img");

        santa.id = "hpSantaFlight";

        santa.src = "images/santa-sleigh.png";

        santa.alt = "";

        santa.setAttribute("aria-hidden", "true");

        santa.draggable = false;

        santa.onerror = () => {
            santa.remove();
            console.warn("Heera Santa artwork could not load.");
        };

        document.body.appendChild(santa);

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initHeeraSanta,
            { once: true }
        );

    } else {

        initHeeraSanta();

    }

})();
