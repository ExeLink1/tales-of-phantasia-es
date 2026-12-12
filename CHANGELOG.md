# Historial de versiones

**Exelink Studio · Tales of Phantasia en español**

Las versiones históricas fueron numeradas retrospectivamente para ordenar las etapas de desarrollo. No representan descargas independientes si no se especifica. **Narikiri v0.6** y **Cross Edition v0.5** son las versiones vigentes. Las próximas actualizaciones tendrán numeración de versión y notas de lanzamiento.

## Narikiri Dungeon X

### v0.6 — Disponible · 12/12/2026
[Descargar y ver publicación](https://github.com/ExeLink1/tales-of-phantasia-es/releases/tag/narikiri-v0.6)

**Añadido**
- Siete imágenes explicativas del tutorial del armario y los menús adaptadas al español.
- Créditos de apertura/prólogo y elenco de 17 personajes con sus actores de voz localizados.
- Revisión de 30 gráficos únicos de ayuda, avisos, rótulos y tarjetas; 31 imágenes si se cuenta la copia de Proyecto PHANTASIA.

**Mejorado y corregido**
- Corrección de la P ornamental de «Proyecto PHANTASIA» en sus dos bancos, y versión del menú actualizada a 0.6.
- Adaptación de avisos naranjas de inventario, etiquetas de cámara, objetivos, resultados y ayudas de combate; SEMIAUTO y AUTO conservados como estaban.
- Conservación de posiciones, transparencia, formatos, paletas y tamaños descomprimidos nativos, sin aumentar la memoria requerida por los bancos nuevos.
- Opening subtitulado, corrección de Valhalla, nombre localizado y carátula horizontal sin cambios respecto de v0.5.

**Comprobado**
- 2.116 entradas de recursos, dos árboles ISO, 1.889 archivos CAB descomprimidos, 18 cargas de combate válidas y cero errores de auditoría.
- Cuatro pruebas del descompresor nativo de PSP sobre los bancos modificados y 20 pruebas de regresión de Valhalla.
- El nuevo parche reconstruye exactamente la ISO validada con xdelta3 y Exelink Parches para Windows.
- **Pendiente:** pruebas directas de juego de v0.6 en PSP física, PPSSPP NX y otros dispositivos, y prueba del APK instalado en Android. No se garantiza ausencia absoluta de errores.


### v0.5 — Versión anterior · 12/12/2026
[Descargar y ver publicación](https://github.com/ExeLink1/tales-of-phantasia-es/releases/tag/narikiri-v0.5)

**Corregido y mejorado**
- Opening completo: se recuperó la temporización AVC y el empaquetado PSMF nativos para evitar el corte prematuro.
- Se conservaron subtítulos en español y japonés romanizado, logo del final y audio original.
- Nombre del juego en el emulador: Tales of Phantasia: Narikiri Dungeon X.
- Carátula horizontal y corrección de Valhalla conservadas.

**Comprobado**
- Reproducción completa en PPSSPP 2.0 y 1.20.4; llegó al final en 1.17.1.
- 3.840 cuadros y 2.116 recursos verificados, con los otros diez videos idénticos al original.
- Aplicación del parche verificada byte por byte con Exelink Parches Windows, xdelta3 y el núcleo Java de Android.
- **Pendiente:** comprobar este opening en PSP física y PPSSPP NX.

### v0.4 — Estabilidad en Valhalla
- Corregido el bloqueo al entrar en Aldea de Valhalla después de obtener a Ifrit mediante una reserva de memoria alternativa, sin alterar el resto de recursos.
- Prueba con la partida recibida de la comunidad en PPSSPP 1.20.4.

### v0.3 — Arranque y compatibilidad
- Reubicación del opening subtitulado en su espacio nativo de ALL.DAT en lugar de depender de una copia añadida al final.
- Un jugador que había notificado la pantalla negra tras Namco confirmó que esta revisión iniciaba en su PSP física.

### v0.2 — Opening bilingüe y detalles de interfaz
- Subtítulos de opening en español y japonés romanizado; reconstrucción del video manteniendo audio, navegación y logo adaptado.
- Adaptación del aviso NEW a NUEVO, con refinamientos de tipografía, suavizado y fondo transparente.

### v0.1 — Primera etapa de localización
- Trabajo de traducción al español, revisión del diálogo y terminología.
- Adaptación de la identidad gráfica de menús, logotipos y presentación.

## Cross Edition

### v0.5 — Disponible · 12/12/2026
[Descargar y ver publicación](https://github.com/ExeLink1/tales-of-phantasia-es/releases/tag/cross-v0.5)

**Corregido y mejorado**
- Opening: reconstrucción de paquetes y marcas temporales con el transporte nativo de PSP.
- Se conservaron los subtítulos, audio original y carátula horizontal, además de las correcciones de v0.4.

**Investigado y comprobado**
- Reporte de cierre en Demitel: la partida rápida contenía diecisiete instrucciones de un truco de 60 FPS. Con una copia del estado sin esas instrucciones se repitió el combate en PC, usando PPSSPP 1.20.4 con JIT, intérprete y renderizado por software, sin reproducir el salto a cero.
- Se inspeccionaron 240 archivos de monstruos, bancos de audio y los puntos de código de FPS.
- Parche probado con Exelink Parches Windows, xdelta3 y el núcleo Java de Android; la ISO coincide exactamente con la compilación verificada.
- **Pendiente:** repetir el reporte de Demitel en Android ARM64, con trucos desactivados.

### v0.4 — Venecia y terminología
- Corregido el cierre al entrar en la armería de Venecia: se amplió y validó el almacenamiento del rótulo de ubicación.
- Se cambiaron 43 siglas HP/TP por PV/PT en 13 mapas, incluidas las explicaciones de cocina.
- Comprobación con la partida y lectura de los 623 bloques de diálogo de mapas, preservando los controles.

### v0.3 — Refinamiento gráfico y textual
- Limpieza de atlas de combate, alineación y tipografía de rótulos.
- Centrado de títulos de cuadros, corrección de saltos innecesarios en estrategia y conservación de alineaciones originales de opciones/descripciones.
- Terminología revisada y presentación gráfica adaptada.

### v0.2 — Interfaz y combate
- Adaptación y revisión de los textos gráficos de combate: pausa, objetivos, formación, objetos y avisos.
- Revisiones de recursos de batalla y correcciones tras las pruebas de inicio de combate.

### v0.1 — Primera etapa de localización
- Traducción y revisión de textos en español.
- Adaptación de la pantalla de título, logotipo Cross Edition, créditos e interfaz.

## Exelink Parches

### v1.0 — Disponible
[Descargar](https://github.com/ExeLink1/tales-of-phantasia-es/releases/tag/exelink-parches-v1.0)

- EXE portable Windows x64 y APK Android 8.0+.
- Motor VCDIFF/xdelta sin compresión secundaria con comprobación de sumas de ventana.
- Selección de original, parche y salida; protección de la ROM original.
- Ambos parches v0.5 verificados con el ejecutable Windows y el motor Java. Pendiente probar la app instalada en hardware Android.

---

Cada nueva publicación incluirá apartados de **Añadido**, **Mejorado**, **Corregido**, **Comprobado** y **Pendiente**, según corresponda.
