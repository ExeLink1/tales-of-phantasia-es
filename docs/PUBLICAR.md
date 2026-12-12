# Publicar una nueva versión

Esta guía es para el mantenimiento de Exelink Studio.

1. Generar un parche de diferencia contra la ISO japonesa limpia indicada en la guía de instalación. No publicar imágenes de disco originales ni traducidas.
2. Usar VCDIFF sin compresión secundaria, con ventanas de destino de hasta 16 MiB y comprobación Adler-32.
3. Aplicar el parche al original con el EXE de Exelink Parches y comparar el SHA-256 de la ISO resultante contra la compilación que se pretende distribuir. Repetir con el motor Java de Android cuando esté disponible.
4. Pasar las pruebas de calidad pertinentes, en especial en los recursos que cambiaron. Si se modificó un opening, reproducirlo íntegramente con diferentes versiones de PPSSPP; confirmar hardware real cuando sea posible.
5. Crear una publicación (Release) con una etiqueta independiente por juego: `narikiri-stepNNNN`, `cross-stepNNNN`, o `exelink-parches-vN.N` para las herramientas.
6. Adjuntar el parche o ejecutable y su lista SHA-256. Escribir las notas con el modelo siguiente, indicando solo las pruebas realmente realizadas.
7. Actualizar README, CHANGELOG, manifiesto de descargas y las huellas de verificación después de probar los enlaces públicos.

Llamar a una versión «vigente» no significa que esté libre de todo error. Conservar el historial y responder a reportes con datos verificables.

## Plantilla de notas

### Añadido
- Características nuevas.

### Mejorado
- Ajustes de traducción, estilo o presentación.

### Corregido
- Problemas reparados y cómo reproducir el resultado.

### Comprobado
- Entornos probados, controles de integridad, partidas o recorridos revisados.

### Pendiente
- Entornos o incidencias todavía sin validar.

### Descarga
- Nombre y tamaño del parche.
- SHA-256 del original, parche y resultado.
