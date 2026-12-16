/* ==========================================================================
   LÓGICA DE CAVE OF SECRETS (secret-cave.js)
   Refactorizado para baja complejidad cognitiva y SRP
   ========================================================================== */

const CAVE_CONFIG = {
    maxToasts: 5,
    toastDuration: 10000,
    audioBasePath: '../../Media/Audio/',
    imgBasePath: '../../Media/Img/',
    sessionKey: 'wiki_secret_cave_visited'
};

const TOAST_TYPE_CLASSES = {
    neutral: 'toast--neutral',
    success: 'toast--success',
    error: 'toast--error'
};

const CAVE_AMBIENT_SOUNDS = Array.from(
    { length: 23 },
    (_, i) => `SFX/ambient.cave.cave${i + 1}.ogg`
);

/* --------------------------------------------------------------------------
   1. REGISTRO DE CÓDIGOS VÁLIDOS
   -------------------------------------------------------------------------- */
const SECRET_CODES = {
    "HOLA": {
        type: "neutral",
        sound: "SFX/sfx.click.mp3",
        messages: [
            "Bonjour ! Je suis le narrateur de cette caverne.",
            [
                { text: "Hola! Que bien saber que tienes modales.", delay: 0, type: "neutral", sound: "SFX/sounds.random.orb.ogg" }
            ],
            [
                { text: "Hola.", delay: 0 },
                { text: "Se supone que dijera algo mas?", delay: 4000 },
                { text: "Oh mis disculpas." }
            ]
        ]
    },
    "DATO": {
        type: "neutral",
        sound: "SFX/sfx.click.mp3",
        messages: [
            "K.M. se ve muy siniestro, nunca te has preguntado porque?",
            "A veces me pregunto porque alguien como Spark, una allay, trabajaria para alguien tan perverso!",
            "Has leido el cuento del caballero dorado? Es un cuento muy interesante, puedes encontrarlo en el dormitorio de Rob, esta en su pequeña cueva.",
            "Que raras esos dos guantes de Rob, no? Uno dorado y otro de hierro, parece que no habian pares.",
            "K.M. y Rob seran de la misma especie? Y si si, porque son tan diferentes!",
            "Me pregunto porque K.M. estuvo dentro de Rob en primero lugar.",
            "A Rob no le parece raro nada de K.M., o sera que se acostumbro?",
            "Nemesis dice mucho de no matar lobos, pero quiza a veces mata la felicidad de estos, no Rocky?",
            "Elfilin y K.M. son tan unidos, cual sera la historia de estos dos?",
            "De donde habra salido ese instinto paternal de K.M. hacia Rob? Quiza es algo que viene de su especie, o quiza es algo que se desarrollo con el tiempo.",
            "A Rob le encantan los lobos! Tiene un pequeño plushie hecho por Elfilin, whoops, creo que no le gusta que sepan eso",
            "Sabias que Rob tiene un diario? Quiza puedas encontrarlo en su cueva, pero no se lo digas a nadie.",
            "Has visto a K.M. corporeo? Que rara esa cicatriz en su ala izquierda, no?.",
            "Me pregunto porque un golem como Rob tendria cresta de espartano, pero le suma puntos de elegancia.",
            "Un pajarito cavernoso me dijo que puedes encontrar codigos en dibujos y videos futuros! Pero shh! No se lo digas a nadie.",
            "Pale suele ocultar mucho de quién es en realidad! Cual es esa necesidad de aparentar?",
            "Delta me parece un lobo excepcional, de donde aprendio a manejar una espada con el hocico!",
            "Piercelem, no me quiero ni imaginar que es sentirse algo diferente a lo que eres, y no recordar que fuiste, no al 100% por lo menos!",
            "Zapper es tan energetica, igual que su creador, Vendel",
            "Delta parece sospechar de K.M., me pregunto que sera.",
            "Alguna vez has visto a Rob o a K.M. comer? No? Ni yo...",
            "Considerate afortunado si llegas a ver el nucleo de Rob, ese K.M. es un ave muy salvaje cuando alguien se acerca a su polluelo",
            "K.M. querra a Rob como hijo? Porque le da celos ver a Hope con este?",
            "Me pregunto si Gabriel habra usado su poder de UwU para hacerse amigo de Rob... no se ni de donde saque esa palabra...",
            "Me atrapaste! No se que mas decirte! Probablemente hayas preguntado mucho, o simplemente me dio un bloqueo mental..."
        ]
    },
    "HEROBRINE": {
        type: "neutral",
        sound: CAVE_AMBIENT_SOUNDS,
        messages: [
            "Herobrine ha sido removido.",
            [
                { text: "¿Escuchaste eso en la oscuridad?", delay: 0 },
                { text: "Alguien acaba de picar piedra detras de ti...", delay: 2200 },
                { text: "No te des la vuelta.", delay: 3000, type: "error", sound: "scare.ogg" }
            ]
        ]
    },
    "QUIEN ERES": {
        type: "neutral",
        messages: [
            [
                { text: "Yo?", delay: 0 },
                { text: "Soy alguien que vive en esta caverna.", delay: 2000 },
                { text: "Y te esta hablando, pense que era obvio.", delay: 2500 },
                { text: "Hableme de usted viajero misterioso.", delay: 2000 }
            ],
            [
                { text: "Yo soy alguien hablando contigo! Creo, aunque no se que tan canon sea", delay: 0 },
                { text: "también puedes preguntar por mi amigo \"Rick\"", delay: 2000 }
            ]
        ]
    },
    "DIAMANTE": {
        type: "neutral",
        sound: "SFX/sounds.random.orb.ogg",
        messages: [
            [
                { text: "Un diamante!? Donde?!", delay: 0 },
                { text: "Ah, que? No hay ninguno?", delay: 3000 },
                { text: "Porque dirias eso entonces?", delay: 2500 }
            ]
        ]
    },
    "NANI": {
        type: "neutral",
        sound: false,
        messages: [
            [
                { text: "Nani... si, mi creador esta obsesionado con ese personaje.", delay: 0 },
                { text: "Es muy adorable eso si, hey! Sabias que Rob esta inspirado en ella?", delay: 3000 }
            ]
        ]
    },
    "PISTA": {
        type: "neutral",
        messages: [
            "De forma no canonica, aunque ni siquiera se si yo lo soy, mi creador no me lo permite.",
            [
                { text: "El 4 es un numero de mala suerte, sabias?, ahi hay 4 letras en la palabra que buscas-.", delay: 0 },
                { text: "Ah son 5...", delay: 4000 },
                { text: "Estaba muy oscuro para saberlo con exatictud.", delay: 2000 }
            ],
            "Creo que mi creador ha soltado muchas pistas que aun no has visto, quiza mirar recuerdos antiguos?",
            "Me encanta el dia 28 de cada mes, es un dia especial para mi, aunque no se porque.",
            "Pista... pista... hmm... no se que decirte, no soy muy bueno con las pistas, pero si quieres puedo darte un consejo: No te rindas.",
            [
                { text: "Pista... pista... hmm...", delay: 0 },
                { text: "Oh espera!", delay: 4000 },
                { text: "Ah no, olvidalo.", delay: 2000 }
            ],
            "Quiza en el futuro me den mas libertad para darte pistas, pero por ahora no puedo. Pero mantente pendiente a una actualización!"
        ]
    },
    "SECRETO": {
        type: "neutral",
        sound: false,
        messages: [
            "De verdad crees que es tan facil?",
            '"🎶Es un secreto de amor, se- cre- to, es un secreto de amor🎶". Que? No me digas que nunca la has escuchado!',
            "Quiza en el futuro me den mas libertad para darte pistas, pero por ahora no puedo. Pero mantente pendiente a una actualización!",
            'No hay mucho que te pueda decir con eso de momento, pero quiza si pruebas "Pista"?'
        ]
    },
    "404": {
        type: "neutral",
        sound: CAVE_AMBIENT_SOUNDS,
        messages: [
            [
                { text: "La respuesta que estabas buscando no existe, pero no te preocupes, no es tu culpa.", delay: 0, type: "neutral" }
            ],
            [
                { text: "[color=var(--color-text-lightRed)]...[/color]", delay: 0, type: "error" }
            ]
        ],
        action: {
            type: "background",
            url: "img.secret-cave2.png",
            delay: 0,
            newTab: false
        }
    },
    "RICK": {
        type: "neutral",
        messages: [
            [
                { text: "Rick?", delay: 0 },
                { text: "Oh, ese es mi amigo, lo conoci aqui en esta cueva!", delay: 2000 },
                { text: "Bueno, me lo presento el creador del lore de forma no canonica", delay: 3000 },
                { text: "Pero es alguien muy leal! El nunca te abandonara.", delay: 3000 },
                { text: "Quieres conocerlo? Ahora mismo te lo presento!", delay: 4000, type: "success", sound: "SFX/sounds.random.orb.ogg" }
            ]
        ],
        action: {
            type: "external",
            url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            delay: 20000,
            newTab: true
        }
    },
    /* --- CÓDIGOS DEL PASE DE SECRETOS --- */
    "PISTON-TECHNICIAN": {
        type: "success",
        sound: "SFX/sounds.random.orb.ogg",
        messages: [
            "El mecanismo congelado cede con un eco profundo... Has superado el puzzle de pistones."
        ]
    },
    "BEAM-TAG": {
        type: "success",
        sound: "SFX/sounds.random.orb.ogg",
        messages: [
            "Un recuerdo helado de donde todo comenzó... Misión completada."
        ]
    },
    "PLASTIC-AXE-KNIGHT": {
        type: "success",
        sound: "SFX/sounds.random.orb.ogg",
        messages: [
            "¡Vaya! Quiza Santa le de un hacha a Gryffyn... Has completado una misión del pase."
        ]
    },
    "AWAKENED-SPIRIT": {
        type: "success",
        sound: "SFX/sounds.random.orb.ogg",
        messages: [
            "Habras ya despertado ese espiritu navideño?... ¡Buen trabajo! Ahora ya lo veo con mas claridad. Has completado una misión del pase."
        ]
    },
    "ALL-I-WANT4CHRISTMAS-IS-YOU": {
        type: "success",
        sound: "SFX/sounds.random.orb.ogg",
        messages: [
            "Feliz Navidad! Has completado 1 misión del pase."
        ]
    },
    "NOSTALGIA4DECEMBER": {
        type: "success",
        sound: "SFX/sounds.random.orb.ogg",
        messages: [
            "Eso es todo... no? Has completado 1 misión del pase."
        ]
    }
};

