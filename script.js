/* =====================================================
   CineScope — script.js
   Autor: Ejercicio Final Bloque 2
   Descripción: SPA de películas. Todo el contenido
   se genera con JavaScript usando Arrays, Map y Set,
   estructuras switch, if, for y while, y objetos.
   ===================================================== */

/* ───────────────────────────────────────────────────
   1. DATOS — Array de objetos (colección principal)
   ─────────────────────────────────────────────────── */
const peliculas = [
  {
    id: 1,
    titulo: "Dune: Parte Dos",
    anio: 2024,
    genero: "Ciencia Ficción",
    rating: 8.6,
    director: "Denis Villeneuve",
    duracion: 166,
    descripcion: "Paul Atreides se une a los Fremen y busca venganza contra los que destruyeron a su familia, mientras intenta evitar el terrible futuro que solo él puede predecir.",
    poster: "https://image.tmdb.org/t/p/w500/czembW0Rk1Ke7lCJGahbOhdCuhV.jpg"
  },
  {
    id: 2,
    titulo: "Oppenheimer",
    anio: 2023,
    genero: "Drama",
    rating: 8.9,
    director: "Christopher Nolan",
    duracion: 180,
    descripcion: "La historia del físico J. Robert Oppenheimer y su papel en el desarrollo de la bomba atómica durante la Segunda Guerra Mundial.",
    poster: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg"
  },
  {
    id: 3,
    titulo: "Killers of the Flower Moon",
    anio: 2023,
    genero: "Crimen",
    rating: 7.7,
    director: "Martin Scorsese",
    duracion: 206,
    descripcion: "En los años 20, miembros de la nación Osage son asesinados misteriosamente después de que se descubra petróleo en sus tierras de Oklahoma.",
    poster: "https://image.tmdb.org/t/p/w500/dB6Krk806zeqd91d5Oh1HLsEK8y.jpg"
  },
  {
    id: 4,
    titulo: "Past Lives",
    anio: 2023,
    genero: "Romance",
    rating: 7.9,
    director: "Celine Song",
    duracion: 106,
    descripcion: "Dos amigos de infancia de Corea del Sur se reencuentran dos décadas después, confrontando su historia y sus vidas ahora separadas.",
    poster: "https://image.tmdb.org/t/p/w500/k3waqVXSnYrXnCFgE7GNBuCEhGR.jpg"
  },
  {
    id: 5,
    titulo: "Alien: Romulus",
    anio: 2024,
    genero: "Terror",
    rating: 7.2,
    director: "Fede Álvarez",
    duracion: 119,
    descripcion: "Un grupo de colonizadores del espacio se enfrenta a la forma de vida más aterradora del universo mientras exploran una estación espacial abandonada.",
    poster: "https://image.tmdb.org/t/p/w500/b33nnKl1GSFbao4l3fZDDqsMx0F.jpg"
  },
  {
    id: 6,
    titulo: "Poor Things",
    anio: 2023,
    genero: "Drama",
    rating: 7.8,
    director: "Yorgos Lanthimos",
    duracion: 141,
    descripcion: "Una joven revivida por un excéntrico científico huye con un abogado mujeriego para escapar de su creador, sediente de experimentar el mundo.",
    poster: "https://image.tmdb.org/t/p/w500/kCGlIMHnOm8JPXEoR97Gcgk7kMU.jpg"
  },
  {
    id: 7,
    titulo: "Gladiator II",
    anio: 2024,
    genero: "Acción",
    rating: 6.6,
    director: "Ridley Scott",
    duracion: 148,
    descripcion: "Años después de presenciar la muerte del admirado héroe Máximo, Lucio se ve obligado a entrar en el Coliseo para devolver la gloria de Roma a su pueblo.",
    poster: "https://image.tmdb.org/t/p/w500/2cxhvwyEwRlysAmRH4iodkvo0z5.jpg"
  },
  {
    id: 8,
    titulo: "The Substance",
    anio: 2024,
    genero: "Terror",
    rating: 7.4,
    director: "Coralie Fargeat",
    duracion: 140,
    descripcion: "Una estrella de Hollywood en declive recurre a un misterioso tratamiento que promete crear una versión mejor de ella misma, con consecuencias horripilantes.",
    poster: "https://image.tmdb.org/t/p/w500/lqoMzCcZYEFK729d6qzt349fB4o.jpg"
  },
  {
    id: 9,
    titulo: "Interstellar",
    anio: 2014,
    genero: "Ciencia Ficción",
    rating: 8.7,
    director: "Christopher Nolan",
    duracion: 169,
    descripcion: "Un equipo de exploradores viaja a través de un agujero de gusano en el espacio en un intento de garantizar la supervivencia de la humanidad.",
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
  },
  {
    id: 10,
    titulo: "The Grand Budapest Hotel",
    anio: 2014,
    genero: "Comedia",
    rating: 8.1,
    director: "Wes Anderson",
    duracion: 99,
    descripcion: "Las aventuras del legendario concierge de un famoso hotel europeo entre las dos guerras mundiales y su amistad con un joven aprendiz de botones.",
    poster: "https://image.tmdb.org/t/p/w500/eWdyYQreja6JButtonfield04kRXW.jpg"
  },
  {
    id: 11,
    titulo: "The Batman",
    anio: 2022,
    genero: "Acción",
    rating: 7.8,
    director: "Matt Reeves",
    duracion: 176,
    descripcion: "En su segundo año combatiendo el crimen, Batman descubre la corrupción que permea Gotham mientras persigue a un asesino en serie conocido como el Acertijo.",
    poster: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg"
  },
  {
    id: 12,
    titulo: "Everything Everywhere All at Once",
    anio: 2022,
    genero: "Ciencia Ficción",
    rating: 7.8,
    director: "Daniels",
    duracion: 139,
    descripcion: "Una inmigrante china descubre que debe conectarse con vidas paralelas para evitar una amenaza que podría destruir el multiverso.",
    poster: "https://image.tmdb.org/t/p/w500/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg"
  }
];

