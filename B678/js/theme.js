// lay phim de bat su kien chuyen mau nen
const theme_btn = document.getElementById("theme-btn");

// bat su kien click cho nut chuyen mau nen
theme_btn.addEventListener("click", function () {
    // lay thuoc tinh chuyen mau nen cua html
    // NOTE: document.documentElement: lay toan bo tag trong html de tim kiem
    const current_theme = document.documentElement.getAttribute("data-bs-theme");

    // kiem tra mau hien tai
    if (current_theme === "light") {
        // chuyen sang mau toi
        document.documentElement.setAttribute("data-bs-theme", "dark");
        theme_btn.innerText = "Dark";
    } else {
        // chuyen sang mau sang
        document.documentElement.setAttribute("data-bs-theme", "light");
        theme_btn.innerText = "Light";
    }
})