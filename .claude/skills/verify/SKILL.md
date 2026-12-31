---
name: verify
description: Cómo arrancar y verificar en runtime las páginas de este proyecto Astro (labs).
---

# Verificación de labs (Astro)

## Arranque

```bash
npm run dev   # astro dev; puerto 4321, o el siguiente libre (mira la salida: puede ser 4322)
```

Sin build previo ni variables de entorno. Las páginas viven en `src/pages/*.astro`
y se sirven en `http://localhost:<puerto>/<nombre>` (p. ej. `/keyland`).

## Conducir la app

- Superficie GUI: usar las herramientas de Chrome (`mcp__claude-in-chrome__*`).
- Keyland: el teclado físico funciona con un `keydown` global — basta hacer clic
  en la página y usar `computer type`. Las funciones del script son globales
  (`<script is:inline>`), así que desde `javascript_tool` se puede saltar a
  cualquier frase con `startSentence(indice)` y leer estado (`currentSentence`,
  `queue`, `sentenceDisplay`).
- Completar una frase suma estrellas reales en `localStorage`
  (`keyland_stars_v1`) del perfil del usuario: evitarlo o restaurar el valor.

## Trampas conocidas

- El usuario suele tener su propio `astro dev` corriendo en 4321: el tuyo caerá
  en 4322. Al limpiar, **no uses `pkill -f "astro dev"`** (mata también el
  suyo); mata solo el task en background que lanzaste.
- `resize_window` puede no surtir efecto (ventana en pantalla completa). Para
  probar refit responsivo: estrechar `.layout` por JS y despachar
  `new Event("resize")`.
