# COSMIC CARNIVAL-404 v0.1.0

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
- `src/art.js`: renderizado de arte original provisional, 480×270.
- `src/main.js`: entrada, UI, audio sintetizado y récord local.
- `sw.js`: caché PWA; `manifest.webmanifest`: manifiesto.
- `JUGAR.html`: copia autónoma generada con `python build-standalone.py` (sin PWA).

## Verificación
`npm test` (Node 22): pruebas unitarias. `python tests/browser.py` requiere Playwright y Chromium instalado; prueba la versión HTTP y offline.

Estado: prototipo, no versión final. Pruebas unitarias 11/11. Smoke UI Chromium con código incrustado: inicio, render, teclado, pausa y audio sin excepciones. Navegación HTTP local bloqueada por política del entorno de pruebas; PWA/offline y despliegue no comprobados. Mando físico y táctil no comprobados. REA no ejecutado (CLI ausente y Node local 22.16 inferior al mínimo indicado en la documentación de REA). No se ha publicado en GitHub. Gráficos y música provisionales, sin cooperativo, modos adicionales ni campaña de doce mundos.
