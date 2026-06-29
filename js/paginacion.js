document.addEventListener("DOMContentLoaded", function() {
    
    // ==========================================
    // LÓGICA DE PAGINACIÓN (20 items por página)
    // ==========================================
    
    const itemsPerPage = 16; 
    let currentPage = 1;
    
    const gridContainer = document.querySelector('.row-cols-2.row-cols-md-3.row-cols-lg-4');
    if (!gridContainer) return; 
    
    const products = Array.from(gridContainer.children); 
    const totalItems = products.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    
    const paginationContainer = document.getElementById('paginationContainer');
    const prevBtn = document.getElementById('prevPageBtn');
    const nextBtn = document.getElementById('nextPageBtn');
    
    if (totalPages <= 1) {
        if(paginationContainer) paginationContainer.parentElement.style.display = 'none';
        return;
    }

    // Guardamos los contenedores <li> de los botones para poder reordenarlos dinámicamente
    const prevBtnItem = prevBtn.parentElement;
    const nextBtnItem = nextBtn.parentElement;

    function renderPagination() {
        // Limpiamos todo el contenedor
        paginationContainer.innerHTML = ''; 

        // 1. Insertamos primero el botón de retroceso
        paginationContainer.appendChild(prevBtnItem);

        // 2. Calculamos y generamos los números intermedios
        let pagesHtml = '';
        for (let i = 1; i <= totalPages; i++) {
            if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
                pagesHtml += `<li class="page-item ${i === currentPage ? 'active' : ''}">
                                <a class="page-link page-number" href="#" data-page="${i}">${i}</a>
                              </li>`;
            } else if (i === currentPage - 2 || i === currentPage + 2) {
                pagesHtml += `<li class="page-item"><span class="page-link ellipsis">...</span></li>`;
            }
        }
        
        // Insertamos los números mediante un contenedor temporal para no romper los nodos
        prevBtnItem.insertAdjacentHTML('afterend', pagesHtml);

        // 3. Volvemos a asegurar que el botón siguiente quede al final de la lista
        paginationContainer.appendChild(nextBtnItem);

        // 4. Lógica de bloqueo para el Botón Anterior (Página 1)
        if (currentPage === 1) {
            prevBtn.classList.add('disabled');
        } else {
            prevBtn.classList.remove('disabled');
        }

        // 5. Lógica de bloqueo para el Botón Siguiente (Última Página)
        if (currentPage === totalPages) {
            nextBtn.classList.add('disabled');
        } else {
            nextBtn.classList.remove('disabled');
        }

        // Reasignar los eventos de click a los números recién creados
        document.querySelectorAll('.page-number').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                currentPage = parseInt(this.getAttribute('data-page'));
                // Le pasamos true para indicar que el cambio fue por un click (hace scroll)
                showPage(currentPage, true);
            });
        });
    }

    // Añadimos el parámetro isUserClick (falso por defecto)
    function showPage(page, isUserClick = false) {
        const startIndex = (page - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;

        products.forEach((product, index) => {
            if (index >= startIndex && index < endIndex) {
                product.style.display = ''; 
            } else {
                product.style.display = 'none'; 
            }
        });

        renderPagination();
        
        // Scroll suave HACIA ARRIBA solo si el usuario hizo clic en la paginación
        if (isUserClick) {
            window.scrollTo({ top: gridContainer.offsetTop - 100, behavior: 'smooth' });
        }
    }

    // Evento Click - Botón "Siguiente"
    nextBtn.addEventListener('click', function(e) {
        e.preventDefault();
        if (currentPage < totalPages) {
            currentPage++;
            showPage(currentPage, true);
        }
    });

    // Evento Click - Botón "Anterior"
    prevBtn.addEventListener('click', function(e) {
        e.preventDefault();
        if (currentPage > 1) {
            currentPage--;
            showPage(currentPage, true);
        }
    });

    // Carga inicial de la página 1 (SIN el parámetro true, por lo tanto NO hace scroll)
    showPage(currentPage);
});