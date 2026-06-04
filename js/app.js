const swiper = new Swiper(".product-audience__cards", {
    slidesPerView: 3,
    spaceBetween: 24,

    navigation: {
        nextEl: ".product-audience__button--next",
        prevEl: ".product-audience__button--prev",
    },

    loop: true,
    grabCursor: true,
    speed: 400,
});