/* --------------------------------------------------------------------------
   2. POOL DE MENSAJES DE ERROR Y EVENTOS DE VISITA
   -------------------------------------------------------------------------- */
const ERROR_CONFIG = {
    type: "error",
    sound: false,
    messages: [
        "No entiendo lu lenguaje tan extravagante visitante.",
        "Nada ocurre... Tal vez escribiste mal lo que quisiste decir, o es decir?",
        "Acceso denegado. Ah no espera, eso no.",
        "Solo escuchas el goteo del agua en la oscuridad, y a mi narrando esto.",
        "Me gustaria si me hablaras en español, o al menos en un idioma que entienda.",
        "No hay nada que hacer aqui, solo la oscuridad y yo.",
        "¿Que es eso que escribiste? No lo reconozco.",
        "Prefiero lenguaje por palabras pequeño amigo."
    ]
};

const VISIT_EVENTS = {
    firstTime: {
        type: "neutral",
        sound: false,
        messages: [
            [
                { text: "¿Hola?... ¿Y tu quién eres?", delay: 1200 },
                { text: "¿Como lograste llegar hasta aqui abajo?", delay: 2800 },
                { text: "Nadie deberia conocer este lugar...", delay: 3200 },
                { text: "Aunque...", delay: 2000 },
                { text: "Un poco de compañia no vendria mal... quieres hablar?", delay: 3200 },
                { text: "Prefiero si solo usas una palabra, o dos.", delay: 3200 }
            ]
        ]
    },
    returning: {
        type: "neutral",
        sound: false,
        messages: [
            "¿Volviste tan pronto? Sabia que la curiosidad te traeria de regreso...",
            "Otra vez tu... ¿Encontraste algun codigo nuevo alla afuera?",
            "Otra vez tu... ¿Aprendiste alguna nueva palabra alla afuera?",
            [
                { text: "Reconozco esos pasos...", delay: 1000 },
                { text: "Bienvenido de vuelta a la oscuridad.", delay: 2200 }
            ]
        ]
    }
};

