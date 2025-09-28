

let slideIndex = 0;

function changeSlide(direction) {
    const slides = document.querySelectorAll('.carousel-item');
    slideIndex += direction;

    if (slideIndex >= slides.length) {
        slideIndex = 0;
    } else if (slideIndex < 0) {
        slideIndex = slides.length - 1;
    }

    const offset = -slideIndex * 100;
    document.querySelector('.carousel-inner').style.transform = `translateX(${offset}%)`;
}

function toggleAnswer(button) {
    const faqItem = button.parentElement;
    faqItem.classList.toggle('open');

    const allItems = document.querySelectorAll('.faq-item');
    allItems.forEach(item => {
        if (item !== faqItem) {
            item.classList.remove('open');
        }
    });

    const isOpen = faqItem.classList.contains('open');
    const span = button.querySelector('span');
    if (isOpen) {
        span.innerHTML = '&#9650;';
    } else {
        span.innerHTML = '&#9660;';
    }
}
