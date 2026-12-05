# COSMIC CARNIVAL-404 — Complete Edition 1.0.0

Fecha de lanzamiento: 5 de diciembre de 2026.
Base de código aprobada para el cierre: RC4, commit eecc0100fad99e237b1bd4713eec00f5134633e9.

## Distribución
- Web: https://ivan7800.github.io/Cosmic-carnival-404/
- Autónoma: descomprimir el ZIP y abrir JUGAR.html en un navegador de escritorio. En móvil se recomienda HTTPS.
- PWA: primer acceso online. Cerrar las otras pestañas del juego y activar la actualización desde el menú cuando esté disponible.

## Inventario
12 mundos, 36 sectores, 60 enemigos aéreos, 18 jefes, 8 naves, 24 temas originales, 5 modos, 7 colores de campanas, 36 acontecimientos opcionales, 4 desenlaces, 14 logros, 86 fichas de galería y cooperativo local.

## Alcance del cierre
Sin modificaciones de los módulos JavaScript de juego, arte, audio, controles ni dificultad respecto de RC4. Se actualizan exclusivamente metadatos de versión, identificador de caché, empaquetado y documentación. Se mantienen los datos guardados y récords locales. Los récords anteriores a RC3 no son directamente comparables con los actuales.

## Evidencia de RC4
GitHub Actions 47517939006: 501 pruebas de Node superadas; 716 comparaciones RGBA exactas de sprites; 271251 llamadas de rectángulo frente a 716 drawImage en la comparación de sprites; 86 sprites distintos y 36 sectores/acontecimientos renderizados; pruebas de audio, menú, PWA y autónoma. Matriz de 24 partidas automatizadas: Relax 8/8, Normal 8/8, Experto 7/8. Despliegue RC4 confirmado en ejecución 47518040668. La versión 1.0 repite las verificaciones en CI.

## Aceptación y límites
La versión 1.0 se prepara por autorización de continuar del usuario, no como certificación de ausencia de defectos. Pendiente: partida humana completa, percepción audiovisual, mandos físicos y vibración, FPS en equipos reales y compatibilidad en dispositivos móviles. El rendimiento de dibujo medido no equivale a FPS. Las partes dañadas de jefes son cosméticas, los desvíos no son mapas independientes y los finales son paneles narrativos. REA CLI no instalada; no ejecutada. La denominación GOLD queda reservada a la aceptación manual.

## Reproducir
Node 22: npm test; node tests/balance.mjs. Python: python build-standalone.py; python build-release.py. El ZIP reproducible incluye SHA-256 separado en dist/SHA256SUMS.txt. No hay servicios externos ni dependencias runtime.
