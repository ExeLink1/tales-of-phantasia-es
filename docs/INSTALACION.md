# Guía de instalación

## Base compatible con los dos parches

Usá una copia limpia de **Tales of Phantasia - Narikiri Dungeon X (Japan)** para PSP (disco ULJS00293), que contiene los dos juegos. No uses un archivo CSO ni uno ya parcheado.

| Característica | Valor |
| :--- | :--- |
| Formato | ISO |
| Tamaño exacto | 1.171.161.088 bytes |
| SHA-256 | `C77F8B5C53531471FBE6E770AC623C1B1470A88F2C21341821139002906AD137` |

Aunque el nombre del archivo puede variar, el tamaño y la huella deben coincidir. Los dos parches se aplican a esa ISO limpia de manera independiente; no se aplica el de Cross sobre el de Narikiri, ni viceversa.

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
