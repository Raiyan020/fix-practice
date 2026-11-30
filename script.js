// Toggle the mobile menu
const menuButton = document.getElementById('menu-button');
const nav = document.getElementById('nav');
menuButton.addEventListener('click', () => {
  nav.classList.toggle('open');
});

// Show the current year in the footer
document.getElementById('year').textContent = new Date().getFullYear();