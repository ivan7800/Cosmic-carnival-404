# Complete Edition — 1.0.0-rc.4

Candidata de lanzamiento, no GOLD. Distribución autónoma: descomprimir ZIP y abrir JUGAR.html en un navegador de escritorio. No requiere instalación, dependencias externas ni servidor. Alternativamente, servir la raíz con `python -m http.server 8080`. En móvil se recomienda servir por HTTPS. La PWA necesita un primer acceso online. En Safari/iOS, audio requiere interacción y pantalla completa depende del navegador.

## Contenido
12 mundos, 36 sectores, 18 encuentros con jefes, 60 enemigos aéreos, 8 naves, 24 temas originales, 5 modos, 14 logros, 86 fichas, cooperativo local y clasificación local.

## Ajuste de dificultad
Historia Relax recupera una vida (sin exceder el máximo de la nave) y asegura una bomba entre sectores del mismo mundo. No revive compañeros en esa transición. Normal, Experto y Arcade conservan las reglas anteriores. Al perder en Historia se selecciona el mundo alcanzado si está desbloqueado. Las partidas siguen registrándose por modo/dificultad/equipo.

## Reproducir
Node 22: `npm test`; `node tests/balance.mjs` genera dist/BALANCE.json con 24 partidas de bots, sin alterar vidas, tiempo ni estado de juego. `python build-standalone.py` y `python build-release.py` generan el ZIP y SHA-256. Los resultados del bot son mediciones de una estrategia automatizada, no garantías de balance humano.

## Criterios GOLD
Prueba manual de campaña normal y relax; experiencia visual y musical; mandos físicos y móvil; publicación Pages verificada. Sin REA ejecutado. Los récords locales son editables por el cliente, no son competitivos en línea. No se asigna nota de calidad sin aceptación.

## RC2 visual update
See ART-DIRECTION.md. No gameplay rules changed.

## RC3
See CARNIVAL.md for new optional events, scoring, boss spectacle, endings and haptics.

## RC4
See FINAL-POLISH.md. Hardware and full human campaign remain acceptance gates.
