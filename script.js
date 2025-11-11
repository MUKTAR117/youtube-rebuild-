const menuButton = document.querySelectorAll(".menu-button");
const screenOverlay = document.querySelector(".screen-overlay");
const themeButton = document.querySelector(".theme-button");
const themeIcon = themeButton.querySelector('ion-icon');


if (localStorage.getItem("darkMode") === "enabled") {
    document.body.classList.add("dark-mode");
        themeIcon.setAttribute("name", "sunny-outline");
} else{
        themeIcon.setAttribute("name", "moon-outline");
    themeButton.classList.replace("sunny-outline", "moon-outline");
}  


themeButton.addEventListener("click", () => {
    const isDarkMode = document.body.classList.toggle("dark-mode");
    localStorage.setItem("darkMode", isDarkMode ? "enabled" : "disabled");
    if (isDarkMode) {
        themeIcon.setAttribute("name", "sunny-outline");
    } else {
        themeIcon.setAttribute("name", "moon-outline");
    }
});

menuButton.forEach(button => {
    button.addEventListener("click", () => {
        document.body.classList.toggle("sidebar-hidden");
    });
});

// Mobile search button logic
const mobileSearchButton = document.querySelector('.nav-section.nav-right .search-button');
const searchForm = document.querySelector('.nav-section.nav-center .search-form');
if (mobileSearchButton && searchForm) {
    mobileSearchButton.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            e.preventDefault();
            document.body.classList.toggle('show-mobile-search');
            // Optionally focus the input
            const input = searchForm.querySelector('.search-input');
            if (input) input.focus();
        }
    });
}

screenOverlay.addEventListener("click", () => {
    document.body.classList.toggle("sidebar-hidden");
});

if (window.innerWidth <= 768) {
    document.body.classList.remove("sidebar-hidden");
}