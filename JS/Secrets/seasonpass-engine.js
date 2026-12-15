/* ==========================================================================
   MOTOR REUTILIZABLE DE PASE DE SECRETOS (seasonpass-engine.js)
   Refactorizado para baja complejidad cognitiva y SRP
   ========================================================================== */

const NODE_STATE_CONFIG = {
    unlocked: {
        classes: 'state-unlocked btnSFX-click',
        badgeSrc: 'icon.checkmark(border).png',
        badgeAlt: 'Completado',
        badgeClass: 'pass-node-bottom-badge'
    },
    current: {
        classes: 'state-current btnSFX-click',
        badgeSrc: 'icon.indicator(white).png',
        badgeAlt: 'En progreso',
        badgeClass: 'pass-node-top-indicator'
    },
    locked: {
        classes: 'state-locked btnSFX-locked',
        badgeSrc: 'icon.lock.png',
        badgeAlt: 'Bloqueado',
        badgeClass: 'pass-node-bottom-badge'
    }
};

const MISSION_STATUS_MAP = {
    'Completo': 'complete',
    'Inactivo': 'inactive',
    'Incompleto': 'incomplete'
};

class SecretPassRenderer {
    constructor(config) {
        this.config = config;
        this.basePath = window.WikiCore ? window.WikiCore.getWikiBasePath() : '../';
        this.imgBase = `${this.basePath}Media/Img/`;
        this.selectedLevel = 1;
        this.nodeElements = new Map();
        this.levelStates = {};

        this.cacheDOMElements();
    }

    cacheDOMElements() {
        this.dom = {
            trackViewport: document.getElementById('passTrackViewport'),
            track: document.getElementById('passTrack'),
            detailLevel: document.getElementById('detailNodeLevel'),
            detailXP: document.getElementById('detailNodeXP'),
            missionsCount: document.getElementById('detailMissionsCount'),
            missionsList: document.getElementById('detailMissionsList'),
            rewardHeading: document.getElementById('detailRewardHeading'),
            rewardImg: document.getElementById('detailRewardImg'),
            rewardType: document.getElementById('detailRewardType'),
            rewardName: document.getElementById('detailRewardName')
        };
    }

