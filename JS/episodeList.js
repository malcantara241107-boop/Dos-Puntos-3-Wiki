let sfxLocked;
let currentSeasonEpisodes = []; // Aquí se guardarán solo los episodios de la temporada actual

// Detecta el número de temporada desde la URL (ej. "season2-episodeList.html" -> 2)
function getCurrentSeason() {
  const match = window.location.pathname.match(/season(\d+)/i);
  return match ? parseInt(match[1], 10) : 1; // Por defecto devuelve 1 si no encuentra número
}

function getBasePath() {
  const path = window.location.pathname;
  if (path.includes('/Paginas/Temporadas/')) {
    return '../../';
  } else if (path.includes('/Paginas/')) {
    return '../';
  }
  return './';
}

document.addEventListener('DOMContentLoaded', () => {
  const basePath = getBasePath();
  sfxLocked = new Audio(`${basePath}Media/Audio/sfx.locked.mp3`);
  sfxLocked.volume = 0.5;

  // Filtrar los episodios correspondientes a la temporada de este HTML
  const targetSeason = getCurrentSeason();
  currentSeasonEpisodes = allEpisodesData.filter(ep => ep.season === targetSeason);

  initSFXEvents(basePath);
  renderEpisodesList();
});

function initSFXEvents(basePath) {
  const soundHover = new Audio(`${basePath}Media/Audio/sfx.hover.mp3`);
  const soundClick = new Audio(`${basePath}Media/Audio/sfx.click.mp3`);
  soundHover.volume = 0.5;
  soundClick.volume = 0.5;

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btnSFX-click');
    if (btn) {
      soundClick.currentTime = 0;
      soundClick.play().catch(() => {});
    }
  });

  document.addEventListener('mouseover', (e) => {
    const btn = e.target.closest('.btnSFX-click');
    if (btn && !btn.dataset.hovered) {
      btn.dataset.hovered = 'true';
      soundHover.currentTime = 0;
      soundHover.play().catch(() => {});
    }
  });

  document.addEventListener('mouseout', (e) => {
    const btn = e.target.closest('.btnSFX-click');
    if (btn) delete btn.dataset.hovered;
  });
}

function renderEpisodesList() {
  const container = document.getElementById('episodesGrid');
  const countLabel = document.getElementById('episodesCount');
  const basePath = getBasePath();

  const total = currentSeasonEpisodes.length;
  countLabel.textContent = `${total} ${total === 1 ? 'episodio' : 'episodios'}`;

  if (total === 0) {
    container.innerHTML = `
      <div class="empty-changelog" style="grid-column: 1 / -1;">
        <img src="${basePath}Media/Img/img.not_found.png" alt="Sin cambios" class="empty-changelog-img">
        <p class="text" style="min-width: auto; cursor: default;">
          <span class="text">Nuevos episodios proximamente</span>
        </p>
      </div>`;
    return;
  }

  container.innerHTML = '';
  currentSeasonEpisodes.forEach((ep, index) => {
    const durationStr = `${ep.minute}:${ep.second < 10 ? '0' : ''}${ep.second}`;
    const isAvailable = ep.available;
    const showReleaseDate = ep["show-releaseDay"];
    
    const cleanThumb = ep.thumbnail ? ep.thumbnail.replace(/^(\.\.\/|\.\/)+/, '') : '';
    const thumb = cleanThumb ? `${basePath}${cleanThumb}` : `${basePath}Media/Img/img.default.png`;

    const card = document.createElement('div');
    card.className = `episode-card btnSFX-click btnVFX-outlineLight ${!isAvailable ? 'unavailable' : ''}`;
    card.style.backgroundImage = `url('${thumb}')`;

    let subTextHtml = '';
    if (isAvailable) {
      subTextHtml = `<span class="txtRule-3dot">${durationStr}</span>`;
    } else if (showReleaseDate) {
      subTextHtml = `
        <img src="${basePath}Media/Img/icon.clock-white.png" class="icon-time" alt="Reloj">
        <span class="txtRule-3dot">Se estrena el ${ep["release-day"]} de ${ep["release-month"]}</span>`;
    } else {
      subTextHtml = `
        <img src="${basePath}Media/Img/icon.clock-white.png" class="icon-time" alt="Reloj">
        <span class="txtRule-3dot">${ep["hidden-releaseDate"]}</span>`;
    }

    card.innerHTML = `
      <div class="card-footer">
        <div class="card-title txtRule-3dot ${ep["is-finale"] ? 'is-finale' : ''}">
          ${ep.season}-${ep.episode}. ${ep.name}
        </div>
        <div class="card-sub">
          ${subTextHtml}
        </div>
      </div>
    `;

    card.addEventListener('click', () => openEpisodeModal(index));
    container.appendChild(card);
  });
}

function closeEpisodeModal() {
  const modal = document.getElementById('episodeModal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.classList.remove('modal-open');
  }
}

