document.addEventListener('DOMContentLoaded', () => {
    const sfxHover = new Audio('../Media/Audio/sfx.hover.mp3');
    const sfxClick = new Audio('../Media/Audio/sfx.click.mp3');
    const sfxLocked = new Audio('../Media/Audio/sfx.locked.mp3');
    sfxHover.volume = 0.5; // 50% de volumen
    sfxClick.volume = 0.5; // 50% de volumen
    sfxLocked.volume = 0.5; // 50% de volumen

    const locations = [
        // 0 = Oculto, 1 = Disponible, 2 = Deshabilitado, 3 = Bloqueado
        {
            index: 0,
            locationName: "Villa Frondosa",
            "img-profile": "../Media/Img/img.default.png",
            seasonDebut: 1,
            creator: "TheBlueHatUser",
            "hmtl-href": "Ubicaciones/location-leafyVillage.html",
            status: 2
        },
        {
            index: 1,
            locationName: "Spawn",
            "img-profile": "../Media/Img/img.default.png",
            seasonDebut: 1,
            creator: "None",
            "hmtl-href": "Ubicaciones/location-spawncore.html",
            status: 2
        },
        {
            index: 2,
            locationName: "Ladridos Finales",
            "img-profile": "../Media/Img/img.default.png",
            seasonDebut: 1,
            creator: "TheBlueHatUser",
            "hmtl-href": "Ubicaciones/location-finalBarks.html",
            status: 2
        },
        {
            index: 3,
            locationName: "Islas del End del Oeste",
            "img-profile": "../Media/Img/img.default.png",
            seasonDebut: 2,
            creator: "TheBlueHatUser",
            "hmtl-href": "Ubicaciones/location-gabriel.html",
            status: 2
        },
        {
            index: 4,
            locationName: "Glowstone",
            "img-profile": "../Media/Img/img.default.png",
            seasonDebut: 2,
            creator: "TheBlueHatUser",
            "hmtl-href": "Ubicaciones/location-ancientLushCaveTemple.html",
            status: 3
        },
        {
            index: 5,
            locationName: "Travelers Citadel",
            "img-profile": "../Media/Img/img.default.png",
            seasonDebut: 1,
            creator: "Rama2D",
            "hmtl-href": "Ubicaciones/location-travelersCitadel.html",
            status: 2
        },
        {
            index: 6,
            locationName: "Paradise Citadel",
            "img-profile": "../Media/Img/img.default.png",
            seasonDebut: 1,
            creator: "Rama2D",
            "hmtl-href": "Ubicaciones/location-paradiseCitadel.html",
            status: 2
        },
        {
            index: 7,
            locationName: "Imperial Citadel",
            "img-profile": "../Media/Img/img.default.png",
            seasonDebut: 1,
            creator: "MrRedMan",
            "hmtl-href": "Ubicaciones/location-imperialCitadel.html",
            status: 2
        },
        {
            index: 8,
            locationName: "I° Cielo",
            "img-profile": "../Media/Img/img.default.png",
            seasonDebut: 1,
            creator: "AnonimoFan",
            "hmtl-href": "Ubicaciones/location-heaven1.html",
            status: 2
        },
        {
            index: 9,
            locationName: "II° Cielo",
            "img-profile": "../Media/Img/img.default.png",
            seasonDebut: 2,
            creator: "AnonimoFan",
            "hmtl-href": "Ubicaciones/location-heaven2.html",
            status: 2
        },
        {
            index: 10,
            locationName: "III° Cielo",
            "img-profile": "../Media/Img/img.default.png",
            seasonDebut: 3,
            creator: "AnonimoFan",
            "hmtl-href": "Ubicaciones/location-heaven3.html",
            status: 2
        },
        {
            index: 11,
            locationName: "IV° Cielo",
            "img-profile": "../Media/Img/img.default.png",
            seasonDebut: 3,
            creator: "AnonimoFan",
            "hmtl-href": "Ubicaciones/location-heaven4.html",
            status: 2
        },
        {
            index: 101,
            locationName: "[color=var(--color-text-note)]Cueva Secreta[/color]",
            "img-profile": "../Media/Img/img.secret-cave.png",
            seasonDebut: 3,
            creator: "AnonimoFan",
            "hmtl-href": "Ubicaciones/secret-cave.html",
            status: 1
        },
        {
            index: 404,
            locationName: "Robel",
            "img-profile": "",
            seasonDebut: 4,
            creator: "TheBlueHatUser",
            "hmtl-href": "",
            status: 0
        }
    ];

    const locationsGrid = document.getElementById('locationsGrid');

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
    function renderLocations(data) {
        if (!locationsGrid) return;
        locationsGrid.innerHTML = '';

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

            const plainName = stripRichTags(char.locationName);
            const formattedName = formatRichText(char.locationName);

            card.innerHTML = `
                <img src="${imgSrc}" alt="${plainName}" class="card-img" onerror="this.src='../Media/Img/img.default.png'">
                <div class="card-footer">
                    <span class="card-name txtRule-3dot">${formattedName}</span>
                </div>
            `;

            locationsGrid.appendChild(card);
        });
    }

    // --- APLICAR ORDENAMIENTO Y FILTRADO CONJUNTAMENTE ---
    function updateLocationsView() {
        let result = [...locations];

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
                result.sort((a, b) => stripRichTags(a.locationName).localeCompare(stripRichTags(b.locationName)));
                break;
            case 'name-desc':
                result.sort((a, b) => stripRichTags(b.locationName).localeCompare(stripRichTags(a.locationName)));
                break;
            case 'season-asc':
                result.sort((a, b) => a.seasonDebut - b.seasonDebut);
                break;
            case 'season-desc':
                result.sort((a, b) => b.seasonDebut - a.seasonDebut);
                break;
        }

        renderLocations(result);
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

                updateLocationsView();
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
    updateLocationsView();
});