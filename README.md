# HW06 - JavaScript intermedio

Proyecto CineHub para DSAW, Universidad de La Sabana. Esta entrega implementa una cartelera dinámica para que los usuarios encuentren una película y organicen su salida al cine.

## Funcionalidades

- Catálogo de 20 películas con título, género, calificación, duración, cine, formato, año y póster.
- Búsqueda en tiempo real por título.
- Filtros independientes por género, cine y formato.
- Orden por título A-Z, título Z-A, calificación y duración; el orden conserva los filtros activos.
- Panel de estadísticas con total de películas, promedio de calificación y conteo por género.
- Modo oscuro persistente y acceso rápido al buscador con `Ctrl + K`.

## Métodos de arreglos

`app.js` usa `filter()` para seleccionar películas, `map()` para crear las tarjetas y opciones de filtros, y `reduce()` para construir las estadísticas y valores únicos de los selectores. No usa ciclos `for` ni `forEach`.

## Archivos principales

```text
index.html       Interfaz de la cartelera
data.js          Dataset de películas
app.js           Renderizado, filtros, ordenamiento y estadísticas
styles/          Estilos de CineHub
images/          Pósteres locales de las 20 películas del catálogo
REFLECTION.md    Decisión técnica sobre reduce()
AI-LOG.md        Registro de asistencia de IA
```

## Publicación

El repositorio debe publicarse con GitHub Pages para la calificación. Después de confirmar y subir los cambios, la dirección del proyecto será la que GitHub Pages muestre en la sección **Settings > Pages** del repositorio.
