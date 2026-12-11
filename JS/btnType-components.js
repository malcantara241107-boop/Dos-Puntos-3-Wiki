/* ==========================================================================
   BOTON TIPO SWITCH (btnType-switch)
   ========================================================================== */
// Esperar a que todo el HTML esté cargado
document.addEventListener('DOMContentLoaded', () => {

    // Seleccionamos todos los botones que tienen la clase de tipo 'switch'
    const switchButtons = document.querySelectorAll('.btnType-switch');

    switchButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // 1. Obtenemos el contenedor padre (el div que los rodea)
            const parentContainer = e.target.parentElement;

            // 2. Buscamos TODOS los botones switch que están DENTRO de ese mismo padre
            const siblingButtons = parentContainer.querySelectorAll('.btnType-switch');

            // 3. Les quitamos la clase 'active' a todos sus hermanos
            siblingButtons.forEach(btn => btn.classList.remove('active'));

            // 4. Se la ponemos ÚNICAMENTE al botón presionado
            e.target.classList.add('active');
        });
    });

});

/* ==========================================================================
   BOTON TIPO COMBO BOX (btnType-comboBox)
   ========================================================================== */

// Funciones auxiliares para reproducir los efectos de sonido
function playHoverSound() {
    if (typeof sfx !== 'undefined' && sfx.hover) {
        sfx.hover.currentTime = 0;
        sfx.hover.play().catch(() => {}); // Evita errores de política de autoplay
    }
}

function playClickSound() {
    if (typeof sfx !== 'undefined' && sfx.click) {
        sfx.click.currentTime = 0;
        sfx.click.play().catch(() => {});
    }
}

// --- LÓGICA UNIVERSAL PARA MÚLTIPLES COMBOBOXES ---
const allComboboxes = document.querySelectorAll('.combobox-container');

allComboboxes.forEach(combobox => {
    const toggleBtn = combobox.querySelector('.combo-arrow-btn');
    const dropdown = combobox.querySelector('.combobox-dropdown');
    const selectedText = combobox.querySelector('.txt-field-label');
    const options = combobox.querySelectorAll('.combobox-option');

    // Comprobar si el contenedor principal tiene la clase de SFX
    const hasContainerSFX = combobox.classList.contains('btnSFX-click');

    // --- APLICAR SFX AL BOTÓN DESPLEGABLE (ARROW BTN) ---
    if (toggleBtn && (hasContainerSFX || toggleBtn.classList.contains('btnSFX-click'))) {
        toggleBtn.addEventListener('mouseenter', playHoverSound);
        toggleBtn.addEventListener('click', playClickSound);
    }

    // 1. Abrir/Cerrar la combobox específica donde se hace clic
    toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();

        // Cerrar las demás comboboxes abiertas antes de abrir esta
        allComboboxes.forEach(other => {
            if (other !== combobox) {
                other.querySelector('.combobox-dropdown')?.classList.add('hidden');
                other.querySelector('.combo-arrow-btn')?.classList.remove('open');
            }
        });

        dropdown.classList.toggle('hidden');
        toggleBtn.classList.toggle('open');
    });

    // --- APLICAR SFX A LAS OPCIONES DEL DROPDOWN ---
    options.forEach(option => {
        if (hasContainerSFX || option.classList.contains('btnSFX-click')) {
            option.addEventListener('mouseenter', playHoverSound);
        }

        // 2. Evento al seleccionar una opción
        option.addEventListener('click', () => {
            if (hasContainerSFX || option.classList.contains('btnSFX-click')) {
                playClickSound();
            }

            selectedText.textContent = option.textContent;
            dropdown.classList.add('hidden');
            toggleBtn.classList.remove('open');

            // Disparar evento personalizado con el valor seleccionado
            const sortType = option.getAttribute('data-sort');
            if (sortType) {
                sortCharacters(sortType); // Llama a tu función de ordenamiento
            }
        });
    });
});

// 3. Cerrar TODAS las comboboxes si se hace clic fuera
document.addEventListener('click', () => {
    allComboboxes.forEach(combobox => {
        combobox.querySelector('.combobox-dropdown')?.classList.add('hidden');
        combobox.querySelector('.combo-arrow-btn')?.classList.remove('open');
    });
});

/* ==========================================================================
   LÓGICA DE ACORDEÓN PARA MENÚ LATERAL DE DOCUMENTACIÓN
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    const accordionToggles = document.querySelectorAll('.doc-accordion-toggle');

    accordionToggles.forEach(toggleBtn => {
        toggleBtn.addEventListener('click', () => {
            const accordionGroup = toggleBtn.closest('.doc-accordion-group');
            const content = accordionGroup.querySelector('.doc-accordion-content');

            if (content) {
                content.classList.toggle('hidden');
                toggleBtn.classList.toggle('open');
            }
        });
    });
});