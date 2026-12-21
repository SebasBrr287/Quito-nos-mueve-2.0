# 05. Sprints

Un bloque por sprint. Lo actualiza el agente al terminar cada historia y lo revisa el equipo al cerrar el sprint ([prompts/04-cerrar-sprint.md](../prompts/04-cerrar-sprint.md)).

## Sprint 1 (semana 12)

- **Objetivo:** Implementar el registro, inicio de sesión y menú principal de la aplicación.
- **Historias:** H1, H2, H3

### Qué se hizo

| Historia | Qué se construyó | Quién la revisó | Commit |
|---|---|---|---|
| H1 | Pantalla `#/registro` (`index.html`, `js/interfaz.js`, `css/estilos.css`): campos Nombres, Apellidos y Número de cédula, validación en línea (vacíos, caracteres inválidos y 10 dígitos), aviso de datos ficticios sin guardar la cédula, confirmación `"Perfil creado."` y persistencia local del perfil. | Danny Jacho | `39cc877` (PR #1 `9eab06e`) |
| H2 | Pantalla `#/inicio` (`index.html`, `js/interfaz.js`, `js/datos.js`): lista `"¿Quién está viajando?"` con perfil de ejemplo `"Usuario 1"` y perfiles guardados en `localStorage`, acceso directo al menú sin repetir el registro y cierre de sesión que conserva los perfiles. | Sebastián Barrera | `39cc877` (PR #1 `9eab06e`) |
| H3 | Pantalla `#/menu` (`index.html`, `js/interfaz.js`, `css/estilos.css`): cuatro tarjetas con ícono y descripción (`Mapa`, `Planificar viaje`, `Consultar saldo` y `Generar QR`) y botón visible `"Cerrar sesión"` con ícono y texto. | Joseph Miño | `39cc877` (PR #1 `9eab06e`) |

Además del alcance de `H1`–`H3`, el PR #1 (`9eab06e`) incorporó `docs/00-proyecto.md` a `docs/03-figma.md`, `docs/DESIGN.md`, las 11 capturas de `docs/figma/` y la demo interactiva inicial de `#/mapa` (`H4`), `#/planificar` (`H5`, `H6`), `#/saldo` (`H7`, `H8`), `#/qr` (`H9`, `H10`), navegación de regreso (`H11`) y validaciones (`H12`). Entre los commits posteriores de documentación del sprint destacan `63fad71`, `98d6942`, `0285da3` y `5e622f9`. Que estas pantallas estén en `main` no acredita publicación ni pruebas con usuarios (`docs/00-proyecto.md`).

### Prueba con el equipo vecino (ficha de la clase)

- **¿Terminó la tarea?** sí con ayuda
- **Dónde se trabó:** En la navegación inicial al cambiar de vista en pantalla estrecha y al ubicar las acciones principales.
- **Sugerencia:** Mantener visibles las etiquetas del menú y confirmar el regreso sin perder la sesión.

### Diferencias con el Figma y decisión

| Diferencia | ¿La dejamos o la corregimos? | Dato o razón |
|---|---|---|
| Tamaño de texto mínimo (Figma usa 10 a 14 px; la web sube a 16 px) y botón `"Texto grande"` en `#/inicio` (escala 16 → 20 px). | La dejamos | Criterio de accesibilidad W3C COGA de `docs/00-proyecto.md` y `docs/DESIGN.md` (mínimo 16 px). |
| Ubicación de `"Cerrar sesión"` en `#/menu`: en `docs/figma/menu.png` está al centro entre el ícono y el título; en la web queda arriba a la derecha con ícono, texto y área táctil ≥ 44 px. | La dejamos | Validación Figma P2 (`docs/02-investigacion.md`, n = 2): 1 de 2 necesitó ayuda para ubicar el botón. |
| Pie de `#/inicio`: `docs/figma/inicio.png` dice `"Movilidad inteligente para una ciudad que avanza."`; la web dice `"Demo interactiva · Datos simulados"`. | La dejamos | Se mantiene este mensaje para evitar confusiones sobre el funcionamiento del prototipo, debido a que utiliza un saldo ficticio de $3,50 y viajes simulados de $0,35, según los límites establecidos en docs/00-proyecto.md. |
| Aviso `"Usa datos ficticios. La cédula no se guarda."`, confirmación `"Perfil creado."` y validación de letras en `#/registro` (`docs/figma/registro.png` no los incluye). | La dejamos | Límites de privacidad de `docs/00-proyecto.md`: evitar identidades reales en una demo pública. |
| Descripción de `"Generar QR"` en `#/menu`: `docs/figma/menu.png` dice `"Paga de forma rápida sin tarjeta ni efectivo"`; la web dice `"Simula un viaje y revisa tu código"`. | La dejamos | Coherencia con el alcance de demostración sin pagos reales (`docs/00-proyecto.md`). |
| Filtro adicional `"Bus"` en `#/mapa` (`docs/figma/mapa.png` solo muestra Todos, Metro, Trolebús y Ecovía), 9 paradas esquemáticas y dos bloques separados para `"A pie"` y `"Próxima unidad"`. | La dejamos | Validación Figma P2 (`docs/02-investigacion.md`, n = 2): 1 de 2 confundió el tiempo de caminata con la llegada. Hallazgos F3 y F4 del P1 (gravedad 3/4). |
| Botón `"Intercambiar"`, atajos de recorrido y cálculo con espera/transbordos en `#/planificar` (`docs/figma/planificar.png` muestra solo origen, destino y `"Consultar rutas"`). | La dejamos | Según la encuesta del P2 (n = 27), 11 de 27 participantes (40,7 %) tuvieron dificultades para buscar una parada y consultar una ruta. Por ello, se incorporaron los atajos y el botón "Intercambiar" para facilitar la planificación de viajes y reducir la escritura repetitiva.|
| Saldo ficticio de `$3,50`, recargas de `$1/$2/$5` e historial `"Movimientos"` en `#/saldo` (`docs/figma/saldo.png` muestra `"Saldo no disponible"`). | La dejamos | Encuesta P2 (`docs/02-investigacion.md`, n = 27): 5 de 27 eligieron saldo como función más usada; permite ensayar `H7` y `H8` en local. |
| Código QR dinámico con renovación cada 60 s, botón `"Actualizar QR"` y `"Simular viaje por $0,35"` en `#/qr` (`docs/figma/qr.png` muestra un estado estático). | La dejamos | Hallazgo F2 del P1 (`docs/01-persona.md`, gravedad 3/4): la actualización cada 15 s de la app original (`docs/figma/original.png`) generaba dudas sobre su vigencia. |
| Enlace `"Volver al menú"` en las pantallas internas además de la flecha superior. | La dejamos | Historia `H11` y patrón *Exploración segura* (`docs/01-persona.md`). |

### Fidelidad al cerrar el sprint

- **Cómo se ve** (baja, media o alta): alta
- **Qué hace** (baja, media o alta): media

### Al cerrar: qué sigue y qué nos frena

- **Estado:** Sprint 1 **cerrado** (`H1`, `H2` y `H3` verificadas en `https://sebasbrr287.github.io/Quito-nos-mueve-2.0/` y marcadas como `Hecha` en `docs/04-backlog.md`).
- **Qué ya está en `main`:** documentación de `docs/00`–`07`, `docs/DESIGN.md`, las 11 capturas de `docs/figma/`, el backlog actualizado (`docs/04-backlog.md`), `README.md` con el equipo y la URL publicada, la prueba con el equipo vecino, la fidelidad de cierre y la aplicación interactiva (`index.html`, `css/`, `js/`).
- **Qué sigue:** atender la sugerencia de la prueba con el equipo vecino (etiquetas visibles del menú y regreso claro sin perder la sesión en pantalla estrecha) y avanzar con la revisión, pruebas y cierre de los sprints 2 (`H4`–`H7`), 3 (`H8`–`H10`) y 4 (`H11`–`H12`).
- **Qué nos frena:** nada bloquea el cierre del Sprint 1; queda pendiente validar los flujos restantes (`H4`–`H12`) en los siguientes sprints.

<!-- Copien el bloque "Sprint 1" para los sprints 2, 3 y 4. -->
