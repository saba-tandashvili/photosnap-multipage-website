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