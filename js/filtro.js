document.addEventListener("DOMContentLoaded", function() {
    const sliderMin = document.getElementById("sliderMin");
    const sliderMax = document.getElementById("sliderMax");
    const priceMinLabel = document.getElementById("priceMinLabel");
    const priceMaxLabel = document.getElementById("priceMaxLabel");
    const sliderFill = document.getElementById("sliderFill");

    // Tomamos el valor máximo del atributo max del input (489)
    const sliderMaxValue = parseInt(sliderMax.max); 

    function updateSlider() {
        let minVal = parseInt(sliderMin.value);
        let maxVal = parseInt(sliderMax.value);

        // 1. Evita que los puntos se crucen entre sí
        if (maxVal - minVal < 0) {
            if (this.id === "sliderMin") {
                sliderMin.value = maxVal;
                minVal = maxVal;
            } else {
                sliderMax.value = minVal;
                maxVal = minVal;
            }
        }

        // 2. Modifica las etiquetas de texto en tiempo real
        priceMinLabel.textContent = "S/" + minVal.toFixed(2) + " PEN";
        priceMaxLabel.textContent = "S/" + maxVal.toFixed(2) + " PEN";

        // 3. Calcula la posición y ancho de la franja oscura interior
        let percentMin = (minVal / sliderMaxValue) * 100;
        let percentMax = (maxVal / sliderMaxValue) * 100;

        sliderFill.style.left = percentMin + "%";
        sliderFill.style.width = (percentMax - percentMin) + "%";
    }

    // Escucha los eventos de movimiento en ambos tiradores
    sliderMin.addEventListener("input", updateSlider);
    sliderMax.addEventListener("input", updateSlider);
    
    // Ejecución inicial para pintar el rango correcto al cargar la página
    updateSlider(); 
});