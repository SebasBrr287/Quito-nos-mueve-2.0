# 02. Investigación del Progreso 2

## Qué se evaluó

Analizamos **27 respuestas de encuesta**, **3 entrevistas** y una **validación del prototipo con 2 participantes**. Cada fuente responde a una pregunta diferente. La encuesta recoge percepciones, las entrevistas explican las dificultades y la validación describe cómo se usaron los cambios. No sumamos los grupos porque no sabemos si las mismas personas participaron en más de una actividad.

## Línea base de la aplicación original

| Tarea del estudio | Observación inicial del P1 | Participantes y éxito | Tiempo promedio y errores |
|---|---|---|---|
| T1. Ingresar con una cuenta registrada | La app vuelve a pedir el ingreso para acceder a funciones frecuentes. | Sin medición disponible | Sin medición disponible |
| T2. Buscar una parada y consultar una ruta | Cuesta distinguir las paradas y ver las rutas de cada una. | Sin medición disponible | Sin medición disponible |
| T3. Acceder al código QR | El código muestra una cuenta regresiva para su próxima actualización. | Sin medición disponible | Sin medición disponible |

Las observaciones proceden de la [inspección heurística](01-persona.md). Los informes del equipo no incluyen el tiempo, los errores por participante, el éxito observado o el puntaje SUS de la interfaz original. La escala de dificultad de la encuesta no equivale a SUS. Tampoco permite convertir una opinión favorable en una tarea completada.

## Encuesta del 15 de noviembre de 2026

