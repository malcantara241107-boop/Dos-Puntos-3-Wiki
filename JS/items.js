document.addEventListener('DOMContentLoaded', () => {
    const sfxHover = new Audio('../Media/Audio/sfx.hover.mp3');
    const sfxClick = new Audio('../Media/Audio/sfx.click.mp3');
    const sfxLocked = new Audio('../Media/Audio/sfx.locked.mp3');
    sfxHover.volume = 0.5; // 50% de volumen
    sfxClick.volume = 0.5; // 50% de volumen
    sfxLocked.volume = 0.5; // 50% de volumen


    // status 0: oculto, status 1: disponible, status 2: bloqueado, status 3: no disponible
    const items = [
        {
            index: 0,
            itemName: "Black Sword",
            "img-profile": "../Media/Img/img.default.png",
            seasonDebut: 1,
            creator: "Nemesis",
            "hmtl-href": "Articulos/item-blackSword.html",
            status: 2
        },
        {
            index: 1,
            itemName: "Wrecker of Sinners",
            "img-profile": "../Media/Img/img.default.png",
            seasonDebut: 1,
            creator: "TheBlueHatUser",
            "hmtl-href": "Articulos/item-wreckerOfSinners.html",
            status: 3
        },
        {
            index: 2,
            itemName: "Sculk Breacher",
            "img-profile": "../Media/Img/img.default.png",
            seasonDebut: 2,
            creator: "Rama2D",
            "hmtl-href": "Articulos/item-sculkBreacher.html",
            status: 3
        },
        {
            index: 3,
            itemName: "Lanza de Hope",
            "img-profile": "../Media/Img/img.default.png",
            seasonDebut: 2,
            creator: "Rama2D",
            "hmtl-href": "Articulos/item-absoluteRadiance.html",
            status: 3
        },
        {
            index: 4,
            itemName: "Disco de Rob",
            "img-profile": "../Media/Img/img.default.png",
            seasonDebut: 2,
            creator: "AnonimoFan",
            "hmtl-href": "Articulos/item-robDisc.html",
            status: 3
        },
        {
            index: 5,
            itemName: "Disco de K.M.",
            "img-profile": "../Media/Img/img.default.png",
            seasonDebut: 2,
            creator: "AnonimoFan",
            "hmtl-href": "Articulos/item-kmDisc.html",
            status: 3
        },
        {
            index: 6,
            itemName: "Disco 5",
            "img-profile": "../Media/Img/img.default.png",
            seasonDebut: 2,
            creator: "AnonimoFan",
            "hmtl-href": "Articulos/item-disc5.html",
            status: 2
        },
        {
            index: 7,
            itemName: "Contenedor de Sculk",
            "img-profile": "../Media/Img/img.default.png",
            seasonDebut: 2,
            creator: "Rama2D",
            "hmtl-href": "Articulos/item-sculkContainer.html",
            status: 3
        },
        {
            index: 8,
            itemName: "Nucleo de K.M.",
            "img-profile": "../Media/Img/img.default.png",
            seasonDebut: 3,
            creator: "TheBlueHatUser",
            "hmtl-href": "Articulos/item-kmCore.html",
            status: 3
        },
        {
            index: 9,
            itemName: "Frostbite",
            "img-profile": "../Media/Img/img.default.png",
            seasonDebut: 1,
            creator: "TheBlueHatUser",
            "hmtl-href": "Articulos/item-frostbite.html",
            status: 2
        },
        {
            index: 10,
            itemName: "Stardust",
            "img-profile": "../Media/Img/img.default.png",
            seasonDebut: 2,
            creator: "TheBlueHatUser",
            "hmtl-href": "Articulos/item-stardust.html",
            status: 3
        },
        {
            index: 11,
            itemName: "Fragmento Rupestre",
            "img-profile": "../Media/Img/img.default.png",
            seasonDebut: 3,
            creator: "TheBlueHatUser",
            "hmtl-href": "Articulos/item-ancientWallFragment.html",
            status: 3
        },
        {
            index: 12,
            itemName: "Planos de Maria Masters",
            "img-profile": "../Media/Img/img.default.png",
            seasonDebut: 3,
            creator: "AnonimoFan",
            "hmtl-href": "Articulos/item-mariaMastersPlans.html",
            status: 3
        },
        {
            index: 404,
            itemName: "Ragechaos",
            "img-profile": "",
            seasonDebut: 4,
            creator: "TheBlueHatUser",
            "hmtl-href": "",
            status: 0
        }
    ];

    const itemsGrid = document.getElementById('itemsGrid');

    // --- ESTADO ACTUAL DE FILTROS ---
    let currentSort = 'index-asc';
    let currentFilter = 'all';

    // --- FORMATEO Y LIMPIEZA DE ETIQUETAS DE COLOR ---
    function formatRichText(rawText) {
        let safeText = String(rawText)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');

        safeText = safeText.replace(
            /\[color=([#a-zA-Z0-9(),.\s-]+)\](.*?)\[\/color\]/gi,
            (_, color, content) => `<span style="color: ${color.trim()};">${content}</span>`
        );

        return safeText
            .replace(/\[b\](.*?)\[\/b\]/gi, '<strong>$1</strong>')
            .replace(/\[i\](.*?)\[\/i\]/gi, '<em>$1</em>');
    }

    function stripRichTags(rawText) {
        return String(rawText)
            .replace(/\[color=[^\]]+\](.*?)\[\/color\]/gi, '$1')
            .replace(/\[\/?(b|i)\]/gi, '');
    }

    // --- RENDERIZADO DE TARJETAS ---
    function renderItems(data) {
        if (!itemsGrid) return;
        itemsGrid.innerHTML = '';

        data.forEach(char => {
            if (char.status === 0) return;

            const card = document.createElement('a');
            card.className = 'card btnVFX-outlineLight';

            const imgSrc = (char["img-profile"] && char["img-profile"].trim() !== '') 
                ? char["img-profile"] 
                : '../Media/Img/img.default.png';

            if (char.status === 1) {
                card.href = char["hmtl-href"] || '#';
            } else if (char.status === 2) {
                card.classList.add('status-disabled');
            } else if (char.status === 3) {
                card.classList.add('status-locked');
                
                card.addEventListener('click', (e) => {
                    e.preventDefault();
                    sfxLocked.currentTime = 0;
                    sfxLocked.play().catch(() => {});
                });
            }

            const plainName = stripRichTags(char.itemName);
            const formattedName = formatRichText(char.itemName);

            card.innerHTML = `
                <img src="${imgSrc}" alt="${plainName}" class="card-img" onerror="this.src='../Media/Img/img.default.png'">
                <div class="card-footer">
                    <span class="card-name txtRule-3dot">${formattedName}</span>
                </div>
            `;

            itemsGrid.appendChild(card);
        });
    }

    // --- APLICAR ORDENAMIENTO Y FILTRADO CONJUNTAMENTE ---
    function updateItemsView() {
        let result = [...items];

        // 1. Filtrado por Creador
        if (currentFilter !== 'all') {
            result = result.filter(char => char.creator.toLowerCase() === currentFilter.toLowerCase());
        }

        // 2. Ordenamiento
        switch (currentSort) {
            case 'index-asc':
                result.sort((a, b) => a.index - b.index);
                break;
            case 'index-desc':
                result.sort((a, b) => b.index - a.index);
                break;
            case 'name-asc':
                result.sort((a, b) => stripRichTags(a.itemName).localeCompare(stripRichTags(b.itemName)));
                break;
            case 'name-desc':
                result.sort((a, b) => stripRichTags(b.itemName).localeCompare(stripRichTags(a.itemName)));
                break;
            case 'season-asc':
                result.sort((a, b) => a.seasonDebut - b.seasonDebut);
                break;
            case 'season-desc':
                result.sort((a, b) => b.seasonDebut - a.seasonDebut);
                break;
        }

        renderItems(result);
    }

    // --- CONTROL UNIVERSAL DE COMBOBOXES ---
    const allComboboxes = document.querySelectorAll('.combobox-container');

    allComboboxes.forEach(combobox => {
        const toggleBtn = combobox.querySelector('.combo-arrow-btn');
        const dropdown = combobox.querySelector('.combobox-dropdown');
        const selectedText = combobox.querySelector('.txt-field-label');
        const options = combobox.querySelectorAll('.combobox-option');

        if (!toggleBtn || !dropdown) return;

        toggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();

            allComboboxes.forEach(other => {
                if (other !== combobox) {
                    other.querySelector('.combobox-dropdown')?.classList.add('hidden');
                    other.querySelector('.combo-arrow-btn')?.classList.remove('open');
                }
            });

            dropdown.classList.toggle('hidden');
            toggleBtn.classList.toggle('open');
        });

        options.forEach(option => {
            option.addEventListener('click', () => {
                if (selectedText) selectedText.textContent = option.textContent;
                dropdown.classList.add('hidden');
                toggleBtn.classList.remove('open');

                // Detecta si la opción clickeada pertenece a Orden o a Filtro
                const sortType = option.getAttribute('data-sort');
                const filterType = option.getAttribute('data-filter');

                if (sortType) {
                    currentSort = sortType;
                }
                if (filterType) {
                    currentFilter = filterType;
                }

                updateItemsView();
            });
        });
    });

    document.addEventListener('click', () => {
        allComboboxes.forEach(combobox => {
            combobox.querySelector('.combobox-dropdown')?.classList.add('hidden');
            combobox.querySelector('.combo-arrow-btn')?.classList.remove('open');
        });
    });

    // Carga inicial
    updateItemsView();
});