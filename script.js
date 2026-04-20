document.addEventListener('DOMContentLoaded', function() {
    const headers = document.querySelectorAll('.accordion-header');

    headers.forEach(header => {
        header.addEventListener('click', function() {
            const content = document.getElementById(this.id.replace('header', 'content'));
            const allContents = document.querySelectorAll('.accordion-content');

            allContents.forEach(cont => {
                if (cont !== content) {
                    cont.classList.add('hidden');
                }
            });

            content.classList.toggle('hidden');
        });
    });
});

let currentIndex2 = 0;
const carousel2 = document.getElementById('carousel2');
const items2 = carousel2.querySelectorAll('.carousel-item2');
console.log(carousel2)
const totalItems2 = items2.length;

document.getElementById('next2').addEventListener('click', () => {
    currentIndex2 = (currentIndex2 + 1) % totalItems2;
    updateCarousel2();
});

document.getElementById('prev2').addEventListener('click', () => {
    currentIndex2 = (currentIndex2 - 1 + totalItems2) % totalItems2;
    updateCarousel2();
});

function updateCarousel2() {
    const offset2 = -currentIndex2 * 100;
    carousel2.querySelector('.carousel-inner2').style.transform = `translateX(${offset2}%)`;
}

document.addEventListener("DOMContentLoaded", function () {
    const carousel = document.getElementById('carousel');
    const slides = carousel.querySelector('.carousel-slides');
    const dots = carousel.querySelectorAll('button');

    let currentIndex = 0;

    function updateCarousel() {
        const offset = -currentIndex * 100;
        slides.style.transform = `translateX(${offset}%)`;

        dots.forEach((dot, index) => {
            if (index === currentIndex) {
                dot.classList.remove('bg-gray-300');
                dot.classList.add('bg-primary');
            } else {
                dot.classList.remove('bg-primary');
                dot.classList.add('bg-gray-300');
            }
        });
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentIndex = index;
            updateCarousel();
        });
    });

    // Initial update
    updateCarousel();
});
