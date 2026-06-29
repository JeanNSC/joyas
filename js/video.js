document.addEventListener("DOMContentLoaded", function() {
    // Seleccionamos el video
    const video = document.getElementById("videoExperiencia");
    
    if (video) {
        // Configuramos el "Observador"
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                // Si el video entra en el campo de visión del usuario
                if (entry.isIntersecting) {
                    video.play();
                } else {
                    // (Opcional) Pausa el video si el usuario sigue bajando y ya no lo ve
                    video.pause();
                }
            });
        }, { 
            threshold: 0.5 // Se activa cuando al menos el 50% del video es visible
        });

        // Le decimos al observador que vigile nuestro video
        observer.observe(video);
    }
});