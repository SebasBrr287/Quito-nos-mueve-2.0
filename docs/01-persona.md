# 01. Persona y hallazgos del Progreso 1

## Persona

| Campo | Perfil de uso |
|---|---|
| Nombre y edad | «Viajera frecuente» es el alias del perfil compuesto del P1. La fuente no especifica edad. |
| Ocupación y contexto | Se desplaza con regularidad por la ciudad y consulta el teléfono mientras espera el transporte. El P1 describe el contexto de viaje sin restringirlo a una ocupación. |
| Objetivo | Quiero entrar a mi cuenta, ubicar mi parada y saber si alcanzo a tomar la siguiente unidad. Es una síntesis del objetivo, no una cita de entrevista. |
| Frustraciones | Tener que volver a ingresar, guardar capturas del QR y buscar las rutas entre marcadores difíciles de distinguir. |
| Dispositivo y habilidades | Usa un celular para consultar rutas, gestionar sus viajes y revisar el saldo. No se presupone que conozca todos los recorridos. |
| Evidencia | Perfil del P1, *Quito Nos Mueve 2.0 (Interfaz de Usuario)*, p. 3. En el P2, 17 de 27 usaban aplicaciones de transporte a diario o varias veces por semana. Tres entrevistas respaldan la necesidad de explicar las opciones. La prueba del prototipo incluyó a dos personas. [Detalle y fuentes](02-investigacion.md). |

## Escenario de uso

Antes de llegar a La Y, la pasajera abre la aplicación. Como ya creó un perfil, lo reconoce por su nombre y entra al menú. Selecciona Mapa, filtra por Trolebús y toca La Y. En el ejemplo de Figma, la caminata toma nueve minutos y la unidad llega en cuatro. Al distinguir los dos tiempos, puede decidir si espera la siguiente unidad. El acceso y el menú corresponden al primer sprint. La consulta de la parada, prevista para el segundo, se puede ensayar en esta demo.

## Hallazgos de la evaluación heurística

El informe del P1 calificó cuatro problemas como mayores y uno como moderado. Para la escala de la plantilla usamos 3 para «mayor» y 2 para «moderado». Son valoraciones de la revisión heurística, no conteos de participantes.

| ID | Heurística de Nielsen | Pantalla y problema observado | Gravedad (0 a 4) | Decisión de diseño |
|---|---|---|---|---|
| F1 | 7. Flexibilidad y eficiencia de uso | Acceso al QR. Volver a iniciar sesión retrasa una acción habitual. | 3 | Permitir elegir un perfil guardado en el inicio (H2). |
| F2 | 1. Visibilidad del estado del sistema | Mi código QR. La actualización frecuente genera dudas sobre la vigencia del código. | 3 | Mostrar el estado y la última actualización del QR (H9 y H10). |
| F3 | 6. Reconocimiento en lugar de recuerdo | Mapa. Las paradas no se distinguen con facilidad. | 3 | Identificar paradas con etiquetas y filtros por transporte (H4). |
| F4 | 2. Correspondencia entre el sistema y el mundo real | Detalle de parada. Las rutas y las llegadas no se ven con claridad tras tocar un marcador. | 3 | Diferenciar el recorrido, la llegada de la unidad y la caminata (H4 y H6). |
| F5 | 8. Diseño estético y minimalista | Inicio. Las opciones secundarias compiten con las acciones frecuentes. | 2 | Dar prioridad a cuatro opciones con una descripción breve (H3). |

## Patrones de Tidwell aplicados

| Patrón del capítulo 1 | Aplicación y motivo |
|---|---|
| Repetición simplificada (*Streamlined Repetition*) | Al volver a viajar, la persona elige su nombre en vez de escribir otra vez sus datos. |
| Exploración segura (*Safe Exploration*) | Una flecha permite salir del registro. Si la persona elige el perfil equivocado, puede cerrar la sesión y cambiar de cuenta sin borrar el perfil. |
| Gratificación instantánea (*Instant Gratification*) | Tras crear el perfil, la persona accede al menú y ve qué tareas puede iniciar. |
| Memoria espacial (*Spatial Memory*) | Las cuatro opciones conservan su orden. Por ejemplo, Mapa ocupa siempre la primera posición. |

## Fuentes

- Equipo de HCI. (2026, 18 de octubre). *Desarrollo de un prototipo de interfaz de usuario con análisis de usuario y competencia*. Apartado «Hallazgos», Progreso 1, UDLA.
- Equipo de HCI. (2026). *Quito Nos Mueve 2.0 (Interfaz de Usuario)*. Diapositivas 3 a 5, Progreso 1.
- Tidwell, J., Brewer, C., & Valencia, A. (2020). *Designing interfaces: Patterns for effective interaction design* (3.ª ed., cap. 1). O’Reilly Media.
- Equipo de HCI. (2026, 23 de noviembre). *Funcionamiento de la solución Progreso 2* (pp. 2 y 3). [Resultados de las pruebas](02-investigacion.md).
