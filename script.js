const arrowRight = document.querySelector('.arrow-right');
const arrowLeft = document.querySelector('.arrow-left');
const imgSlide = document.querySelector('.img-slide');
const portfolioDetails = document.querySelectorAll('.portfolio-detail');

let index = 0;
const totalItems = portfolioDetails.length;

function updatePortfolio() {
    // 1. Image Slide
    imgSlide.style.transform = `translateX(-${index * 100}%)`;

    // 2. Text/Number Change
    portfolioDetails.forEach(detail => detail.classList.remove('active'));
    portfolioDetails[index].classList.add('active');

    // 3. Button Status
    if (index === 0) arrowLeft.classList.add('disabled');
    else arrowLeft.classList.remove('disabled');

    if (index === totalItems - 1) arrowRight.classList.add('disabled');
    else arrowRight.classList.remove('disabled');
}

arrowRight.addEventListener('click', () => {
    if (index < totalItems - 1) {
        index++;
        updatePortfolio();
    }
});

arrowLeft.addEventListener('click', () => {
    if (index > 0) {
        index--;
        updatePortfolio();
    }
});

