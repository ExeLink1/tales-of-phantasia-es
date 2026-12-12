# Historial de cambios

Las versiones conservan el identificador STEP utilizado durante el desarrollo para evitar confusiones con archivos anteriores. Las descargas actuales están en [Releases](https://github.com/ExeLink1/tales-of-phantasia-es/releases). El historial técnico anterior se registra como referencia; no implica que cada compilación histórica siga disponible para descargar.

## Narikiri Dungeon X

### STEP2523 — 11/12/2026 — versión vigente
**Corregido**
- El opening ya no se interrumpe al comienzo del tramo recodificado. Se preservaron los tiempos AVC originales y su empaquetado PSMF.
- Se conserva el título adaptado del final, los subtítulos en español/japonés romanizado y el audio original.
- El nombre en PARAM.SFO es ahora **Tales of Phantasia: Narikiri Dungeon X**.

**Comprobado**
- Reproducción completa en PPSSPP 2.0 y 1.20.4, sin fallos de decodificación, y finalización correcta en 1.17.1.
- 3.840 cuadros, 79 entradas de navegación y 2.116 recursos del juego verificados; los otros diez videos no cambiaron.
- Solo se modificaron el opening y el campo del título; se mantuvieron la carátula de 144×80, las partidas y la corrección de Valhalla.
- Queda pendiente repetir la reproducción directamente en PSP física y PPSSPP NX.

### STEP2520 — corrección de Valhalla
**Corregido**
- Bloqueo al entrar en Aldea de Valhalla después de obtener a Ifrit. El cargador intenta una zona de memoria alternativa si falla su primera reserva.
**Comprobado**
- Reproducción de la incidencia con la partida recibida en PPSSPP 1.20.4 y acceso al diálogo inicial de la aldea.
- Verificación de la reserva de memoria, preservación del resto de recursos y controles de regresión.

### STEP2519 — opening y arranque de PSP
**Mejorado**
- Reubicación del opening subtitulado en su espacio nativo de ALL.DAT; se evitó depender de una copia añadida al final del archivo.
- Un jugador que había notificado pantalla negra después de Namco confirmó que esta compilación iniciaba en su PSP física.

### STEP2518 — opening subtitulado
**Mejorado**
- Reconstrucción del video con los subtítulos, el audio y la navegación del formato de PSP.
- Esta revisión fue posteriormente sustituida por STEP2519 y STEP2523.

### Revisiones gráficas anteriores — STEP2514–2516
**Añadido y mejorado**
- Adaptación de NEW a NUEVO con diseño diagonal, tipografía y suavizado revisados.
- Corrección del fondo transparente del icono; ajustes de presentación sin alterar los demás iconos.

## Cross Edition

### STEP2522 — versión vigente
**Corregido**
- Sincronización del opening: reconstrucción de los paquetes y las marcas temporales con el transporte nativo.
- Se conservaron los subtítulos, el audio original y el icono horizontal.

**Investigado**
- Reporte de cierre durante un ataque en el combate contra Demitel: la partida rápida contenía instrucciones de un truco de 60 FPS.
- Con una copia del estado sin esas diecisiete instrucciones se repitió el combate en PC con PPSSPP 1.20.4, JIT, intérprete y renderizado por software; el salto a cero no se reprodujo. No se declara una corrección confirmada del reporte original de Android ARM64.
- Se revisaron los 240 archivos de monstruos y se comprobó que los recursos de audio de combate y las instrucciones de FPS de la ISO coincidían con el original.

### STEP2521 — Venecia y terminología
**Corregido**
- Cierre al entrar a la armería de Venecia: se amplió y limitó el almacenamiento del rótulo de ubicación para admitir el texto español.
- Se corrigieron 43 siglas HP/TP en 13 mapas, incluidas las explicaciones de cocina, por PV/PT.
**Comprobado**
- Prueba con la partida recibida y lectura de los 623 bloques de diálogo de mapas, conservando sus controles de texto.

### STEP2512 — revisión gráfica y de textos
**Mejorado**
- Ajustes de atlas de combate, alineación y limpieza de rótulos.
- Centrado de títulos de cuadros y corrección de saltos de línea innecesarios en estrategia, sin centrar las opciones y descripciones que deben permanecer alineadas como en el original.
- Conservación de la terminología en español y de la identidad gráfica adaptada.

## Exelink Parches

### v1.0 — primera versión
**Añadido**
- EXE portable para Windows x64 y APK para Android 8.0+.
- Motor VCDIFF/xdelta local, sin compresión secundaria, con comprobación de sumas de ventana.
- Selección de archivos de origen, parche y destino; protección del archivo original y mensajes de error.

---

Las próximas publicaciones incluirán una entrada con **Añadido**, **Mejorado**, **Corregido**, **Comprobado** y **Pendiente** cuando corresponda.