/* ───────────────────────────────────────────────────
   2. ESTRUCTURAS DE DATOS
   ─────────────────────────────────────────────────── */

/**
 * MAP: relaciona cada género con su emoji e info descriptiva.
 * Usamos Map para mantener el orden de inserción y acceso eficiente.
 */
const generosMap = new Map([
  ["Acción",          { emoji: "⚔️",  desc: "Adrenalina pura" }],
  ["Ciencia Ficción", { emoji: "🚀",  desc: "Más allá de lo posible" }],
  ["Drama",           { emoji: "🎭",  desc: "Emociones reales" }],
  ["Terror",          { emoji: "👻",  desc: "El miedo hecho arte" }],
  ["Comedia",         { emoji: "😂",  desc: "Risa garantizada" }],
  ["Romance",         { emoji: "💞",  desc: "Amor eterno" }],
  ["Crimen",          { emoji: "🔍",  desc: "Misterio y oscuridad" }],
]);

/**
 * SET: almacena los IDs de películas marcadas como favoritas.
 * Set garantiza que no haya duplicados y la búsqueda es O(1).
 */
const favoritos = new Set();

/* ───────────────────────────────────────────────────
   3. ESTADO DE LA APLICACIÓN
   ─────────────────────────────────────────────────── */
let paginaActual = "inicio";    // sección activa
let filtroGenero = "Todos";     // filtro del catálogo
let textoBusqueda = "";         // búsqueda del catálogo

/* ───────────────────────────────────────────────────
   4. NAVEGACIÓN — switch para rutas de sección
   ─────────────────────────────────────────────────── */

/**
 * Renderiza la sección correspondiente según la página solicitada.
 * Se usa switch para decidir qué función de renderizado llamar.
 * @param {string} pagina - nombre de la sección a mostrar
 */
function navegarA(pagina) {
  paginaActual = pagina;
  actualizarNavLinks();

  const app = document.getElementById("app");
  app.innerHTML = ""; // limpiar contenido previo

  // switch para determinar qué sección mostrar
  switch (pagina) {
    case "inicio":
      renderInicio();
      break;
    case "catalogo":
      renderCatalogo();
      break;
    case "generos":
      renderGeneros();
      break;
    case "favoritos":
      renderFavoritos();
      break;
    default:
      // Si la ruta no existe, mostrar inicio
      renderInicio();
  }
}

/* ───────────────────────────────────────────────────
   5. NAVBAR — generado con JavaScript (for...of sobre array)
   ─────────────────────────────────────────────────── */

/**
 * Construye la barra de navegación inyectando HTML desde JS.
 * Itera con for...of sobre el array de secciones.
 */
