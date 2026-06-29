document.addEventListener('DOMContentLoaded', function () {
    
    // 1. Carrusel de Destacados (Con condicional de seguridad)
    if (document.querySelector('.swiper-destacados')) {
        var swiperDestacados = new Swiper(".swiper-destacados", {
            slidesPerView: 2.2,
            spaceBetween: 15,
            grabCursor: true,
            scrollbar: {
                el: ".swiper-destacados .swiper-scrollbar",
                draggable: true, 
                hide: false,     
            },
            breakpoints: {
                768: { slidesPerView: 3, spaceBetween: 20 },
                992: { slidesPerView: 4, spaceBetween: 24 }
            }
        });
    }

    // 2. Carrusel de Nuevo Ingreso (Con condicional de seguridad)
    if (document.querySelector('.swiper-nuevo-ingreso')) {
        var swiperNuevoIngreso = new Swiper(".swiper-nuevo-ingreso", {
            slidesPerView: 2.2,
            spaceBetween: 15,
            grabCursor: true,
            scrollbar: {
                el: ".swiper-nuevo-ingreso .swiper-scrollbar",
                draggable: true,
                hide: false,
            },
            breakpoints: {
                768: { slidesPerView: 3, spaceBetween: 20 },
                992: { slidesPerView: 4, spaceBetween: 24 }
            }
        });
    }

    // 3. Carrusel de Piercings (Con condicional de seguridad)
    if (document.querySelector('.swiper-piercings')) {
        var swiperPiercings = new Swiper(".swiper-piercings", {
            slidesPerView: 2.2,
            spaceBetween: 15,
            grabCursor: true,
            scrollbar: {
                el: ".swiper-piercings .swiper-scrollbar",
                draggable: true,
                hide: false,
            },
            breakpoints: {
                768: { slidesPerView: 3, spaceBetween: 20 },
                992: { slidesPerView: 4, spaceBetween: 24 }
            }
        });
    }

    // =======================================================
    // 4. NUEVO: Carrusel de Instagram (Con condicional de seguridad)
    // =======================================================
    if (document.querySelector('.swiper-instagram')) {
        var swiperInstagram = new Swiper('.swiper-instagram', {
            slidesPerView: 1.5, // 1 foto entera y mitad de la otra en móviles
            spaceBetween: 10,
            loop: true,         // Scroll infinito
            grabCursor: true,
            breakpoints: {
                576: {
                    slidesPerView: 2.5, 
                    spaceBetween: 15,
                },
                768: {
                    slidesPerView: 3,
                    spaceBetween: 20,
                },
                992: {
                    slidesPerView: 4, // 4 fotos exactas en PC
                    spaceBetween: 20,
                }
            }
        });
    }

});