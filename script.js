
document.addEventListener("DOMContentLoaded", function() { 
    const toggleButton = document.getElementById("toggleInfo"); 
    const extraInfo = document.getElementById("extraInfo");

    toggleButton.addEventListener("click", function() {
        extraInfo.classList.toggle("show");

        if (extraInfo.classList.contains("show")) {
            toggleButton.textContent = "Ocultar detalhes";
        } else {
            toggleButton.textContent = "Ver mais detalhes";
        }
    });
});

document.addEventListener("DOMContentLoaded", function() {
    const hamburger = document.getElementById("hamburger");
    const menu = document.querySelector(".container");

    hamburger.addEventListener("click", function() {
        menu.classList.toggle("show");
    });
});
