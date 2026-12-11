document.addEventListener('DOMContentLoaded', () => {
    const changelogBox = document.getElementById('changelogBox');

    if (!changelogBox) return;

    // Helper para obtener la fecha actual en formato dd/mm/aaaa
    function getFormattedToday() {
        const today = new Date();
        const day = String(today.getDate()).padStart(2, '0');
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const year = today.getFullYear();
        return `${day}/${month}/${year}`;
    }

    // Preset por defecto cuando una tarjeta HTML se declara vacía
    const defaultCardPreset = `
        <h3 class="changelog-item-title">Actualización</h3>
        <time class="changelog-item-date">${getFormattedToday()}</time>
        <div class="changelog-item-content">
            <p class="text">Detalles de la actualización pendientes de especificar.</p>
        </div>
    `;

    // 1. Obtener todas las tarjetas declaradas directamente en el HTML
    const rawCards = Array.from(changelogBox.querySelectorAll('.changelog-item'));
    
    // Si no existen etiquetas con la clase '.changelog-item', buscamos hijos directos no vacíos
    const existingCards = rawCards.length > 0 
        ? rawCards 
        : Array.from(changelogBox.children).filter(child => !child.classList.contains('empty-changelog'));

    // 2. Evaluar si existen elementos/tarjetas dentro del HTML
    if (existingCards.length === 0 && changelogBox.textContent.trim() === '') {
        // Estado sin tarjetas ni contenido: Renderizar zorrito por defecto
        changelogBox.innerHTML = `
            <div class="empty-changelog">
                <img src="Media/Img/img.not_found.png" alt="Sin cambios" class="empty-changelog-img">
                <p class="text" style="min-width: auto; cursor: default;">
                    <span class="text">Sin cambios recientes!</span>
                </p>
            </div>
        `;
    } else {
        // 3. Procesar las tarjetas declaradas en el HTML
        existingCards.forEach(card => {
            // Si la tarjeta declarada está vacía internamente, usar el preset por defecto
            if (card.textContent.trim() === '' && card.children.length === 0) {
                card.innerHTML = defaultCardPreset;
                return;
            }

            // Si la tarjeta tiene atributo data-date="dd/mm/aaaa" y no tiene elemento .changelog-item-date, lo inserta debajo del título
            const dateAttr = card.dataset.date;
            const hasDateElement = card.querySelector('.changelog-item-date');

            if (dateAttr && !hasDateElement) {
                const dateEl = document.createElement('time');
                dateEl.className = 'changelog-item-date';
                dateEl.textContent = dateAttr.trim();

                const titleEl = card.querySelector('.changelog-item-title');
                if (titleEl) {
                    titleEl.insertAdjacentElement('afterend', dateEl);
                } else {
                    card.prepend(dateEl);
                }
            }
        });
    }
});