    parseRichText(raw) {
        if (!raw) return '';
        return String(raw).replace(
            /\[color=([#a-zA-Z0-9(),.\s-]+)\](.*?)\[\/color\]/gi,
            (_, color, content) => `<span style="color: ${color.trim()};">${content}</span>`
        );
    }

    init() {
        this.applyHeaderMetadata();
        this.startCountdownTimer();

        const progress = this.computeProgress();
        this.levelStates = progress.levelStates;
        this.selectedLevel = progress.currentInProgressLevel;

        this.renderTrackSkeleton();
        this.setupLazyNodeObserver();
        this.selectNode(this.selectedLevel, false);
    }

    /* ----------------------------------------------------------------------
       1. CÁLCULO DE PROGRESO Y ESTADOS DE NIVEL
       ---------------------------------------------------------------------- */
    computeProgress() {
        const redeemedCodes = window.WikiCore
            ? window.WikiCore.SecretPass.getRedeemedCodes(this.config.id)
            : [];

        const totalXP = this.evaluateMissionsXP(redeemedCodes);
        return this.calculateLevelStates(totalXP);
    }

    evaluateMissionsXP(redeemedCodes) {
        let totalXP = 0;

        this.config.nodes.forEach((node) => {
            node.missions.forEach((mission) => {
                if (mission.status === 'Inactivo') return;

                const codes = Array.isArray(mission.secretCode)
                    ? mission.secretCode
                    : [mission.secretCode].filter(Boolean);

                const isCompleted = mission.status === 'Completo' ||
                    codes.some(code => redeemedCodes.includes(code.toUpperCase().trim()));

                mission.status = isCompleted ? 'Completo' : 'Incompleto';
                if (isCompleted) {
                    totalXP += Number(mission['xp-reward']) || 0;
                }
            });
        });

        return totalXP;
    }

    calculateLevelStates(totalXP) {
        let remainingXP = totalXP;
        let currentInProgressLevel = this.config.nodes.length;
        let foundCurrent = false;
        const levelStates = {};

        this.config.nodes.forEach((node) => {
            const req = Number(node.xpRequired) || 1;

            if (!foundCurrent && remainingXP >= req) {
                levelStates[node.level] = { state: 'unlocked', xpCurrent: req, xpRequired: req, fillPercent: 100 };
                remainingXP -= req;
                return;
            }

            if (!foundCurrent) {
                foundCurrent = true;
                currentInProgressLevel = node.level;
                const fillPercent = Math.min(100, Math.round((remainingXP / req) * 100));
                levelStates[node.level] = { state: 'current', xpCurrent: remainingXP, xpRequired: req, fillPercent };
                return;
            }

            levelStates[node.level] = { state: 'locked', xpCurrent: 0, xpRequired: req, fillPercent: 0 };
        });

        return { levelStates, currentInProgressLevel };
    }

    /* ----------------------------------------------------------------------
       2. METADATOS DEL BANNER Y TEMPORIZADOR
       ---------------------------------------------------------------------- */
    applyHeaderMetadata() {
        const titleEl = document.getElementById('passSeasonTitle');
        const subEl = document.getElementById('passSeasonSubtitle');
        const iconEl = document.getElementById('passSeasonIcon');
        const bgEl = document.querySelector('.pass-banner-bg');
        const gradEl = document.querySelector('.pass-banner-gradient');

        if (titleEl) titleEl.innerHTML = this.parseRichText(this.config.title);
        if (subEl) subEl.innerHTML = this.parseRichText(this.config.subtitle);
        if (iconEl && this.config.icon) iconEl.src = `${this.imgBase}${this.config.icon}`;
        if (bgEl && this.config.banner) bgEl.style.backgroundImage = `url('${this.imgBase}${this.config.banner}')`;
        if (gradEl && this.config.gradient) gradEl.style.background = this.config.gradient;
    }

    startCountdownTimer() {
        const labelEl = document.getElementById('passTimerLabel');
        const valueEl = document.getElementById('passCountdownText');
        if (!labelEl || !valueEl) return;

        const targetDate = new Date(this.config.endDateISO);

        const updateTimer = () => {
            const diffMs = targetDate - new Date();
            if (isNaN(targetDate.getTime()) || diffMs <= 0) {
                labelEl.textContent = 'Termina:';
                valueEl.textContent = this.config.fallbackEndDate || '27/12/2026';
                return false;
            }

            const totalHours = Math.floor(diffMs / (1000 * 60 * 60));
            labelEl.textContent = 'Evento Activo por:';
            valueEl.textContent = `${Math.floor(totalHours / 24)}d ${totalHours % 24}h`;
            return true;
        };

        if (updateTimer()) {
            setInterval(updateTimer, 60000);
        }
    }

    /* ----------------------------------------------------------------------
       3. CONSTRUCCIÓN DE NODOS Y LAZY LOADING
       ---------------------------------------------------------------------- */
    renderTrackSkeleton() {
        if (!this.dom.track) return;
        this.dom.track.innerHTML = '';
        this.dom.track.appendChild(this.createNodeZeroElement());

        this.config.nodes.forEach((node) => {
            const info = this.levelStates[node.level];
            this.dom.track.appendChild(this.createConnectorElement(info.fillPercent));

            const nodeBtn = this.createLevelNodeElement(node.level, info);
            this.dom.track.appendChild(nodeBtn);
            this.nodeElements.set(node.level, nodeBtn);
        });
    }

    createNodeZeroElement() {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'pass-node node-zero btnSFX-click';
        btn.title = 'Volver al Inicio';

        if (this.config.nodeZeroColor) {
            btn.style.setProperty('--node0-bg', this.config.nodeZeroColor);
        }

        btn.innerHTML = `<img src="${this.imgBase}icon.home.png" alt="Inicio" class="pass-node-home-icon">`;
        btn.addEventListener('click', () => {
            window.location.href = `${this.basePath}index.html`;
        });
        return btn;
    }

    createConnectorElement(fillPercent) {
        const connector = document.createElement('div');
        connector.className = 'pass-connector';
        connector.innerHTML = `<div class="pass-connector-fill" style="width: ${fillPercent}%;"></div>`;
        return connector;
    }

    createLevelNodeElement(level, info) {
        const stateVisuals = NODE_STATE_CONFIG[info.state] || NODE_STATE_CONFIG.locked;
        const btn = document.createElement('button');

        btn.type = 'button';
        btn.dataset.level = String(level);
        btn.dataset.hydrated = 'false';
        btn.className = `pass-node ${stateVisuals.classes}`;
        btn.textContent = level;

        btn.addEventListener('click', () => {
            if (info.state !== 'locked') {
                this.selectNode(level, true);
            }
        });

        return btn;
    }

    hydrateNodeBadge(nodeBtn) {
        if (!nodeBtn || nodeBtn.dataset.hydrated === 'true') return;
        nodeBtn.dataset.hydrated = 'true';

        const info = this.levelStates[Number(nodeBtn.dataset.level)];
        const stateVisuals = info && NODE_STATE_CONFIG[info.state];
        if (!stateVisuals) return;

        const badge = document.createElement('img');
        badge.src = `${this.imgBase}${stateVisuals.badgeSrc}`;
        badge.alt = stateVisuals.badgeAlt;
        badge.className = stateVisuals.badgeClass;
        nodeBtn.appendChild(badge);
    }

    setupLazyNodeObserver() {
        if (!('IntersectionObserver' in window) || !this.dom.trackViewport) {
            this.nodeElements.forEach(btn => this.hydrateNodeBadge(btn));
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                this.hydrateNodeBadge(entry.target);
                observer.unobserve(entry.target);
            });
        }, {
            root: this.dom.trackViewport,
            rootMargin: '80px'
        });

        this.nodeElements.forEach(btn => observer.observe(btn));
    }

