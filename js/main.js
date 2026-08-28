import { validateForm } from "./validation.js";


document.addEventListener("DOMContentLoaded", () => {

  /* =====================================================
     CINEHUB
     Funcionalidades principales del prototipo
     ===================================================== */


  /* =====================================================
     MODO OSCURO / MODO CLARO
     ===================================================== */

  const themeButton =
    document.querySelector("#theme-toggle");


  function applyTheme(theme) {

    const isDark = theme === "dark";

    document.documentElement.classList.toggle(
      "dark",
      isDark
    );


    if (themeButton) {

      themeButton.textContent = isDark
        ? "☀️ Modo claro"
        : "🌙 Modo oscuro";

      themeButton.setAttribute(
        "aria-pressed",
        String(isDark)
      );

      themeButton.setAttribute(
        "aria-label",
        isDark
          ? "Cambiar a modo claro"
          : "Cambiar a modo oscuro"
      );

    }

  }


  const savedTheme =
    localStorage.getItem("cinehub-theme");


  if (savedTheme === "dark") {

    applyTheme("dark");

  } else {

    applyTheme("light");

  }


  if (themeButton) {

    themeButton.addEventListener(
      "click",
      () => {

        const isDark =
          document.documentElement.classList.contains(
            "dark"
          );


        const newTheme =
          isDark
            ? "light"
            : "dark";


        applyTheme(newTheme);


        localStorage.setItem(
          "cinehub-theme",
          newTheme
        );

      }
    );

  }


  /* =====================================================
     BÚSQUEDA DE PELÍCULAS
     ===================================================== */

  const searchForm =
    document.querySelector("#search-form");


  const searchInput =
    document.querySelector("#search");


  const movieCards =
    document.querySelectorAll(".movie-card");


  const noResults =
    document.querySelector("#no-results");


  const searchStatus =
    document.querySelector("#search-status");


  function filterMovies() {

    if (!searchInput) {
      return;
    }


    const searchText =
      searchInput.value
        .toLowerCase()
        .trim();


    let visibleMovies = 0;


    movieCards.forEach(
      (movie) => {

        const titleElement =
          movie.querySelector("h3");


        if (!titleElement) {
          return;
        }


        const title =
          titleElement.textContent
            .toLowerCase()
            .trim();


        const genre =
          movie.dataset.genre
            ? movie.dataset.genre.toLowerCase()
            : "";


        const matches =
          searchText === "" ||
          title.includes(searchText) ||
          genre.includes(searchText);


        movie.hidden = !matches;


        if (matches) {
          visibleMovies++;
        }

      }
    );


    if (noResults) {

      noResults.hidden =
        visibleMovies !== 0;

    }


    if (searchStatus) {

      if (searchText === "") {

        searchStatus.textContent = "";

      } else if (visibleMovies === 0) {

        searchStatus.textContent =
          "No encontramos películas que coincidan con tu búsqueda.";

      } else {

        searchStatus.textContent =
          `${visibleMovies} película${
            visibleMovies === 1 ? "" : "s"
          } encontrada${
            visibleMovies === 1 ? "" : "s"
          }.`;

      }

    }

  }


  if (searchInput) {

    searchInput.addEventListener(
      "input",
      filterMovies
    );

  }


  if (searchForm) {

    searchForm.addEventListener(
      "submit",
      (event) => {

        event.preventDefault();

        filterMovies();

        const moviesSection =
          document.querySelector("#peliculas");


        if (moviesSection) {

          moviesSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });

        }

      }
    );

  }


  /* =====================================================
     ATAJO CTRL + K
     ===================================================== */

  document.addEventListener(
    "keydown",
    (event) => {

      if (
        event.ctrlKey &&
        event.key.toLowerCase() === "k"
      ) {

        event.preventDefault();


        if (searchInput) {

          searchInput.focus();
          searchInput.select();

        }

      }

    }
  );


  /* =====================================================
     REGISTRO DE USUARIO
     ===================================================== */

  const signupForm =
    document.querySelector("#signup-form");


  const nameInput =
    document.querySelector("#name");


  const emailInput =
    document.querySelector("#email");


  const passwordInput =
    document.querySelector("#password");


  const nameError =
    document.querySelector("#name-error");


  const emailError =
    document.querySelector("#email-error");


  const passwordError =
    document.querySelector("#password-error");


  const successMessage =
    document.querySelector("#form-success");


  function showError(
    element,
    message
  ) {

    if (!element) {
      return;
    }


    element.textContent =
      message;


    element.hidden =
      message === "";

  }


  function validateCurrentForm() {

    if (
      !nameInput ||
      !emailInput ||
      !passwordInput
    ) {

      return false;

    }


    const errors =
      validateForm(
        nameInput.value,
        emailInput.value,
        passwordInput.value
      );


    showError(
      nameError,
      errors.name
    );


    showError(
      emailError,
      errors.email
    );


    showError(
      passwordError,
      errors.password
    );


    return (
      errors.name === "" &&
      errors.email === "" &&
      errors.password === ""
    );

  }


  if (signupForm) {

    signupForm.addEventListener(
      "submit",
      (event) => {

        event.preventDefault();


        const valid =
          validateCurrentForm();


        if (!valid) {

          if (successMessage) {
            successMessage.hidden = true;
          }

          return;

        }


        if (successMessage) {

          successMessage.textContent =
            "¡Cuenta creada correctamente! Ya puedes comenzar a organizar tus planes de cine.";

          successMessage.hidden = false;

        }


        signupForm.reset();


        showError(
          nameError,
          ""
        );


        showError(
          emailError,
          ""
        );


        showError(
          passwordError,
          ""
        );

      }
    );

  }


  /* =====================================================
     VALIDACIÓN EN TIEMPO REAL
     ===================================================== */

  if (nameInput) {

    nameInput.addEventListener(
      "input",
      () => {

        if (successMessage) {
          successMessage.hidden = true;
        }

        validateCurrentForm();

      }
    );

  }


  if (emailInput) {

    emailInput.addEventListener(
      "input",
      () => {

        if (successMessage) {
          successMessage.hidden = true;
        }

        validateCurrentForm();

      }
    );

  }


  if (passwordInput) {

    passwordInput.addEventListener(
      "input",
      () => {

        if (successMessage) {
          successMessage.hidden = true;
        }

        validateCurrentForm();

      }
    );

  }


  /* =====================================================
     BOTONES "CREAR PLAN"
     ===================================================== */

  const createPlanButtons =
    document.querySelectorAll(
      ".movie-card a[href='#registro']"
    );


  createPlanButtons.forEach(
    (button) => {

      button.addEventListener(
        "click",
        () => {

          const movieCard =
            button.closest(".movie-card");


          const movieTitle =
            movieCard?.querySelector("h3");


          if (
            movieTitle &&
            searchInput
          ) {

            /*
             * Guardamos temporalmente la película
             * seleccionada para utilizarla cuando
             * construyamos la pantalla de creación
             * del plan.
             */

            localStorage.setItem(
              "cinehub-selected-movie",
              movieTitle.textContent.trim()
            );

          }

        }
      );

    }
  );


  /* =====================================================
     ANIMACIÓN DE ENTRADA
     ===================================================== */

  const animatedElements =
    document.querySelectorAll(
      ".movie-card, .team-card, .plan-card"
    );


  animatedElements.forEach(
    (element, index) => {

      element.style.animationDelay =
        `${index * 0.04}s`;

      element.classList.add("fade-in");

    }
  );


  /* =====================================================
     INICIALIZACIÓN
     ===================================================== */

  filterMovies();

});