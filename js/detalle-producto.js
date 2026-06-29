document.addEventListener("DOMContentLoaded", function() {
    
    // ==========================================
    // GALERÍA DE PRODUCTO & LIGHTBOX POPUP
    // ==========================================
    const thumbnails = document.querySelectorAll('.bohoo-thumb-img');
    const mainImage = document.getElementById('mainProductImage');
    
    // Elementos del Modal Lightbox
    const lightboxModalElement = document.getElementById('lightboxModal');
    const lightboxCarouselElement = document.getElementById('lightboxCarousel');

    // Inicializamos los componentes de Bootstrap de forma segura
    let lightboxModal = null;
    let lightboxCarousel = null;

    if (lightboxModalElement && lightboxCarouselElement) {
        lightboxModal = new bootstrap.Modal(lightboxModalElement);
        lightboxCarousel = new bootstrap.Carousel(lightboxCarouselElement, {
            ride: false,
            wrap: true,
            touch: false // Desactivamos el táctil de Bootstrap para usar nuestro propio sistema global
        });
    }

    // 1. Control de clics en las miniaturas de la izquierda
    if (thumbnails.length > 0 && mainImage) {
        thumbnails.forEach((thumb, index) => {
            thumb.setAttribute('data-index', index);

            thumb.addEventListener('click', function() {
                thumbnails.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                mainImage.src = this.src;
            });
        });

        // 2. Control de clic en la Imagen Grande para abrir el Popup
        mainImage.addEventListener('click', function() {
            if (!lightboxModal || !lightboxCarousel) return;

            const activeThumb = document.querySelector('.bohoo-thumb-img.active');
            let targetIndex = 0;

            if (activeThumb) {
                targetIndex = parseInt(activeThumb.getAttribute('data-index'));
            }

            lightboxCarousel.to(targetIndex);
            lightboxModal.show();
        });
    }

    // 3. Cerrar el modal al hacer clic en el fondo oscuro
    const modalBody = document.querySelector('#lightboxModal .modal-body');
    
    if (modalBody && lightboxModal) {
        modalBody.addEventListener('click', function(e) {
            if (e.target.classList.contains('bohoo-lightbox-img') || 
                e.target.closest('.carousel-control-prev') || 
                e.target.closest('.carousel-control-next') ||
                e.target.closest('.carousel-indicators')) {
                return; 
            }
            lightboxModal.hide();
        });
    }

    // 4. Lógica de Deslizamiento (Swipe) para dispositivos táctiles
    let touchStartX = 0;
    let touchEndX = 0;

    if (lightboxModalElement && lightboxCarousel) {
        // Detectar dónde empieza a tocar el dedo
        lightboxModalElement.addEventListener('touchstart', function(e) {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        // Detectar dónde se levanta el dedo
        lightboxModalElement.addEventListener('touchend', function(e) {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });
    }

    function handleSwipe() {
        const swipeThreshold = 50; // Distancia mínima en píxeles para considerar que fue un deslizamiento real
        
        if (touchStartX - touchEndX > swipeThreshold) {
            // Si deslizó hacia la izquierda, mostramos la siguiente foto
            lightboxCarousel.next();
        }
        
        if (touchEndX - touchStartX > swipeThreshold) {
            // Si deslizó hacia la derecha, mostramos la foto anterior
            lightboxCarousel.prev();
        }
    }
});