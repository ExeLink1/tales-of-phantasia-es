# Cómo instalar los parches de Tales of Phantasia en español para PSP y PPSSPP

Para jugar **Narikiri Dungeon X** o **Cross Edition** en español latino, descargá el parche de [Exelink Studio](https://github.com/ExeLink1/tales-of-phantasia-es) que corresponda y aplicalo en Windows o Android. Después podés pasar la ISO resultante a tu PSP o abrirla en PPSSPP.

## Base compatible con los dos parches

**Una sola ISO original para los dos juegos.** Usá tu copia limpia de **Tales of Phantasia - Narikiri Dungeon X (Japan)** para PSP (disco ULJS00293). La edición japonesa incluye Narikiri Dungeon X y Tales of Phantasia: Cross Edition; por eso **los dos parches usan exactamente el mismo archivo original**.

No necesitás una ROM japonesa distinta de Cross Edition, ni tenés que aplicar los parches uno encima del otro. No uses un archivo CSO ni una ISO ya modificada.

| Característica | Valor |
| :--- | :--- |
| Formato | ISO |
| Tamaño exacto | 1.171.161.088 bytes |
| SHA-256 | `C77F8B5C53531471FBE6E770AC623C1B1470A88F2C21341821139002906AD137` |

Aunque el nombre del archivo puede variar, el tamaño y la huella deben coincidir.

### Elegí el juego que querés obtener

| Archivo de entrada | Parche | Nombre de salida sugerido |
| :--- | :--- | :--- |
| ISO japonesa original ULJS00293 | [`Narikiri-Dungeon-X-ES-v0.6.xdelta`](https://github.com/ExeLink1/tales-of-phantasia-es/releases/download/narikiri-v0.6/Narikiri-Dungeon-X-ES-v0.6.xdelta) | `Narikiri Dungeon X ES v0.6.iso` |
| ISO japonesa original ULJS00293 | [`Cross-Edition-ES-v0.5.xdelta`](https://github.com/ExeLink1/tales-of-phantasia-es/releases/download/cross-v0.5/Cross-Edition-ES-v0.5.xdelta) | `Cross Edition ES v0.5.iso` |

**Para tener ambos juegos:** aplicá Narikiri al original, guardá su ISO y luego elegí de nuevo el original japonés (no el resultado de Narikiri). Aplicá Cross y guardalo con otro nombre. Cada parche produce una ISO independiente. No sobrescribas la base ni combines parches.

### Windows
1. Descargá el archivo EXE portable y el xdelta elegido en [Releases](https://github.com/ExeLink1/tales-of-phantasia-es/releases).
2. Ejecutá Exelink Parches, seleccioná el original, el parche y un destino distinto.
3. Pulsá **Aplicar parche** y esperá la confirmación. No sobrescribas tu copia original.
4. Abrí la ISO nueva con PPSSPP o transferila a tu PSP.

### Android
1. Descargá el APK de la publicación oficial y el xdelta elegido.
2. Instalá Exelink Parches (Android 8.0+). Si Android pide autorizar la instalación desde esa fuente, revisá que el archivo proceda de esta publicación y desactivá el permiso después.
3. Seleccioná la ISO original y el parche. Aplicá el parche y pulsá **Guardar resultado**.
4. Abrí la ISO guardada en el emulador. Reservá espacio suficiente para el archivo original, el parche, el resultado y los archivos temporales.

## Verificar el resultado
| ISO generada | Tamaño | SHA-256 |
| :--- | ---: | :--- |
| Narikiri Dungeon X v0.6 | 1.116.188.672 bytes | `F0C72F2153AAE7551FEE0C0CD35163A1F63DF6AA6219D040609EA70AD62D8872` |
| Cross Edition v0.5 | 351.836.160 bytes | `4AEF970518333792C4100422D317789240950B76C32C34D0C68513F0A7C1DBA0` |

En Windows podés comprobar SHA-256 con PowerShell:

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath "C:\ruta\archivo.iso"
```

Los parches se distribuyen en formato xdelta/VCDIFF sin compresión secundaria, con sumas de comprobación. No son compatibles con cualquier revisión o archivo modificado.

## Actualizar
Para obtener otra versión, descargá su parche y aplicalo nuevamente a la **ISO japonesa limpia**. Conservá tus partidas normales guardadas dentro de PSP/SAVEDATA y hacé una copia de seguridad. No se garantiza que un estado rápido del emulador creado con una compilación anterior sea compatible: cargá desde el menú Continuar siempre que sea posible.

Si la aplicación informa que el archivo no coincide o el emulador detecta un fallo, no fuerces el archivo. Confirmá los hashes, desactivá trucos/plugins y reportá el dispositivo y los pasos para reproducir el problema.

## Adjuntar una partida

Si el error ocurre durante el juego, nos ayuda mucho recibir una partida guardada **justo antes del fallo**. Así podemos repetir tus pasos y probar la corrección. Si no tenés una partida a mano, igual podés [reportar el error](https://github.com/ExeLink1/tales-of-phantasia-es/issues/new?template=reporte.yml).

1. **Buscá el guardado.** En PSP o PPSSPP, abrí `PSP/SAVEDATA` y buscá la carpeta de esa partida. El nombre empieza por `ULJS00293`. Si hay varias, compará la fecha y la hora con las del menú **Continuar**.
2. **Prepará el ZIP.** Comprimí una copia de esa carpeta completa, con todos sus archivos. Conservá el original. Si solo tenés un guardado rápido de PPSSPP, comprimí el archivo `.ppst` correspondiente de `PSP/PPSSPP_STATE` e indicá la versión exacta del emulador.
3. **Revisá el contenido antes de subirlo.** El reporte y sus adjuntos serán públicos. Dejá fuera la ISO, las demás partidas y cualquier dato personal.
4. **[Abrí el formulario de error](https://github.com/ExeLink1/tales-of-phantasia-es/issues/new?template=reporte.yml)** y adjuntá el ZIP de hasta 25 MB en **Partida guardada antes del error**. Indicá qué hacer después de cargarla, por ejemplo, a qué lugar entrar o con qué personaje hablar.

Si no encontrás la carpeta, consultá [dónde guarda las partidas PPSSPP](https://www.ppsspp.org/docs/troubleshooting/my-saves-wont-load/).
