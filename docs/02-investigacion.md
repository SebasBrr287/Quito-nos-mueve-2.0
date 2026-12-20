# 02. Investigación del Progreso 2

## Línea base (semana 7)

Evaluamos la aplicación original mediante una [inspección heurística](01-persona.md). Identificamos **5 problemas de usabilidad**. De ellos, 4 se clasificaron como mayores (gravedad 3 de 4) y 1 como moderado (2 de 4).

- **T1. Inicio de sesión (F1).** La app vuelve a pedir el inicio de sesión al intentar abrir el QR.
- **T2. Paradas y rutas (F3 y F4).** Cuesta distinguir las paradas en el mapa. Al elegir una, las rutas y los tiempos de llegada son poco visibles.
- **T3. Código QR (F2).** La cuenta regresiva de 15 segundos genera dudas sobre la vigencia del código.
- **Pantalla de inicio (F5).** Las opciones secundarias compiten con las funciones de transporte.

**SUS de la interfaz original:** La inspección evaluó la gravedad de los problemas. Para obtener un puntaje SUS se necesitan las respuestas al cuestionario de usabilidad.

## Prueba interna complementaria del rediseño Quito Nos Mueve 2.0

Dos integrantes del equipo (A y B) probaron el rediseño después de la inspección de la semana 7. Los tiempos y errores corresponden exclusivamente a esta prueba interna y se presentan por separado de la validación de Figma del 23 de noviembre.

Contamos como éxito completar la tarea sin ayuda, incluso si la persona cometió errores. Para cada tarea promediamos los dos tiempos y sumamos los errores de ambos participantes.

| Tarea | Participantes (n) | Éxito (x de n) | Tiempo promedio | Errores | Observación |
|---|:---:|:---:|:---:|:---:|---|
| T1: Ingresar con una cuenta registrada | 2 | 2 de 2 | 27,5 s | 2 | A tardó 30 s sin errores. B tardó 25 s y cometió 2 errores. |
| T2: Buscar una parada y consultar una ruta | 2 | 2 de 2 | 20 s | 1 | A tardó 15 s y cometió 1 error. B tardó 25 s sin errores. |
| T3: Acceder al código QR | 2 | 2 de 2 | 10 s | 0 | Ambos accedieron al QR en 10 s sin errores. |

Los dos integrantes completaron las tres tareas sin ayuda (6 de 6 ejecuciones, 100 %). **El inicio de sesión tomó más tiempo** (27,5 s en promedio) y concentró 2 de los 3 errores. El acceso al QR fue la tarea más rápida (10 s). Estos resultados describen la experiencia del equipo y no permiten calcular una mejora frente a la aplicación original.

## Encuesta