    /* ----------------------------------------------------------------------
       4. PANEL DE DETALLES DEL NODO SELECCIONADO
       ---------------------------------------------------------------------- */
    selectNode(level, scrollIntoView = false) {
        const nodeData = this.config.nodes.find(n => n.level === level);
        const stateInfo = this.levelStates[level];
        if (!nodeData || !stateInfo || stateInfo.state === 'locked') return;

        this.selectedLevel = level;
        this.highlightSelectedNode(level, scrollIntoView);
        this.renderNodeMissions(nodeData, stateInfo);
        this.renderNodeReward(nodeData);
    }

    highlightSelectedNode(level, scrollIntoView) {
        this.nodeElements.forEach((btn, lvl) => {
            btn.classList.toggle('selected', lvl === level);
        });

        if (scrollIntoView) {
            this.nodeElements.get(level)?.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest',
                inline: 'center'
            });
        }
    }

    renderNodeMissions(nodeData, stateInfo) {
        this.dom.detailLevel.textContent = `NIVEL ${nodeData.level}`;
        this.dom.detailXP.textContent = `XP: ${stateInfo.xpCurrent}/${stateInfo.xpRequired}`;

        const activeMissions = nodeData.missions.filter(m => m.status !== 'Inactivo');
        const completedCount = activeMissions.filter(m => m.status === 'Completo').length;
        this.dom.missionsCount.textContent = `${completedCount}/${activeMissions.length}`;

        this.dom.missionsList.innerHTML = nodeData.missions
            .map(mission => this.buildMissionCardHTML(mission))
            .join('');
    }

    buildMissionCardHTML(mission) {
        const status = mission.status || 'Incompleto';
        const statusClass = MISSION_STATUS_MAP[status] || 'incomplete';

        return `
            <article class="mission-card status-${statusClass}">
                <div class="mission-card-top">
                    <h3 class="mission-title">${this.parseRichText(mission.name)}</h3>
                    <p class="mission-desc">${this.parseRichText(mission.description)}</p>
                </div>
                <div class="mission-card-footer">
                    <span class="mission-status-text">
                        Estado: <span class="mission-status-value ${statusClass}">${status}</span>
                    </span>
                    <span class="mission-xp-reward">+${mission['xp-reward']} XP</span>
                </div>
            </article>
        `;
    }

    renderNodeReward(nodeData) {
        const reward = nodeData.reward || {};
        this.dom.rewardHeading.textContent = `RECOMPENSA DEL NODO ${nodeData.level}`;
        this.dom.rewardType.innerHTML = this.parseRichText(reward.type || 'RECOMPENSA');
        this.dom.rewardName.innerHTML = this.parseRichText(reward.name || 'Misterio');

        const previewFile = reward['img-preview'] || 'img.default.png';
        this.dom.rewardImg.src = `${this.imgBase}${previewFile}`;
        this.dom.rewardImg.onerror = () => {
            this.dom.rewardImg.src = `${this.imgBase}img.default.png`;
        };
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const passId = document.body.dataset.passId;
    if (!passId || !window.getSecretPassById) return;

    const passConfig = window.getSecretPassById(passId);
    if (passConfig) {
        new SecretPassRenderer(passConfig).init();
    }
});

window.SecretPassRenderer = SecretPassRenderer;