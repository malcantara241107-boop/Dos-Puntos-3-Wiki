/* ==========================================================================
   CONTROLADOR DE GALERÍA Y VISOR MODAL (gallery.js)
   Refactorizado para baja complejidad cognitiva y SRP
   ========================================================================== */

const GALLERY_PATHS = {
    uiIcons: '../Media/Img/',
    drawings: '../Media/Img/gallery/drawings/',
    fallback: '../Media/Img/img.default.png'
};

/* --------------------------------------------------------------------------
   1. UTILIDADES DE DATOS, FILTRADO Y ORDENAMIENTO
   -------------------------------------------------------------------------- */
const GalleryDataHelper = {
    resolveDrawingSrc(src) {
        return (src && String(src).trim() !== '')
            ? `${GALLERY_PATHS.drawings}${src.trim()}`
            : GALLERY_PATHS.fallback;
    },

    getEntryAuthors(entry) {
        if (entry.type === 'drawing') {
            return Array.isArray(entry.authors) ? entry.authors : [];
        }
        const set = new Set();
        (entry.items || []).forEach(item => {
            (item.authors || []).forEach(author => set.add(author));
        });
        return Array.from(set);
    },

    getAllUniqueAuthors(entries) {
        const authors = new Set();
        entries.forEach(entry => {
            this.getEntryAuthors(entry).forEach(a => authors.add(a));
        });
        return Array.from(authors).sort((a, b) => a.localeCompare(b));
    },

    getSortedFolderItems(folder) {
        const items = [...(folder.items || [])];
        return items.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    },

    compareEntries(a, b, sortMode) {
        if (sortMode === 'title-asc') return a.title.localeCompare(b.title);
        if (sortMode === 'title-desc') return b.title.localeCompare(a.title);

        const dateDiff = a.date.localeCompare(b.date);
        if (dateDiff !== 0) {
            return sortMode === 'date-desc' ? -dateDiff : dateDiff;
        }

        // Misma fecha: Folders primero, luego Dibujos
        if (a.type !== b.type) {
            return a.type === 'folder' ? -1 : 1;
        }

        return a.id.localeCompare(b.id, undefined, { numeric: true });
    }
};

/* --------------------------------------------------------------------------
   2. CONTROLADOR DE ZOOM Y ARRASTRE (PAN) EN EL LIENZO
   -------------------------------------------------------------------------- */
class CanvasZoomController {
    constructor(frameEl, imgEl, onZoomChange) {
        this.frame = frameEl;
        this.img = imgEl;
        this.onZoomChange = onZoomChange;

        this.scale = 1;
        this.minScale = 1;
        this.maxScale = 3;
        this.step = 0.5;
        this.posX = 0;
        this.posY = 0;

        this.isDragging = false;
        this.startX = 0;
        this.startY = 0;

        this.bindEvents();
    }

    reset() {
        this.scale = 1;
        this.posX = 0;
        this.posY = 0;
        this.isDragging = false;
        this.applyTransform();
    }

    setZoom(nextScale) {
        this.scale = Math.min(this.maxScale, Math.max(this.minScale, nextScale));
        if (this.scale === 1) {
            this.posX = 0;
            this.posY = 0;
        }
        this.applyTransform();
    }

    zoomIn() {
        this.setZoom(this.scale + this.step);
    }

    zoomOut() {
        this.setZoom(this.scale - this.step);
    }

    applyTransform() {
        this.img.style.transform = `translate(${this.posX}px, ${this.posY}px) scale(${this.scale})`;
        this.frame.classList.toggle('is-zoomed', this.scale > 1);
        this.frame.classList.toggle('is-dragging', this.isDragging);
        if (this.onZoomChange) {
            this.onZoomChange(Math.round(this.scale * 100));
        }
    }

    bindEvents() {
        this.frame.addEventListener('dblclick', () => {
            this.setZoom(this.scale > 1 ? 1 : 2);
        });

        this.frame.addEventListener('wheel', (e) => {
            e.preventDefault();
            this.setZoom(this.scale + (e.deltaY < 0 ? 0.25 : -0.25));
        }, { passive: false });

        this.frame.addEventListener('pointerdown', (e) => this.startDrag(e));
        window.addEventListener('pointermove', (e) => this.onDrag(e));
        window.addEventListener('pointerup', () => this.endDrag());
    }

    startDrag(e) {
        if (this.scale <= 1) return;
        this.isDragging = true;
        this.startX = e.clientX - this.posX;
        this.startY = e.clientY - this.posY;
        this.applyTransform();
    }

    onDrag(e) {
        if (!this.isDragging) return;
        this.posX = e.clientX - this.startX;
        this.posY = e.clientY - this.startY;
        this.applyTransform();
    }

    endDrag() {
        if (!this.isDragging) return;
        this.isDragging = false;
        this.applyTransform();
    }
}

