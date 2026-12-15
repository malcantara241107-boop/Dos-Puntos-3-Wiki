/* ==========================================================================
   AUTO INDEX & ACORDEÓN DE CONTENIDOS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const mainContent = document.querySelector('.doc-main-content');
    const menuContainer = document.querySelector('.doc-accordion-content');

    if (!mainContent || !menuContainer) return;

    // Limpiar contenido estático del índice
    menuContainer.innerHTML = '';

    // Seleccionar todas las secciones anclables
    const sections = mainContent.querySelectorAll('.apart, .apart1, .apart2, .apart3');

    sections.forEach((sec, index) => {
        if (!sec.id) {
            sec.id = `nav-sec-${index}`;
        }

        const navItem = document.createElement('a');
        navItem.href = `#${sec.id}`;
        navItem.classList.add('doc-menu-item');

        if (sec.classList.contains('apart')) {
            const titleEl = sec.querySelector('.apart-title') || sec.querySelector('h1, h2');
            navItem.textContent = titleEl ? titleEl.textContent : sec.textContent;
        } else if (sec.classList.contains('apart1')) {
            navItem.classList.add('ident-class1');
            navItem.textContent = sec.textContent;
        } else if (sec.classList.contains('apart2')) {
            navItem.classList.add('ident-class2');
            navItem.textContent = sec.textContent;
        } else if (sec.classList.contains('apart3')) {
            navItem.classList.add('ident-class3');
            navItem.textContent = sec.textContent;
        }

        menuContainer.appendChild(navItem);
    });

    // --- Comportamiento Móvil del Acordeón (el clic lo gestiona btnType-components.js) ---
    const toggleBtn = document.querySelector('.doc-accordion-toggle');
    if (toggleBtn) {
        if (window.innerWidth <= 768) {
            toggleBtn.classList.remove('open');
            menuContainer.classList.add('hidden');
        }

        menuContainer.addEventListener('click', (e) => {
            if (window.innerWidth <= 768 && e.target.closest('.doc-menu-item')) {
                toggleBtn.classList.remove('open');
                menuContainer.classList.add('hidden');
            }
        });
    }
});

/* ==========================================================================
   CONTROLADOR DE TARJETAS DINÁMICAS (AUTO-INICIALIZACIÓN)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.object-card[id]').forEach(card => {
        new ObjectCardController(card.id);
    });
});

class ObjectCardController {
    constructor(cardId) {
        this.card = document.getElementById(cardId);
        if (!this.card) return;
        this.init();
    }

    init() {
        const combobox = this.card.querySelector('.combobox-dropdown');
        const arrowBtn = this.card.querySelector('.combo-arrow-btn, .combobox-arrow-button');
        const fieldGroup = this.card.querySelector('.combobox-field-group');
        const label = this.card.querySelector('.txt-field-label');
        const options = this.card.querySelectorAll('.combobox-option');

        const trigger = fieldGroup || arrowBtn;
        if (trigger && combobox) {
            trigger.addEventListener('click', (e) => {
                e.stopPropagation();
                combobox.classList.toggle('hidden');
            });

            document.addEventListener('click', () => {
                combobox.classList.add('hidden');
            });
        }

        this.switchVersion('alt0');

        options.forEach(option => {
            option.addEventListener('click', (e) => {
                e.stopPropagation();
                const targetVersion = option.getAttribute('data-value');
                
                if (label) label.textContent = option.textContent;
                if (combobox) combobox.classList.add('hidden');
                
                this.switchVersion(targetVersion);
            });
        });
    }

    switchVersion(version) {
        this.card.setAttribute('data-active-version', version);
    }
}

/* ==========================================================================
   CONTROLADOR DE BARRAS DE ESTADÍSTICA
   ========================================================================== */

