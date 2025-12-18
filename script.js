const menuIcon = document.querySelector('.menu-icon');
const navLinks = document.querySelector('.links');
const modeToggle = document.getElementById('mode-toggle');
const body = document.body;

menuIcon.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

modeToggle.addEventListener('change', () => {
    body.classList.toggle('dark-mode');
});