/* --------------------------------------------------------------------------
   3. VISOR MODAL UNIFICADO (FOLDER Y DIBUJO INDIVIDUAL)
   -------------------------------------------------------------------------- */
class GalleryModalViewer {
    constructor() {
        this.cacheDOM();
        this.slides = [];
        this.currentIndex = 0;
        this.activeFolderTitle = null;

        this.zoomCtrl = new CanvasZoomController(
            this.dom.canvasFrame,
            this.dom.canvasImg,
            (percent) => this.updateZoomLabels(percent)
        );

        this.bindEvents();
    }

    cacheDOM() {
        this.dom = {
            overlay: document.getElementById('galleryModalOverlay'),
            closeBtn: document.getElementById('modalCloseBtn'),
            toolbarFolder: document.getElementById('toolbarFolderMode'),
            toolbarDrawing: document.getElementById('toolbarDrawingMode'),
            prevBtn: document.getElementById('modalPrevBtn'),
            nextBtn: document.getElementById('modalNextBtn'),
            slideCounter: document.getElementById('modalSlideCounter'),
            folderZoomText: document.getElementById('modalFolderZoomText'),
            drawingZoomText: document.getElementById('modalDrawingZoomText'),
            zoomInBtn: document.getElementById('modalZoomInBtn'),
            zoomOutBtn: document.getElementById('modalZoomOutBtn'),
            canvasFrame: document.getElementById('modalCanvasFrame'),
            canvasImg: document.getElementById('modalCanvasImg'),
            topLabel: document.getElementById('modalTopLabel'),
            dateLabel: document.getElementById('modalDateLabel'),
            artTitle: document.getElementById('modalArtTitle'),
            artAuthors: document.getElementById('modalArtAuthors'),
            artDescription: document.getElementById('modalArtDescription')
        };
    }

    openEntry(entry) {
        if (entry.type === 'folder') {
            this.activeFolderTitle = entry.title;
            this.slides = GalleryDataHelper.getSortedFolderItems(entry);
        } else {
            this.activeFolderTitle = null;
            this.slides = [entry];
        }

        if (this.slides.length === 0) return;

        this.currentIndex = 0;
        this.configureModeUI(entry.type === 'folder');
        this.renderSlide();

        this.dom.overlay.classList.remove('hidden');
        this.dom.overlay.setAttribute('aria-hidden', 'false');
    }

    close() {
        this.zoomCtrl.reset();
        this.dom.overlay.classList.add('hidden');
        this.dom.overlay.setAttribute('aria-hidden', 'true');
    }

    configureModeUI(isFolder) {
        this.dom.toolbarFolder.classList.toggle('hidden', !isFolder);
        this.dom.toolbarDrawing.classList.toggle('hidden', isFolder);

        if (isFolder) {
            this.dom.topLabel.innerHTML = `FOLDER: <span>${this.activeFolderTitle}</span>`;
        }
    }

    renderSlide() {
        const slide = this.slides[this.currentIndex];
        if (!slide) return;

        this.zoomCtrl.reset();

        const dateText = slide.displayDate || slide.date || '';
        const authorsList = (slide.authors || []).join(', ') || 'Desconocido';

        this.dom.canvasImg.onerror = () => { this.dom.canvasImg.src = GALLERY_PATHS.fallback; };
        this.dom.canvasImg.src = GalleryDataHelper.resolveDrawingSrc(slide.src);
        this.dom.canvasImg.alt = slide.title;

        this.dom.dateLabel.textContent = dateText;
        this.dom.artTitle.textContent = slide.title;
        this.dom.artAuthors.textContent = `Autores: ${authorsList}.`;
        this.dom.artDescription.textContent = slide.description || '';

        if (!this.activeFolderTitle) {
            this.dom.topLabel.textContent = slide.title;
            return;
        }

        this.dom.slideCounter.textContent = `${this.currentIndex + 1}/${this.slides.length}`;
        this.dom.prevBtn.disabled = this.currentIndex === 0;
        this.dom.nextBtn.disabled = this.currentIndex === this.slides.length - 1;
    }

    changeSlide(delta) {
        const nextIndex = this.currentIndex + delta;
        if (nextIndex < 0 || nextIndex >= this.slides.length) return;
        this.currentIndex = nextIndex;
        this.renderSlide();
    }

    updateZoomLabels(percent) {
        const label = `Zoom: ${percent}%`;
        this.dom.folderZoomText.textContent = label;
        this.dom.drawingZoomText.textContent = label;
    }

