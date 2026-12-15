/* ==========================================================================
   NÚCLEO GLOBAL DE :3 WIKI (script.js)
   --------------------------------------------------------------------------
   1. GLOBAL (Versión y Rutas Dinámicas)
   2. PASS STATS (Progreso Multi-Pase en localStorage)
   3. UI SETTINGS (Tema Legacy / Nueva y Desbloqueos)
   4. NAVEGACIÓN GLOBAL (Header + Menú Lateral Desplegable)
   ========================================================================== */

// ==========================================================================
// 1. GLOBAL
// ==========================================================================
const GLOBAL_CONFIG = {
    version: {
        major: 0,
        minor: 5,
        patch: 0 // Si es > 0 se muestra como v0.5.1
    },
    storageKeys: {
        passesProgress: 'wiki_passes_progress',
        unlockedNewUI: 'wiki_unlocked_new_ui',
        uiStyle: 'wiki_ui_style'
    }
};

function getWikiBasePath() {
    const pathname = decodeURIComponent(window.location.pathname);
    const markerIndex = pathname.toLowerCase().indexOf('/paginas/');

    if (markerIndex === -1) return './';

    // Obtiene todo lo que está después de "/Paginas/", ej: "Temporadas/Temporada 3/episode3-1.script.html"
    const subPath = pathname.slice(markerIndex + '/paginas/'.length);
    const folderDepth = subPath.split('/').length - 1; // 0 en Paginas/x.html, 2 en Paginas/Temporadas/Temporada 3/x.html

    return '../'.repeat(folderDepth + 1);
}

function getFormattedVersion() {
    const { major, minor, patch } = GLOBAL_CONFIG.version;
    return patch > 0 ? `v${major}.${minor}.${patch}` : `v${major}.${minor}`;
}

function updateHeaderVersion() {
    const versionText = getFormattedVersion();
    document.querySelectorAll('.header-version').forEach(el => {
        el.textContent = versionText;
    });
}

// ==========================================================================
// 2. PASS STATS (ALMACENAMIENTO MULTI-PASE EN LOCALSTORAGE)
// ==========================================================================
const SecretPass = {
    _getAllStorage() {
        try {
            return JSON.parse(localStorage.getItem(GLOBAL_CONFIG.storageKeys.passesProgress)) || {};
        } catch {
            return {};
        }
    },

    _saveAllStorage(data) {
        localStorage.setItem(GLOBAL_CONFIG.storageKeys.passesProgress, JSON.stringify(data));
    },

    getPassData(passId) {
        return window.getSecretPassById ? window.getSecretPassById(passId) : null;
    },

    getPassProgressRecord(passId) {
        const all = this._getAllStorage();
        return all[passId] || { xp: 0, redeemedCodes: [] };
    },

    getXP(passId = 'seasonpass1') {
        return Number(this.getPassProgressRecord(passId).xp) || 0;
    },

    getRedeemedCodes(passId = 'seasonpass1') {
        if (!passId) {
            const all = this._getAllStorage();
            return Object.values(all).flatMap(entry => entry.redeemedCodes || []);
        }
        return this.getPassProgressRecord(passId).redeemedCodes || [];
    },

    hasRedeemed(code, passId = null) {
        const normalized = String(code).toUpperCase().trim();
        return this.getRedeemedCodes(passId).includes(normalized);
    },

    getLevelStats(passId = 'seasonpass1') {
        const passDef = this.getPassData(passId);
        const xp = this.getXP(passId);

        if (!passDef || !Array.isArray(passDef.nodes) || passDef.nodes.length === 0) {
            return { level: 1, current: xp, required: 1, isMax: false, unlockedLevels: [] };
        }

        let remaining = xp;
        const unlockedLevels = [];

        for (const node of passDef.nodes) {
            const req = Number(node.xpRequired) || 1;
            if (remaining < req) {
                return { level: node.level, current: remaining, required: req, isMax: false, unlockedLevels };
            }
            unlockedLevels.push(node);
            remaining -= req;
        }

        const lastNode = passDef.nodes[passDef.nodes.length - 1];
        const lastReq = Number(lastNode.xpRequired) || 1;
        return { level: lastNode.level, current: lastReq, required: lastReq, isMax: true, unlockedLevels };
    },

    _missionMatchesCode(mission, normalizedCode) {
        if (mission.status === 'Inactivo' || !mission.secretCode) return false;
        const codes = Array.isArray(mission.secretCode) ? mission.secretCode : [mission.secretCode];
        return codes.some(c => c.toUpperCase().trim() === normalizedCode);
    },

    _findMissionByCode(normalizedCode) {
        const passes = window.WIKI_SECRET_PASSES || [];
        for (const passDef of passes) {
            const matchedNode = passDef.nodes.find(node =>
                node.missions.some(m => this._missionMatchesCode(m, normalizedCode))
            );
            if (matchedNode) {
                const mission = matchedNode.missions.find(m => this._missionMatchesCode(m, normalizedCode));
                return { passDef, mission };
            }
        }
        return null;
    },

    _checkAndApplyRewardUnlocks(passId) {
        const stats = this.getLevelStats(passId);
        const unlocksNewUI = stats.unlockedLevels.some(n => n.reward?.unlocks === 'new_ui');
        if (unlocksNewUI && !UISettings.isNewUIUnlocked()) {
            UISettings.unlockNewUI();
            return true;
        }
        return false;
    },

    redeemSecretCode(code) {
        const normalized = String(code).toUpperCase().trim();
        if (!normalized) return { matched: false, added: false };

        const match = this._findMissionByCode(normalized);
        if (!match) return { matched: false, added: false };

        const { passDef, mission } = match;
        const all = this._getAllStorage();
        const record = all[passDef.id] || { xp: 0, redeemedCodes: [] };

        if (record.redeemedCodes.includes(normalized)) {
            return { matched: true, added: false, passId: passDef.id };
        }

        const prevLevel = this.getLevelStats(passDef.id).level;
        const xpGained = Number(mission['xp-reward']) || 1;

        record.xp += xpGained;
        record.redeemedCodes.push(normalized);
        all[passDef.id] = record;
        this._saveAllStorage(all);

        const newLevel = this.getLevelStats(passDef.id).level;
        const unlockedUI = this._checkAndApplyRewardUnlocks(passDef.id);

        return {
            matched: true,
            added: true,
            passId: passDef.id,
            passTitle: passDef.title,
            xpGained,
            leveledUp: newLevel > prevLevel,
            unlockedUI
        };
    }
};

