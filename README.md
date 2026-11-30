# TERRATECH — Presentación académica (HTML estático)

Sitio estático de presentación para la sustentación de la propuesta
**«Propuesta de implementación de un sistema web para optimizar la gestión,
asignación y seguimiento de tareas del personal en TERRATECH S.A.C.»**
(Autor: Mechán Eneque, Juan Enrique · noviembre de 2026).

11 diapositivas · ~7–8 min de explicación + 3–4 min de demostración.
Sin dependencias externas, sin CDN y sin servidor: todo es local y relativo.

## Abrir localmente

1. Copiar o extraer la carpeta `TERRATECH_PRESENTACION`.
2. Doble clic en `index.html` (funciona en `file://` y sin conexión).
3. Alternativa con servidor local: desde la carpeta,
   `python3 -m http.server 8000` y abrir `http://localhost:8000`.

## Controles

| Tecla / botón | Acción |
| --- | --- |
| `→` `←` `↑` `↓`, `Espacio`, `Av/Pág` | Siguiente / anterior |
| `Inicio` / `Fin` | Primera / última diapositiva |
| Botones **Anterior** / **Siguiente** | Navegar con el ratón |
| Indicador `01 / 11` | Número de diapositiva actual |
| `I` o botón **Índice** | Índice completo (clic para saltar) |
| `N` o botón **Notas** | Notas del expositor (ocultas por defecto) |
| `F` o botón **Pantalla completa** | Modo proyección |
| Clic en una captura | Ampliar a pantalla completa (`Esc` para cerrar) |
| `Esc` | Cerrar capa abierta (ampliación, índice, notas) |

Probado con teclado a 1366×768 y 1920×1080 (formato 16:9 adaptable).

## Publicar en GitHub Pages (solo este sitio)

1. Crear un repositorio nuevo en GitHub.
2. Copiar **el contenido** de esta carpeta a la raíz del repositorio
   (`index.html`, `styles.css`, `main.js`, `assets/`, `README.md`).
3. En el repositorio: **Settings → Pages → Source: Deploy from a branch**,
   rama `main`, carpeta `/ (root)` → **Save**.
4. Esperar la dirección `https://<usuario>.github.io/<repositorio>/`.

Publicar únicamente este sitio estático. No publicar la aplicación TERRATECH,
bases de datos, respaldos, credenciales, ZIP de auditoría ni notas privadas.
No se usa ninguna cuenta del estudiante desde este proyecto.

## Estructura

```
TERRATECH_PRESENTACION/
├── index.html      # 11 diapositivas + notas + índice
├── styles.css      # diseño editorial (azul noche #172230 · naranja #F57C00)
├── main.js         # navegación, notas con N, índice con F/I, ampliación
├── assets/         # capturas de la documentación 009-B (escenario ficticio)
└── README.md
```

## Contenido y fuentes

Secuencia de 11 diapositivas según `ARENA_Instrucciones_TERRATECH.md`.
Las capturas proceden de la documentación definitiva 009-B: las Docker de una
copia ficticia de ensayo (18080) y las de cotizaciones/servicios de un escenario
ficticio; **no representan datos reales**. Cifras y arquitectura según
`docs/PRUEBAS.md`, `docs/PORTABILIDAD.md`, `docs/TECNOLOGIAS.md`,
`docs/CONTEXTO.md`, `docs/SUSTENTACION.md` y `distribucion/demo/GUIA_DEMO.md`
del paquete final.
