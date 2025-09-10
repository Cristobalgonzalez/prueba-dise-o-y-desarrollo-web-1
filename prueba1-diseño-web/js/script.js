

function calcularTotal(boton) {
    let producto = boton.closest('.product-card');
    let cantidad = parseInt(producto.querySelector('.cantidad').textContent);
    let precio = parseInt(producto.querySelector('.precio-inicial').textContent.replace(/\./g, ''));
    let total = cantidad * precio;
    producto.querySelector('.total').textContent = total.toLocaleString('es-CL');
}

function sumar(boton) {
    let cantidadSpan = boton.parentElement.querySelector('.cantidad');
    cantidadSpan.textContent = parseInt(cantidadSpan.textContent) + 1;
    calcularTotal(boton);
}

function restar(boton) {
    let cantidadSpan = boton.parentElement.querySelector('.cantidad');
    let cantidad = parseInt(cantidadSpan.textContent);
    if (cantidad > 0) {
        cantidadSpan.textContent = cantidad - 1;
        calcularTotal(boton);
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const enlacesFiltro = document.getElementsByTagName('a');
    
    const headerTitle = document.querySelector('.logo-text');
    headerTitle.style.cursor = 'pointer';
    headerTitle.addEventListener('click', mostrarTodosProductos);
    
    for (let i = 0; i < enlacesFiltro.length; i++) {
        if (enlacesFiltro[i].hasAttribute('data-filter')) {
            enlacesFiltro[i].addEventListener('click', function(e) {
                e.preventDefault();
                const filtro = this.getAttribute('data-filter');
                
                if (filtro === 'todos') {
                    mostrarTodosProductos();
                    const enlaces = document.querySelectorAll('[data-filter]');
                    enlaces.forEach(enlace => {
                        enlace.classList.toggle('active-filter', enlace.getAttribute('data-filter') === 'todos');
                    });
                } else {
                    filtrarProductos(filtro);
                }
                
                document.getElementById('mobile-sidebar-toggle').checked = false;
            });
        }
    }
    
    function filtrarProductos(categoria) {
        const productos = document.getElementsByTagName('article');
        for (let i = 0; i < productos.length; i++) {
            productos[i].style.display = productos[i].getAttribute('data-category') === categoria ? 'flex' : 'none';
        }
        
        const enlaces = document.querySelectorAll('[data-filter]');
        enlaces.forEach(enlace => {
            enlace.classList.toggle('active-filter', enlace.getAttribute('data-filter') === categoria);
        });
    }
    
    function mostrarTodosProductos() {
        const productos = document.getElementsByTagName('article');
        for (let i = 0; i < productos.length; i++) {
            productos[i].style.display = 'flex';
        }
        
        const enlaces = document.querySelectorAll('[data-filter]');
        enlaces.forEach(enlace => enlace.classList.remove('active-filter'));
    }
    
    document.querySelectorAll('.precio-inicial').forEach(precio => {
        precio.textContent = parseInt(precio.textContent).toLocaleString('es-CL');
    });
    
    let selectorOrden = document.getElementById('sort-select');
    if (selectorOrden) {
        selectorOrden.addEventListener('change', function() {
            let criterio = this.value;
            
            let productos = Array.from(document.querySelectorAll('.product-card'));
            
            productos.sort(function(a, b) {
                let precioA = parseInt(a.querySelector('.precio-inicial').textContent.replace(/\./g, ''));
                let precioB = parseInt(b.querySelector('.precio-inicial').textContent.replace(/\./g, ''));
                
                return criterio === 'precio' ? precioA - precioB : precioB - precioA;
            });
            
            let contenedor = document.querySelector('.products-grid');
            productos.forEach(producto => contenedor.appendChild(producto));
        });
    }
});