    bindEvents() {
        this.dom.closeBtn.addEventListener('click', () => this.close());
        this.dom.overlay.addEventListener('click', (e) => {
            if (e.target === this.dom.overlay) this.close();
        });

        this.dom.prevBtn.addEventListener('click', () => this.changeSlide(-1));
        this.dom.nextBtn.addEventListener('click', () => this.changeSlide(1));
        this.dom.zoomInBtn.addEventListener('click', () => this.zoomCtrl.zoomIn());
        this.dom.zoomOutBtn.addEventListener('click', () => this.zoomCtrl.zoomOut());

        document.addEventListener('keydown', (e) => this.handleKeydown(e));
    }

    handleKeydown(e) {
        if (this.dom.overlay.classList.contains('hidden')) return;
        if (e.key === 'Escape') this.close();
        if (e.key === 'ArrowLeft' && this.activeFolderTitle) this.changeSlide(-1);
        if (e.key === 'ArrowRight' && this.activeFolderTitle) this.changeSlide(1);
    }
}

/* --------------------------------------------------------------------------
   4. RENDERIZADO DE CUADRÍCULA Y COMBOBOXES DE GALERÍA
   -------------------------------------------------------------------------- */
function createFolderCardElement(folder, onOpen) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'card card-folder btnSFX-click';
    card.innerHTML = `
        <img src="${GALLERY_PATHS.uiIcons}icon.folder.png" alt="Folder" class="card-folder-icon" onerror="this.src='${GALLERY_PATHS.fallback}'">
        <span class="card-folder-name">${folder.title}</span>
    `;
    card.addEventListener('click', () => onOpen(folder));
    return card;
}

function createDrawingCardElement(drawing, onOpen) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'card btnVFX-outlineLight btnSFX-click';

    const imgSrc = GalleryDataHelper.resolveDrawingSrc(drawing.src);
    card.innerHTML = `
        <img src="${imgSrc}" alt="${drawing.title}" class="card-img" onerror="this.src='${GALLERY_PATHS.fallback}'">
        <div class="card-footer">
            <span class="card-name txtRule-3dot">${drawing.title}</span>
        </div>
    `;
    card.addEventListener('click', () => onOpen(drawing));
    return card;
}

function populateCreatorFilterOptions(entries) {
    const dropdown = document.getElementById('galleryCreatorOptions');
    if (!dropdown) return;

    const authors = GalleryDataHelper.getAllUniqueAuthors(entries);
    authors.forEach(author => {
        const opt = document.createElement('div');
        opt.className = 'combobox-option btnSFX-click';
        opt.dataset.filter = author;
        opt.textContent = author;
        dropdown.appendChild(opt);
    });
}

function initGalleryComboboxes(onChange) {
    const comboboxes = document.querySelectorAll('.combobox-container');

    comboboxes.forEach(box => {
        const toggleBtn = box.querySelector('.combo-arrow-btn');
        const dropdown = box.querySelector('.combobox-dropdown');
        const label = box.querySelector('.txt-field-label');
        if (!toggleBtn || !dropdown) return;

        toggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            comboboxes.forEach(other => {
                if (other !== box) {
                    other.querySelector('.combobox-dropdown')?.classList.add('hidden');
                    other.querySelector('.combo-arrow-btn')?.classList.remove('open');
                }
            });
            dropdown.classList.toggle('hidden');
            toggleBtn.classList.toggle('open');
        });

        dropdown.addEventListener('click', (e) => {
            const option = e.target.closest('.combobox-option');
            if (!option) return;

            if (label) label.textContent = option.textContent;
            dropdown.classList.add('hidden');
            toggleBtn.classList.remove('open');

            onChange({
                sort: option.dataset.sort || null,
                filter: option.dataset.filter || null
            });
        });
    });

    document.addEventListener('click', () => {
        comboboxes.forEach(box => {
            box.querySelector('.combobox-dropdown')?.classList.add('hidden');
            box.querySelector('.combo-arrow-btn')?.classList.remove('open');
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('galleryGrid');
    const entries = typeof GALLERY_DATA !== 'undefined' ? GALLERY_DATA : [];
    if (!grid) return;

    const modalViewer = new GalleryModalViewer();
    const state = { sort: 'date-asc', filter: 'all' };

    populateCreatorFilterOptions(entries);

    const renderGrid = () => {
        const filtered = state.filter === 'all'
            ? [...entries]
            : entries.filter(e => GalleryDataHelper.getEntryAuthors(e).includes(state.filter));

        filtered.sort((a, b) => GalleryDataHelper.compareEntries(a, b, state.sort));
        grid.innerHTML = '';

        filtered.forEach(entry => {
            const card = entry.type === 'folder'
                ? createFolderCardElement(entry, (item) => modalViewer.openEntry(item))
                : createDrawingCardElement(entry, (item) => modalViewer.openEntry(item));
            grid.appendChild(card);
        });
    };

    initGalleryComboboxes(({ sort, filter }) => {
        if (sort) state.sort = sort;
        if (filter) state.filter = filter;
        renderGrid();
    });

    renderGrid();
});