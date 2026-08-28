import { movies } from "./data.js";

const elements = {
  search: document.querySelector("#search"),
  form: document.querySelector("#search-form"),
  grid: document.querySelector("#movie-grid"),
  status: document.querySelector("#search-status"),
  noResults: document.querySelector("#no-results"),
  genre: document.querySelector("#genre-filter"),
  cinema: document.querySelector("#cinema-filter"),
  format: document.querySelector("#format-filter"),
  sort: document.querySelector("#sort-select"),
  total: document.querySelector("#total-movies"),
  average: document.querySelector("#average-rating"),
  genres: document.querySelector("#genre-summary"),
  theme: document.querySelector("#theme-toggle")
};

const getUniqueValues = (property) =>
  movies
    .map((movie) => movie[property])
    .filter((value, index, values) => values.indexOf(value) === index)
    .sort((first, second) => first.localeCompare(second, "es"));

const addOptions = (select, values) => {
  const options = values
    .map((value) => `<option value="${value}">${value}</option>`)
    .join("");

  select.insertAdjacentHTML("beforeend", options);
};

const movieCard = ({
  title,
  genre,
  rating,
  duration,
  cinema,
  format,
  year,
  poster
}) => `
  <article class="movie-card">
    <img
      src="${poster}"
      alt="Póster de ${title}"
      loading="lazy"
      onerror="this.src='./images/placeholder.jpg'"
    >

    <div class="movie-card-content">
      <h3>${title}</h3>

      <p class="movie-rating">
        ⭐ ${rating.toFixed(1)} / 10
      </p>

      <dl class="movie-details">
        <div>
          <dt>Género</dt>
          <dd>${genre}</dd>
        </div>

        <div>
          <dt>Año</dt>
          <dd>${year}</dd>
        </div>

        <div>
          <dt>Duración</dt>
          <dd>${duration} min</dd>
        </div>

        <div>
          <dt>Cine</dt>
          <dd>${cinema}</dd>
        </div>

        <div>
          <dt>Formato</dt>
          <dd>${format}</dd>
        </div>
      </dl>

      <a
        class="btn"
        href="pelicula.html?movie=${encodeURIComponent(title)}"
      >
        Ver película
      </a>
    </div>
  </article>
`;

const getFilteredMovies = () => {
  const query = elements.search.value.trim().toLocaleLowerCase("es");

  const activeFilters = {
    genre: elements.genre.value,
    cinema: elements.cinema.value,
    format: elements.format.value
  };

  return movies.filter((movie) => {
    const matchesSearch = movie.title
      .toLocaleLowerCase("es")
      .includes(query);

    const matchesFilters = Object.entries(activeFilters)
      .filter(([, value]) => value !== "")
      .every(([property, value]) => movie[property] === value);

    return matchesSearch && matchesFilters;
  });
};

const sortMovies = (movieList) => {
  const sortOption = elements.sort.value;

  const comparators = {
    "title-asc": (first, second) =>
      first.title.localeCompare(second.title, "es"),

    "title-desc": (first, second) =>
      second.title.localeCompare(first.title, "es"),

    "rating-desc": (first, second) =>
      second.rating - first.rating,

    "duration-asc": (first, second) =>
      first.duration - second.duration
  };

  return [...movieList].sort(
    comparators[sortOption] || comparators["title-asc"]
  );
};

const getVisibleMovies = () => {
  const filteredMovies = getFilteredMovies();

  return sortMovies(filteredMovies);
};

const renderMovies = () => {
  const visibleMovies = getVisibleMovies();

  elements.grid.innerHTML = visibleMovies
    .map(movieCard)
    .join("");

  elements.noResults.hidden = visibleMovies.length > 0;

  elements.status.textContent =
    `${visibleMovies.length} ${
      visibleMovies.length === 1
        ? "película encontrada"
        : "películas encontradas"
    }.`;
};

const calculateStats = () =>
  movies.reduce(
    (summary, movie) => ({
      total: summary.total + 1,
      ratingTotal: summary.ratingTotal + movie.rating,
      genres: {
        ...summary.genres,
        [movie.genre]: (summary.genres[movie.genre] || 0) + 1
      }
    }),
    {
      total: 0,
      ratingTotal: 0,
      genres: {}
    }
  );

const renderStats = () => {
  const stats = calculateStats();

  const averageRating =
    stats.total > 0
      ? stats.ratingTotal / stats.total
      : 0;

  const genreSummary = Object.entries(stats.genres)
    .map(([genre, total]) => `${genre}: ${total}`)
    .join(" · ");

  elements.total.textContent = stats.total;
  elements.average.textContent = averageRating.toFixed(1);
  elements.genres.textContent = genreSummary;
};

const applyTheme = (theme) => {
  const isDark = theme === "dark";

  document.documentElement.classList.toggle("dark", isDark);

  elements.theme.textContent = isDark
    ? "☀️ Modo claro"
    : "🌙 Modo oscuro";

  elements.theme.setAttribute(
    "aria-label",
    isDark
      ? "Cambiar a modo claro"
      : "Cambiar a modo oscuro"
  );

  elements.theme.setAttribute(
    "aria-pressed",
    String(isDark)
  );
};

const initializeFilters = () => {
  addOptions(
    elements.genre,
    getUniqueValues("genre")
  );

  addOptions(
    elements.cinema,
    getUniqueValues("cinema")
  );

  addOptions(
    elements.format,
    getUniqueValues("format")
  );
};

const initializeApp = () => {
  initializeFilters();
  renderStats();
  renderMovies();

  const savedTheme =
    localStorage.getItem("cinehub-theme") || "dark";

  applyTheme(savedTheme);
};

elements.search.addEventListener("input", renderMovies);

elements.genre.addEventListener("change", renderMovies);

elements.cinema.addEventListener("change", renderMovies);

elements.format.addEventListener("change", renderMovies);

elements.sort.addEventListener("change", renderMovies);

elements.form.addEventListener("submit", (event) => {
  event.preventDefault();

  document
    .querySelector("#peliculas")
    .scrollIntoView({
      behavior: "smooth"
    });
});

elements.theme.addEventListener("click", () => {
  const currentTheme =
    document.documentElement.classList.contains("dark")
      ? "light"
      : "dark";

  applyTheme(currentTheme);

  localStorage.setItem(
    "cinehub-theme",
    currentTheme
  );
});

document.addEventListener("keydown", (event) => {
  if (
    event.ctrlKey &&
    event.key.toLowerCase() === "k"
  ) {
    event.preventDefault();

    elements.search.focus();
    elements.search.select();
  }
});

initializeApp();