/* ==========================================================================
   REPRODUCTOR AMBIENTAL DE SOUNDTRACKS (soundtrack-player.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Detectar la ruta base automáticamente según qué tan profunda esté la página HTML
    const scriptTag = document.querySelector('script[src*="soundtrack-player.js"]');
    const basePath = scriptTag 
        ? scriptTag.getAttribute('src').replace('JS/soundtrack-player.js', 'Media/Audio/Soundtracks/')
        : '../../Media/Audio/Soundtracks/';

    /* ----------------------------------------------------------------------
       1. REGISTRO DE SOUNDTRACKS
       ----------------------------------------------------------------------
       - file: Nombre del archivo dentro de Media/Audio/Soundtracks/
       - volume: Volumen de 0.0 (silencio) a 1.0 (100%). Ej: 0.25 = 25%
       - loop: true para repetir en bucle infinito
       ---------------------------------------------------------------------- */
    const SOUNDTRACKS = {
        "secret-cave": {
            file: "RobTop - Vault of Secrets.mp3",
            volume: 0.5,
            loop: true
        },
        "main-menu": {
            file: "menu_ambient.ogg",
            volume: 0.35,
            loop: true
        },
        "boss-room": {
            file: "boss_battle.ogg",
            volume: 0.40,
            loop: true
        }
    };

    /* ----------------------------------------------------------------------
       2. INICIALIZACIÓN SEGÚN EL ATRIBUTO DEL HTML
       ---------------------------------------------------------------------- */
    const trackKey = document.body.dataset.soundtrack;
    if (!trackKey || !SOUNDTRACKS[trackKey]) return;

    const config = SOUNDTRACKS[trackKey];
    const bgm = new Audio(`${basePath}${config.file}`);
    bgm.volume = config.volume ?? 0.3;
    bgm.loop = config.loop ?? true;

    // Intento de reproducción inmediata
    const playPromise = bgm.play();

    // Si el navegador bloquea el autoplay por falta de interacción previa,
    // se inicia suavemente en el primer clic o tecla que presione el usuario.
    if (playPromise !== undefined) {
        playPromise.catch(() => {
            const unlockAudio = () => {
                bgm.play().catch(() => {});
                document.removeEventListener('click', unlockAudio);
                document.removeEventListener('keydown', unlockAudio);
            };

            document.addEventListener('click', unlockAudio);
            document.addEventListener('keydown', unlockAudio);
        });
    }

    // Exponer control global opcional por si luego quieres poner un botón de Mute en el header
    window.WikiBGM = {
        audio: bgm,
        setVolume: (vol) => { bgm.volume = Math.max(0, Math.min(1, vol)); },
        toggleMute: () => { bgm.muted = !bgm.muted; return bgm.muted; }
    };
});