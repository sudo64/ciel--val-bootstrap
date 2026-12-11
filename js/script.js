const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("theme-clair");

    if (document.body.classList.contains("theme-clair")) {
        themeToggle.textContent = "Mode sombre";
    } else {
        themeToggle.textContent = "Mode clair";
    }

});