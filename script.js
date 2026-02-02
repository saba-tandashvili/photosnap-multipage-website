const home = document.querySelector('.logo');
const features = document.querySelector('.features');
const pricing = document.querySelector('.pricing');
const stories = document.querySelector('.stories');

stories.addEventListener('click', () => {
    window.location.href = 'stories.html';
});

features.addEventListener('click', () => {
    window.location.href = 'features.html';
});

pricing.addEventListener('click', () => {
    window.location.href = 'pricing.html';
});

home.addEventListener('click', () => {
    window.location.href = 'index.html';
});

const checkbox = document.querySelector(".checkbox");
const bp = document.querySelector(".basic-money");
const pp = document.querySelector(".pro-money");
const mp = document.querySelector(".business-money");

const monthly = document.querySelector(".monthly");
const yearly = document.querySelector(".yearly");

function updatePrices() {
  if (!checkbox.checked) {
    bp.textContent = "$19.00";
    pp.textContent = "$39.00";
    mp.textContent = "$99.00";
    yearly.style.opacity = "0.6"
    monthly.style.opacity = "1"
  } else {
    bp.textContent = "$190.00";
    pp.textContent = "$390.00";
    mp.textContent = "$990.00";
    yearly.style.opacity = "1"
    monthly.style.opacity = "0.6"
  }
}

updatePrices();

checkbox.addEventListener("change", updatePrices);
