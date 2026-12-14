# Tales of Phantasia: Cross Edition en español · v0.5

Este parche de [Exelink Studio](https://github.com/ExeLink1/tales-of-phantasia-es) traduce al español latino la aventura de Cress y Mint para PSP y PPSSPP. Podés iniciar Cross Edition directamente desde su propia ISO.

![Tales of Phantasia: Cross Edition](../../assets/cross-feature.jpg)

## Corregido y mejorado
- Se reconstruyó el transporte del opening y la sincronización respetando la estructura original de PSP.
- Conserva subtítulos, audio y carátula horizontal.
- Incluye las correcciones anteriores de Venecia: límite del rótulo de la armería y 43 reemplazos HP/TP por PV/PT en 13 mapas.
## Investigado y comprobado
- Reporte de cierre durante un ataque de Demitel: el estado recibido conservaba instrucciones de un truco de 60 FPS. Tras retirar esas instrucciones en una copia, el cierre no se reprodujo en PC con PPSSPP 1.20.4.
- Se revisaron los 240 archivos de monstruos y los bancos de audio. No se declara confirmada la corrección del reporte en Android ARM64.
- El parche genera una ISO idéntica a v0.5; comprobado con Exelink Parches de Windows, xdelta3 y el motor Java que usa la app Android.
## Descargar y aplicar
Descargá `Cross-Edition-ES-v0.5.xdelta` (16.8 MiB).
Aplicalo sobre tu **ISO japonesa limpia de Tales of Phantasia - Narikiri Dungeon X (Japan)** (ULJS00293), la misma que utiliza el parche de Narikiri. Este parche genera solamente Cross Edition en español. Si querés Narikiri, volvé a seleccionar el original japonés y aplicá su parche por separado. No combines los parches.
- SHA-256 del original: `C77F8B5C53531471FBE6E770AC623C1B1470A88F2C21341821139002906AD137`
- SHA-256 del parche: `3B4893FD7CAB503AD9127D67E163745C929EF0ECF30DD2936F14447DAD38845A`
- SHA-256 del resultado: `4AEF970518333792C4100422D317789240950B76C32C34D0C68513F0A7C1DBA0`
[Guía](https://github.com/ExeLink1/tales-of-phantasia-es/blob/main/docs/INSTALACION.md) · [Parcheador Windows/Android](https://github.com/ExeLink1/tales-of-phantasia-es/releases/tag/exelink-parches-v1.0)
