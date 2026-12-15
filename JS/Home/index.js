/* ==========================================================================
   1. RENDERIZADO DINÁMICO DE PASES ACTIVOS EN INDEX (index.js)
   ========================================================================== */
function buildPassCardHTML(pass, stats) {
    const percent = Math.min(100, Math.round((stats.current / stats.required) * 100));
    const xpText = stats.isMax
        ? `XP: MÁX (${stats.current}/${stats.required})`
        : `XP: ${stats.current}/${stats.required}`;

    return `
        <a href="${pass.pageUrl}" class="pass-promo-card btnVFX-outlineLight btnSFX-click" data-pass-card="${pass.id}">
            <img src="Media/Img/${pass.banner}" alt="${pass.title}" class="pass-promo-bg">
            <div class="pass-promo-gradient"></div>

            <div class="pass-promo-content">
                <div class="pass-promo-top">
                    <span class="pass-promo-status" id="timer-label-${pass.id}">Evento Activo por</span>
                    <div class="pass-promo-timer">
                        <span id="timer-val-${pass.id}">--d --h</span>
                        <img src="Media/Img/icon.clock-white.png" alt="Reloj" class="pass-promo-clock" onerror="this.style.display='none'">
                    </div>
                </div>

                <div class="pass-promo-middle">
                    <img src="Media/Img/${pass.icon}" alt="Icono Pase" class="pass-promo-icon">
                    <div class="pass-promo-titles">
                        <h3 class="pass-promo-title txtRule-3dot">${pass.title}</h3>
                        <span class="pass-promo-phase">${pass.subtitle}</span>
                        <span class="pass-promo-xp">${xpText}</span>
                    </div>
                    <span class="pass-promo-lvl">NVL ${stats.level}</span>
                </div>

                <div class="pass-promo-bar-track">
                    <div class="pass-promo-bar-fill" style="width: ${percent}%;"></div>
                </div>
            </div>
        </a>
    `;
}

function updateSinglePassTimer(pass, now) {
    const labelEl = document.getElementById(`timer-label-${pass.id}`);
    const valEl = document.getElementById(`timer-val-${pass.id}`);
    const target = new Date(pass.endDateISO);
    const diffMs = target - now;

    if (isNaN(target.getTime()) || diffMs <= 0) {
        if (labelEl) labelEl.textContent = 'Termina:';
        if (valEl) valEl.textContent = pass.fallbackEndDate || '27/12/2026';
        return;
    }

    const totalHours = Math.floor(diffMs / (1000 * 60 * 60));
    const days = Math.floor(totalHours / 24);
    const hours = totalHours % 24;
    if (valEl) valEl.textContent = `${days}d ${hours}h`;
}

function initActivePassesSection() {
    const specialBlock = document.getElementById('specialSectionBlock');
    const container = document.getElementById('specialPassesContainer');
    if (!specialBlock || !container || !window.WIKI_SECRET_PASSES || !window.WikiCore) return;

    const activePasses = window.WIKI_SECRET_PASSES.filter(pass => pass.showInIndex === true);
    if (activePasses.length === 0) {
        specialBlock.style.display = 'none';
        return;
    }

    const { SecretPass } = window.WikiCore;
    container.innerHTML = activePasses
        .map(pass => buildPassCardHTML(pass, SecretPass.getLevelStats(pass.id)))
        .join('');

    const refreshTimers = () => {
        const now = new Date();
        activePasses.forEach(pass => updateSinglePassTimer(pass, now));
    };

    refreshTimers();
    setInterval(refreshTimers, 60000);
}

/* ==========================================================================
   2. RENDERIZADO DINÁMICO DEL CHANGELOG (index.js)
   ========================================================================== */
const CHANGELOG_TAG_MAP = {
    fix:    { label: '[fix]',   color: 'var(--color-text-lightRed)' },
    add:    { label: '[+]',     color: 'var(--color-text-lightGreen)' },
    change: { label: '[<->]', color: 'var(--color-text-lightOrange)' }
};

function renderChangeBadges(tags = []) {
    return tags
        .map(tag => {
            const cfg = CHANGELOG_TAG_MAP[tag];
            return cfg ? `<span style="color: ${cfg.color};">${cfg.label} </span>` : '';
        })
        .join('');
}

function buildChangeListItemHTML(change) {
    if (typeof change === 'string') {
        return `<li>${change}</li>`;
    }

    const badgesHTML = renderChangeBadges(change.tags);
    const subListHTML = Array.isArray(change.subItems) && change.subItems.length > 0
        ? `<ol>${change.subItems.map(sub => `<li>${sub}</li>`).join('')}</ol>`
        : '';

    return `<li>${badgesHTML}${change.text || ''}${subListHTML}</li>`;
}

function buildChangelogEntryHTML(entry) {
    const titleStyle = entry.titleColor ? ` style="color: ${entry.titleColor};"` : '';
    const dateHTML = entry.date ? `<time class="changelog-item-date">${entry.date}</time>` : '';

    let bodyHTML = '';
    if (Array.isArray(entry.changes) && entry.changes.length > 0) {
        const items = entry.changes.map(buildChangeListItemHTML).join('');
        bodyHTML = `<ul class="changelog-item-list">${items}</ul>`;
    } else if (entry.summary) {
        bodyHTML = `<p class="text">${entry.summary}</p>`;
    }

    return `
        <div class="changelog-item">
            <h5 class="changelog-item-title"${titleStyle}>${entry.title || 'Actualización'}</h5>
            ${dateHTML}
            ${bodyHTML}
        </div>
    `;
}

function renderEmptyChangelogHTML() {
    return `
        <div class="empty-changelog">
            <img src="Media/Img/img.not_found.png" alt="Sin cambios" class="empty-changelog-img">
            <p class="text" style="min-width: auto; cursor: default;">
                <span class="text">Sin cambios recientes!</span>
            </p>
        </div>
    `;
}

function initChangelogSection() {
    const container = document.getElementById('changelogContainer');
    const data = window.WIKI_CHANGELOG_DATA;
    if (!container || !data) return;

    const header = data.header || {};
    const entries = Array.isArray(data.entries) ? data.entries : [];

    const boxContentHTML = entries.length > 0
        ? entries.map(buildChangelogEntryHTML).join('')
        : renderEmptyChangelogHTML();

    container.innerHTML = `
        <article class="changelog-card">
            <div class="update-header">
                <div class="update-icon-wrapper">
                    <img src="${header.icon || 'Media/Img/icon.setting.png'}" alt="Update Logo" class="update-icon">
                </div>
                <div class="update-meta">
                    <h3 class="update-title txtRule-3dot">${header.title || 'Actualización'}</h3>
                    <span class="update-version txtRule-3dot">${header.version || ''}</span>
                </div>
            </div>

            <div class="changelog-body">
                <h4 class="changelog-subtitle txtRule-3dot">CHANGELOG</h4>
                <div class="changelog-box" id="changelogBox">
                    ${boxContentHTML}
                </div>
            </div>
        </article>
    `;
}

/* ==========================================================================
   3. INICIALIZACIÓN DE VISTA
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    initActivePassesSection();
    initChangelogSection();
});