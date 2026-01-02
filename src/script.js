// Navbar Fixed
window.onscroll = function () {
const header = document.querySelector("header");
const fixedNav = header.offsetTop;
if (window.pageYOffset > fixedNav) {
header.classList.add("navbar-fixed");
} else {
header.classList.remove("navbar-fixed");
}
};
// Hamburger
const hamburger = document.querySelector("#hamburger");
const navMenu = document.querySelector("#nav-menu");
hamburger.addEventListener("click", function () {
hamburger.classList.toggle("hamburger-active");
navMenu.classList.toggle("hidden");
});
// Dark Mode
const html = document.documentElement;
const toggle = document.getElementById("dark-toggle");
// Saat toggle diklik
toggle.addEventListener("click", () => {
html.classList.toggle("dark");
// Simpan preferensi
localStorage.theme = html.classList.contains("dark") ? "dark" : "light";
});
// Saat halaman dibuka, load tema sebelumnya
if (localStorage.theme === "dark") {
html.classList.add("dark");
}