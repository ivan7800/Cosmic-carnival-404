# COSMIC CARNIVAL-404 v0.7.0 — Cosmic Sound Orchestra

12 mundos, 36 sectores, 18 encuentros con jefes, 60 tipos de enemigos, 8 naves y 6 campanas. Campaña horizontal/vertical con cooperativo local, desbloqueo persistente de mundos y recuperación de recursos entre mundos. 18 siluetas de jefe y secuencias diferenciadas de dos fases, construidas con 23 patrones reutilizables. Objetivos terrestres (torreta, búnker, relé) con daño separado y recompensas. Los escenarios usan 12 familias de decoración original con variaciones por sector.

## Controles
P1 WASD/flechas, Z/espacio fuego, X bomba, C mejora. V ataque de superficie. P2 IJKL, N/M/O/U. Mandos A/B/X/Y/Start. Táctil P1. P pausa. El menú permite empezar en mundos desbloqueados.

## Ejecutar
Abrir JUGAR.html o servir la raíz con python -m http.server 8080. Node 22: npm test. GitHub Pages: Settings > Pages > Source > GitHub Actions. Se valida código y renderizado real antes del despliegue.

## Límites
No se ha medido duración humana ni verificado balance completo. Las pruebas de progresión acelerada fuerzan daño a jefes y no equivalen a jugar una campaña real. Sin REA ejecutado. Sin assets de terceros.

## Twin Squadron
Campaña, entrenamiento sin pérdida de vidas, Boss Rush de 18 jefes y supervivencia de oleadas infinitas. B/Y (P1/P2) o LB para enlace: ambos cerca (58 px) y pulsando enlace cargan un disparo combinado; al caer un compañero, el superviviente se acerca a 38 px y mantiene enlace 2 s para revivirlo. Puntuación individual y total; el ataque conjunto reparte puntos. Récord por modo, entrenamiento sin récord. Vista previa animada de naves. El modo alternativo no desbloquea mundos.

## Audio
24 temas originales (12 mundos y 12 temas de jefe), sintetizados con Web Audio, capas adaptativas y mezcla persistente. Consulta SOUNDTRACK.md. Música 25% y efectos 45% por defecto; no requiere descargas.
