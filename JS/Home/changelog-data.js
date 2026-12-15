/* ==========================================================================
   DATOS DEL CHANGELOG (changelog-data.js)
   ========================================================================== */
const WIKI_CHANGELOG_DATA = {
    header: {
        title: 'Release Candidate #1',
        version: 'v0.5',
        icon: 'Media/Img/icon.setting.png'
    },
    entries: [
        {
            title: '<span style="color: var(--color-text-special);">v0.5: Release Candidate #1 - </span><span  class="txtVFX-glow">Nostalgia Invernal</span>',
            titleColor: 'var(--color-text-lightBlue)',
            date: '15/12/2026',
            changes: [
                // --- CORRECCIONES Y ADAPTACIÓN MÓVIL [+] [fix] ---
                {
                    tags: ['add', 'fix'],
                    text: 'Se implementó responsividad móvil completa en todas las vistas de la wiki (Inicio, Temporadas, Lista de Episodios, Lectura de Guiones, Personajes, Ubicaciones, Artículos, Galería, Configuración, Pase de Secretos y Cueva Secreta).'
                },
                {
                    tags: ['fix'],
                    text: 'Se arreglaron las vistas de documentación cuando se quería ver algún recuadro de texto, al igual que las comboboxes y el desbordamiento de textos largos en pantallas pequeñas.'
                },

                // --- CAMBIOS ESTRUCTURALES [<->] ---
                {
                    tags: ['change', 'add'],
                    text: 'Se rediseñó la navegación global; ahora se utiliza un menú desplegable adaptable a escritorio y móvil.'
                },
                {
                    tags: ['change'],
                    text: 'Se reestructuraron por completo las carpetas del proyecto (<code>CSS/</code>, <code>JS/</code> y <code>Media/</code>) bajo una arquitectura modular por dominios.'
                },
                {
                    tags: ['change'],
                    text: 'Se unificaron hojas de estilo y scripts redundantes (como las vistas de documentación y el sistema de audio), eliminando código repetido y centralizando las fuentes tipográficas.'
                },

                // --- AÑADIDOS [+] ---
                {
                    tags: ['add'],
                    text: '<span style="color: var(--color-text-special)">Pase de Secretos I "Nostalgia Invernal" ya disponible!</span> Contiene 5 niveles desbloqueables. El pase finaliza el 27/12/2026.'
                },
                {
                    tags: ['add'],
                    text: 'Se añadió el nuevo estilo de interfaz desbloqueable <strong>"Nuevo"</strong>, con tarjetas ilustradas y vista renovada.'
                },
                {
                    tags: ['add'],
                    text: 'Se añadió la vista de "Galería" con visor de ilustraciones.'
                },
                {
                    tags: ['add'],
                    text: 'Se añadió la vista de "Configuración" con controles de mezcla de audio y selección de interfaz.'
                }
            ]
        },
        {
            title: 'v0.4.1: Bugpatches 2026 Q4-2',
            date: '11/12/2026',
            changes: [
                { tags: ['fix'], text: 'Se bloquearon las tarjetas con documentación inexistente.' },
                { tags: ['fix'], text: 'Se arreglaron errores con los sonidos de algunos botones.' },
                { tags: ['fix'], text: 'Se arreglaron las fuentes usadas en algunos botones.' },
                { tags: ['fix'], text: 'Se corrigio 1 error tipografico.' },
                { text: '[+] Se mejoro el JS de Mensajes Emergentes.' },
                { text: '[+] Se mejoro el JS de Tarjetas de Documentación (Personajes, Ubicaciones y Articulos).' },
                { text: '[+] Se mejoro el JS de $3¿73% ¿4v3.' }
            ]
        },
        {
            title: 'v0.4: Bugfixes y algo mas?',
            date: '11/12/2026',
            changes: [
                { tags: ['fix'], text: 'Se arreglaron las vistas de "Personajes", "Ubicaciones" y "Articulos" cuando estas tenian poco espacio de ancho.' },
                { tags: ['change'], text: 'Se habilito la sección de la Temporada 2.' },
                { text: '<span class="txtRule-3dot" style="color: var(--color-text-special)">Episodio 2-04 "Liberación" para MIRAR ya disponible!</span> (Temporadas > Temporada 2 > Episodio 2-04 > Ver Episodio en YouTube)' },
                { tags: ['add'], text: 'Se agrego %!#$/$%/&#% a "Ubicaciones".' }
            ]
        },
        {
            title: 'v0.3: Episodios con lectura y pulido de pagina!',
            changes: [
                'Se añadio la posibilidad de leer episodios mediante un boton en el modal de un episodio.',
                'Se rediseño el icono de "Ubicaciones".',
                'Se añadieron banners a las Temporadas (gracias Gabo :3).',
                '<span class="txtRule-3dot" style="color: var(--color-text-special)">Episodio 3-01 "Misiones y Terminales" para LECTURA ya disponible!</span> (Temporadas > Temporada 3 > Episodio 3-01 > Leer Guion)',
                'Bug fixes.',
                'El peso de la pagina deberia ser mas bajo.'
            ]
        },
        {
            title: 'v0.2: Nuevos Modulos Restantes!',
            changes: [
                'Se añadio el modulo de personajes.',
                'Se añadio el modulo de ubicaciones.',
                'Se añadio el modulo de artículos.',
                {
                    text: 'Se implementaron 4 tipos de elementos para usar en articulos:',
                    subItems: [
                        'Tarjeta de objeto: Muestra una imagen, y una tabla de datos que cambia dependiendo de la version seleccionada del personaje.',
                        'Barra de Estadistica: Muestra una barra con valor modificable que cambia dependiendo de su valor.',
                        'Objeto: Muestra una imagen de un objeto o concepto, su nombre y una breve descripción o simplemente muestra lo que es.',
                        'Galería: Sirve para ordenar imagenes de forma ordenada.'
                    ]
                }
            ]
        },
        {
            title: 'v0.1: Cimientos.',
            summary: 'Se agrego la vista "index" y el modulo de Temporadas'
        }
    ]
};

window.WIKI_CHANGELOG_DATA = WIKI_CHANGELOG_DATA;