// ==========================================================================
// 3. UI SETTINGS (INTERFAZ LEGACY / NUEVA)
// ==========================================================================
const UISettings = {
    isNewUIUnlocked() {
        return localStorage.getItem(GLOBAL_CONFIG.storageKeys.unlockedNewUI) === 'true';
    },

    unlockNewUI() {
        localStorage.setItem(GLOBAL_CONFIG.storageKeys.unlockedNewUI, 'true');
    },

    getCurrentStyle() {
        const saved = localStorage.getItem(GLOBAL_CONFIG.storageKeys.uiStyle);
        return (saved === 'new' && this.isNewUIUnlocked()) ? 'new' : 'legacy';
    },

    setStyle(style) {
        if (style === 'new' && !this.isNewUIUnlocked()) return false;
        const target = style === 'new' ? 'new' : 'legacy';
        localStorage.setItem(GLOBAL_CONFIG.storageKeys.uiStyle, target);
        this.applyStyle(target);
        return true;
    },

    applyStyle(style = this.getCurrentStyle()) {
        document.documentElement.setAttribute('data-ui', style);
    }
};

UISettings.applyStyle();

// ==========================================================================
// 4. NAVEGACIÓN GLOBAL (HEADER + MENÚ LATERAL DESPLEGABLE)
// ==========================================================================
const NAV_MENU_DATA = {
    sections: [
        { label: 'Inicio',      path: 'index.html',              icon: 'icon.home.png',      match: 'index.html' },
        { label: 'Temporadas',  path: 'Paginas/seasons.html',    icon: 'icon.season.png',    match: 'seasons.html' },
        { label: 'Personajes',  path: 'Paginas/characters.html', icon: 'icon.character.png', match: 'characters.html' },
        { label: 'Ubicaciones', path: 'Paginas/locations.html',  icon: 'icon.location.png',  match: 'locations.html' },
        { label: 'Articulos',   path: 'Paginas/items.html',      icon: 'icon.item.png',      match: 'items.html' },
        { label: 'Galeria',     path: 'Paginas/gallery.html',    icon: 'icon.gallery.png',   match: 'gallery.html' }
    ],
    misc: [
        { label: 'Configuración', path: 'Paginas/settings.html', icon: 'icon.setting.png', match: 'settings.html' }
    ]
};

function ensureMenuToggleButton(header) {
    const existing = header.querySelector('.menu-toggle-btn');
    if (existing) return existing;

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'menu-toggle-btn btnSFX-click';
    toggleBtn.setAttribute('aria-label', 'Abrir menú de navegación');
    toggleBtn.innerHTML = '<span></span><span></span><span></span>';
    header.insertBefore(toggleBtn, header.firstChild);
    return toggleBtn;
}

