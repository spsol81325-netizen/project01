document.addEventListener('DOMContentLoaded', function () {
    const topBtn = document.querySelector('.top');
    if (!topBtn) return;

    const SHOW_SCROLL_Y = 200;
    let ticking = false;

    function handleScroll() {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            if (window.scrollY > SHOW_SCROLL_Y) topBtn.classList.add('show');
            else topBtn.classList.remove('show');
            ticking = false;
        });
    }

    window.addEventListener('scroll', handleScroll, { passive: true });

    function scrollToTop() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    topBtn.addEventListener('click', function (e) {
        e.preventDefault();
        scrollToTop();
    });

    topBtn.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            scrollToTop();
        }
    });

    // 초기 체크 (페이지 로드시 바로 보일지 여부)
    handleScroll();
});

var swiper = new Swiper(".RollingSwiper", {
        slidesPerView:10,
        spaceBetween: 0,
        loop: true,
        autoplay: {
         delay: 2500,
         disableOnInteraction: false,
      },
      navigation: {
        nextEl: ".swiper-button-next-rolling",
        prevEl: ".swiper-button-prev-rolling",
      },
});
const stopBtn=document.querySelector('.bn_rolling02 .bn_controlBtn>.stop');
let isplaying=true;

stopBtn.addEventListener('click', function(){
    if(isplaying){
        swiper.autoplay.stop();
        isplaying=false;
        stopBtn.classList.add('play')
    }else{
        swiper.autoplay.start();
        isplaying=true;
        stopBtn.classList.remove('play')
    }
});

var swiper = new Swiper(".rolling_wrap", {
        slidesPerView:6,
        spaceBetween: 10,
        loop: true,
        autoplay: {
         delay: 2000,
         disableOnInteraction: false,
      },
      navigation: {
        nextEl: ".swiper-button-next-rolling03",
        prevEl: ".swiper-button-prev-rolling03",
      },
});
const stopBtn1=document.querySelector('.bn_wrap_rolling03 .contolBtn>.stop');
let isplaying1=true;

stopBtn1.addEventListener('click', function(){
    if(isplaying1){
        swiper.autoplay.stop();
        isplaying1=false;
        stopBtn1.classList.add('play')
    }else{
        swiper.autoplay.start();
        isplaying1=true;
        stopBtn1.classList.remove('play')
    }
});