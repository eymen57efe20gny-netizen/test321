document.addEventListener("DOMContentLoaded", () => {
    const searchEngine = document.getElementById("searchEngine");
    const searchIcon = document.getElementById("searchIcon");

    if (searchEngine && searchIcon) {
        searchIcon.addEventListener("click", () => {
            searchEngine.classList.toggle("active");
        });
    } else {
        console.error("Aranan element bulunamadı!");
    }
});