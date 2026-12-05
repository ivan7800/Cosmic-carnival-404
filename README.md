# COSMIC CARNIVAL-404 v0.2.0

Prototipo arcade original inspirado en el género cute-'em-up. No incluye ROM, personajes, imágenes, música ni código de los juegos de referencia.

## Jugar
- Abrir `JUGAR.html` directamente en un navegador moderno (versión autónoma generada).
- Para la versión modular y PWA: `python -m http.server 8080`, abrir http://localhost:8080.
- Flechas/WASD; Z o espacio dispara, X bomba, C mejora, P pausa. Mando estándar A/B/X/Start; controles táctiles.
- Recoge tres campanas doradas para mejorar el disparo; rosas reponen bombas. Dos tramos de 32 segundos y combate final. Las tres naves tienen velocidad, vida y cadencia diferentes.

## GitHub Pages
Subir el contenido de esta carpeta a un repositorio nuevo, rama `main`. En Settings > Pages > Source elegir GitHub Actions. El workflow ejecuta las pruebas y publica solo los archivos web. Si el primer workflow falla por falta de configuración, volver a ejecutarlo después de activar Pages.

## Arquitectura
- `src/engine.js`: simulación determinista de paso fijo, oleadas, proyectiles y colisiones.
- `src/art.js`: renderizado de arte pixel original, tres fondos con parallax, sprites diferenciados y HUD, 480×270.
- `src/main.js`: entrada, UI, audio sintetizado y récord local.
- `sw.js`: caché PWA; `manifest.webmanifest`: manifiesto.
- `JUGAR.html`: copia autónoma generada con `python build-standalone.py` (sin PWA).

## Verificación
`npm test` (Node 22): pruebas unitarias. `python tests/browser.py` requiere Playwright y Chromium instalado; prueba la versión HTTP y offline.

Estado: v0.2.0, prototipo visual. Motor, colisiones y campaña conservados. Arte original dibujado por código, sin recursos de terceros. Verificar Actions para resultados; pendiente aceptación visual humana, mando físico y campaña completa. REA no ejecutado.
