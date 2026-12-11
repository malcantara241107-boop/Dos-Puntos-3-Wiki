document.addEventListener('DOMContentLoaded', () => {
    const sfxHover = new Audio('../Media/Audio/sfx.hover.mp3');
    const sfxClick = new Audio('../Media/Audio/sfx.click.mp3');
    const sfxLocked = new Audio('../Media/Audio/sfx.locked.mp3');
    sfxHover.volume = 0.5; // 50% de volumen
    sfxClick.volume = 0.5; // 50% de volumen
    sfxLocked.volume = 0.5; // 50% de volumen

    const characters = [
        {
            index: 0,
            characterName: "Rob",
            "img-profile": "../Media/Img/img.default.png",
            seasonDebut: 1,
            creator: "TheBlueHatUser",
            "hmtl-href": "Personajes/character-rob.html",
            status: 2
        },
        {
            index: 1,
            characterName: "K.M.",
            "img-profile": "../Media/Img/img.default.png", // Real: ../Media/Img/characters/k.m./img.km.png
            seasonDebut: 1,
            creator: "TheBlueHatUser",
            "hmtl-href": "Personajes/character-km.html",
            status: 3
        },
        {
            index: 2,
            characterName: "Elfilin",
            "img-profile": "../Media/Img/img.default.png",
            seasonDebut: 1,
            creator: "TheBlueHatUser",
            "hmtl-href": "Personajes/character-elfilin.html",
            status: 3
        },
        {
            index: 3,
            characterName: "Gabriel",
            "img-profile": "",
            seasonDebut: 1,
            creator: "AnonimoFan",
            "hmtl-href": "Personajes/character-gabriel.html",
            status: 2
        },
        {
            index: 4,
            characterName: "Nemesis",
            "img-profile": "",
            seasonDebut: 1,
            creator: "MrRedMan",
            "hmtl-href": "Personajes/character-nemesis.html",
            status: 2
        },
        {
            index: 5,
            characterName: "Zapper",
            "img-profile": "",
            seasonDebut: 1,
            creator: "TheBlueHatUser",
            "hmtl-href": "Personajes/character-herrah.html",
            status: 2
        },
        {
            index: 6,
            characterName: "Rocky",
            "img-profile": "",
            seasonDebut: 1,
            creator: "TheBlueHatUser",
            "hmtl-href": "Personajes/character-herrah.html",
            status: 2
        },
        {
            index: 7,
            characterName: "???",
            "img-profile": "",
            seasonDebut: 1,
            creator: "TheBlueHatUser",
            "hmtl-href": "Personajes/character-unknown.html",
            status: 2
        },
        {
            index: 8,
            characterName: "???",
            "img-profile": "",
            seasonDebut: 1,
            creator: "TheBlueHatUser",
            "hmtl-href": "Personajes/character-unknown.html",
            status: 2
        },
        {
            index: 9,
            characterName: "Piercelem",
            "img-profile": "",
            seasonDebut: 1,
            creator: "TheBlueHatUser",
            "hmtl-href": "Personajes/character-piercelem.html",
            status: 2
        },
        {
            index: 10,
            characterName: "Herrah",
            "img-profile": "",
            seasonDebut: 2,
            creator: "Rama2D",
            "hmtl-href": "Personajes/character-herrah.html",
            status: 2
        },
        {
            index: 11,
            characterName: "Delta",
            "img-profile": "",
            seasonDebut: 2,
            creator: "TheBlueHatUser",
            "hmtl-href": "Personajes/character-delta.html",
            status: 2
        },
        {
            index: 12,
            characterName: "Pale",
            "img-profile": "",
            seasonDebut: 2,
            creator: "TheBlueHatUser",
            "hmtl-href": "Personajes/character-pale.html",
            status: 2
        },
        {
            index: 13,
            characterName: "Hope",
            "img-profile": "",
            seasonDebut: 2,
            creator: "Rama2D",
            "hmtl-href": "Personajes/character-hope.html",
            status: 2
        },
        {
            index: 14,
            characterName: "Pride",
            "img-profile": "",
            seasonDebut: 2,
            creator: "AnonimoFan",
            "hmtl-href": "Personajes/character-pride.html",
            status: 2
        },
        {
            index: 15,
            characterName: "Kelsi",
            "img-profile": "../Media/Img/characters/kelsi/img.kelsi.png",
            seasonDebut: 3,
            creator: "Rama2D",
            "hmtl-href": "Personajes/character-kelsi.html",
            status: 2
        },
        {
            index: 16,
            characterName: "Katherine",
            "img-profile": "../Media/Img/characters/terminales/img.katherine.png",
            seasonDebut: 3,
            creator: "Rama2D",
            "hmtl-href": "Personajes/character-katherine.html",
            status: 2
        },
        {
            index: 17,
            characterName: "Terminales",
            "img-profile": "../Media/Img/characters/terminales/img.terminal.png",
            seasonDebut: 3,
            creator: "AnonimoFan",
            "hmtl-href": "Personajes/character-terminales.html",
            status: 1
        },
        {
            index: 18,
            characterName: "Machine of Allies",
            "img-profile": "../Media/Img/characters/terminales/img.moa.png",
            seasonDebut: 3,
            creator: "AnonimoFan",
            "hmtl-href": "Personajes/character-moa.html",
            status: 2
        },
        {
            index: 19,
            characterName: "Mashine Der Arsche",
            "img-profile": "../Media/Img/characters/terminales/img.mda.png",
            seasonDebut: 3,
            creator: "AnonimoFan",
            "hmtl-href": "Personajes/character-mda.html",
            status: 2
        },
        {
            index: 20,
            characterName: "Spark",
            "img-profile": "",
            seasonDebut: 3,
            creator: "TheBlueHatUser",
            "hmtl-href": "Personajes/character-unknown.html",
            status: 2
        },
        {
            index: 21,
            characterName: "NaVi",
            "img-profile": "../Media/Img/characters/terminales/img.navi.png",
            seasonDebut: 3,
            creator: "Rama2D",
            "hmtl-href": "Personajes/character-navi.html",
            status: 2
        },
        {
            index: 22,
            characterName: "008",
            "img-profile": "../Media/Img/characters/terminales/img.008.png",
            seasonDebut: 3,
            creator: "AnonimoFan",
            "hmtl-href": "Personajes/character-008.html",
            status: 2
        },
        {
            index: 23,
            characterName: "Blaze",
            "img-profile": "",
            seasonDebut: 3,
            creator: "TheBlueHatUser",
            "hmtl-href": "Personajes/character-unknown.html",
            status: 2
        },
        {
            index: 24,
            characterName: "Blitzguard",
            "img-profile": "",
            seasonDebut: 3,
            creator: "TheBlueHatUser",
            "hmtl-href": "Personajes/character-unknown.html",
            status: 3
        },
        {
            index: 25,
            characterName: "???",
            "img-profile": "",
            seasonDebut: 3,
            creator: "TheBlueHatUser",
            "hmtl-href": "Personajes/character-unknown.html",
            status: 3
        },
        {
            index: 26,
            characterName: "Nilismo",
            "img-profile": "../Media/Img/characters/terminales/img.nilismo.png",
            seasonDebut: 3,
            creator: "AnonimoFan",
            "hmtl-href": "Personajes/character-nilismo.html",
            status: 2
        },
        {
            index: 27,
            characterName: "Amor",
            "img-profile": "../Media/Img/characters/terminales/img.amor.png",
            seasonDebut: 3,
            creator: "AnonimoFan",
            "hmtl-href": "Personajes/character-amor.html",
            status: 2
        },
        {
            index: 28,
            characterName: "???",
            "img-profile": "",
            seasonDebut: 3,
            creator: "TheBlueHatUser",
            "hmtl-href": "Personajes/character-unknown.html",
            status: 3
        },
        {
            index: 404,
            characterName: "Robel",
            "img-profile": "",
            seasonDebut: 4,
            creator: "TheBlueHatUser",
            "hmtl-href": "",
            status: 0
        },
        {
            index: 999,
            characterName: "Draft",
            "img-profile": "",
            seasonDebut: 1,
            creator: "TheBlueHatUser",
            "hmtl-href": "Personajes/character-draft.html",
            status: 0
        }
    ];

    const charactersGrid = document.getElementById('charactersGrid');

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
    function renderCharacters(data) {
        if (!charactersGrid) return;
        charactersGrid.innerHTML = '';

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

            const plainName = stripRichTags(char.characterName);
            const formattedName = formatRichText(char.characterName);

            card.innerHTML = `
                <img src="${imgSrc}" alt="${plainName}" class="card-img" onerror="this.src='../Media/Img/img.default.png'">
                <div class="card-footer">
                    <span class="card-name txtRule-3dot">${formattedName}</span>
                </div>
            `;

            charactersGrid.appendChild(card);
        });
    }

    // --- APLICAR ORDENAMIENTO Y FILTRADO CONJUNTAMENTE ---
    function updateCharactersView() {
        let result = [...characters];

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
                result.sort((a, b) => stripRichTags(a.characterName).localeCompare(stripRichTags(b.characterName)));
                break;
            case 'name-desc':
                result.sort((a, b) => stripRichTags(b.characterName).localeCompare(stripRichTags(a.characterName)));
                break;
            case 'season-asc':
                result.sort((a, b) => a.seasonDebut - b.seasonDebut);
                break;
            case 'season-desc':
                result.sort((a, b) => b.seasonDebut - a.seasonDebut);
                break;
        }

        renderCharacters(result);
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

                updateCharactersView();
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
    updateCharactersView();
});