function buildDrawerLinksHTML(items, basePath, currentFile) {
    return items.map(item => {
        const isActive = currentFile.toLowerCase() === item.match.toLowerCase();
        return `
            <a href="${basePath}${item.path}" class="drawer-link btn-transparent btnVFX-1 btnSFX-click ${isActive ? 'active' : ''}">
                <div class="btnRule-icon-wrapper">
                    <img src="${basePath}Media/Img/${item.icon}" alt="${item.label}" class="btnElement-iconXL">
                </div>
                <span class="btnElement-label txtRule-3dot">${item.label}</span>
            </a>
        `;
    }).join('');
}

function createSideDrawerElements(basePath, currentFile) {
    const overlay = document.createElement('div');
    overlay.className = 'drawer-overlay';

    const drawer = document.createElement('aside');
    drawer.className = 'side-drawer';
    drawer.setAttribute('aria-hidden', 'true');
    drawer.innerHTML = `
        <div class="drawer-group">
            <span class="drawer-group-title">Secciones</span>
            <nav class="drawer-nav">${buildDrawerLinksHTML(NAV_MENU_DATA.sections, basePath, currentFile)}</nav>
        </div>
        <div class="drawer-group">
            <span class="drawer-group-title">Misceláneo</span>
            <nav class="drawer-nav">${buildDrawerLinksHTML(NAV_MENU_DATA.misc, basePath, currentFile)}</nav>
        </div>
    `;

    document.body.appendChild(overlay);
    document.body.appendChild(drawer);
    return { overlay, drawer };
}

function bindDrawerEvents(toggleBtn, drawer, overlay) {
    const setDrawerOpen = (isOpen) => {
        drawer.classList.toggle('open', isOpen);
        overlay.classList.toggle('open', isOpen);
        toggleBtn.classList.toggle('open', isOpen);
        drawer.setAttribute('aria-hidden', String(!isOpen));
    };

    toggleBtn.addEventListener('click', () => setDrawerOpen(!drawer.classList.contains('open')));
    overlay.addEventListener('click', () => setDrawerOpen(false));
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('open')) setDrawerOpen(false);
    });
}

function ensureHeaderBrandContent(header) {
    if (header.querySelector('.header-content')) return;

    const content = document.createElement('div');
    content.className = 'header-content';
    content.innerHTML = `
        <span class="header-title txtRule-3dot">:3 WIKI</span>
        <span class="header-version">${getFormattedVersion()}</span>
    `;
    header.appendChild(content);
}

function initGlobalNavigation() {
    const header = document.querySelector('.main-header');
    if (!header) return;

    // Eliminar cualquier <nav class="header-nav"> antiguo si quedara alguno
    header.querySelector('.header-nav')?.remove();

    // Asegurar marca/versión y botón hamburguesa
    ensureHeaderBrandContent(header);
    const toggleBtn = ensureMenuToggleButton(header);

    const basePath = getWikiBasePath();
    const currentFile = window.location.pathname.split('/').pop() || 'index.html';
    const { overlay, drawer } = createSideDrawerElements(basePath, currentFile);
    bindDrawerEvents(toggleBtn, drawer, overlay);
}

window.WikiCore = {
    GLOBAL_CONFIG,
    SecretPass,
    UISettings,
    getWikiBasePath
};

// ==========================================================================
// 5. COMPONENTES INTERACTIVOS GLOBALES (SWITCHES Y ACORDEONES)
// ==========================================================================
function initGlobalUIComponents() {
    // 1. Botones tipo Switch (.btnType-switch) por delegación
    document.addEventListener('click', (e) => {
        const switchBtn = e.target.closest('.btnType-switch');
        if (!switchBtn || !switchBtn.parentElement) return;

        switchBtn.parentElement
            .querySelectorAll('.btnType-switch')
            .forEach(btn => btn.classList.remove('active'));

        switchBtn.classList.add('active');
    });

    // 2. Acordeones de documentación (.doc-accordion-toggle) por delegación
    document.addEventListener('click', (e) => {
        const toggleBtn = e.target.closest('.doc-accordion-toggle');
        if (!toggleBtn) return;

        const group = toggleBtn.closest('.doc-accordion-group');
        const content = group?.querySelector('.doc-accordion-content');
        if (!content) return;

        content.classList.toggle('hidden');
        toggleBtn.classList.toggle('open');
    });
}

// ==========================================================================
// INICIALIZACIÓN AL CARGAR EL DOM
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    updateHeaderVersion();
    initGlobalNavigation();
    initGlobalUIComponents();
});