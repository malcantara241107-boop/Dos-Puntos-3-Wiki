/* ==========================================================================
   AUTO INDEX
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
        // Asegurar que cada elemento tenga un ID
        if (!sec.id) {
            sec.id = `nav-sec-${index}`;
        }

        // Crear el enlace para la Columna 1
        const navItem = document.createElement('a');
        navItem.href = `#${sec.id}`;
        navItem.classList.add('doc-menu-item');

        // Determinar sangría y texto según la clase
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
});

/* ==========================================================================
   CONTROLADOR DE TARJETAS DINÁMICAS
   ========================================================================== */

// Inicializar la tarjeta de objeto al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    new ObjectCardController('card-rob');
    new ObjectCardController('card-km');
    new ObjectCardController('card-knightmares');
    new ObjectCardController('card-glowstone');
    new ObjectCardController('card-terminalesEstandar');
});

class ObjectCardController {
    constructor(cardId) {
        this.card = document.getElementById(cardId);
        if (!this.card) return;
        this.init();
    }

    init() {
        const combobox = this.card.querySelector('.combobox-dropdown');
        const arrowBtn = this.card.querySelector('.combobox-arrow-button');
        const label = this.card.querySelector('.txt-field-label');
        const options = this.card.querySelectorAll('.combobox-option');

        // Toggle del desplegable
        if (arrowBtn && combobox) {
            arrowBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                combobox.classList.toggle('hidden');
            });

            document.addEventListener('click', () => {
                combobox.classList.add('hidden');
            });
        }

        // Estado inicial
        this.switchVersion('alt0');

        // Selección de opciones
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
        // En lugar de iterar elemento por elemento, le asignamos la versión a la tarjeta completa
        this.card.setAttribute('data-active-version', version);
    }
}

/* ==========================================================================
   CONTROLADOR DE BARRAS DE ESTADISTICA
   ========================================================================== */

class StatBar {
    constructor(element) {
        this.container = element;
        // Captura los atributos definidos en el HTML
        this.barId = element.getAttribute('data-bar-id') || element.id;
        this.value = Math.max(0, parseInt(element.getAttribute('data-value')) || 0);

        this.init();
    }

    // Genera la estructura HTML interna si el contenedor está vacío
    init() {
        if (!this.container.innerHTML.trim()) {
            // Asigna el ID si no lo tiene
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

        // Actualiza el número contador y la anchura de la barra
        if (numLabel) numLabel.textContent = this.value;
        if (progress) progress.style.width = `${Math.min(this.value, 100)}%`;

        // Limpieza de clases para evitar duplicaciones
        const styleClasses = ['stat-lvl-very-low', 'stat-lvl-low', 'stat-lvl-normal', 'stat-lvl-high', 'stat-lvl-very-high', 'stat-lvl-max', 'txtVFX-glow'];
        const bgClasses = ['stat-bg-very-low', 'stat-bg-low', 'stat-bg-normal', 'stat-bg-high', 'stat-bg-very-high', 'stat-bg-max'];

        if (progress) progress.classList.remove(...styleClasses);
        if (track) track.classList.remove(...bgClasses);
        if (statusLabel) statusLabel.classList.remove(...styleClasses);

        // Lógica de rangos según el valor de 'value'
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

    // Método opcional para cambiar el valor dinámicamente desde JS en el futuro
    setValue(newValue) {
        this.value = Math.max(0, parseInt(newValue) || 0);
        this.container.setAttribute('data-value', this.value);
        this.render();
    }
}

// Auto-inicializador: Escanea todas las barras con clase .stat-bar al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    const bars = document.querySelectorAll('.stat-bar');
    window.statBarInstances = {};

    bars.forEach(barEl => {
        const barInstance = new StatBar(barEl);
        if (barInstance.barId) {
            window.statBarInstances[barInstance.barId] = barInstance;
        }
    });
});