if (typeof window.StatBar === 'undefined') {
    window.StatBar = class StatBar {
        constructor(element) {
            this.container = element;
            this.barId = element.getAttribute('data-bar-id') || element.id;
            this.value = Math.max(0, parseInt(element.getAttribute('data-value')) || 0);

            this.init();
        }

        init() {
            if (!this.container.innerHTML.trim()) {
                if (this.barId) this.container.id = this.barId;

                this.container.innerHTML = `
                    <div class="stat-header">
                        <div class="stat-info">
                            <img src="" class="stat-icon" alt="" style="display:none;">
                            <span class="stat-title">BARRA</span>
                        </div>
                        <span class="stat-value-num">N/A</span>
                    </div>
                    <div class="stat-track">
                        <div class="stat-progress"></div>
                    </div>
                    <span class="stat-label-status"></span>
                `;
            }
            this.render();
        }

        render() {
            const progress = this.container.querySelector('.stat-progress');
            const track = this.container.querySelector('.stat-track');
            const numLabel = this.container.querySelector('.stat-value-num');
            const statusLabel = this.container.querySelector('.stat-label-status');

            if (numLabel) numLabel.textContent = this.value;
            if (progress) progress.style.width = `${Math.min(this.value, 100)}%`;

            const styleClasses = ['stat-lvl-very-low', 'stat-lvl-low', 'stat-lvl-normal', 'stat-lvl-high', 'stat-lvl-very-high', 'stat-lvl-max', 'txtVFX-glow'];
            const bgClasses = ['stat-bg-very-low', 'stat-bg-low', 'stat-bg-normal', 'stat-bg-high', 'stat-bg-very-high', 'stat-bg-max'];

            if (progress) progress.classList.remove(...styleClasses);
            if (track) track.classList.remove(...bgClasses);
            if (statusLabel) statusLabel.classList.remove(...styleClasses);

            if (this.value < 20) {
                this.applyStyles(progress, track, statusLabel, 'stat-lvl-very-low', 'stat-bg-very-low', 'Muy Bajo');
            } else if (this.value < 40) {
                this.applyStyles(progress, track, statusLabel, 'stat-lvl-low', 'stat-bg-low', 'Bajo');
            } else if (this.value < 60) {
                this.applyStyles(progress, track, statusLabel, 'stat-lvl-normal', 'stat-bg-normal', 'Normal');
            } else if (this.value < 80) {
                this.applyStyles(progress, track, statusLabel, 'stat-lvl-high', 'stat-bg-high', 'Alto');
            } else if (this.value < 100) {
                this.applyStyles(progress, track, statusLabel, 'stat-lvl-very-high', 'stat-bg-very-high', 'Muy Alto');
            } else {
                this.applyStyles(progress, track, statusLabel, 'stat-lvl-max', 'stat-bg-max', 'Máximo');
                if (statusLabel) statusLabel.classList.add('txtVFX-glow');
                if (progress) progress.classList.add('txtVFX-glow');
            }
        }

        applyStyles(progress, track, statusLabel, lvlClass, bgClass, text) {
            if (progress) progress.classList.add(lvlClass);
            if (track) track.classList.add(bgClass);
            if (statusLabel) {
                statusLabel.classList.add(lvlClass);
                statusLabel.textContent = text;
            }
        }

        setValue(newValue) {
            this.value = Math.max(0, parseInt(newValue) || 0);
            this.container.setAttribute('data-value', this.value);
            this.render();
        }
    };
}

document.addEventListener('DOMContentLoaded', () => {
    const bars = document.querySelectorAll('.stat-bar');
    window.statBarInstances = window.statBarInstances || {};

    bars.forEach(barEl => {
        const key = barEl.id || barEl.getAttribute('data-bar-id');
        if (!key || !window.statBarInstances[key]) {
            const barInstance = new window.StatBar(barEl);
            if (barInstance.barId) {
                window.statBarInstances[barInstance.barId] = barInstance;
            }
        }
    });
});

/* ==========================================================================
   TOGGLE UNIVERSAL DEL ACORDEÓN DE CONTENIDOS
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