Recibimos **27 respuestas** a la [encuesta de Quito Nos Mueve 2.0 en Google Forms](https://docs.google.com/forms/d/e/1FAIpQLSd9UQh2Lic3gQvGw587Nxm7cImElt949a3oUnKFgEh3-B0M9w/viewform). También se pueden consultar [las nueve preguntas y sus opciones](#cuestionario-del-progreso-2) en este documento. La página 5 del informe enlaza a la hoja de resultados. Aquí presentamos únicamente datos agregados para proteger la privacidad de los participantes.

### Hábitos y preferencias

- **Frecuencia.** 17 de 27 usan aplicaciones de transporte a diario (4) o varias veces por semana (13).
- **Búsqueda.** Para 15 de 27 encontrar información no es fácil ni difícil. Para 8 de 27 es fácil o muy fácil y para 4 de 27 es difícil o muy difícil.
- **Función más usada.** 8 de 27 eligieron rutas y recorridos, 7 de 27 mapas y estaciones, 5 de 27 saldo, 5 de 27 QR y 2 de 27 horarios.
- **Organización.** 14 de 27 dieron una valoración intermedia, 10 de 27 la valoraron favorablemente y 3 de 27 estuvieron en desacuerdo.

Las cuatro acciones que aparecen en el menú reúnen **25 de 27** preferencias. La selección de perfil responde a otra necesidad. En la pregunta abierta, 2 de 27 pidieron explícitamente poder registrarse y 1 de 27 solicitó un botón para cerrar la sesión.

### Dificultad percibida por tarea

Agrupamos 1 y 2 como "fácil o muy fácil", 3 como "intermedia" y 4 y 5 como "difícil o muy difícil", según la leyenda de la página 4.

| Tarea | Fácil o muy fácil | Intermedia | Difícil o muy difícil |
|---|---|---|---|
| Ingresar con una cuenta registrada | 8 de 27 (29,6 %) | 11 de 27 (40,7 %) | 8 de 27 (29,6 %) |
| Buscar una parada y consultar una ruta | 7 de 27 (25,9 %) | 9 de 27 (33,3 %) | 11 de 27 (40,7 %) |
| Acceder al QR | 16 de 27 (59,3 %) | 4 de 27 (14,8 %) | 7 de 27 (25,9 %) |

La mayor dificultad percibida se concentra en encontrar la parada y la ruta. El QR fue la tarea percibida como más fácil. El P1 también detectó dudas sobre su vigencia, que es un problema distinto de encontrar el acceso.

**Criterio de recuento.** Los porcentajes de varios gráficos del PDF corresponden a 26 respuestas y los del QR a 27. Para comparar las tareas con la misma base contamos las 27 respuestas completas de la hoja enlazada. Las frecuencias originales para las opciones 1 a 5 son (3, 5, 11, 6, 2), (2, 5, 9, 8, 3) y (8, 8, 4, 6, 1), respectivamente. Los porcentajes están redondeados a un decimal.

## Entrevistas del 22 de noviembre de 2026

El [guion de la entrevista](#guion-de-la-entrevista) contiene seis preguntas sobre primera impresión, navegación, claridad de las opciones, búsqueda, acceso al QR y mejoras. Usamos identificadores anónimos y extractos de los subtítulos del video "Entrevistas". Los minutos corresponden a la grabación incluida en el informe de clase. La grabación se comparte como «No listado» en el material del curso.

| ID | Contexto y acción comentada | Hallazgo | Fragmento y minuto |
|---|---|---|---|
| E1 | Primera exploración del menú y acceso al QR durante el viaje | Reconoció los iconos, pero al principio dudó dónde encontrar algunas funciones. Propuso explicar cada una y dar acceso rápido al QR. | «algunas funciones podrían tener una pequeña descripción» (01:32) |
| E2 | Lectura de títulos y consulta de unidades en el mapa | Los títulos resultaron comprensibles. Pidió más detalle bajo las opciones y seguimiento de unidades cercanas. | «pequeñas descripciones de cada una de las funciones» (06:56) |
| E3 | Búsqueda de funciones y consulta de recorridos | Propuso hacer más visibles los accesos y detallar las rutas, los horarios y la llegada. | «incluir pequeñas indicaciones o descripciones» (09:38) |

**Coincidencias.** 3 de 3 propusieron textos explicativos. E1 y E3 pidieron tiempos de llegada (2 de 3). E2 sugirió seguimiento de las unidades. Estos comentarios sustentan las descripciones del menú y la mejora del mapa.

## Validación del prototipo de Figma

| Actividad | Resultado observado (n = 2) | Interpretación para el diseño |
|---|---|---|
| Registro | 1 de 2 eligió el registro inmediatamente. La otra persona abrió un perfil existente y luego consiguió salir y registrarse. | Separar con claridad la acción de entrar de la de crear un perfil. El inicio de la tarea no demuestra por sí solo que se completó. |
| Cierre de sesión | 1 de 2 necesitó ayuda para ubicar el botón. La otra persona lo encontró fácilmente. | Mantener "Cerrar sesión" visible y con texto, además del icono. |
| Menú | 2 de 2 dieron señales de comprensión. Una persona explicó las opciones y la otra realizó las actividades con ayuda de las descripciones. | Conservar un nombre y una descripción por opción. |
| Mapa | 2 de 2 usaron los filtros. Una persona seleccionó una parada y la otra probó todos los filtros. 1 de 2 confundió el tiempo de caminata con el de llegada de la unidad. | Identificar explícitamente "A pie" y "Unidad en" al mostrar los dos tiempos. |

**Tiempos, errores y SUS.** En las páginas 2 y 3 del informe se describen incidentes, pero no se reportan duraciones cronometradas, una cuenta sistemática de errores ni un puntaje SUS del prototipo. Los minutos que aparecen en el mapa son datos de viaje simulados, no tiempos de ejecución de una prueba.

## Hallazgos que se repiten

- El problema de acceso del P1 y el cambio de cuenta observado en el P2 justifican separar registro, selección de perfil y salida.
- La necesidad de explicar las opciones del menú aparece tanto en la entrevista como en la prueba de uso.
- La evaluación del mapa y la prueba con dos participantes coinciden en la importancia de distinguir la información de cada parada.

## Fuentes del equipo

1. *Desarrollo de un prototipo de interfaz de usuario con análisis de usuario y competencia*, 18 de octubre de 2026, sección «Hallazgos».
2. *Funcionamiento de la solución Progreso 2*, 23 de noviembre de 2026, pp. 2 y 3. Las columnas de cambio y justificación resumen los antecedentes. La columna de resultados describe la validación con usuarios.
3. [Pantallas y decisiones de diseño](03-figma.md).
4. *Encuestas para mejorar aplicaciones y generación de informes visuales*, 15 de noviembre de 2026, pp. 2 a 5 y hoja de respuestas del equipo.
5. *Entrevistas para mejorar aplicaciones y presentación de videos*, 22 de noviembre de 2026, p. 2 y video de 10 min 57 s. Entrevistas a partir de 00:00, 03:29 y 08:42.

## Cuestionario del Progreso 2

Las preguntas proceden de los encabezados de la hoja de respuestas y las opciones, de las páginas 2 a 5 del informe de la encuesta.

### Hábitos y preferencias de uso

| Pregunta | Opciones |
|---|---|
| ¿Con qué frecuencia utilizas aplicaciones relacionadas con el transporte público? | Todos los días · Varias veces por semana · Una vez por semana · Ocasionalmente · Nunca |
| ¿Qué tan fácil te resulta encontrar la información que necesitas en una aplicación de transporte? | Muy fácil · Fácil · Ni fácil ni difícil · Difícil · Muy difícil |
| ¿Qué función utilizas con mayor frecuencia en este tipo de aplicaciones? | Consultar rutas y recorridos · Revisar mapas y estaciones · Consultar saldo disponible · Generar códigos QR · Consultar horarios del transporte |
| ¿Consideras que la información de las aplicaciones de transporte está organizada de manera clara? | Totalmente de acuerdo · De acuerdo · Ni de acuerdo ni en desacuerdo · En desacuerdo · Totalmente en desacuerdo |

### Dificultad de las tareas

Cada participante calificó las siguientes tareas del 1 al 5.

- Ingresar con una cuenta registrada.
- Buscar una parada y consultar una ruta.
- Acceder al código QR.

| 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|
| Muy fácil | Fácil | Ni fácil ni difícil | Difícil | Muy difícil |

### Preguntas abiertas

- Describe tu experiencia al usar nuestro prototipo.
- ¿Cómo podemos mejorar nuestro prototipo?

## Guion de la entrevista

1. ¿Qué impresión te dio el prototipo al utilizarlo por primera vez y por qué?
2. ¿Cómo te sentiste al navegar por las diferentes opciones? ¿Hubo algo que te resultara confuso?
3. ¿Qué tan fácil o difícil fue entender para qué servía cada función? ¿Hubo alguna que no te quedó clara?
4. ¿Cómo fue tu experiencia al intentar encontrar las funciones que necesitabas? Cuéntanos qué te facilitó o dificultó hacerlo.
5. ¿Qué opinas del diseño y el acceso al código QR? ¿Cómo sería tu experiencia utilizándolo durante un viaje?
6. Si pudieras cambiar, añadir o eliminar algo del prototipo, ¿qué harías y por qué?
