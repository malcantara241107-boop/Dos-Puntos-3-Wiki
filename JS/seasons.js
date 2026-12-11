document.addEventListener('DOMContentLoaded', () => {
    // Obtener si la página actual está dentro de una subcarpeta (como /Paginas/)
    const isSubfolder = window.location.pathname.includes('/Paginas/');
    const basePath = isSubfolder ? '../' : './';

    // Inicializar el sonido del botón con la ruta dinámica correcta

    const lockedCards = document.querySelectorAll('.season-card.locked');
    // Se instancia el objeto Audio directamente con la ruta del archivo
    const sfxLocked = new Audio(`${basePath}Media/Audio/sfx.locked.mp3`);

    // OPCIONAL: Ajustar el volumen (de 0.0 a 1.0) para no aturdir al usuario
    sfxLocked.volume = 0.5; // 50% de volumen

    lockedCards.forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault(); // Previene la navegación a la vista destination
            
            if (sfxLocked) {
                sfxLocked.currentTime = 0; // Reinicia el audio si se presiona varias veces
                sfxLocked.play().catch(err => console.log("Audio play blocked: ", err));
            }
        });
    });
});