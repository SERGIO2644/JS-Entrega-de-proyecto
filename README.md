const API_URL = "https://rickandmortyapi.com/api/character";

const charactersGrid = document.getElementById("charactersGrid");
const favoritesGrid = document.getElementById("favoritesGrid");
const stateMessage = document.getElementById("stateMessage");

const filtersForm = document.getElementById("filtersForm");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const speciesFilter = document.getElementById("speciesFilter");
const resetBtn = document.getElementById("resetBtn");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageInfo = document.getElementById("pageInfo");

const modal = document.getElementById("characterModal");
const closeModal = document.getElementById("closeModal");
const modalBody = document.getElementById("modalBody");

let currentPage = 1;
let totalPages = 1;
let currentCharacters = [];

function getFavorites() {
  return JSON.parse(localStorage.getItem("rickMortyFavorites")) || [];
}

function saveFavorites(favorites) {
  localStorage.setItem("rickMortyFavorites", JSON.stringify(favorites));
}

function isFavorite(characterId) {
  return getFavorites().some((character) => character.id === characterId);
}

function toggleFavorite(character) {
  let favorites = getFavorites();

  if (isFavorite(character.id)) {
    favorites = favorites.filter((item) => item.id !== character.id);
  } else {
    favorites.push(character);
  }

  saveFavorites(favorites);
  renderCharacters(currentCharacters);
  renderFavorites();
}

function buildUrl(page = 1) {
  const params = new URLSearchParams();
  params.append("page", page);

  const name = searchInput.value.trim();
  const status = statusFilter.value;
  const species = speciesFilter.value;

  if (name !== "") {
    params.append("name", name);
  }

  if (status !== "") {
    params.append("status", status);
  }

  if (species !== "") {
    params.append("species", species);
  }

  return `${API_URL}?${params.toString()}`;
}

async function fetchCharacters(page = 1) {
  try {
    stateMessage.textContent = "Cargando personajes...";
    charactersGrid.innerHTML = "";

    const response = await fetch(buildUrl(page));

    if (!response.ok) {
      throw new Error("No se encontraron personajes con esos filtros.");
    }

    const data = await response.json();

    currentCharacters = data.results;
    currentPage = page;
    totalPages = data.info.pages;

    renderCharacters(currentCharacters);
    updatePagination();
    stateMessage.textContent = `Se han encontrado ${data.info.count} personajes.`;
  } catch (error) {
    currentCharacters = [];
    charactersGrid.innerHTML = "";
    stateMessage.textContent = error.message;
    pageInfo.textContent = "Sin resultados";
    prevBtn.disabled = true;
    nextBtn.disabled = true;
  }
}

function renderCharacters(characters) {
  charactersGrid.innerHTML = "";

  characters.forEach((character) => {
    const card = createCharacterCard(character);
    charactersGrid.appendChild(card);
  });
}

function createCharacterCard(character) {
  const article = document.createElement("article");
  article.className = "character-card";

  const favoriteText = isFavorite(character.id) ? "Quitar" : "Favorito";

  article.innerHTML = `
    <img src="${character.image}" alt="${character.name}">
    <div class="card-body">
      <h3>${character.name}</h3>
      <div class="info-row">
        <span>Estado</span>
        <strong class="status ${character.status.toLowerCase()}">${character.status}</strong>
      </div>
      <div class="info-row">
        <span>Especie</span>
        <strong>${character.species}</strong>
      </div>
      <div class="info-row">
        <span>Género</span>
        <strong>${character.gender}</strong>
      </div>
      <div class="card-actions">
        <button class="btn btn-secondary detail-btn">Detalle</button>
        <button class="btn btn-primary favorite-btn">${favoriteText}</button>
      </div>
    </div>
  `;

  article.querySelector(".detail-btn").addEventListener("click", () => {
    openCharacterDetail(character);
  });

  article.querySelector(".favorite-btn").addEventListener("click", () => {
    toggleFavorite(character);
  });

  return article;
}

async function openCharacterDetail(character) {
  modalBody.innerHTML = `
    <div class="modal-layout">
      <img src="${character.image}" alt="${character.name}">
      <div>
        <p class="tag">Detalle del personaje</p>
        <h2>${character.name}</h2>
        <div class="info-row">
          <span>Estado</span>
          <strong class="status ${character.status.toLowerCase()}">${character.status}</strong>
        </div>
        <div class="info-row">
          <span>Especie</span>
          <strong>${character.species}</strong>
        </div>
        <div class="info-row">
          <span>Tipo</span>
          <strong>${character.type || "No especificado"}</strong>
        </div>
        <div class="info-row">
          <span>Género</span>
          <strong>${character.gender}</strong>
        </div>
        <div class="info-row">
          <span>Origen</span>
          <strong>${character.origin.name}</strong>
        </div>
        <div class="info-row">
          <span>Localización</span>
          <strong>${character.location.name}</strong>
        </div>
        <h3>Episodios donde aparece</h3>
        <div class="episodes-list" id="episodesList">Cargando episodios...</div>
      </div>
    </div>
  `;

  modal.classList.add("show");
  await loadEpisodes(character.episode);
}

async function loadEpisodes(episodeUrls) {
  const episodesList = document.getElementById("episodesList");

  try {
    const firstEpisodes = episodeUrls.slice(0, 8);
    const responses = await Promise.all(firstEpisodes.map((url) => fetch(url)));
    const episodes = await Promise.all(responses.map((response) => response.json()));

    episodesList.innerHTML = episodes
      .map((episode) => `<span class="episode-pill">${episode.episode} - ${episode.name}</span>`)
      .join("");

    if (episodeUrls.length > 8) {
      episodesList.innerHTML += `<span class="episode-pill">+${episodeUrls.length - 8} episodios más</span>`;
    }
  } catch (error) {
    episodesList.textContent = "No se pudieron cargar los episodios.";
  }
}

function closeCharacterModal() {
  modal.classList.remove("show");
}

function renderFavorites() {
  const favorites = getFavorites();
  favoritesGrid.innerHTML = "";

  if (favorites.length === 0) {
    favoritesGrid.innerHTML = `<div class="empty">Todavía no has guardado ningún personaje favorito.</div>`;
    return;
  }

  favorites.forEach((character) => {
    const card = createCharacterCard(character);
    favoritesGrid.appendChild(card);
  });
}

function updatePagination() {
  pageInfo.textContent = `Página ${currentPage} de ${totalPages}`;
  prevBtn.disabled = currentPage <= 1;
  nextBtn.disabled = currentPage >= totalPages;
}

filtersForm.addEventListener("submit", (event) => {
  event.preventDefault();
  fetchCharacters(1);
});

resetBtn.addEventListener("click", () => {
  searchInput.value = "";
  statusFilter.value = "";
  speciesFilter.value = "";
  fetchCharacters(1);
});

prevBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    fetchCharacters(currentPage - 1);
  }
});

nextBtn.addEventListener("click", () => {
  if (currentPage < totalPages) {
    fetchCharacters(currentPage + 1);
  }
});

closeModal.addEventListener("click", closeCharacterModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeCharacterModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeCharacterModal();
  }
});

fetchCharacters();
renderFavorites();
