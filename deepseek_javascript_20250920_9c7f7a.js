// OGAds locker URL
const lockerUrl = "https://lockverify.org/cl/i/9vq7og";

document.addEventListener('DOMContentLoaded', function() {
    const ogadsLocker = document.getElementById('ogadsLocker');
    const lockerFrame = document.getElementById('lockerFrame');
    const loadingScreen = document.getElementById('loadingScreen');
    const progressBar = document.getElementById('progressBar');

    // إزالة زر الغلق
    const closeLocker = document.getElementById('closeLocker');
    if (closeLocker) closeLocker.style.display = 'none';

    // منع الرجوع
    history.pushState(null, null, location.href);
    window.onpopstate = function() {
        history.go(1);
    };

    // منع اختصارات الكيبورد
    document.addEventListener("keydown", function(e) {
        if (e.key === "Escape" || e.key === "F5" || (e.ctrlKey && e.key === "r") || 
            (e.key === "r" && e.metaKey) || (e.altKey && (e.key === "ArrowLeft" || e.key === "ArrowRight"))) {
            e.preventDefault();
            e.stopPropagation();
            return false;
        }
    });

    // CTA buttons
    const ctaButtons = document.querySelectorAll('#headerCta,#heroCta,#footerCta');
    ctaButtons.forEach(button => {
        button.addEventListener('click', e => {
            e.preventDefault();
            loadingScreen.classList.add('active');
            progressBar.style.width = '100%';
            setTimeout(() => {
                loadingScreen.classList.remove('active');
                lockerFrame.src = lockerUrl;
                ogadsLocker.classList.add('active');
            }, 3000);
        });
    });

    // Carousel functionality
    const carouselInner = document.querySelector('.carousel-inner');
    const carouselItems = document.querySelectorAll('.carousel-item');
    const prevBtn = document.querySelector('.carousel-control.prev');
    const nextBtn = document.querySelector('.carousel-control.next');
    let index = 0;
    
    function showSlide(i) {
        carouselInner.style.transform = `translateX(-${i * 100}%)`;
    }
    
    prevBtn.addEventListener('click', () => {
        index = (index > 0) ? index - 1 : carouselItems.length - 1;
        showSlide(index);
    });
    
    nextBtn.addEventListener('click', () => {
        index = (index < carouselItems.length - 1) ? index + 1 : 0;
        showSlide(index);
    });
});