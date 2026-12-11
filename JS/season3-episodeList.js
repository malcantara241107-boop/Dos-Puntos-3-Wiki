// Audio SFX Bloqueado (se inicializa con la detección de ruta base)
let sfxLocked;

// Definición del dataset del backend/base de datos local
const episodesData = [
  {
    "name": "Misiones y Terminales!",
    "sipnosis": "Sin descripción disponible.",
    "thumbnail": "Media/Img/img.default.png", // Ruta relativa desde la raíz
    "season": 3,
    "episode": 1,
    "writer": "TheBlueHatUser",
    "minute": 0,
    "second": 0,
    "cast": "N/A",
    "available": false,
    "show-releaseDay": false,
    "release-day": 9,
    "release-month": "Agosto",
    "watch": "Ver Episodio 3-1 en YouTube",
    "hidden-releaseDate": "Sin fecha de estreno disponible",
    "has-trailer": false,
    "watch-trailer": "Watch Trailer on YouTube",
    "trailer-available": false,
    "trailer-release": "Trailer no disponible",
    "is-finale": false,
    "trailer-url": "",
    "episode-url": "https://youtube.com/watch?v=example1"
  },
  {
    "name": "Despertar Sombrío",
    "sipnosis": "Sin descripción disponible.",
    "thumbnail": "Media/Img/img.default.png", // Ruta relativa desde la raíz
    "season": 3,
    "episode": 2,
    "writer": "TheBlueHatUser",
    "minute": 0,
    "second": 0,
    "cast": "N/A",
    "available": false,
    "show-releaseDay": false,
    "release-day": 9,
    "release-month": "Agosto",
    "watch": "Ver Episodio 3-2 en YouTube",
    "hidden-releaseDate": "Sin fecha de estreno disponible",
    "has-trailer": false,
    "watch-trailer": "Watch Trailer on YouTube",
    "trailer-available": false,
    "trailer-release": "Trailer no disponible",
    "is-finale": false,
    "trailer-url": "",
    "episode-url": "https://youtube.com/watch?v=example1"
  },
  {
    "name": "Mascarada",
    "sipnosis": "Sin descripción disponible.",
    "thumbnail": "Media/Img/img.default.png", // Ruta relativa desde la raíz
    "season": 3,
    "episode": 3,
    "writer": "TheBlueHatUser",
    "minute": 0,
    "second": 0,
    "cast": "N/A",
    "available": false,
    "show-releaseDay": false,
    "release-day": 9,
    "release-month": "Agosto",
    "watch": "Ver Episodio 3-3 en YouTube",
    "hidden-releaseDate": "Sin fecha de estreno disponible",
    "has-trailer": false,
    "watch-trailer": "Watch Trailer on YouTube",
    "trailer-available": false,
    "trailer-release": "Trailer no disponible",
    "is-finale": false,
    "trailer-url": "",
    "episode-url": "https://youtube.com/watch?v=example1"
  },
  {
    "name": "Diversión Infernal (Parte 1): Sin Titulo",
    "sipnosis": "Sin descripción disponible.",
    "thumbnail": "Media/Img/img.default.png", // Ruta relativa desde la raíz
    "season": 3,
    "episode": 4,
    "writer": "TheBlueHatUser",
    "minute": 0,
    "second": 0,
    "cast": "N/A",
    "available": false,
    "show-releaseDay": false,
    "release-day": 9,
    "release-month": "Agosto",
    "watch": "Ver Episodio 3-4 en YouTube",
    "hidden-releaseDate": "Sin fecha de estreno disponible",
    "has-trailer": false,
    "watch-trailer": "Watch Trailer on YouTube",
    "trailer-available": false,
    "trailer-release": "Trailer no disponible",
    "is-finale": true,
    "trailer-url": "",
    "episode-url": "https://youtube.com/watch?v=example1"
  },
  {
    "name": "Diversión Infernal (Parte 2): Sin Titulo",
    "sipnosis": "Sin descripción disponible.",
    "thumbnail": "Media/Img/img.default.png", // Ruta relativa desde la raíz
    "season": 3,
    "episode": 5,
    "writer": "TheBlueHatUser",
    "minute": 0,
    "second": 0,
    "cast": "N/A",
    "available": false,
    "show-releaseDay": false,
    "release-day": 9,
    "release-month": "Agosto",
    "watch": "Ver Episodio 3-5 en YouTube",
    "hidden-releaseDate": "Sin fecha de estreno disponible",
    "has-trailer": false,
    "watch-trailer": "Watch Trailer on YouTube",
    "trailer-available": false,
    "trailer-release": "Trailer no disponible",
    "is-finale": true,
    "trailer-url": "",
    "episode-url": "https://youtube.com/watch?v=example1"
  },
  {
    "name": "Nilismo",
    "sipnosis": "Sin descripción disponible.",
    "thumbnail": "Media/Img/img.default.png", // Ruta relativa desde la raíz
    "season": 3,
    "episode": 6,
    "writer": "TheBlueHatUser",
    "minute": 0,
    "second": 0,
    "cast": "N/A",
    "available": false,
    "show-releaseDay": false,
    "release-day": 9,
    "release-month": "Agosto",
    "watch": "Ver Episodio 3-6 en YouTube",
    "hidden-releaseDate": "Sin fecha de estreno disponible",
    "has-trailer": false,
    "watch-trailer": "Watch Trailer on YouTube",
    "trailer-available": false,
    "trailer-release": "Trailer no disponible",
    "is-finale": false,
    "trailer-url": "",
    "episode-url": "https://youtube.com/watch?v=example1"
  },
  {
    "name": "Recontrataque Rojo",
    "sipnosis": "Sin descripción disponible.",
    "thumbnail": "Media/Img/img.default.png", // Ruta relativa desde la raíz
    "season": 3,
    "episode": 7,
    "writer": "TheBlueHatUser",
    "minute": 0,
    "second": 0,
    "cast": "N/A",
    "available": false,
    "show-releaseDay": false,
    "release-day": 9,
    "release-month": "Agosto",
    "watch": "Ver Episodio 3-7 en YouTube",
    "hidden-releaseDate": "Sin fecha de estreno disponible",
    "has-trailer": false,
    "watch-trailer": "Watch Trailer on YouTube",
    "trailer-available": false,
    "trailer-release": "Trailer no disponible",
    "is-finale": false,
    "trailer-url": "",
    "episode-url": "https://youtube.com/watch?v=example1"
  },
  {
    "name": "Weltschmerz! (Parte 1): Sin Titulo",
    "sipnosis": "Sin descripción disponible.",
    "thumbnail": "Media/Img/img.default.png", // Ruta relativa desde la raíz
    "season": 3,
    "episode": 8,
    "writer": "TheBlueHatUser",
    "minute": 0,
    "second": 0,
    "cast": "N/A",
    "available": false,
    "show-releaseDay": false,
    "release-day": 9,
    "release-month": "Agosto",
    "watch": "Ver Episodio 3-8 en YouTube",
    "hidden-releaseDate": "Sin fecha de estreno disponible",
    "has-trailer": false,
    "watch-trailer": "Watch Trailer on YouTube",
    "trailer-available": false,
    "trailer-release": "Trailer no disponible",
    "is-finale": true,
    "trailer-url": "",
    "episode-url": "https://youtube.com/watch?v=example1"
  },
  {
    "name": "Weltschmerz! (Parte 2): Sin Titulo",
    "sipnosis": "Sin descripción disponible.",
    "thumbnail": "Media/Img/img.default.png", // Ruta relativa desde la raíz
    "season": 3,
    "episode": 9,
    "writer": "TheBlueHatUser",
    "minute": 0,
    "second": 0,
    "cast": "N/A",
    "available": false,
    "show-releaseDay": false,
    "release-day": 9,
    "release-month": "Agosto",
    "watch": "Ver Episodio 3-9 en YouTube",
    "hidden-releaseDate": "Sin fecha de estreno disponible",
    "has-trailer": false,
    "watch-trailer": "Watch Trailer on YouTube",
    "trailer-available": false,
    "trailer-release": "Trailer no disponible",
    "is-finale": true,
    "trailer-url": "",
    "episode-url": "https://youtube.com/watch?v=example1"
  }
];

