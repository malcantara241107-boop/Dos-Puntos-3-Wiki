/* ==========================================================================
   LÓGICA DE CAVE OF SECRETS (secret-cave.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('secret-form');
    const input = document.getElementById('secret-input');
    const toastContainer = document.getElementById('toast-container');

    const MAX_TOASTS = 5;
    const TOAST_DURATION = 10000; // 10 segundos
    const AUDIO_BASE_PATH = '../../Media/Audio/';
    const IMG_BASE_PATH = '../../Media/Img/';
    const SESSION_KEY = 'wiki_secret_cave_visited';

    // Almacena los temporizadores de una cadena activa por si el usuario ingresa otro código antes de terminar
    let activeChainTimeouts = [];

    /* ----------------------------------------------------------------------
       1. REGISTRO DE CÓDIGOS VÁLIDOS
       ----------------------------------------------------------------------
       - type: "neutral" (barra blanca), "success" (verde), "error" (rojo), "default" (gris)
       - sound (opcional): Nombre del archivo en Media/Audio/ o false/omitido
       - messages: Array de opciones posibles (elige 1 al azar):
           * Opción simple: "Texto del mensaje"
           * Opción en cadena: [
               { text: "Primer mensaje", delay: 0 },
               { text: "Segundo mensaje tras 2s", delay: 2000, type: "neutral", sound: "step.ogg" }
             ]
       - action (opcional): Redirección interna o externa al finalizar (o tras un delay)
       ---------------------------------------------------------------------- */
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
                    { text: "Hola.", delay: 0},
                    { text: "Se supone que dijera algo mas?", delay: 4000 },
                    { text: "Oh mis disculpas."}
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
            sound: ["SFX/ambient.cave.cave1.ogg", "SFX/ambient.cave.cave2.ogg", "SFX/ambient.cave.cave3.ogg",
                "SFX/ambient.cave.cave4.ogg", "SFX/ambient.cave.cave5.ogg", "SFX/ambient.cave.cave6.ogg",
                "SFX/ambient.cave.cave7.ogg", "SFX/ambient.cave.cave8.ogg", "SFX/ambient.cave.cave9.ogg",
                "SFX/ambient.cave.cave10.ogg", "SFX/ambient.cave.cave11.ogg", "SFX/ambient.cave.cave12.ogg",
                "SFX/ambient.cave.cave13.ogg", "SFX/ambient.cave.cave14.ogg", "SFX/ambient.cave.cave15.ogg",
                "SFX/ambient.cave.cave16.ogg", "SFX/ambient.cave.cave17.ogg", "SFX/ambient.cave.cave18.ogg",
                "SFX/ambient.cave.cave19.ogg", "SFX/ambient.cave.cave20.ogg", "SFX/ambient.cave.cave21.ogg",
                "SFX/ambient.cave.cave22.ogg", "SFX/ambient.cave.cave23.ogg"
            ],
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
                    { text: "Hableme de usted viajero misterioso.", delay: 2000}
                ],
                [
                    { text: "Yo soy alguien hablando contigo! Creo, aunque no se que tan canon sea", delay: 0 },
                    { text: "también puedes preguntar por mi amigo \"Rick\"", delay: 2000 },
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
                    { text: "Es muy adorable eso si, hey! Sabias que Rob esta inspirado en ella?", delay: 3000 },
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
                "Quiza en el futuro me den mas libertad para darte pistas, pero por ahora no puedo. Pero mantente pendiente a una actualización!",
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
            ],
        },
        "404": {
            type: "neutral",
            sound: ["SFX/ambient.cave.cave1.ogg", "SFX/ambient.cave.cave2.ogg", "SFX/ambient.cave.cave3.ogg",
                "SFX/ambient.cave.cave4.ogg", "SFX/ambient.cave.cave5.ogg", "SFX/ambient.cave.cave6.ogg",
                "SFX/ambient.cave.cave7.ogg", "SFX/ambient.cave.cave8.ogg", "SFX/ambient.cave.cave9.ogg",
                "SFX/ambient.cave.cave10.ogg", "SFX/ambient.cave.cave11.ogg", "SFX/ambient.cave.cave12.ogg",
                "SFX/ambient.cave.cave13.ogg", "SFX/ambient.cave.cave14.ogg", "SFX/ambient.cave.cave15.ogg",
                "SFX/ambient.cave.cave16.ogg", "SFX/ambient.cave.cave17.ogg", "SFX/ambient.cave.cave18.ogg",
                "SFX/ambient.cave.cave19.ogg", "SFX/ambient.cave.cave20.ogg", "SFX/ambient.cave.cave21.ogg",
                "SFX/ambient.cave.cave22.ogg", "SFX/ambient.cave.cave23.ogg"
            ],
            messages: [
                [
                    { text: "La respuesta que estabas buscando no existe, pero no te preocupes, no es tu culpa.", delay: 0, type: "neutral"}
                ],
                [
                    { text: "[color=var(--color-text-lightRed)]...[/color]", delay: 0, type: "error"}
                ],
            ],
            action: {
                type: "background", // internal / external / background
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
                    { text: "Pero es alguien muy leal! El nunca te abandonara.", delay: 3000},
                    { text: "Quieres conocerlo? Ahora mismo te lo presento!", delay: 4000, type: "success", sound: "SFX/sounds.random.orb.ogg" }
                ]
            ],
            action: {
                type: "external", // internal / external
                url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
                delay: 20000,
                newTab: true
            }
        }
    };

    /* ----------------------------------------------------------------------
       2. POOL DE MENSAJES DE ERROR (Cuando el código no existe)
       ---------------------------------------------------------------------- */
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

    /* ----------------------------------------------------------------------
       3. EVENTOS DE VISITA (SESSION STORAGE)
       ----------------------------------------------------------------------
       - Funcionan exactamente igual que los códigos: admite mensajes simples
         o cadenas con delays, sonidos y tipos personalizados.
       ---------------------------------------------------------------------- */
    const VISIT_EVENTS = {
        // 1. Primera vez en la sesión (antes de cerrar la pestaña)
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

        // 2. El usuario salió a otra página o recargó, pero sigue en la misma pestaña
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

    /* ----------------------------------------------------------------------
       4. UTILIDADES (ALEATORIO, FORMATO DE COLOR, AUDIO Y REDIRECCIÓN)
       ---------------------------------------------------------------------- */
    function getRandomItem(array) {
        return array[Math.floor(Math.random() * array.length)];
    }

    /**
     * Convierte etiquetas [color=VALOR]texto[/color] (y [b]...[/b], [i]...[/i])
     * en HTML seguro para los toasts.
     */
    function formatToastText(rawText) {
        // 1. Escapar caracteres HTML básicos para evitar inyecciones accidentales
        let safeText = String(rawText)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');

        // 2. Reemplazar etiquetas [color=...]...[/color] (soporta hex, rgb y nombres CSS)
        safeText = safeText.replace(
            /\[color=([#a-zA-Z0-9(),.\s-]+)\](.*?)\[\/color\]/gi,
            (_, color, content) => `<span style="color: ${color.trim()};">${content}</span>`
        );

        // Opcional: soporte extra por si quieres resaltar en negrita o cursiva
        safeText = safeText
            .replace(/\[b\](.*?)\[\/b\]/gi, '<strong>$1</strong>')
            .replace(/\[i\](.*?)\[\/i\]/gi, '<em>$1</em>');

        return safeText;
    }

    function playSound(soundConfig) {
        if (!soundConfig) return;

        // Si es un array, elige uno al azar; si es string, lo usa directamente
        const selectedSound = Array.isArray(soundConfig)
            ? getRandomItem(soundConfig)
            : soundConfig;

        if (!selectedSound || typeof selectedSound !== 'string') return;

        const isFullOrRelativePath = /^(https?:\/\/|\.\.?\/|\/)/.test(selectedSound);
        const src = isFullOrRelativePath ? selectedSound : `${AUDIO_BASE_PATH}${selectedSound}`;

        const audio = new Audio(src);
        audio.volume = 0.7;
        audio.play().catch(() => {
            // Evita errores en consola si el archivo no existe o el navegador bloquea autoplay
        });
    }

    function resolveAssetPath(rawPath, defaultBasePath) {
        if (!rawPath || typeof rawPath !== 'string') return '';
        const isFullOrRelative = /^(https?:\/\/|\.\.?\/|\/)/.test(rawPath);
        return isFullOrRelative ? rawPath : `${defaultBasePath}${rawPath}`;
    }

    function executeAction(actionConfig) {
        if (!actionConfig) return;

        // Permite pasar una sola acción {} o un array de acciones [{}, {}]
        const actions = Array.isArray(actionConfig) ? actionConfig : [actionConfig];

        actions.forEach((action) => {
            if (!action || !action.type) return;

            const delay = action.delay ?? 1500;
            const target = action.src || action.url; // Acepta tanto 'src' como 'url'
            if (!target) return;

            setTimeout(() => {
                switch (action.type) {
                    case 'external':
                        if (action.newTab !== false) {
                            window.open(target, '_blank', 'noopener,noreferrer');
                        } else {
                            window.location.href = target;
                        }
                        break;

                    case 'internal':
                        if (action.newTab) {
                            window.open(target, '_blank', 'noopener,noreferrer');
                        } else {
                            window.location.href = target;
                        }
                        break;

                    case 'background': {
                        const bgImg = document.querySelector('.page-bg img');
                        if (!bgImg) return;

                        const resolvedSrc = resolveAssetPath(target, IMG_BASE_PATH);

                        // Precarga la imagen antes de cambiarla para evitar parpadeos
                        const preloader = new Image();
                        preloader.onload = () => {
                            bgImg.src = resolvedSrc;
                        };
                        preloader.src = resolvedSrc;
                        break;
                    }
                }
            }, delay);
        });
    }

    /* ----------------------------------------------------------------------
       5. SISTEMA DE MENSAJES EMERGENTES Y CADENAS
       ---------------------------------------------------------------------- */
    function clearPendingChain() {
        activeChainTimeouts.forEach(id => clearTimeout(id));
        activeChainTimeouts = [];
    }

    function dismissToast(toastElement) {
        if (!toastElement || toastElement.dataset.closing === 'true') return;

        toastElement.dataset.closing = 'true';
        clearTimeout(Number(toastElement.dataset.timeoutId));

        toastElement.classList.add('toast--hiding');

        toastElement.addEventListener('animationend', () => {
            if (toastElement.parentNode) {
                toastElement.remove();
            }
        }, { once: true });
    }

    function showToast(text, type = 'default') {
        const activeToasts = Array.from(toastContainer.children).filter(
            el => el.dataset.closing !== 'true'
        );

        // Máximo 5 mensajes: si ya hay 5, desvanece automáticamente el más antiguo
        if (activeToasts.length >= MAX_TOASTS) {
            dismissToast(activeToasts[0]);
        }

        const toast = document.createElement('div');
        toast.className = 'toast-message';
        toast.title = 'Haz clic para cerrar';

        if (type === 'neutral') toast.classList.add('toast--neutral');
        if (type === 'success') toast.classList.add('toast--success');
        if (type === 'error')   toast.classList.add('toast--error');

        // Usamos innerHTML con nuestro formateador seguro en lugar de textContent
        toast.innerHTML = formatToastText(text);

        // Cerrar al hacer clic sobre el mensaje
        toast.addEventListener('click', () => {
            dismissToast(toast);
        });

        toastContainer.appendChild(toast);

        const timeoutId = setTimeout(() => {
            dismissToast(toast);
        }, TOAST_DURATION);

        toast.dataset.timeoutId = timeoutId;
    }

    /**
     * Despliega una opción elegida: puede ser un string simple o un array de pasos en cadena.
     */
    function triggerMessageOption(selectedOption, defaultType = 'default', defaultSound = false) {
        clearPendingChain();

        // Caso A: Mensaje simple (string)
        if (typeof selectedOption === 'string') {
            if (defaultSound) playSound(defaultSound);
            showToast(selectedOption, defaultType);
            return;
        }

        // Caso B: Mensaje en cadena (array de pasos)
        if (Array.isArray(selectedOption)) {
            let accumulatedDelay = 0;

            selectedOption.forEach((step, index) => {
                const isObj = typeof step === 'object' && step !== null;
                const text = isObj ? step.text : String(step);
                const stepDelay = isObj && typeof step.delay === 'number' ? step.delay : (index === 0 ? 0 : 1800);
                const stepType = (isObj && step.type) ? step.type : defaultType;
                const stepSound = (isObj && step.sound !== undefined) ? step.sound : (index === 0 ? defaultSound : false);

                accumulatedDelay += stepDelay;

                const timerId = setTimeout(() => {
                    if (stepSound) playSound(stepSound);
                    showToast(text, stepType);
                }, accumulatedDelay);

                activeChainTimeouts.push(timerId);
            });
        }
    }

    /* ----------------------------------------------------------------------
       6. EJECUCIÓN DE EVENTOS DE BIENVENIDA / REGRESO AL CARGAR LA VISTA
       ---------------------------------------------------------------------- */
    function handleSessionVisit() {
        const hasVisitedInSession = sessionStorage.getItem(SESSION_KEY);

        if (!hasVisitedInSession) {
            // Primera vez en esta pestaña
            sessionStorage.setItem(SESSION_KEY, 'true');
            const firstOption = getRandomItem(VISIT_EVENTS.firstTime.messages);
            triggerMessageOption(firstOption, VISIT_EVENTS.firstTime.type, VISIT_EVENTS.firstTime.sound);
        } else {
            // Ya había entrado antes y regresó sin cerrar la pestaña
            const returnOption = getRandomItem(VISIT_EVENTS.returning.messages);
            triggerMessageOption(returnOption, VISIT_EVENTS.returning.type, VISIT_EVENTS.returning.sound);
        }
    }

    // Disparar evaluación de visita al abrir la página
    handleSessionVisit();

    /* ----------------------------------------------------------------------
       7. MANEJO DEL FORMULARIO
       ---------------------------------------------------------------------- */
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const rawValue = input.value.trim();
        if (!rawValue) return;

        const normalizedCode = rawValue.toUpperCase();
        const entry = SECRET_CODES[normalizedCode];

        if (entry) {
            const selectedOption = getRandomItem(entry.messages);
            triggerMessageOption(selectedOption, entry.type || 'neutral', entry.sound);

            if (entry.action) {
                executeAction(entry.action);
            }
        } else {
            const randomError = getRandomItem(ERROR_CONFIG.messages);
            triggerMessageOption(randomError, ERROR_CONFIG.type, ERROR_CONFIG.sound);
        }

        input.value = '';
    });
});