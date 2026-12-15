/* ==========================================================================
   LÓGICA DE CONFIGURACIÓN (settings.js)
   Modularizado bajo principio de responsabilidad única (SRP)
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. NAVEGACIÓN DE SECCIONES (Sidebar Escritorio + Flechas Móvil)
   -------------------------------------------------------------------------- */
function initSettingsNavigation() {
    const navButtons = Array.from(document.querySelectorAll('.settings-nav-btn'));
    const panels = Array.from(document.querySelectorAll('.settings-panel'));
    const mobileTitle = document.getElementById('mobileSectionTitle');
    const btnPrev = document.getElementById('btnPrevSection');
    const btnNext = document.getElementById('btnNextSection');

    if (navButtons.length === 0) return;

    let currentIndex = 0;

    const activateSection = (index) => {
        const total = navButtons.length;
        currentIndex = ((index % total) + total) % total;

        const targetBtn = navButtons[currentIndex];
        const sectionId = targetBtn.dataset.section;
        const sectionLabel = targetBtn.dataset.label || targetBtn.textContent.trim().toUpperCase();

        navButtons.forEach((btn, i) => btn.classList.toggle('active', i === currentIndex));
        panels.forEach(panel => panel.classList.toggle('active', panel.dataset.section === sectionId));

        if (mobileTitle) mobileTitle.textContent = sectionLabel;
    };

    navButtons.forEach((btn, index) => {
        btn.addEventListener('click', () => activateSection(index));
    });

    btnPrev?.addEventListener('click', () => activateSection(currentIndex - 1));
    btnNext?.addEventListener('click', () => activateSection(currentIndex + 1));

    activateSection(0);
}

/* --------------------------------------------------------------------------
   2. SELECTOR DE ESTILO DE INTERFAZ (LEGACY VS. NUEVA)
   -------------------------------------------------------------------------- */
function syncNewUIButtonState(btnNew, isUnlocked) {
    btnNew.classList.toggle('status-locked', !isUnlocked);
    btnNew.classList.toggle('btnSFX-locked', !isUnlocked);
    btnNew.classList.toggle('btnSFX-click', isUnlocked);
    btnNew.title = isUnlocked
        ? 'Cambiar a interfaz Nueva'
        : 'Desbloquéalo subiendo de nivel en el Pase de Secretos';
}

function initUIStyleSelector() {
    const btnLegacy = document.getElementById('btnUiLegacy');
    const btnNew = document.getElementById('btnUiNew');
    const uiSettings = window.WikiCore?.UISettings;

    if (!btnLegacy || !btnNew || !uiSettings) return;

    const refreshButtons = () => {
        const isUnlocked = uiSettings.isNewUIUnlocked();
        const currentStyle = uiSettings.getCurrentStyle();

        syncNewUIButtonState(btnNew, isUnlocked);
        btnLegacy.classList.toggle('active', currentStyle === 'legacy');
        btnNew.classList.toggle('active', isUnlocked && currentStyle === 'new');
    };

    btnLegacy.addEventListener('click', () => {
        uiSettings.setStyle('legacy');
        refreshButtons();
    });

    btnNew.addEventListener('click', () => {
        if (!uiSettings.isNewUIUnlocked()) return;
        uiSettings.setStyle('new');
        refreshButtons();
    });

    refreshButtons();
}

/* --------------------------------------------------------------------------
   3. CONTROLES DE VOLUMEN DE AUDIO (GENERAL, MÚSICA, SONIDO)
   -------------------------------------------------------------------------- */
const AUDIO_CHANNELS = [
    { key: 'master', sliderId: 'sliderAudioMaster', valueId: 'valAudioMaster', playPreview: true},
    { key: 'music',  sliderId: 'sliderAudioMusic',  valueId: 'valAudioMusic', playPreview: true},
    { key: 'sfx',    sliderId: 'sliderAudioSfx',    valueId: 'valAudioSfx', playPreview: true},
];

function updateSliderVisual(slider, valueLabel, percent) {
    slider.value = percent;
    slider.style.setProperty('--slider-percent', `${percent}%`);
    valueLabel.textContent = `${percent}%`;
}

function createAudioPreviewThrottler(audioMgr, enabled, cooldownMs = 500) {
    let lastPreviewTime = 0;

    return {
        trigger() {
            if (!enabled) return;
            const now = Date.now();
            if (now - lastPreviewTime < cooldownMs) return;

            lastPreviewTime = now;
            audioMgr.playSFXPreview();
        },
        reset() {
            lastPreviewTime = 0;
        }
    };
}

function bindAudioChannelSlider(channelConfig, audioMgr, initialValue) {
    const slider = document.getElementById(channelConfig.sliderId);
    const valueLabel = document.getElementById(channelConfig.valueId);
    if (!slider || !valueLabel) return;

    const preview = createAudioPreviewThrottler(audioMgr, channelConfig.playPreview);
    updateSliderVisual(slider, valueLabel, initialValue);

    slider.addEventListener('input', () => {
        const updated = audioMgr.setChannel(channelConfig.key, slider.value);
        updateSliderVisual(slider, valueLabel, updated[channelConfig.key]);
        preview.trigger();
    });

    slider.addEventListener('change', () => preview.reset());
}

function initAudioSliders() {
    const audioMgr = window.WikiAudioSettings;
    if (!audioMgr) return;

    const currentSettings = audioMgr.getSettings();
    AUDIO_CHANNELS.forEach(channel => {
        bindAudioChannelSlider(channel, audioMgr, currentSettings[channel.key]);
    });
}

/* --------------------------------------------------------------------------
   ORQUESTADOR PRINCIPAL
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
    initSettingsNavigation();
    initUIStyleSelector();
    initAudioSliders();
});