
// script.js

// Función para redirigir a las páginas de los programas
function redirigirAPrograma(url) {
    // Abrir en una nueva pestaña
    window.open(url, '_blank');
}

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    // Agregar event listeners a los botones de programas
    const botonesProgramas = document.querySelectorAll('.btn-programa');
    
    botonesProgramas.forEach(boton => {
        boton.addEventListener('click', function() {
            const url = this.getAttribute('data-url');
            if (url) {
                redirigirAPrograma(url);
            }
        });
    });
    
    // Agregar event listener al botón de Canva
    const botonCanva = document.querySelector('.btn-canva');
    if (botonCanva) {
        botonCanva.addEventListener('click', function() {
            const url = this.getAttribute('data-url');
            if (url) {
                redirigirAPrograma(url);
            }
        });
    }
    
    // Smooth scrolling para los enlaces de navegación
    const enlacesNavegacion = document.querySelectorAll('nav a[href^="#"], .footer-links a[href^="#"]');
    
    enlacesNavegacion.forEach(enlace => {
        enlace.addEventListener('click', function(e) {
            e.preventDefault();
            
            const objetivoId = this.getAttribute('href');
            const objetivo = document.querySelector(objetivoId);
            
            if (objetivo) {
                window.scrollTo({
                    top: objetivo.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Efecto de aparición suave al hacer scroll
    const elementosParaAnimar = document.querySelectorAll('.programa-card, .feature, .pros, .cons');
    
    function animarAlScroll() {
        const alturaVentana = window.innerHeight;
        
        elementosParaAnimar.forEach(elemento => {
            const posicionElemento = elemento.getBoundingClientRect().top;
            
            if (posicionElemento < alturaVentana - 100) {
                elemento.style.opacity = '1';
                elemento.style.transform = 'translateY(0)';
            }
        });
    }
    
    // Configurar elementos inicialmente
    elementosParaAnimar.forEach(elemento => {
        elemento.style.opacity = '0';
        elemento.style.transform = 'translateY(20px)';
        elemento.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Ejecutar al cargar y al hacer scroll
    window.addEventListener('load', animarAlScroll);
    window.addEventListener('scroll', animarAlScroll);
    
    // Cambiar estilo del header al hacer scroll
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });
    
    // Agregar efecto de escritura al título principal
    const tituloHero = document.querySelector('.hero-content h1');
    if (tituloHero) {
        const textoOriginal = tituloHero.textContent;
        tituloHero.textContent = '';
        
        let i = 0;
        const velocidadEscritura = 100; // milisegundos
        
        function escribirTexto() {
            if (i < textoOriginal.length) {
                tituloHero.textContent += textoOriginal.charAt(i);
                i++;
                setTimeout(escribirTexto, velocidadEscritura);
            }
        }
        
        // Iniciar animación después de un breve retraso
        setTimeout(escribirTexto, 500);
    }
});