// js/script.js
const menu = document.querySelector(".menu");
const sidebar = document.getElementById("side-menu");
const lightbox = document.querySelector(".lightbox");

menu.addEventListener("click", () => {
    sidebar.classList.toggle("open");
    lightbox.classList.toggle("show");
});

lightbox.addEventListener("click", () => {
    sidebar.classList.remove("open");
    lightbox.classList.remove("show");
});