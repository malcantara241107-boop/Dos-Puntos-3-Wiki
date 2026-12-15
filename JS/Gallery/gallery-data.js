/* ==========================================================================
   DATOS DE LA GALERÍA (gallery-data.js)
   --------------------------------------------------------------------------
   - Rutas relativas a: Media/Img/gallery/drawings/
   - type: 'folder' | 'drawing'
   - date: 'YYYY-MM-DD' (para ordenamiento cronológico exacto)
   - En los folders, 'items' respeta el orden definido en el arreglo (o 'order')
   ========================================================================== */

const GALLERY_DATA = [
    {
        id: 'folder-1',
        type: 'folder',
        title: '[TBHU] Drop de Diseños #1',
        date: '2026-12-14',
        displayDate: '14/12/2026',
        items: [
            {
                order: 1,
                title: 'Diseño de Rob (Temporada 3)',
                date: '14/12/2026',
                authors: ['TheBlueHatUser'],
                description: '',
                src: '[TBHU] Diseños de Personajes/folder1-1.png'
            },
            {
                order: 2,
                title: 'Diseño de K.M. (Temporada 3)',
                date: '14/12/2026',
                authors: ['TheBlueHatUser'],
                description: '',
                src: '[TBHU] Diseños de Personajes/folder1-2.png'
            },
            {
                order: 3,
                title: 'Size Comparison #1',
                date: '14/12/2026',
                authors: ['TheBlueHatUser'],
                description: 'Comparación de alturas de los diseños del drop #1.',
                src: '[TBHU] Diseños de Personajes/folder1-3.png'
            }
        ]
    },
    {
        id: 'folder-2',
        type: 'folder',
        title: 'Nombre del Folder 2',
        date: '2026-12-14',
        displayDate: '14/12/2026',
        items: [
            {
                order: 1,
                title: 'Concepto Inicial',
                date: '14/12/2026',
                authors: ['AnonimoFan', 'Rama2D'],
                description: 'Exploración de iluminación y paleta de colores.',
                src: 'Folder2/img.concept1.png'
            }
        ]
    },
    {
        id: 'draw-1',
        type: 'drawing',
        title: 'Dibujo 1',
        date: '2026-12-14',
        displayDate: '14/12/2026',
        authors: ['TheBlueHatUser'],
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In feugiat, mauris sit amet sollicitudin dapibus, lorem ante aliquam ex, sit amet pretium mi massa ac dui.',
        src: 'img.draw1.png'
    },
    {
        id: 'draw-2',
        type: 'drawing',
        title: 'Dibujo 2',
        date: '2026-12-15',
        displayDate: '15/12/2026',
        authors: ['MrRedMan'],
        description: 'Ilustración de prueba para la galería.',
        src: 'img.draw2.png'
    }
];