// Mobile Menu Toggle
const navLinks = document.getElementById('nav-links');

function toggleMenu() {
    navLinks.classList.toggle('active');
}

// Pricing Toggle Logic
const billingToggle = document.getElementById('billing-toggle');
const monthlyPrices = document.querySelectorAll('.price-monthly');
const yearlyPrices = document.querySelectorAll('.price-yearly');

if (billingToggle) {
    billingToggle.addEventListener('change', () => {
        if (billingToggle.checked) {
            monthlyPrices.forEach(p => p.style.display = 'none');
            yearlyPrices.forEach(p => p.style.display = 'block');
        } else {
            monthlyPrices.forEach(p => p.style.display = 'block');
            yearlyPrices.forEach(p => p.style.display = 'none');
        }
    });
}