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

function playHoverSound() {
    if (typeof sfx !== 'undefined' && sfx.hover) {
        sfx.hover.currentTime = 0;
        sfx.hover.play().catch(() => {});
    }
}

function playClickSound() {
    if (typeof sfx !== 'undefined' && sfx.click) {
        sfx.click.currentTime = 0;
        sfx.click.play().catch(() => {});
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const allComboboxes = document.querySelectorAll('.combobox-container');

    allComboboxes.forEach(combobox => {
        const toggleBtn = combobox.querySelector('.combo-arrow-btn');
        const dropdown = combobox.querySelector('.combobox-dropdown');
        const selectedText = combobox.querySelector('.txt-field-label');
        const options = combobox.querySelectorAll('.combobox-option');

        if (!toggleBtn || !dropdown) return;

        const hasContainerSFX = combobox.classList.contains('btnSFX-click');

        if (hasContainerSFX || toggleBtn.classList.contains('btnSFX-click')) {
            toggleBtn.addEventListener('mouseenter', playHoverSound);
            toggleBtn.addEventListener('click', playClickSound);
        }

        toggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();

            allComboboxes.forEach(other => {
                if (other !== combobox) {
                    other.querySelector('.combobox-dropdown')?.classList.add('hidden');
                    other.querySelector('.combo-arrow-btn')?.classList.remove('open');
                }
            });

            dropdown.classList.toggle('hidden');
            toggleBtn.classList.toggle('open');
        });

        options.forEach(option => {
            if (hasContainerSFX || option.classList.contains('btnSFX-click')) {
                option.addEventListener('mouseenter', playHoverSound);
            }

            option.addEventListener('click', () => {
                if (hasContainerSFX || option.classList.contains('btnSFX-click')) {
                    playClickSound();
                }

                if (selectedText) selectedText.textContent = option.textContent;
                dropdown.classList.add('hidden');
                toggleBtn.classList.remove('open');

                const sortType = option.getAttribute('data-sort');
                if (sortType && typeof sortCharacters === 'function') {
                    sortCharacters(sortType);
                }
            });
        });
    });

    document.addEventListener('click', () => {
        allComboboxes.forEach(combobox => {
            combobox.querySelector('.combobox-dropdown')?.classList.add('hidden');
            combobox.querySelector('.combo-arrow-btn')?.classList.remove('open');
        });
    });
});

/* ==========================================================================
   LÓGICA DE ACORDEÓN PARA MENÚ LATERAL DE DOCUMENTACIÓN
   ========================================================================== */
document.addEventListener('click', (e) => {
    const header = e.target.closest('.doc-accordion-header');
    if (!header) return;

    const accordionGroup = header.closest('.doc-accordion-group');
    const content = accordionGroup?.querySelector('.doc-accordion-content');
    const toggleBtn = accordionGroup?.querySelector('.doc-accordion-toggle');

    if (content) content.classList.toggle('hidden');
    if (toggleBtn) toggleBtn.classList.toggle('open');
});

/* ==========================================================================
   INICIALIZADOR DE MARQUESINAS DE TEXTO (.txtRule-marquee)
   ========================================================================== */
function initSmartMarquees() {
    document.querySelectorAll('.txtRule-marquee').forEach(box => {
        if (!box.firstElementChild || box.firstElementChild.tagName !== 'SPAN') {
            const span = document.createElement('span');
            span.textContent = box.textContent;
            box.textContent = '';
            box.appendChild(span);
        }

        const span = box.firstElementChild;
        const overflow = span.scrollWidth - box.clientWidth;

        if (overflow > 2) {
            box.style.setProperty('--marquee-offset', `-${overflow + 8}px`);
            box.classList.add('is-overflowing');
        } else {
            box.classList.remove('is-overflowing');
            box.style.removeProperty('--marquee-offset');
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initSmartMarquees();
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(initSmartMarquees);
    }
});

window.addEventListener('resize', initSmartMarquees);