function openEpisodeModal(index) {
  const ep = currentSeasonEpisodes[index];
  const modal = document.getElementById('episodeModal');
  const basePath = getBasePath();

  const epCodeContainer = modal.querySelector('.modal-ep-code');
  if (epCodeContainer) {
    let epInfo = epCodeContainer.querySelector('.modal-ep-info');
    if (!epInfo) {
      epInfo = document.createElement('div');
      epInfo.className = 'modal-ep-info';
      while (epCodeContainer.firstChild) {
        epInfo.appendChild(epCodeContainer.firstChild);
      }
      epCodeContainer.appendChild(epInfo);
    }

    let closeBtn = document.getElementById('modalCloseBtn');
    if (!closeBtn) {
      closeBtn = document.createElement('button');
      closeBtn.id = 'modalCloseBtn';
      closeBtn.className = 'btn-mc btnRule-squareXS btnSFX-click btnVFX-2';
      closeBtn.setAttribute('aria-label', 'Cerrar modal');
      closeBtn.innerHTML = '&times;';
      closeBtn.onclick = closeEpisodeModal;
      epCodeContainer.appendChild(closeBtn);
    }
  }

  const modalThumb = document.getElementById('modalThumb');
  const thumbFallback = document.getElementById('modalThumbFallback');
  const modalThumbContainer = document.getElementById('modalThumbContainer');
  
  const cleanThumb = ep.thumbnail ? ep.thumbnail.replace(/^(\.\.\/|\.\/)+/, '') : '';
  if (cleanThumb) {
    modalThumb.src = `${basePath}${cleanThumb}`;
    modalThumb.classList.remove('fallback');
    modalThumbContainer.classList.remove('fallback');
    thumbFallback.style.display = 'none';
  } else {
    modalThumb.src = `${basePath}Media/Img/img.not_found.png`;
    modalThumb.classList.add('fallback');
    modalThumbContainer.classList.add('fallback');
    thumbFallback.style.display = 'block';
  }

  document.getElementById('modalSeasonNum').textContent = ep.season;
  
  const epNumTag = document.getElementById('modalEpNum');
  epNumTag.textContent = `EPISODIO ${ep.episode}`;
  epNumTag.className = `ep-num-tag ${ep["is-finale"] ? 'is-finale' : ''}`;

  document.getElementById('modalTitle').textContent = ep.name;
  document.getElementById('modalSynopsis').textContent = ep.sipnosis;

  document.getElementById('modalWriter').textContent = ep.writer;
  document.getElementById('modalDuration').textContent = ep.available ? `${ep.minute}:${ep.second < 10 ? '0' : ''}${ep.second}` : '???';
  document.getElementById('modalCast').innerText = ep.cast;

  const releaseLabel = ep["show-releaseDay"]
    ? `Se estrena el ${ep["release-day"]} de ${ep["release-month"]}`
    : ep["hidden-releaseDate"];

  // Botón Trailer (abre en nueva pestaña)
  setupButton(
    document.getElementById('btnTrailer'), 
    ep["has-trailer"], 
    ep["trailer-available"], 
    ep["watch-trailer"], 
    ep["trailer-release"], 
    ep["trailer-url"],
    true,
    `${basePath}Media/Img/icon.play(black).png` // Verifica que este archivo exista en Media/Img/
  );

  // Botón Ver Episodio (abre en nueva pestaña)
  setupButton(
    document.getElementById('btnWatch'), 
    true, 
    ep.available, 
    ep.watch, 
    releaseLabel, 
    ep["episode-url"],
    true,
    `${basePath}Media/Img/icon.play(black).png` // Verifica que este archivo exista en Media/Img/
  );

  // Botón Material de Lectura / Guion (redirige en la misma pestaña)
  const btnScript = document.getElementById('btnScript');
  if (btnScript) {
    setupButton(
      btnScript,
      Boolean(ep["has-script"]),
      Boolean(ep["script-available"]),
      "Leer Guion",
      "Guion no disponible",
      ep["script-href"] || "#",
      false,
      `${basePath}Media/Img/icon.season.png` // El icono que ya tienes declarado en tu HTML
    );
  }

  document.body.classList.add('modal-open');
  modal.classList.remove('hidden');
}

function setupButton(btnElement, isVisible, isAvailable, labelActive, labelDisabled, targetUrl, openInNewTab = true, activeIcon = null) {
  if (!btnElement) return;

  if (!isVisible) {
    btnElement.classList.add('hidden');
    btnElement.style.display = 'none';
    return;
  }
  
  btnElement.classList.remove('hidden');
  btnElement.style.display = '';

  const textSpan = btnElement.querySelector('.btn-text');
  const iconImg = btnElement.querySelector('.btn-icon');
  const basePath = getBasePath();

  if (isAvailable) {
    btnElement.classList.remove('btn-disabled');
    btnElement.classList.add('btnVFX-outlineLight');
    if (textSpan) textSpan.textContent = labelActive;

    // Si definiste un icono activo, cambia el src y muéstralo; si no, ocúltalo
    if (iconImg) {
      if (activeIcon) {
        iconImg.src = activeIcon;
        iconImg.classList.remove('hidden');
      } else {
        iconImg.classList.add('hidden');
      }
    }
    
    btnElement.onclick = () => {
      if (!targetUrl || targetUrl === '#') return;
      
      if (openInNewTab) {
        window.open(targetUrl, '_blank');
      } else {
        window.location.href = targetUrl;
      }
    };
  } else {
    btnElement.classList.add('btn-disabled');
    btnElement.classList.remove('btnVFX-outlineLight');
    if (textSpan) textSpan.textContent = labelDisabled;

    // Restaurar siempre el reloj blanco cuando está bloqueado / no disponible
    if (iconImg) {
      iconImg.src = `${basePath}Media/Img/icon.clock-white.png`;
      iconImg.classList.remove('hidden');
    }
    
    btnElement.onclick = () => {
      if (sfxLocked) {
        sfxLocked.currentTime = 0;
        sfxLocked.play();
      }
    };
  }
}

document.getElementById('episodeModal')?.addEventListener('click', (e) => {
  if (e.target.id === 'episodeModal') {
    closeEpisodeModal();
  }
});