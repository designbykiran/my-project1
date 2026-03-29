const menuBtn = document.getElementById('menu-btn');
const navUl = document.querySelector('nav ul');

// Toggle menu on button click
menuBtn.addEventListener('click', (e) => {
    navUl.classList.toggle('active');

    // Hide button if menu is open
    if(navUl.classList.contains('active')) {
        menuBtn.style.display = 'none';
    }

    e.stopPropagation(); // stop propagation to document click
});

// Close menu on clicking anywhere outside
document.addEventListener('click', (e) => {
    if (!navUl.contains(e.target) && e.target !== menuBtn) {
        navUl.classList.remove('active');

        // Show button again
        menuBtn.style.display = 'block';
    }
});

//change images
let images = [
  "naomi-ellsworth-EMPLSuvDuhQ-unsplash (1).webp",
  "webaliser-_TPTXZd9mOo-unsplash.webp",
  "iveri-modebadze-YqV-W4L13U4-unsplash 3.webp"
];

let index = 0;

const img = document.getElementById("sliderImage");

// Right arrow
document.querySelector(".fa-arrow-right").addEventListener("click", () => {
  index = (index + 1) % images.length;
  img.src = images[index];
});

// Left arrow
document.querySelector(".fa-arrow-left").addEventListener("click", () => {
  index = (index - 1 + images.length) % images.length;
  img.src = images[index];
});