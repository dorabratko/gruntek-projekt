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