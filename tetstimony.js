let currentIndex = 1;

function showSlide(index) {
    const slides = document.querySelectorAll('.card');
    if (index > slides.length) { currentIndex = 1; }
    if (index < 1) { currentIndex = slides.length; }
    slides.forEach((slide, i) => {
        slide.classList.remove('active');
        if (i === currentIndex - 1) {
            slide.classList.add('active');
        }
    });
    const offset = -(currentIndex - 1) * 100;
    document.querySelector('.carousel').style.transform = `translateX(${offset}%)`;
}

function moveSlide(step) {
    showSlide(currentIndex += step);
}

showSlide(currentIndex);