function renderNavbar() {
  const secciones = [
    { id: "inicio",    label: "Inicio" },
    { id: "catalogo",  label: "Catálogo" },
    { id: "generos",   label: "Géneros" },
    { id: "favoritos", label: `Favoritos (${favoritos.size})` },
  ];

  // Construimos el HTML del logo
  let html = `<div class="nav-logo" onclick="navegarA('inicio')">CINE<span>SCOPE</span></div>`;
  html += `<ul class="nav-links">`;

  // for...of para recorrer el array de secciones
  for (const seccion of secciones) {
    const activa = paginaActual === seccion.id ? "active" : "";
    html += `<li><a href="#" class="${activa}" onclick="event.preventDefault(); navegarA('${seccion.id}')">${seccion.label}</a></li>`;
  }

  html += `</ul>`;
  document.getElementById("navbar").innerHTML = html;
}

/** Actualiza solo las clases active del navbar sin re-renderizarlo por completo */
function actualizarNavLinks() {
  renderNavbar(); // re-render completo para actualizar contador de favoritos también
}

/* ───────────────────────────────────────────────────
   6. FOOTER — generado desde JS
   ─────────────────────────────────────────────────── */
function renderFooter() {
  const anio = new Date().getFullYear();
  document.getElementById("footer").innerHTML =
    `&copy; ${anio} CineScope &mdash; Ejercicio Final Bloque 2 · HTML + CSS + JavaScript`;
}

/* ───────────────────────────────────────────────────
   7. SECCIÓN INICIO — Hero dinámico
   ─────────────────────────────────────────────────── */

/**
 * Renderiza la sección de inicio con la película destacada.
 * Usa if para verificar si está en favoritos y un for para
 * generar las etiquetas de género del hero.
 */
function renderInicio() {
  // Película destacada: la de mayor rating (calculado con while)
  const destacada = obtenerDestacada();

  // Generamos las etiquetas de géneros del hero con un for
  const generosTags = destacada.genero.split(",");
  let tagsHTML = "";
  for (let i = 0; i < generosTags.length; i++) {
    tagsHTML += `<span class="genre-tag">${generosTags[i].trim()}</span>`;
  }

  // if para estado del botón de favorito
  const esFav = favoritos.has(destacada.id);
  const favLabel = esFav ? "❤️ En favoritos" : "🤍 Guardar";

  document.getElementById("app").innerHTML = `
    <div class="hero">
      <div class="hero-bg" style="background-image: url('${destacada.poster}')"></div>
      <div class="hero-gradient"></div>
      <div class="hero-content">
        <div class="hero-badge">✦ Mejor Calificada</div>
        <h1 class="hero-title">${destacada.titulo}</h1>
        <div class="hero-meta">
          <span class="rating">★ ${destacada.rating}</span>
          <span>${destacada.anio}</span>
          <span>${formatDuracion(destacada.duracion)}</span>
          ${tagsHTML}
        </div>
        <p class="hero-desc">${destacada.descripcion}</p>
        <div class="hero-buttons">
          <button class="btn btn-primary" onclick="abrirModal(${destacada.id})">▶ Ver detalles</button>
          <button class="btn btn-ghost" id="hero-fav-btn" onclick="toggleFavorito(${destacada.id})">${favLabel}</button>
        </div>
      </div>
    </div>

    <!-- Selección de películas recientes generada con JS -->
    <div class="section">
      <h2 class="section-title">Recientes</h2>
      <div class="section-line"></div>
      <div class="movies-grid" id="grid-recientes"></div>
    </div>
  `;

  // Obtener las últimas 6 películas con while
  const recientes = obtenerRecientes(6);
  renderGrid("grid-recientes", recientes);
}

/* ───────────────────────────────────────────────────
   8. SECCIÓN CATÁLOGO — con búsqueda y filtros
   ─────────────────────────────────────────────────── */

/**
 * Renderiza el catálogo completo de películas.
 * Usa for para construir las opciones del select de géneros.
 */
function renderCatalogo() {
  // Construir opciones del select usando for...of sobre el Map
  let opcionesHTML = `<option value="Todos">Todos los géneros</option>`;
  for (const [genero] of generosMap) {
    const sel = filtroGenero === genero ? "selected" : "";
    opcionesHTML += `<option value="${genero}" ${sel}>${genero}</option>`;
  }

  document.getElementById("app").innerHTML = `
    <div class="section">
      <h2 class="section-title">Catálogo</h2>
      <div class="section-line"></div>

      <div class="search-bar-wrap">
        <input
          type="text"
          id="buscador"
          placeholder="🔍 Buscar película..."
          value="${textoBusqueda}"
          oninput="buscar(this.value)"
        />
        <select class="filter-select" onchange="filtrarPorGenero(this.value)">
          ${opcionesHTML}
        </select>
      </div>

      <div class="movies-grid" id="grid-catalogo"></div>
    </div>
  `;

  aplicarFiltros();
}

