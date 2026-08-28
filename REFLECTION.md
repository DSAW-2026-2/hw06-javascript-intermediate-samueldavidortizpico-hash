# Reflexión técnica: `reduce()`

Usé `reduce()` para construir el panel de estadísticas de CineHub. En una sola operación calcula el total de películas, suma sus calificaciones y agrupa cuántas pertenecen a cada género.

## Alternativa con `forEach()`

```js
const stats = { total: 0, rating: 0, genres: {} };

movies.forEach((movie) => {
  stats.total += 1;
  stats.rating += movie.rating;
  stats.genres[movie.genre] = (stats.genres[movie.genre] || 0) + 1;
});
```

## Implementación usada con `reduce()`

```js
const stats = movies.reduce((summary, movie) => ({
  total: summary.total + 1,
  rating: summary.rating + movie.rating,
  genres: {
    ...summary.genres,
    [movie.genre]: (summary.genres[movie.genre] || 0) + 1
  }
}), { total: 0, rating: 0, genres: {} });
```

Elegí `reduce()` porque deja explícito que el arreglo de películas se transforma en un único resumen. Con `forEach()` tendría que crear y mutar un objeto fuera del método; con `reduce()` el acumulador y su valor inicial quedan juntos y el resultado es más fácil de entender.
