/* ==========================================================================
   SISTEMA GLOBAL DE AUDIO (audio-manager.js)
   Unifica efectos de interfaz (SFX), música ambiental (Soundtracks)
   y mezcla de canales de volumen (General, Música, Sonido)
   ========================================================================== */

const AUDIO_PATHS = {
    sfx: 'Media/Audio/',
    soundtracks: 'Media/Audio/Soundtracks/'
};

const AUDIO_STORAGE_KEY = 'wiki_audio_settings';

const SOUNDTRACKS_REGISTRY = {
    'secret-cave': {
        file: 'RobTop - Vault of Secrets.mp3',
        volume: 0.5,
        loop: true
    },
    'seasonpass1': {
        file: 'Evade - Last Holiday Lobby Theme.mp3',
        volume: 0.25,
        loop: true
    },
    'boss-room': {
        file: 'boss_battle.ogg',
        volume: 0.40,
        loop: true
    }
};

function resolveAudioBasePath() {
    if (window.WikiCore?.getWikiBasePath) {
        return window.WikiCore.getWikiBasePath();
    }
    const pathname = decodeURIComponent(window.location.pathname);
    const markerIndex = pathname.toLowerCase().indexOf('/paginas/');
    if (markerIndex === -1) return './';

    const subPath = pathname.slice(markerIndex + '/paginas/'.length);
    const folderDepth = subPath.split('/').length - 1;
    return '../'.repeat(folderDepth + 1);
}

/* --------------------------------------------------------------------------
   1. GESTOR DE MEZCLA DE VOLUMEN (GENERAL × MÚSICA / SONIDO)
   -------------------------------------------------------------------------- */
const WikiAudioSettings = {
    _listeners: [],
    _sfxPreviewAudio: null,

    registerSFXPreview(audioInstance) {
        this._sfxPreviewAudio = audioInstance;
    },

    playSFXPreview() {
        const audio = this._sfxPreviewAudio;
        if (!audio || audio.volume <= 0) return;
        audio.currentTime = 0;
        audio.play().catch(() => {});
    },

    getSettings() {
        try {
            const saved = JSON.parse(localStorage.getItem(AUDIO_STORAGE_KEY));
            return {
                master: this._clampPercent(saved?.master ?? 100),
                music: this._clampPercent(saved?.music ?? 100),
                sfx: this._clampPercent(saved?.sfx ?? 100)
            };
        } catch {
            return { master: 100, music: 100, sfx: 100 };
        }
    },

    _clampPercent(val) {
        const num = Number(val);
        if (Number.isNaN(num)) return 100;
        return Math.max(0, Math.min(100, Math.round(num)));
    },

    setChannel(channel, percent) {
        const current = this.getSettings();
        if (!(channel in current)) return current;

        current[channel] = this._clampPercent(percent);
        localStorage.setItem(AUDIO_STORAGE_KEY, JSON.stringify(current));
        this._listeners.forEach(fn => fn(current));
        return current;
    },

    onChange(callback) {
        if (typeof callback === 'function') {
            this._listeners.push(callback);
        }
    },

    getEffectiveMusicVolume(baseVolume = 0.3) {
        const { master, music } = this.getSettings();
        return baseVolume * (master / 100) * (music / 100);
    },

    getEffectiveSFXVolume(baseVolume = 0.5) {
        const { master, sfx } = this.getSettings();
        return baseVolume * (master / 100) * (sfx / 100);
    }
};

window.WikiAudioSettings = WikiAudioSettings;

/* --------------------------------------------------------------------------
   2. EFECTOS DE SONIDO DE INTERFAZ (SFX POR DELEGACIÓN)
   -------------------------------------------------------------------------- */
function initButtonSFX(basePath) {
    const BASE_SFX_VOL = 0.5;
    const sounds = {
        hover: new Audio(`${basePath}${AUDIO_PATHS.sfx}sfx.hover.mp3`),
        click: new Audio(`${basePath}${AUDIO_PATHS.sfx}sfx.click.mp3`),
        locked: new Audio(`${basePath}${AUDIO_PATHS.sfx}sfx.locked.mp3`)
    };

    const applySFXVolumes = () => {
        const effective = WikiAudioSettings.getEffectiveSFXVolume(BASE_SFX_VOL);
        Object.values(sounds).forEach(audio => { audio.volume = effective; });
    };

    applySFXVolumes();
    WikiAudioSettings.registerSFXPreview(sounds.click);
    WikiAudioSettings.onChange(applySFXVolumes);

    const SFX_SELECTOR = '.btnSFX-click, .btnSFX-locked';
    let lastHovered = null;

    const playSafe = (audio) => {
        if (audio.volume <= 0) return;
        audio.currentTime = 0;
        audio.play().catch(() => {});
    };

    document.addEventListener('mouseover', (e) => {
        const btn = e.target.closest(SFX_SELECTOR);
        if (!btn) {
            lastHovered = null;
            return;
        }
        if (btn === lastHovered) return;
        lastHovered = btn;
        playSafe(sounds.hover);
    });

    document.addEventListener('click', (e) => {
        const btn = e.target.closest(SFX_SELECTOR);
        if (!btn) return;

        const isLocked =
            btn.classList.contains('btnSFX-locked') ||
            btn.classList.contains('btn-disabled') ||
            btn.classList.contains('status-locked') ||
            btn.classList.contains('locked');

        playSafe(isLocked ? sounds.locked : sounds.click);
    });
}

/* --------------------------------------------------------------------------
   3. REPRODUCTOR AMBIENTAL DE SOUNDTRACKS
   -------------------------------------------------------------------------- */
function bindAutoplayFallback(bgm) {
    const unlockAudio = () => {
        bgm.play().catch(() => {});
        document.removeEventListener('click', unlockAudio);
        document.removeEventListener('keydown', unlockAudio);
    };
    document.addEventListener('click', unlockAudio);
    document.addEventListener('keydown', unlockAudio);
}

function initBackgroundSoundtrack(basePath) {
    const trackKey = document.body?.dataset?.soundtrack;
    const config = trackKey ? SOUNDTRACKS_REGISTRY[trackKey] : null;
    if (!config) return;

    const baseTrackVolume = config.volume ?? 0.3;
    const bgm = new Audio(`${basePath}${AUDIO_PATHS.soundtracks}${config.file}`);
    bgm.loop = config.loop ?? true;
    bgm.volume = WikiAudioSettings.getEffectiveMusicVolume(baseTrackVolume);

    WikiAudioSettings.onChange(() => {
        bgm.volume = WikiAudioSettings.getEffectiveMusicVolume(baseTrackVolume);
    });

    const playPromise = bgm.play();
    if (playPromise !== undefined) {
        playPromise.catch(() => bindAutoplayFallback(bgm));
    }

    window.WikiBGM = {
        audio: bgm,
        setVolume: (vol) => { bgm.volume = Math.max(0, Math.min(1, vol)); },
        toggleMute: () => { bgm.muted = !bgm.muted; return bgm.muted; }
    };
}

/* --------------------------------------------------------------------------
   4. INICIALIZACIÓN GLOBAL DE AUDIO
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
    const basePath = resolveAudioBasePath();
    initButtonSFX(basePath);
    initBackgroundSoundtrack(basePath);
});