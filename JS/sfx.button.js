// Detecta la ruta relativa dinámica contando las profundidades
const pathSegments = window.location.pathname.split('/').filter(p => p.length > 0);
// Si estamos dentro de subcarpetas, ajusta los ../ según sea necesario
const isDeepSubfolder = window.location.pathname.includes('/Paginas/Personajes/') || window.location.pathname.includes('/Paginas/Subfolder/');
const basePath = isDeepSubfolder ? '../../' : (window.location.pathname.includes('/Paginas/') ? '../' : './');

// 1. Cargar los archivos de sonido utilizando la ruta dinámica correcta
const soundHover = new Audio(`${basePath}Media/Audio/sfx.hover.mp3`);
const soundClick = new Audio(`${basePath}Media/Audio/sfx.click.mp3`);
const soundLocked = new Audio(`${basePath}Media/Audio/locked.ogg`);

soundHover.volume = 0.5;
soundClick.volume = 0.5;
soundLocked.volume = 0.5;

// 2. Seleccionar todos los botones que tendrán sonido
const botones = document.querySelectorAll('.btnSFX-click, .btnSFX-locked');

// 3. Agregar los eventos a cada botón
botones.forEach(boton => {

    // --- Sonido al pasar el cursor (Hover) ---
    boton.addEventListener('mouseenter', () => {
        soundHover.currentTime = 0; 
        soundHover.play().catch(() => {});
    });

    // --- Sonido al hacer clic (Presionar) ---
    boton.addEventListener('click', () => {
        // Si el botón está bloqueado o tiene la clase .btnSFX-locked, reproduce locked.ogg
        if (boton.classList.contains('btnSFX-locked') || boton.classList.contains('btn-disabled') || boton.classList.contains('status-locked')) {
            soundLocked.currentTime = 0;
            soundLocked.play().catch(() => {});
        } else {
            soundClick.currentTime = 0;
            soundClick.play().catch(() => {});
        }
    });

});