/**
 * Filtra el array de películas según texto y género,
 * luego renderiza el resultado.
 * Usa if dentro de un for para aplicar los filtros.
 */
function aplicarFiltros() {
  const resultados = [];

  // for para iterar y filtrar
  for (let i = 0; i < peliculas.length; i++) {
    const p = peliculas[i];
    const coincideTexto = p.titulo.toLowerCase().includes(textoBusqueda.toLowerCase());
    const coincideGenero = filtroGenero === "Todos" || p.genero === filtroGenero;

    // if para validar ambas condiciones
    if (coincideTexto && coincideGenero) {
      resultados.push(p);
    }
  }

  renderGrid("grid-catalogo", resultados);
}

function buscar(texto) {
  textoBusqueda = texto;
  aplicarFiltros();
}

function filtrarPorGenero(genero) {
  filtroGenero = genero;
  aplicarFiltros();
}

/* ───────────────────────────────────────────────────
   9. SECCIÓN GÉNEROS — recorre el Map con for...of
   ─────────────────────────────────────────────────── */

/**
 * Renderiza las tarjetas de géneros usando el Map de generosMap.
 * Usa for...of sobre el Map y if para contar películas por género.
 */
function renderGeneros() {
  let cardsHTML = "";

  // for...of sobre el Map: [clave, valor]
  for (const [genero, info] of generosMap) {
    // Contar películas de ese género con un for
    let count = 0;
    for (let i = 0; i < peliculas.length; i++) {
      if (peliculas[i].genero === genero) {
        count++;
      }
    }

    cardsHTML += `
      <div class="genre-card" onclick="irAGeneroPorNombre('${genero}')">
        <div class="icon">${info.emoji}</div>
        <div class="name">${genero}</div>
        <div class="count">${count} película${count !== 1 ? "s" : ""}</div>
      </div>
    `;
  }

  document.getElementById("app").innerHTML = `
    <div class="section">
      <h2 class="section-title">Géneros</h2>
      <div class="section-line"></div>
      <div class="genres-grid">${cardsHTML}</div>
    </div>
  `;
}

/** Navega al catálogo pre-filtrado por un género específico */
function irAGeneroPorNombre(genero) {
  filtroGenero = genero;
  textoBusqueda = "";
  navegarA("catalogo");
}

/* ───────────────────────────────────────────────────
   10. SECCIÓN FAVORITOS — usa el Set
   ─────────────────────────────────────────────────── */

/**
 * Renderiza los favoritos obteniendo las películas cuyos IDs
 * están en el Set "favoritos". Usa if para mostrar estado vacío.
 */
function renderFavoritos() {
  const app = document.getElementById("app");

  // if para estado vacío
  if (favoritos.size === 0) {
    app.innerHTML = `
      <div class="section">
        <h2 class="section-title">Favoritos</h2>
        <div class="section-line"></div>
        <div class="empty-state">
          <div class="icon">🎬</div>
          <p>Aún no tienes favoritos guardados.<br>
          Explora el catálogo y guarda las que te gusten.</p>
          <br>
          <button class="btn btn-primary" onclick="navegarA('catalogo')">Ir al catálogo</button>
        </div>
      </div>
    `;
    return;
  }

  // Obtener objetos de película desde el Set de IDs
  const pelsFav = [];
  for (const id of favoritos) {           // for...of sobre Set
    const pelicula = peliculas.find(p => p.id === id);
    if (pelicula) pelsFav.push(pelicula); // if para validar
  }

  app.innerHTML = `
    <div class="section">
      <h2 class="section-title">Favoritos</h2>
      <div class="section-line"></div>
      <p style="color:var(--text-muted); margin-bottom:1.5rem; font-size:0.85rem;">
        ${pelsFav.length} película${pelsFav.length !== 1 ? "s" : ""} guardada${pelsFav.length !== 1 ? "s" : ""}
      </p>
      <div class="movies-grid" id="grid-favoritos"></div>
    </div>
  `;

  renderGrid("grid-favoritos", pelsFav);
}

/* ───────────────────────────────────────────────────
   11. TARJETAS DE PELÍCULA — for para el grid
   ─────────────────────────────────────────────────── */

