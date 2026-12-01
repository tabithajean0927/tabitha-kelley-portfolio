
/* ============================================================
   TABITHA KELLEY | PORTFOLIO JAVASCRIPT
   Organized by functionality for easier maintenance.
   ============================================================ */


/* ------------------------------------------------------------
   01. JAVASCRIPT INITIALIZATION
   ------------------------------------------------------------ */

// Enable JavaScript-specific styling and navigation.
document.documentElement.classList.add("js");


/* ------------------------------------------------------------
   02. DOM ELEMENTS
   ------------------------------------------------------------ */

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");


/* ------------------------------------------------------------
   03. MOBILE NAVIGATION
   ------------------------------------------------------------ */

if (menuToggle && siteNav) {

    // 03.1 Close navigation menu

    function closeMenu() {
        siteNav.classList.remove("is-open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );
    }


    // 03.2 Toggle navigation menu

    menuToggle.addEventListener("click", () => {
        const isOpen = siteNav.classList.toggle("is-open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen
                ? "Close navigation menu"
                : "Open navigation menu"
        );
    });


    // 03.3 Close menu when a navigation link is selected

    siteNav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });


    // 03.4 Keyboard accessibility

    document.addEventListener("keydown", event => {
        if (
            event.key === "Escape" &&
            siteNav.classList.contains("is-open")
        ) {
            closeMenu();
            menuToggle.focus();
        }
    });


    // 03.5 Responsive navigation reset

    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) {
            closeMenu();
        }
    });

}
