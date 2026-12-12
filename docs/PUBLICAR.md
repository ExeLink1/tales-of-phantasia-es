# Publicar una nueva versión

El changelog usa la numeración pública que aparece en el menú de los juegos: v0.1, v0.2, ... v0.5, etc. El parcheador tiene su propia numeración.

1. Generar el parche de diferencia contra la ISO japonesa limpia indicada en la guía de instalación. No publicar imágenes de disco originales ni traducidas.
2. Usar VCDIFF sin compresión secundaria, ventanas de hasta 16 MiB y comprobación Adler-32.
3. Verificar el parche con el EXE de Exelink Parches y el motor Java de Android, comprobando SHA-256 del resultado.
4. Ejecutar las pruebas de calidad pertinentes. Si cambió el opening, reproducirlo íntegramente con distintas versiones de PPSSPP; comprobar PSP física/NX cuando estén disponibles.
5. Publicar con la numeración de versión del menú. Usar etiquetas separadas: meramente como ejemplo, `narikiri-v0.6`, `cross-v0.6` y `exelink-parches-v1.1`.
6. Adjuntar el archivo xdelta con el nombre del juego y su versión. Registrar las huellas SHA-256 del original, parche y resultado.
7. Actualizar README, CHANGELOG, descargas.json, SHA256SUMS y las notas. Verificar los enlaces públicos y no publicar una mejora como comprobada si aún falta probarla.

## Plantilla de notas

### Añadido
- Funciones y características nuevas.

### Mejorado
- Ajustes de traducción, presentación o rendimiento.

### Corregido
- Problemas resueltos, con el contexto necesario.

### Comprobado
- Plataformas, pruebas, recursos y recorridos verificados.

### Pendiente
- Incidencias o entornos aún no validados.

### Descarga
- Nombre de archivo, tamaño y huellas SHA-256.