// Función helper para obtener el prefijo de ruta adecuado según la profundidad del HTML
function getBasePath() {
  const path = window.location.pathname;
  if (path.includes('/Paginas/Temporadas/')) {
    return '../../'; // 2 niveles arriba para salir de Paginas/Temporadas/
  } else if (path.includes('/Paginas/')) {
    return '../';  // 1 nivel arriba para salir de Paginas/
  }
  return './';     // Raíz
}

document.addEventListener('DOMContentLoaded', () => {
  const basePath = getBasePath();
  sfxLocked = new Audio(`${basePath}Media/Audio/sfx.locked.mp3`);
  sfxLocked.volume = 0.5;

  renderEpisodesList();
});

// Renderizar Tarjetas o Estado Vacío
function renderEpisodesList() {
  const container = document.getElementById('episodesGrid');
  const countLabel = document.getElementById('episodesCount');
  
  const basePath = getBasePath();

  // Cargar los archivos de sonido utilizando la ruta dinámica
  const soundHover = new Audio(`${basePath}Media/Audio/sfx.hover.mp3`);
  const soundClick = new Audio(`${basePath}Media/Audio/sfx.click.mp3`);

  soundHover.volume = 0.5;
  soundClick.volume = 0.5;

  // Delegación de eventos para efectos de sonido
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
    if (btn) {
      delete btn.dataset.hovered;
    }
  });

  const total = episodesData.length;
  countLabel.textContent = `${total} ${total === 1 ? 'episodio' : 'episodios'}`;

  if (total === 0) {
    container.innerHTML = `
      <div class="empty-changelog" style="grid-column: 1 / -1;">
        <img src="${basePath}Media/Img/img.not-found.png" alt="Sin cambios" class="empty-changelog-img">
        <p class="text" style="min-width: auto; cursor: default;">
          <span class="text">Nuevos episodios proximamente</span>
        </p>
      </div>`;
    return;
  }

  container.innerHTML = '';
  episodesData.forEach((ep, index) => {
    const durationStr = `${ep.minute}:${ep.second < 10 ? '0' : ''}${ep.second}`;
    const isAvailable = ep.available;
    const showReleaseDate = ep["show-releaseDay"];
    
    // Resolver la ruta de la miniatura
    const thumb = ep.thumbnail ? `${basePath}${ep.thumbnail}` : `${basePath}Media/Img/img.default.png`;

    const card = document.createElement('div');
    card.className = `episode-card btnSFX-click btnVFX-outlineLight ${!isAvailable ? 'unavailable' : ''}`;
    card.style.backgroundImage = `url('${thumb}')`;

    let subTextHtml = '';
    if (isAvailable) {
      subTextHtml = `<span class="txtRule-3dot">${durationStr}</span>`;
    } else {
      if (showReleaseDate) {
        subTextHtml = `
          <img src="${basePath}Media/Img/icon.clock-white.png" class="icon-time" alt="Reloj">
          <span class="txtRule-3dot">Se estrena el ${ep["release-day"]} de ${ep["release-month"]}</span>`;
      } else {
        subTextHtml = `
          <img src="${basePath}Media/Img/icon.clock-white.png" class="icon-time" alt="Reloj">
          <span class="txtRule-3dot">${ep["hidden-releaseDate"]}</span>`;
      }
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

// Cerrar Modal de Episodio
function closeEpisodeModal() {
  const modal = document.getElementById('episodeModal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.classList.remove('modal-open');
  }
}

// Abrir Modal de Episodio
function openEpisodeModal(index) {
  const ep = episodesData[index];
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

  // Miniatura y Fallback
  const modalThumb = document.getElementById('modalThumb');
  const thumbFallback = document.getElementById('modalThumbFallback');
  const modalThumbContainer = document.getElementById('modalThumbContainer');
  
  if (ep.thumbnail) {
    modalThumb.src = `${basePath}${ep.thumbnail}`;
    modalThumb.classList.remove('fallback');
    modalThumbContainer.classList.remove('fallback');
    thumbFallback.style.display = 'none';
  } else {
    modalThumb.src = `${basePath}Media/Img/img.not_found.png`;
    modalThumb.classList.add('fallback');
    modalThumbContainer.classList.add('fallback');
    thumbFallback.style.display = 'block';
  }

  // Título e Información Básica
  document.getElementById('modalSeasonNum').textContent = ep.season;
  
  const epNumTag = document.getElementById('modalEpNum');
  epNumTag.textContent = `EPISODIO ${ep.episode}`;
  epNumTag.className = `ep-num-tag ${ep["is-finale"] ? 'is-finale' : ''}`;

  document.getElementById('modalTitle').textContent = ep.name;
  document.getElementById('modalSynopsis').textContent = ep.sipnosis;

  // Metadata
  document.getElementById('modalWriter').textContent = ep.writer;
  document.getElementById('modalDuration').textContent = ep.available ? `${ep.minute}:${ep.second < 10 ? '0' : ''}${ep.second}` : '???';
  document.getElementById('modalCast').innerText = ep.cast;

  const releaseLabel = ep["show-releaseDay"]
    ? `Se estrena el ${ep["release-day"]} de ${ep["release-month"]}`
    : ep["hidden-releaseDate"];

  // Configuración de Botones
  setupButton(
    document.getElementById('btnTrailer'), 
    ep["has-trailer"], 
    ep["trailer-available"], 
    ep["watch-trailer"], 
    ep["trailer-release"], 
    ep["trailer-url"]
  );

  setupButton(
    document.getElementById('btnWatch'), 
    true, 
    ep.available, 
    ep.watch, 
    releaseLabel, 
    ep["episode-url"]
  );

  document.body.classList.add('modal-open');
  modal.classList.remove('hidden');
}

// Helper para Configuración de Botones Interactivos
function setupButton(btnElement, isVisible, isAvailable, labelActive, labelDisabled, targetUrl) {
  if (!isVisible) {
    btnElement.classList.add('hidden');
    btnElement.style.display = 'none';
    return;
  }
  
  btnElement.classList.remove('hidden');
  btnElement.style.display = '';

  const textSpan = btnElement.querySelector('.btn-text');
  const iconImg = btnElement.querySelector('.btn-icon');

  if (isAvailable) {
    btnElement.classList.remove('btn-disabled');
    btnElement.classList.add('btnVFX-outlineLight');
    textSpan.textContent = labelActive;
    if (iconImg) iconImg.classList.add('hidden');
    
    btnElement.onclick = () => { window.open(targetUrl, '_blank'); };
  } else {
    btnElement.classList.add('btn-disabled');
    btnElement.classList.remove('btnVFX-outlineLight');
    textSpan.textContent = labelDisabled;
    if (iconImg) iconImg.classList.remove('hidden');

    btnElement.onclick = () => {
      if (sfxLocked) {
        sfxLocked.currentTime = 0;
        sfxLocked.play();
      }
    };
  }
}

// Cierre del Modal al dar clic fuera
document.getElementById('episodeModal').addEventListener('click', (e) => {
  if (e.target.id === 'episodeModal') {
    closeEpisodeModal();
  }
});