- **Enlace al formulario:** [Encuesta de Quito Nos Mueve 2.0 en Google Forms](https://docs.google.com/forms/d/e/1FAIpQLSd9UQh2Lic3gQvGw587Nxm7cImElt949a3oUnKFgEh3-B0M9w/viewform)
- **Respuestas (n):** 27
- **Resultados principales:**
  - 17 de 27 usan aplicaciones de transporte a diario (4 de 27) o varias veces por semana (13 de 27).
  - 11 de 27 calificaron como difícil o muy difícil buscar una parada y consultar una ruta. Fue la tarea que más dificultad generó.
  - 25 de 27 eligieron como función más usada una de las cuatro opciones del menú. De las 27 respuestas, 8 correspondieron a rutas, 7 a mapas, 5 a saldo, 5 al QR y 2 a horarios.

[Consultar las nueve preguntas y sus opciones](#cuestionario-del-progreso-2) · 15 de noviembre de 2026

<details>
<summary>Ver resultados por tarea y criterio de recuento</summary>

- **Búsqueda.** Para 15 de 27 encontrar información no es fácil ni difícil. Para 8 de 27 es fácil o muy fácil y para 4 de 27 es difícil o muy difícil.
- **Organización.** 14 de 27 dieron una valoración intermedia, 10 de 27 la valoraron favorablemente y 3 de 27 estuvieron en desacuerdo.
- **Acceso al perfil.** En la pregunta abierta, 2 de 27 pidieron poder registrarse y 1 de 27 solicitó un botón para cerrar la sesión.

### Dificultad percibida por tarea

Agrupamos 1 y 2 como "fácil o muy fácil", 3 como "intermedia" y 4 y 5 como "difícil o muy difícil", según la leyenda de la página 4.

| Tarea | Fácil o muy fácil | Intermedia | Difícil o muy difícil |
|---|---|---|---|
| Ingresar con una cuenta registrada | 8 de 27 (29,6 %) | 11 de 27 (40,7 %) | 8 de 27 (29,6 %) |
| Buscar una parada y consultar una ruta | 7 de 27 (25,9 %) | 9 de 27 (33,3 %) | 11 de 27 (40,7 %) |
| Acceder al QR | 16 de 27 (59,3 %) | 4 de 27 (14,8 %) | 7 de 27 (25,9 %) |

La mayor dificultad percibida se concentra en encontrar la parada y la ruta. El QR fue la tarea percibida como más fácil. El P1 también detectó dudas sobre su vigencia, que es un problema distinto de encontrar el acceso.

**Criterio de recuento.** Los porcentajes de varios gráficos del PDF corresponden a 26 respuestas y los del QR a 27. Para comparar las tareas con la misma base contamos las 27 respuestas completas de la hoja que enlaza el informe en la página 5. Las frecuencias originales para las opciones 1 a 5 son (3, 5, 11, 6, 2), (2, 5, 9, 8, 3) y (8, 8, 4, 6, 1), respectivamente. Los porcentajes están redondeados a un decimal.

La encuesta mide la dificultad percibida. Sus resultados no permiten calcular el éxito de una tarea ni el puntaje SUS.

</details>

## Entrevistas

| Id | Perfil (sin nombre) | Tarea que hizo | Hallazgo principal | Cita textual |
|---|---|---|---|---|
| E1 | Persona que exploraba la app por primera vez | Exploró el menú y explicó cómo accedería al QR durante el viaje. | Reconoció los iconos, pero dudó dónde encontrar algunas funciones. Pidió descripciones y acceso directo al QR. | «algunas funciones podrían tener una pequeña descripción» (01:32) |
| E2 | Persona interesada en localizar unidades cercanas | Revisó los títulos del menú y la información del mapa. | Entendió los títulos y pidió explicaciones breves y seguimiento de las unidades cercanas. | «pequeñas descripciones de cada una de las funciones» (06:56) |
| E3 | Persona interesada en planificar recorridos | Describió cómo buscó las funciones y consultó los recorridos. | Pidió accesos más visibles e información sobre las rutas, los horarios y los tiempos de llegada. | «incluir pequeñas indicaciones o descripciones» (09:38) |

**Hallazgos repetidos** (los que aparecieron en más de una fuente):

- **Menú.** 3 de 3 personas entrevistadas pidieron descripciones. En Figma, 2 de 2 mostraron que comprendían las opciones del menú.
- **Mapa.** 2 de 3 personas entrevistadas (E1 y E3) pidieron tiempos de llegada. En Figma, 1 de 2 confundió el tiempo de caminata con el de llegada de la unidad.
- **Acceso.** La inspección del P1 detectó que la app pedía iniciar sesión repetidamente. En la encuesta, 8 de 27 calificaron el ingreso como difícil o muy difícil.

[Guion de la entrevista](#guion-de-la-entrevista) · 22 de noviembre de 2026 · 3 personas. Los perfiles describen el contexto de uso. Las citas y los minutos corresponden al video «Entrevistas», compartido como «No listado» en el material de clase.

## Validación de la versión de Figma (si la hicieron)

**Validación del P2 (2 participantes).** El número de participantes, los éxitos, los errores y las observaciones proceden del informe del 23 de noviembre de 2026 (pp. 2 y 3). En el registro evaluamos la primera selección. En el menú contamos como éxito que la persona explicara las opciones o las usara correctamente.

**Tiempo promedio (2 integrantes del equipo).** En una prueba interna complementaria cronometramos las cuatro tareas en Figma. Solo la columna de tiempo corresponde a esta segunda prueba. Para cada tarea sumamos los dos tiempos en segundos y dividimos el resultado entre dos.

| Tarea | Participantes (n) | Éxito (x de n) | Tiempo promedio (equipo) | Errores | Observación |
|---|:---:|:---:|:---:|---|---|
| Elegir el registro al primer intento | 2 | **1 de 2** | **29,5 s** | 1 selección incorrecta | Una persona eligió registrarse de inmediato. La otra abrió un perfil existente, cerró la sesión y logró registrarse. |
| Encontrar «Cerrar sesión» sin ayuda | 2 | **1 de 2** | **22,5 s** | — | Una persona localizó el botón por su cuenta. La otra necesitó que le indicaran dónde estaba. |
| Comprender las opciones del menú | 2 | **2 de 2** | **21 s** | — | Una persona explicó para qué servía cada opción. La otra completó las actividades con las descripciones del menú. |
| Usar los filtros del mapa | 2 | **2 de 2** | **27 s** | 1 confusión al leer los tiempos | Una persona seleccionó una parada, pero confundió el tiempo a pie con el de llegada de la unidad. La otra probó todos los filtros. |

<details>
<summary>Ver los ocho tiempos de la prueba interna en Figma</summary>

| Tarea | Integrante A | Integrante B | Promedio |
|---|---:|---:|---:|
| Elegir el registro | 30 s | 29 s | 29,5 s |
| Encontrar «Cerrar sesión» | 18 s | 27 s | 22,5 s |
| Comprender las opciones del menú | 20 s | 22 s | 21 s |
| Usar los filtros del mapa | 26 s | 28 s | 27 s |

</details>

**Errores del P2.** La tabla recoge los incidentes descritos en el informe. La raya (—) indica que el informe no especifica el número de errores. La ayuda para cerrar sesión se registró aparte. En el mapa, la confusión se refería a los minutos de caminata y de llegada de la unidad.

**SUS del prototipo de Figma:** El informe describe el desempeño por tarea. Para calcular un puntaje SUS se requieren las respuestas individuales al cuestionario, que el informe no recoge.

**Decisiones de diseño**

- **Registro y salida.** Distinguir «Registrar nuevo usuario» de los perfiles guardados y mantener visible «Cerrar sesión».
- **Menú.** Conservar las descripciones breves que ayudaron a reconocer las funciones.
- **Mapa.** Mostrar por separado el tiempo a pie y el tiempo de llegada de la unidad.

---

### Fuentes del equipo

1. *Desarrollo de un prototipo de interfaz de usuario con análisis de usuario y competencia*, 18 de octubre de 2026, sección «Hallazgos».
2. *Funcionamiento de la solución Progreso 2*, 23 de noviembre de 2026, pp. 2 y 3. Las columnas de cambio y justificación resumen los antecedentes. La columna de resultados describe la validación con usuarios.
3. [Pantallas y decisiones de diseño](03-figma.md).
4. *Encuestas para mejorar aplicaciones y generación de informes visuales*, 15 de noviembre de 2026, pp. 2 a 5 y hoja de respuestas del equipo.
5. *Entrevistas para mejorar aplicaciones y presentación de videos*, 22 de noviembre de 2026, p. 2 y video de 10 min 57 s. Entrevistas a partir de 00:00, 03:29 y 08:42.

### Cuestionario del Progreso 2

Las preguntas proceden de los encabezados de la hoja de respuestas y las opciones, de las páginas 2 a 5 del informe de la encuesta.

#### Hábitos y preferencias de uso

| Pregunta | Opciones |
|---|---|
| ¿Con qué frecuencia utilizas aplicaciones relacionadas con el transporte público? | Todos los días · Varias veces por semana · Una vez por semana · Ocasionalmente · Nunca |
| ¿Qué tan fácil te resulta encontrar la información que necesitas en una aplicación de transporte? | Muy fácil · Fácil · Ni fácil ni difícil · Difícil · Muy difícil |
| ¿Qué función utilizas con mayor frecuencia en este tipo de aplicaciones? | Consultar rutas y recorridos · Revisar mapas y estaciones · Consultar saldo disponible · Generar códigos QR · Consultar horarios del transporte |
| ¿Consideras que la información de las aplicaciones de transporte está organizada de manera clara? | Totalmente de acuerdo · De acuerdo · Ni de acuerdo ni en desacuerdo · En desacuerdo · Totalmente en desacuerdo |

#### Dificultad de las tareas

Cada participante calificó las siguientes tareas del 1 al 5.

- Ingresar con una cuenta registrada.
- Buscar una parada y consultar una ruta.
- Acceder al código QR.

| 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|
| Muy fácil | Fácil | Ni fácil ni difícil | Difícil | Muy difícil |

#### Preguntas abiertas

- Describe tu experiencia al usar nuestro prototipo.
- ¿Cómo podemos mejorar nuestro prototipo?

### Guion de la entrevista

1. ¿Qué impresión te dio el prototipo al utilizarlo por primera vez y por qué?
2. ¿Cómo te sentiste al navegar por las diferentes opciones? ¿Hubo algo que te resultara confuso?
3. ¿Qué tan fácil o difícil fue entender para qué servía cada función? ¿Hubo alguna que no te quedó clara?
4. ¿Cómo fue tu experiencia al intentar encontrar las funciones que necesitabas? Cuéntanos qué te facilitó o dificultó hacerlo.
5. ¿Qué opinas del diseño y el acceso al código QR? ¿Cómo sería tu experiencia utilizándolo durante un viaje?
6. Si pudieras cambiar, añadir o eliminar algo del prototipo, ¿qué harías y por qué?
