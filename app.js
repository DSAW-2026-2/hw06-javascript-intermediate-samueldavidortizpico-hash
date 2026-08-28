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

const addOptions = (property, select) => {
  const options = movies
    .reduce((unique, movie) => unique.includes(movie[property]) ? unique : [...unique, movie[property]], [])
    .sort((first, second) => first.localeCompare(second, "es"))
    .map((value) => `<option value="${value}">${value}</option>`)
    .join("");

  select.insertAdjacentHTML("beforeend", options);
};

const movieCard = ({ title, genre, rating, duration, cinema, format, year, poster }) => `
  <article class="movie-card">
    <img src="${poster}" alt="Póster de ${title}">
    <div class="movie-card-content">
      <h3>${title}</h3>
      <p class="movie-rating">${rating.toFixed(1)} / 10</p>
      <dl class="movie-details">
        <div><dt>Género</dt><dd>${genre}</dd></div><div><dt>Año</dt><dd>${year}</dd></div>
        <div><dt>Duración</dt><dd>${duration} min</dd></div><div><dt>Cine</dt><dd>${cinema}</dd></div>
        <div><dt>Formato</dt><dd>${format}</dd></div>
      </dl>
      <a class="btn" href="pelicula.html?movie=${encodeURIComponent(title)}">Ver película</a>
    </div>
  </article>`;

const visibleMovies = () => {
  const query = elements.search.value.trim().toLocaleLowerCase("es");
  const filters = { genre: elements.genre.value, cinema: elements.cinema.value, format: elements.format.value };
  const filtered = movies.filter((movie) => movie.title.toLocaleLowerCase("es").includes(query) && Object.entries(filters).filter(([, value]) => value).every(([key, value]) => movie[key] === value));
  const comparators = {
    "title-asc": (first, second) => first.title.localeCompare(second.title, "es"),
    "title-desc": (first, second) => second.title.localeCompare(first.title, "es"),
    "rating-desc": (first, second) => second.rating - first.rating,
    "duration-asc": (first, second) => first.duration - second.duration
  };

  return [...filtered].sort(comparators[elements.sort.value]);
};

const renderMovies = () => {
  const results = visibleMovies();
  elements.grid.innerHTML = results.map(movieCard).join("");
  elements.noResults.hidden = results.length > 0;
  elements.status.textContent = `${results.length} ${results.length === 1 ? "película encontrada" : "películas encontradas"}.`;
};

const renderStats = () => {
  const stats = movies.reduce((summary, movie) => ({
    total: summary.total + 1,
    rating: summary.rating + movie.rating,
    genres: { ...summary.genres, [movie.genre]: (summary.genres[movie.genre] || 0) + 1 }
  }), { total: 0, rating: 0, genres: {} });

  elements.total.textContent = stats.total;
  elements.average.textContent = (stats.rating / stats.total).toFixed(1);
  elements.genres.textContent = Object.entries(stats.genres).map(([genre, total]) => `${genre}: ${total}`).join(" · ");
};

const applyTheme = (theme) => {
  const dark = theme === "dark";
  document.documentElement.classList.toggle("dark", dark);
  elements.theme.textContent = dark ? "Modo claro" : "Modo oscuro";
  elements.theme.setAttribute("aria-pressed", String(dark));
};

addOptions("genre", elements.genre);
addOptions("cinema", elements.cinema);
addOptions("format", elements.format);
renderStats();
renderMovies();
applyTheme(localStorage.getItem("cinehub-theme") || "dark");

elements.search.addEventListener("input", renderMovies);
elements.genre.addEventListener("change", renderMovies);
elements.cinema.addEventListener("change", renderMovies);
elements.format.addEventListener("change", renderMovies);
elements.sort.addEventListener("change", renderMovies);
elements.form.addEventListener("submit", (event) => { event.preventDefault(); document.querySelector("#peliculas").scrollIntoView({ behavior: "smooth" }); });
elements.theme.addEventListener("click", () => { const theme = document.documentElement.classList.contains("dark") ? "light" : "dark"; applyTheme(theme); localStorage.setItem("cinehub-theme", theme); });
document.addEventListener("keydown", (event) => { if (event.ctrlKey && event.key.toLowerCase() === "k") { event.preventDefault(); elements.search.focus(); elements.search.select(); } });
