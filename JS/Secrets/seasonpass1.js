/* ==========================================================================
   DATOS DEL PASE I: NOSTALGIA INVERNAL (seasonpass1.js)
   ========================================================================== */

const SEASON_PASS_1_DATA = {
    id: 'seasonpass1',
    showInIndex: true, // Bandera: true = se renderiza en index.html | false = oculto
    pageUrl: 'Paginas/seasonpass1.html',
    title: 'NOSTALGIA INVERNAL',
    subtitle: 'PASE I',
    icon: 'icon.snowflake.png',
    banner: 'img.seasonpass1.png',
    nodeZeroColor: '#a8d5ff',
    endDateISO: '2026-12-28T00:00:00-06:00',
    fallbackEndDate: '27/12/2026',

    nodes: [
        {
            level: 1,
            xpRequired: 1,
            missions: [
                {
                    name: 'MISION I-1: LABERINTO DE PISTONES',
                    description: 'Resuelve el puzzle de pistones del mundo, grabalo, y luego publicalo en "No listado" en YouTube, manda el link por Discord para que TheBlueHatUser lo vea, te de un codigo, y canjealo en una cueva secreta (si sabes a lo que me refiero) para completar esta mision.',
                    status: 'Incompleto',
                    'xp-reward': 1,
                    secretCode: 'PISTON-TECHNICIAN'
                }
            ],
            reward: {
                name: 'Estilo de Interfaz: <span style="color: var(--color-text-special);" class="txtVFX-glow">v0.5 Reskin </span> <span style="color: var(--color-text-note);">(Disponible en Configuración)</span>',
                type: 'COSMETICO WEB',
                'img-preview': 'img.default.png',
                unlocks: 'new_ui' // Desbloquea automáticamente la UI Nueva al completar este nivel
            }
        },
        {
            level: 2,
            xpRequired: 1,
            missions: [
                {
                    name: 'MISION II-2: ERASE UNA VEZ',
                    description: 'Completa el Episodio 1 "A New Order", un mapa hecho por TheBlueHatUser, en Roblox Piggy.',
                    status: 'Incompleto',
                    'xp-reward': 1,
                    secretCode: 'BEAM-TAG'
                }
            ],
            reward: {
                name: 'Fragmento del Diario de Rob #1',
                type: 'LORE',
                'img-preview': 'img.default.png'
            }
        },
        {
            level: 3,
            xpRequired: 1,
            missions: [
                {
                    name: 'MISION III-3: PREHISTORICO',
                    description: 'Completa el Episodio 2 "Identities Game", un mapa hecho por TheBlueHatUser, en Roblox Piggy.',
                    status: 'Incompleto',
                    'xp-reward': 1,
                    secretCode: 'PLASTIC-AXE-KNIGHT'
                }
            ],
            reward: {
                name: "Look at me! I'm 16 years old!",
                type: 'DIBUJO',
                'img-preview': 'img.default.png'
            }
        },
        {
            level: 4,
            xpRequired: 1,
            missions: [
                {
                    name: 'MISION IV-1: DE REGRESO POR NAVIDAD',
                    description: 'Derrota a Awakened Invisi-Knight 1 vez en dificultad FACIL.',
                    status: 'Incompleto',
                    'xp-reward': 1,
                    secretCode: 'AWAKENED-SPIRIT'
                }
            ],
            reward: {
                name: 'Drop de Diseño #3: Invisi-Knight',
                type: 'DIBUJO',
                'img-preview': 'img.default.png'
            }
        },
        {
            level: 5,
            xpRequired: 2,
            missions: [
                {
                    name: 'MISION V-1: OPERACION: DECORACIÓN',
                    description: 'Decora el árbol de Navidad del mundo.',
                    status: 'Incompleto',
                    'xp-reward': 1,
                    secretCode: 'ALL-I-WANT4CHRISTMAS-IS-YOU'
                },
                {
                    name: 'MISION V-2: RECUERDOS NAVIDEÑOS',
                    description: 'Dibuja 1 cosa relacionada al lore con tematica navideña.',
                    status: 'Incompleto',
                    'xp-reward': 1,
                    secretCode: 'NOSTALGIA4DECEMBER'
                }
            ],
            reward: {
                name: '<span class="txtVFX-glow" style="color: var(--color-text-special);">Teaser 4',
                type: '<span style="color: var(--color-text-note);">???</span>',
                'img-preview': 'img.default.png'
            }
        }
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    if (typeof SecretPassRenderer === 'undefined') return;
    const passRenderer = new SecretPassRenderer(SEASON_PASS_1_DATA);
    passRenderer.init();
});