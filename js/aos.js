document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        // Sensibilidad: Qué tan pronto debe aparecer el elemento (en píxeles)
        offset: 50, // Bajar este número hace que aparezcan mucho más rápido
        
        // Duración: Tiempo que tarda la animación (en ms)
        duration: 800, 
        
        // Comportamiento
        once: true, // true = Solo se anima una vez al bajar. Evita parpadeos raros si el usuario sube y baja rápido.
        mirror: false, 
        
        // Forzar a AOS a recalcular posiciones si el navegador se retrasa
        disableMutationObserver: false, 
    });
});

// Parche de seguridad: Fuerza a AOS a refrescarse una vez que todas las imágenes han cargado completamente
window.addEventListener('load', function() {
    AOS.refresh();
});