/* --------------------------------------------------------------------------
   3. UTILIDADES PURAS (FORMATO, RUTAS, AUDIO Y ACCIONES)
   -------------------------------------------------------------------------- */
const CaveUtils = {
    getRandomItem(array) {
        return array[Math.floor(Math.random() * array.length)];
    },

    resolveAssetPath(rawPath, defaultBasePath) {
        if (!rawPath || typeof rawPath !== 'string') return '';
        const isDirectPath = /^(https?:\/\/|\.\.?\/|\/)/.test(rawPath);
        return isDirectPath ? rawPath : `${defaultBasePath}${rawPath}`;
    },

    formatToastText(rawText) {
        const escaped = String(rawText)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');

        return escaped
            .replace(/\[glow\](.*?)\[\/glow\]/gi, '<span class="txtVFX-glow">$1</span>')
            .replace(
                /\[style=([^\]]+)\](.*?)\[\/style\]/gi,
                (_, cssRules, content) => `<span style="${cssRules.trim().replace(/"/g, '&quot;')}">${content}</span>`
            )
            .replace(
                /\[color=([#a-zA-Z0-9(),.\s-]+)\](.*?)\[\/color\]/gi,
                (_, color, content) => `<span style="color: ${color.trim()};">${content}</span>`
            )
            .replace(/\[b\](.*?)\[\/b\]/gi, '<strong>$1</strong>')
            .replace(/\[i\](.*?)\[\/i\]/gi, '<em>$1</em>');
    },

    playSound(soundConfig) {
        if (!soundConfig) return;

        const chosen = Array.isArray(soundConfig) ? this.getRandomItem(soundConfig) : soundConfig;
        const src = this.resolveAssetPath(chosen, CAVE_CONFIG.audioBasePath);
        if (!src) return;

        const audio = new Audio(src);
        audio.volume = 0.7;
        audio.play().catch(() => {});
    }
};

const ACTION_HANDLERS = {
    external(action, target) {
        if (action.newTab !== false) {
            window.open(target, '_blank', 'noopener,noreferrer');
            return;
        }
        window.location.href = target;
    },

    internal(action, target) {
        if (action.newTab) {
            window.open(target, '_blank', 'noopener,noreferrer');
            return;
        }
        window.location.href = target;
    },

    background(_, target) {
        const bgImg = document.querySelector('.page-bg img');
        const resolvedSrc = CaveUtils.resolveAssetPath(target, CAVE_CONFIG.imgBasePath);
        if (!bgImg || !resolvedSrc) return;

        const preloader = new Image();
        preloader.onload = () => { bgImg.src = resolvedSrc; };
        preloader.src = resolvedSrc;
    }
};

function executeAction(actionConfig) {
    if (!actionConfig) return;

    const actions = Array.isArray(actionConfig) ? actionConfig : [actionConfig];
    actions.forEach((action) => {
        const handler = action && ACTION_HANDLERS[action.type];
        const target = action?.src || action?.url;
        if (!handler || !target) return;

        setTimeout(() => handler(action, target), action.delay ?? 1500);
    });
}

/* --------------------------------------------------------------------------
   4. GESTOR DE TOASTS Y CADENAS DE DIÁLOGO
   -------------------------------------------------------------------------- */
class CaveToastManager {
    constructor(container) {
        this.container = container;
        this.activeChainTimeouts = [];
    }

    clearPendingChain() {
        this.activeChainTimeouts.forEach(id => clearTimeout(id));
        this.activeChainTimeouts = [];
    }

    dismiss(toastElement) {
        if (!toastElement || toastElement.dataset.closing === 'true') return;

        toastElement.dataset.closing = 'true';
        clearTimeout(Number(toastElement.dataset.timeoutId));
        toastElement.classList.add('toast--hiding');

        toastElement.addEventListener('animationend', () => toastElement.remove(), { once: true });
    }

    show(text, type = 'default') {
        if (!this.container) return;

        const activeToasts = Array.from(this.container.children).filter(
            el => el.dataset.closing !== 'true'
        );
        if (activeToasts.length >= CAVE_CONFIG.maxToasts) {
            this.dismiss(activeToasts[0]);
        }

        const toast = document.createElement('div');
        toast.className = 'toast-message';
        toast.title = 'Haz clic para cerrar';

        if (TOAST_TYPE_CLASSES[type]) {
            toast.classList.add(TOAST_TYPE_CLASSES[type]);
        }

        toast.innerHTML = CaveUtils.formatToastText(text);
        toast.addEventListener('click', () => this.dismiss(toast));

        this.container.appendChild(toast);
        toast.dataset.timeoutId = setTimeout(() => this.dismiss(toast), CAVE_CONFIG.toastDuration);
    }

    triggerOption(selectedOption, defaultType = 'default', defaultSound = false) {
        this.clearPendingChain();

        if (typeof selectedOption === 'string') {
            if (defaultSound) CaveUtils.playSound(defaultSound);
            this.show(selectedOption, defaultType);
            return;
        }

        if (Array.isArray(selectedOption)) {
            this.scheduleChain(selectedOption, defaultType, defaultSound);
        }
    }

    scheduleChain(steps, defaultType, defaultSound) {
        let accumulatedDelay = 0;

        steps.forEach((step, index) => {
            const normalized = this.normalizeStep(step, index, defaultType, defaultSound);
            accumulatedDelay += normalized.delay;

            const timerId = setTimeout(() => {
                if (normalized.sound) CaveUtils.playSound(normalized.sound);
                this.show(normalized.text, normalized.type);
            }, accumulatedDelay);

            this.activeChainTimeouts.push(timerId);
        });
    }

    normalizeStep(step, index, defaultType, defaultSound) {
        const isObj = typeof step === 'object' && step !== null;
        return {
            text: isObj ? step.text : String(step),
            delay: (isObj && typeof step.delay === 'number') ? step.delay : (index === 0 ? 0 : 1800),
            type: (isObj && step.type) ? step.type : defaultType,
            sound: (isObj && step.sound !== undefined) ? step.sound : (index === 0 ? defaultSound : false)
        };
    }
}

/* --------------------------------------------------------------------------
   5. CONTROLADOR DE VISITA Y CANJE DE CÓDIGOS
   -------------------------------------------------------------------------- */
function handleSessionVisit(toastManager) {
    const isReturning = Boolean(sessionStorage.getItem(CAVE_CONFIG.sessionKey));
    if (!isReturning) {
        sessionStorage.setItem(CAVE_CONFIG.sessionKey, 'true');
    }

    const eventPool = isReturning ? VISIT_EVENTS.returning : VISIT_EVENTS.firstTime;
    const chosenMessage = CaveUtils.getRandomItem(eventPool.messages);
    toastManager.triggerOption(chosenMessage, eventPool.type, eventPool.sound);
}

function tryRedeemPassMission(normalizedCode, toastManager) {
    const secretPass = window.WikiCore?.SecretPass;
    if (!secretPass?.redeemSecretCode) return;

    const result = secretPass.redeemSecretCode(normalizedCode);
    if (!result.added) return;

    setTimeout(() => {
        CaveUtils.playSound('SFX/sounds.random.orb.ogg');
        const unlockNote = result.unlockedUI
            ? ' — [color=var(--color-text-special)]¡Interfaz Nueva desbloqueada![/color]'
            : '';

        toastManager.show(
            `[glow][color=var(--color-text-lightGreen)]+${result.xpGained} XP[/color][/glow] en [color=var(--color-text-lightBlue)]${result.passTitle}[/color] ${unlockNote}`,
            'success'
        );
    }, 2000);
}

function processSubmittedCode(normalizedCode, toastManager) {
    const entry = SECRET_CODES[normalizedCode];
    if (!entry) {
        const errorMsg = CaveUtils.getRandomItem(ERROR_CONFIG.messages);
        toastManager.triggerOption(errorMsg, ERROR_CONFIG.type, ERROR_CONFIG.sound);
        return;
    }

    const chosenOption = CaveUtils.getRandomItem(entry.messages);
    toastManager.triggerOption(chosenOption, entry.type || 'neutral', entry.sound);
    executeAction(entry.action);
    tryRedeemPassMission(normalizedCode, toastManager);
}

/* --------------------------------------------------------------------------
   6. INICIALIZACIÓN DE LA VISTA
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('secret-form');
    const input = document.getElementById('secret-input');
    const toastContainer = document.getElementById('toast-container');
    if (!form || !input || !toastContainer) return;

    const toastManager = new CaveToastManager(toastContainer);
    handleSessionVisit(toastManager);

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const rawValue = input.value.trim();
        if (!rawValue) return;

        processSubmittedCode(rawValue.toUpperCase(), toastManager);
        input.value = '';
    });
});