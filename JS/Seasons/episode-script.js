/* ==========================================================================
   CONTROLADOR DE PROGRESO DE LECTURA POR SCROLL (episode-script.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const progressFill = document.getElementById('readingProgressFill');
    const progressTrack = document.querySelector('.reading-track');
    const progressNum = document.getElementById('readingProgressNum');

    if (!progressFill || !progressTrack || !progressNum) return;

    const lvlClasses = [
        'stat-lvl-very-low',
        'stat-lvl-low',
        'stat-lvl-normal',
        'stat-lvl-high',
        'stat-lvl-very-high',
        'stat-lvl-max',
        'txtVFX-glow'
    ];

    const bgClasses = [
        'stat-bg-very-low',
        'stat-bg-low',
        'stat-bg-normal',
        'stat-bg-high',
        'stat-bg-very-high',
        'stat-bg-max'
    ];

    function updateReadingProgress() {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

        // Calcula porcentaje de scroll (0 a 100)
        let percentage = 0;
        if (docHeight > 0) {
            percentage = Math.round((scrollTop / docHeight) * 100);
        }
        percentage = Math.max(0, Math.min(100, percentage));

        // Actualiza ancho de barra y etiqueta numérica
        progressFill.style.width = `${percentage}%`;
        progressNum.textContent = `${percentage}%`;

        // Limpia clases anteriores
        progressFill.classList.remove(...lvlClasses);
        progressTrack.classList.remove(...bgClasses);
        progressNum.classList.remove(...lvlClasses);

        // Aplica mecánica de color según progreso
        if (percentage < 20) {
            applyProgressColor('stat-lvl-very-low', 'stat-bg-very-low');
        } else if (percentage < 40) {
            applyProgressColor('stat-lvl-low', 'stat-bg-low');
        } else if (percentage < 60) {
            applyProgressColor('stat-lvl-normal', 'stat-bg-normal');
        } else if (percentage < 80) {
            applyProgressColor('stat-lvl-high', 'stat-bg-high');
        } else if (percentage < 100) {
            applyProgressColor('stat-lvl-very-high', 'stat-bg-very-high');
        } else {
            applyProgressColor('stat-lvl-max', 'stat-bg-max');
            progressFill.classList.add('txtVFX-glow');
            progressNum.classList.add('txtVFX-glow');
        }
    }

    function applyProgressColor(lvlClass, bgClass) {
        progressFill.classList.add(lvlClass);
        progressTrack.classList.add(bgClass);
        progressNum.classList.add(lvlClass);
    }

    window.addEventListener('scroll', updateReadingProgress, { passive: true });
    window.addEventListener('resize', updateReadingProgress, { passive: true });

    // Inicializa al cargar la página
    updateReadingProgress();
});