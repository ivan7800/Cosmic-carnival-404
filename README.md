# COSMIC CARNIVAL-404 v1.0.0 — Complete Edition

12 mundos, 36 sectores, 18 encuentros con jefes, 60 tipos de enemigos, 8 naves y 7 colores de campanas. Campaña horizontal/vertical con cooperativo local, desbloqueo persistente de mundos y recuperación de recursos entre mundos. 18 siluetas de jefe y secuencias diferenciadas de dos fases, construidas con 23 patrones reutilizables. Objetivos terrestres (torreta, búnker, relé) con daño separado y recompensas. Los escenarios usan 12 familias de decoración original con variaciones por sector.

## Controles
P1 WASD/flechas, Z/espacio fuego, X bomba, C mejora. V ataque de superficie. P2 IJKL, N/M/O/U. Mandos A/B/X/Y/Start. Táctil P1. P pausa. El menú permite empezar en mundos desbloqueados.

## Ejecutar
Abrir JUGAR.html o servir la raíz con python -m http.server 8080. Node 22: npm test. GitHub Pages: Settings > Pages > Source > GitHub Actions. Se valida código y renderizado real antes del despliegue.

## Límites
No se ha medido duración humana ni verificado balance humano completo. La matriz automatizada de RC4 consiguió 23 victorias en 24 partidas. Las pruebas de progresión acelerada fuerzan daño a jefes y no equivalen a jugar una campaña real. Sin REA ejecutado. Sin assets de terceros.

## Twin Squadron
Campaña, entrenamiento sin pérdida de vidas, Boss Rush de 18 jefes y supervivencia de oleadas infinitas. B/Y (P1/P2) o LB para enlace: ambos cerca (58 px) y pulsando enlace cargan un disparo combinado; al caer un compañero, el superviviente se acerca a 38 px y mantiene enlace 2 s para revivirlo. Puntuación individual y total; el ataque conjunto reparte puntos. Récord por modo, entrenamiento sin récord. Vista previa animada de naves. El modo alternativo no desbloquea mundos.

## Audio
24 temas originales (12 mundos y 12 temas de jefe), sintetizados con Web Audio, capas adaptativas y mezcla persistente. Consulta SOUNDTRACK.md. Música 25% y efectos 45% por defecto; no requiere descargas.

## Arcade Deluxe
Historia con 12 diálogos breves, Arcade desde mundo 1 sin restauración automática, entrenamiento, Boss Rush y supervivencia. Galería de 86 entradas, 14 logros, cinco mejores puntuaciones locales por modo/dificultad/equipo, CRT opcional. En el primer sector de los mundos 2–12, pulsa tierra + mejora entre los segundos 5 y 9 para abrir un desvío de bonificación dentro del sector (no es un mapa independiente). Los logros y récords se guardan al terminar o salir al menú; entrenamiento excluido.

## Quality & Polish
Entradas por fuente física y pulsaciones pendientes; colisión por segmento y orden de impacto; corrección de bajas en transición; mezcla segura ante error de audio; normalización de clasificaciones; caché PWA versionada. Tras actualizar, cierra las pestañas antiguas para activar la nueva versión. El modo entrenamiento se prueba de principio a fin mediante un bot que solo genera entradas, sin alterar vida de jefes. No certifica dificultad humana.

## Complete Edition RC1
Consulta RELEASE-CANDIDATE.md. Historia Relax recupera una vida y al menos una bomba entre sectores del mismo mundo. ZIP autónomo reproducible, pruebas de las 24 pistas en Chrome y matriz de 24 partidas de bots con daño habilitado.

## RC2 — Pixel Art Premium
Visual update only: engine, campaign, hitboxes, controls and music remain byte-for-byte unchanged. Original pixel-grid artwork built in code; no promotional concept sheets used as game textures. Eight ship designs: rabbit, dolphin, cargo penguin, lunar cat, circus rocket, dragon, fairy carousel and tanuki saucer; original pilot names and combat statistics preserved. 60 individually specified enemy forms with four indexed animation frames (not every frame changes every form). All 18 bosses have rebuilt raster silhouettes, with distinct normal/rage visuals and cached animation poses. Attack phases preserved. 12 authored environmental landmarks placed across all 36 sectors, layered scrolling and sector variation, plus detailed bells, shots, explosion particles and HUD. Render-only shapes do not change collision geometry. New sprites use a bounded lazy cache of pixel runs (32 ship tiles, up to 240 enemy tiles and 144 boss tiles). No external assets or runtime dependencies. The automatic render hashes verify coverage/distinct output, not aesthetic quality. Physical GPU performance and visual acceptance remain manual.


## RC3 — The Ultimate Carnival
See CARNIVAL.md for 36 optional carnival events, bell chains, rainbow bells, boss warnings and cosmetic breaks, endings and optional vibration. Scores differ from RC2.

## RC4 — Final Polish
See FINAL-POLISH.md. Cached raster sprites and bells, safe controller edge actions, explicit PWA updates and regression checks.

## Complete Edition 1.0.0
Consulta RELEASE.md para instrucciones de distribución, evidencia de RC4 y requisitos pendientes de aceptación manual. El código de juego se conserva íntegro.
