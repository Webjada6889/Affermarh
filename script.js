/* =========================================================
   HERSPACE — PROFESSIONAL PERSONAL PAGE
   script.js
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ELEMENTS
    ===================================================== */

    const loader = document.getElementById("loader");
    const themeBtn = document.getElementById("themeBtn");
    const menuBtn = document.getElementById("menuBtn");
    const navMenu = document.getElementById("navMenu");
    const heartsContainer = document.getElementById("heartsContainer");
    const yearElement = document.getElementById("year");

    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section[id]");


    /* =====================================================
       LOADING SCREEN
    ===================================================== */

    window.addEventListener("load", () => {

        setTimeout(() => {

            if (loader) {
                loader.classList.add("hide");
            }

        }, 800);

    });


    /* =====================================================
       CURRENT YEAR
    ===================================================== */

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }


    /* =====================================================
       MOBILE MENU
    ===================================================== */

    if (menuBtn && navMenu) {

        menuBtn.addEventListener("click", () => {

            navMenu.classList.toggle("active");

            const isOpen = navMenu.classList.contains("active");

            menuBtn.setAttribute(
                "aria-expanded",
                isOpen ? "true" : "false"
            );

            const icon = menuBtn.querySelector("i");

            if (icon) {

                icon.classList.toggle(
                    "fa-bars",
                    !isOpen
                );

                icon.classList.toggle(
                    "fa-xmark",
                    isOpen
                );

            }

        });


        /* Close menu when clicking a link */

        navLinks.forEach(link => {

            link.addEventListener("click", () => {

                navMenu.classList.remove("active");

                menuBtn.setAttribute(
                    "aria-expanded",
                    "false"
                );

                const icon = menuBtn.querySelector("i");

                if (icon) {

                    icon.classList.remove("fa-xmark");

                    icon.classList.add("fa-bars");

                }

            });

        });

    }


    /* =====================================================
       DARK MODE
    ===================================================== */

    const savedTheme = localStorage.getItem("herspace-theme");

    if (savedTheme === "dark") {

        document.body.classList.add("dark");

        updateThemeIcon(true);

    }


    if (themeBtn) {

        themeBtn.addEventListener("click", () => {

            const isDark =
                document.body.classList.toggle("dark");

            localStorage.setItem(
                "herspace-theme",
                isDark ? "dark" : "light"
            );

            updateThemeIcon(isDark);

        });

    }


    function updateThemeIcon(isDark) {

        if (!themeBtn) return;

        const icon = themeBtn.querySelector("i");

        if (!icon) return;

        if (isDark) {

            icon.classList.remove("fa-moon");

            icon.classList.add("fa-sun");

            themeBtn.setAttribute(
                "aria-label",
                "Switch to light mode"
            );

        } else {

            icon.classList.remove("fa-sun");

            icon.classList.add("fa-moon");

            themeBtn.setAttribute(
                "aria-label",
                "Switch to dark mode"
            );

        }

    }


    /* =====================================================
       ACTIVE NAVIGATION
    ===================================================== */

    function updateActiveNav() {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 150;

            const sectionHeight =
                section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight
            ) {

                currentSection =
                    section.getAttribute("id");

            }

        });


        navLinks.forEach(link => {

            link.classList.remove("active");

            const target =
                link.getAttribute("href");

            if (target === `#${currentSection}`) {

                link.classList.add("active");

            }

        });

    }


    window.addEventListener(
        "scroll",
        updateActiveNav,
        { passive: true }
    );

    updateActiveNav();


    /* =====================================================
       SMOOTH SCROLL
    ===================================================== */

    document
        .querySelectorAll('a[href^="#"]')
        .forEach(link => {

            link.addEventListener("click", event => {

                const targetId =
                    link.getAttribute("href");

                if (
                    !targetId ||
                    targetId === "#"
                ) {
                    return;
                }

                const target =
                    document.querySelector(targetId);

                if (!target) return;

                event.preventDefault();

                const header =
                    document.querySelector(".navbar");

                const headerHeight =
                    header
                        ? header.offsetHeight
                        : 0;

                const targetPosition =
                    target.getBoundingClientRect().top +
                    window.scrollY -
                    headerHeight;

                window.scrollTo({

                    top: targetPosition,

                    behavior: "smooth"

                });

            });

        });


    /* =====================================================
       SCROLL REVEAL ANIMATION
    ===================================================== */

    const revealElements =
        document.querySelectorAll(
            ".section, .about-card, .favorite-card, .hobby-item, .gallery-photo, .message-card"
        );


    revealElements.forEach(element => {

        element.classList.add("reveal");

    });


    const revealObserver =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "visible"
                        );

                        revealObserver.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });


    /* =====================================================
       HERO PARALLAX EFFECT
    ===================================================== */

    const heroShapes =
        document.querySelectorAll(
            ".shape"
        );


    window.addEventListener(
        "scroll",
        () => {

            const scrollY =
                window.scrollY;

            heroShapes.forEach(
                (shape, index) => {

                    const speed =
                        (index + 1) * 0.08;

                    shape.style.transform =
                        `translateY(${scrollY * speed}px)`;

                }
            );

        },
        { passive: true }
    );


    /* =====================================================
       FLOATING HEARTS
    ===================================================== */

    function createHeart() {

        if (!heartsContainer) return;

        const heart =
            document.createElement("span");

        heart.className =
            "floating-heart";

        const hearts = [
            "♡",
            "♥",
            "❤",
            "✦",
            "✧"
        ];

        heart.textContent =
            hearts[
                Math.floor(
                    Math.random() *
                    hearts.length
                )
            ];


        const size =
            Math.random() * 16 + 10;

        const left =
            Math.random() * 100;

        const duration =
            Math.random() * 4 + 5;

        const delay =
            Math.random() * 1.5;


        heart.style.left =
            `${left}%`;

        heart.style.fontSize =
            `${size}px`;

        heart.style.animationDuration =
            `${duration}s`;

        heart.style.animationDelay =
            `${delay}s`;


        heartsContainer.appendChild(
            heart
        );


        setTimeout(() => {

            heart.remove();

        }, (duration + delay) * 1000);

    }


    /* Create hearts occasionally */

    setInterval(
        createHeart,
        1800
    );


    /* =====================================================
       BUTTON HEART EFFECT
    ===================================================== */

    const heartButtons =
        document.querySelectorAll(
            ".btn-primary, .btn-secondary, .message-heart"
        );


    heartButtons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                createHeartBurst(
                    button
                );

            }
        );

    });


    function createHeartBurst(element) {

        if (!heartsContainer) return;

        const rect =
            element.getBoundingClientRect();


        for (let i = 0; i < 8; i++) {

            const heart =
                document.createElement("span");

            heart.className =
                "burst-heart";

            heart.textContent =
                Math.random() > 0.5
                    ? "♥"
                    : "♡";


            heart.style.left =
                `${rect.left + rect.width / 2}px`;

            heart.style.top =
                `${rect.top + rect.height / 2}px`;


            const angle =
                Math.random() *
                Math.PI *
                2;

            const distance =
                Math.random() * 80 + 40;


            heart.style.setProperty(
                "--x",
                `${Math.cos(angle) * distance}px`
            );

            heart.style.setProperty(
                "--y",
                `${Math.sin(angle) * distance}px`
            );


            document.body.appendChild(
                heart
            );


            setTimeout(() => {

                heart.remove();

            }, 900);

        }

    }


    /* =====================================================
       IMAGE FALLBACK
    ===================================================== */

    const images =
        document.querySelectorAll(
            "img"
        );


    images.forEach(image => {

        image.addEventListener(
            "error",
            () => {

                image.classList.add(
                    "image-error"
                );

            }
        );

    });


    /* =====================================================
       PHOTO HOVER TILT
    ===================================================== */

    const photoCard =
        document.querySelector(
            ".photo-card"
        );


    if (photoCard) {

        photoCard.addEventListener(
            "mousemove",
            event => {

                if (window.innerWidth < 768)
                    return;

                const rect =
                    photoCard.getBoundingClientRect();

                const x =
                    event.clientX -
                    rect.left;

                const y =
                    event.clientY -
                    rect.top;


                const rotateX =
                    ((y / rect.height) - 0.5) * -8;

                const rotateY =
                    ((x / rect.width) - 0.5) * 8;


                photoCard.style.transform =
                    `perspective(900px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     translateY(-5px)`;

            }
        );


        photoCard.addEventListener(
            "mouseleave",
            () => {

                photoCard.style.transform =
                    "";

            }
        );

    }


    /* =====================================================
       HOVER EFFECT FOR CARDS
    ===================================================== */

    const cards =
        document.querySelectorAll(
            ".about-card, .favorite-card, .hobby-item, .gallery-photo"
        );


    cards.forEach(card => {

        card.addEventListener(
            "mouseenter",
            () => {

                card.classList.add(
                    "is-hovered"
                );

            }
        );


        card.addEventListener(
            "mouseleave",
            () => {

                card.classList.remove(
                    "is-hovered"
                );

            }
        );

    });


    /* =====================================================
       KEYBOARD ACCESSIBILITY
    ===================================================== */

    document.addEventListener(
        "keydown",
        event => {

            /* Escape closes mobile menu */

            if (
                event.key === "Escape" &&
                navMenu
            ) {

                navMenu.classList.remove(
                    "active"
                );

                if (menuBtn) {

                    menuBtn.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                }

            }

        }
    );


    /* =====================================================
       PREVENT EMPTY SOCIAL LINKS
    ===================================================== */

    document
        .querySelectorAll(
            '.hero-socials a[href="#"], .footer-socials a[href="#"]'
        )
        .forEach(link => {

            link.addEventListener(
                "click",
                event => {

                    event.preventDefault();

                }
            );

        });


    /* =====================================================
       PAGE READY
    ===================================================== */

    document.body.classList.add(
        "page-ready"
    );

});