/**
 * Genera las tarjetas del grid de películas con un for clásico.
 * @param {string} containerId - ID del contenedor
 * @param {Array}  lista        - películas a renderizar
 */
function renderGrid(containerId, lista) {
  const container = document.getElementById(containerId);
  if (!container) return;

  // if para lista vacía
  if (lista.length === 0) {
    container.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; color:var(--text-muted); padding:3rem 0;">
        No se encontraron películas con ese criterio.
      </div>`;
    return;
  }

  let html = "";

  // for clásico para recorrer el array
  for (let i = 0; i < lista.length; i++) {
    const p = lista[i];
    const esFav = favoritos.has(p.id);        // if implícito (Set.has)
    const favClass = esFav ? "active" : "";
    const favIcon = esFav ? "❤️" : "🤍";

    html += `
      <div class="movie-card" onclick="abrirModal(${p.id})">
        <img
          src="${p.poster}"
          alt="${p.titulo}"
          onerror="this.src='https://via.placeholder.com/300x450/13131c/e8b84b?text=No+Image'"
        />
        <button class="fav-btn ${favClass}" onclick="event.stopPropagation(); toggleFavorito(${p.id})" title="Favorito">
          ${favIcon}
        </button>
        <div class="movie-card-body">
          <div class="movie-card-title">${p.titulo}</div>
          <div class="movie-card-meta">
            <span>${p.anio} · ${p.genero}</span>
            <span class="movie-card-rating">★ ${p.rating}</span>
          </div>
        </div>
      </div>
    `;
  }

  container.innerHTML = html;
}

/* ───────────────────────────────────────────────────
   12. MODAL DE DETALLE
   ─────────────────────────────────────────────────── */

/**
 * Abre el modal de detalle de una película.
 * Usa if para mostrar el estado correcto del botón favorito.
 * @param {number} id - ID de la película
 */
function abrirModal(id) {
  // Buscar la película por id con while
  let pelicula = null;
  let i = 0;
  while (i < peliculas.length) {
    if (peliculas[i].id === id) {
      pelicula = peliculas[i];
      break; // salir cuando encontremos la película
    }
    i++;
  }

  // if para verificar que la encontramos
  if (!pelicula) return;

  const esFav = favoritos.has(pelicula.id);
  const favLabel = esFav ? "❤️ Quitar de favoritos" : "🤍 Agregar a favoritos";
  const favClass = esFav ? "btn-primary" : "btn-ghost";

  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";
  overlay.id = "modal-overlay";

  // Calcular clasificación con switch
  const clasificacion = obtenerClasificacion(pelicula.rating);

  overlay.innerHTML = `
    <div class="modal" onclick="event.stopPropagation()">
      <div class="modal-poster-wrap" style="position:relative;">
        <img src="${pelicula.poster}" alt="${pelicula.titulo}"
          onerror="this.src='https://via.placeholder.com/700x280/13131c/e8b84b?text=No+Image'" />
        <div class="modal-title-overlay">
          <h2>${pelicula.titulo}</h2>
        </div>
        <button class="modal-close" onclick="cerrarModal()">✕</button>
      </div>
      <div class="modal-body">
        <div class="modal-meta">
          <span><strong>★ ${pelicula.rating}</strong></span>
          <span>${clasificacion}</span>
          <span>${pelicula.anio}</span>
          <span>🕐 ${formatDuracion(pelicula.duracion)}</span>
          <span>🎬 ${pelicula.director}</span>
          <span>🎭 ${pelicula.genero}</span>
        </div>
        <p class="modal-desc">${pelicula.descripcion}</p>
        <button class="btn ${favClass}" id="modal-fav-btn" onclick="toggleFavoritoModal(${pelicula.id})">
          ${favLabel}
        </button>
      </div>
    </div>
  `;

  // Cerrar al hacer click fuera
  overlay.addEventListener("click", cerrarModal);
  document.body.appendChild(overlay);

  // Evitar scroll del body mientras el modal está abierto
  document.body.style.overflow = "hidden";
}

function cerrarModal() {
  const overlay = document.getElementById("modal-overlay");
  if (overlay) overlay.remove();
  document.body.style.overflow = "";
}

/**
 * Toggle favorito desde dentro del modal.
 * Re-renderiza el botón del modal sin cerrarlo.
 */
function toggleFavoritoModal(id) {
  toggleFavorito(id);
  const btn = document.getElementById("modal-fav-btn");
  if (!btn) return;

  const esFav = favoritos.has(id);
  btn.textContent = esFav ? "❤️ Quitar de favoritos" : "🤍 Agregar a favoritos";
  btn.className = `btn ${esFav ? "btn-primary" : "btn-ghost"}`;
}

/* ───────────────────────────────────────────────────
   13. TOGGLE FAVORITOS — usa Set.add / Set.delete
   ─────────────────────────────────────────────────── */

/**
 * Agrega o elimina una película del Set de favoritos.
 * Luego re-renderiza el navbar y la sección actual.
 * @param {number} id - ID de la película
 */
function toggleFavorito(id) {
  // if para decidir si agregar o quitar
  if (favoritos.has(id)) {
    favoritos.delete(id); // quitar del Set
  } else {
    favoritos.add(id);    // agregar al Set
  }

  // Actualizar navbar con nuevo contador
  renderNavbar();

  // Re-renderizar la sección actual para reflejar cambios
  switch (paginaActual) {
    case "inicio":
      // Solo actualizar el botón del hero si corresponde a la destacada
      const destacada = obtenerDestacada();
      if (destacada.id === id) {
        const heroBtnFav = document.getElementById("hero-fav-btn");
        if (heroBtnFav) {
          heroBtnFav.textContent = favoritos.has(id) ? "❤️ En favoritos" : "🤍 Guardar";
        }
      }
      // Actualizar grid de recientes
      const gridRec = document.getElementById("grid-recientes");
      if (gridRec) renderGrid("grid-recientes", obtenerRecientes(6));
      break;
    case "catalogo":
      aplicarFiltros();
      break;
    case "favoritos":
      renderFavoritos();
      break;
    default:
      break;
  }
}

/* ───────────────────────────────────────────────────
   14. FUNCIONES AUXILIARES
   ─────────────────────────────────────────────────── */

/**
 * Devuelve la película con mayor rating.
 * Usa un while para iterar por el array.
 * @returns {Object} película destacada
 */
function obtenerDestacada() {
  let mejorRating = -1;
  let destacada = peliculas[0];
  let i = 0;

  // while para buscar el mayor rating
  while (i < peliculas.length) {
    if (peliculas[i].rating > mejorRating) {
      mejorRating = peliculas[i].rating;
      destacada = peliculas[i];
    }
    i++;
  }

  return destacada;
}

/**
 * Devuelve las N películas más recientes ordenadas por año.
 * Usa for para construir la lista resultado.
 * @param {number} n - cantidad de películas a retornar
 * @returns {Array}
 */
function obtenerRecientes(n) {
  // Ordenar por año descendente (sin mutar el original)
  const ordenadas = [...peliculas].sort((a, b) => b.anio - a.anio);
  const resultado = [];

  // for para tomar las primeras N
  for (let i = 0; i < n && i < ordenadas.length; i++) {
    resultado.push(ordenadas[i]);
  }

  return resultado;
}

/**
 * Formatea los minutos a "Xh Ym".
 * @param {number} minutos
 * @returns {string}
 */
function formatDuracion(minutos) {
  const horas = Math.floor(minutos / 60);
  const mins = minutos % 60;
  // if ternario para el caso sin minutos restantes
  return mins > 0 ? `${horas}h ${mins}m` : `${horas}h`;
}

/**
 * Devuelve una etiqueta de clasificación basada en el rating.
 * Usa switch con rangos.
 * @param {number} rating
 * @returns {string}
 */
function obtenerClasificacion(rating) {
  // switch sobre el rango del rating (truncado)
  switch (true) {
    case rating >= 9.0:
      return "🏆 Obra maestra";
    case rating >= 8.5:
      return "⭐ Excelente";
    case rating >= 8.0:
      return "👍 Muy buena";
    case rating >= 7.0:
      return "✅ Buena";
    case rating >= 6.0:
      return "🆗 Regular";
    default:
      return "📉 Mejorable";
  }
}

/* ───────────────────────────────────────────────────
   15. INICIALIZACIÓN
   ─────────────────────────────────────────────────── */

/**
 * Punto de entrada de la aplicación.
 * Se ejecuta cuando el DOM está listo.
 */
function init() {
  renderNavbar();   // construir navbar
  renderFooter();   // construir footer
  navegarA("inicio"); // cargar sección inicial
}

// Ejecutar al cargar la página
document.addEventListener("DOMContentLoaded", init);