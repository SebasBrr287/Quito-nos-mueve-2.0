# 04. Backlog (Taller ágil, semana 11)

Copien aquí su backlog del Taller ágil, ya con las correcciones de la ficha INVEST. El agente solo construye historias que estén en esta tabla.

- **Product Owner:** Sebastián Almagro
- **Scrum Master:** Sebastián Barrera, Joseph Miño

| Id | Historia (Como..., quiero..., para...) | Criterio de aceptación (Dado..., cuando..., entonces...) | Origen (dato o hallazgo, con su n) | MoSCoW | Talla | Sprint | Estado |
|---|---|---|---|---|---|---|---|
| H1 | Como nuevo usuario del sistema de transporte público de Quito, quiero registrarme mediante mis nombres, apellidos y número de cédula, para acceder a las funcionalidades de la aplicación. | Dado que una persona no tiene una cuenta, cuando completa nombres, apellidos y cédula y selecciona Registrarse, entonces el sistema crea su registro y permite continuar al menú principal. | Pruebas con usuarios (entrevistas y encuestas); H5: Prevención de errores | Debe | M | 1 | Pendiente |
| H2 | Como usuario registrado, quiero seleccionar mi cuenta desde la pantalla de inicio de sesión, para ingresar fácilmente sin tener que recordar mis datos cada vez. | Dado que existen cuentas registradas, cuando el usuario selecciona una de ellas, entonces puede ingresar a la aplicación y visualizar el menú principal. | Propuesta inicial del prototipo (Progreso 1); H6: Reconocer, no recordar | Debe | S | 1 | Pendiente |
| H3 | Como usuario de Quito Nos Mueve 2.0, quiero visualizar un menú principal con las opciones Mapa, Planificar ruta, Consulta de saldo y Generar QR, para acceder rápidamente a las funcionalidades principales. | Dado que el usuario ingresó correctamente, cuando accede al menú principal, entonces visualiza las cuatro opciones: Mapa, Planificar ruta, Consulta de saldo y Generar QR. | Propuesta inicial del prototipo (Progreso 1); H8: Estética y minimalismo | Debe | S | 1 | Pendiente |
| H4 | Como pasajero del transporte público, quiero visualizar un mapa con las estaciones y paradas disponibles, para identificar los lugares de acceso al transporte. | Dado que el usuario se encuentra en la sección Mapa, cuando abre esta funcionalidad, entonces visualiza las estaciones y paradas disponibles en el mapa. | Propuesta inicial del prototipo (Progreso 1); H2: Mundo real | Debe | M | 2 | Pendiente |
| H5 | Como pasajero, quiero ingresar mi origen y destino en la opción Planificar ruta, para encontrar una alternativa de desplazamiento. | Dado que el usuario necesita desplazarse, cuando ingresa su origen y destino, entonces el sistema presenta una alternativa de ruta. | Propuesta inicial del prototipo (Progreso 1); H5: Prevención de errores | Debe | M | 2 | Pendiente |
| H6 | Como pasajero que planifica un recorrido, quiero visualizar la información de mi ruta seleccionada, para conocer cómo llegar a mi destino. | Dado que el sistema presenta una ruta, cuando el usuario selecciona una alternativa, entonces puede consultar la información correspondiente al recorrido. | Propuesta inicial del prototipo (Progreso 1); H1: Visibilidad del estado | Debería | M | 2 | Pendiente |
| H7 | Como usuario registrado, quiero consultar el saldo disponible de mi cuenta, para conocer cuánto dinero tengo antes de utilizar el transporte público. | Dado que el usuario tiene una cuenta registrada, cuando ingresa a Consulta de saldo, entonces visualiza el saldo disponible de su cuenta. | Propuesta reciente (encuestas/entrevistas); H1: Visibilidad del estado | Debe | S | 2 | Pendiente |
| H8 | Como usuario del sistema de transporte, quiero visualizar mis movimientos o transacciones, para llevar un control de las operaciones realizadas con mi cuenta. | Dado que la cuenta tiene transacciones registradas, cuando el usuario consulta sus movimientos, entonces visualiza las operaciones realizadas. | Propuesta reciente hecha por el grupo; H2: Mundo real | Podría | M | 3 | Pendiente |
| H9 | Como pasajero, quiero generar un código QR desde el menú principal, para utilizarlo como medio de acceso o pago en el transporte público. | Dado que el usuario se encuentra en el menú principal, cuando selecciona Generar QR, entonces el sistema muestra el código QR correspondiente a su cuenta. | Propuesta inicial del prototipo (Progreso 1); H8: Estética y minimalismo | Debe | S | 3 | Pendiente |
| H10 | Como pasajero que utiliza el código QR, quiero visualizar claramente su estado y disponibilidad, para saber si puedo utilizarlo antes de acceder al transporte. | Dado que el usuario ha generado un código QR, cuando accede a su visualización, entonces puede identificar claramente si el código está disponible para utilizarse. | Propuesta inicial del prototipo (Progreso 1); H1: Visibilidad del estado | Debe | S | 3 | Pendiente |
| H11 | Como usuario de la aplicación, quiero regresar al menú principal desde las diferentes secciones, para cambiar de funcionalidad sin tener que iniciar nuevamente la aplicación. | Dado que el usuario está dentro de una funcionalidad, cuando selecciona la opción de regresar, entonces vuelve al menú principal sin perder el acceso a las demás opciones. | Propuesta inicial del prototipo (Progreso 1); H3: Control y libertad | Debería | S | 4 | Pendiente |
| H12 | Como usuario que se registra en la aplicación, quiero recibir mensajes de validación cuando ingreso información incorrecta o incompleta, para corregir mis datos y completar el registro correctamente. | Dado que el usuario está completando el registro, cuando introduce información incompleta o incorrecta, entonces el sistema muestra un mensaje que identifica el problema y permite corregirlo. | Propuesta conectada a encuestas y entrevistas; H9: Recuperarse de errores | Debería | S | 4 | Pendiente |

Estados: Pendiente, En curso, Hecha (cumple su criterio y está publicada), No esta vez.

## Plan de sprints

| Sprint | Semana | Objetivo en una frase | Historias |
|---|---|---|---|
| 1 | 12 | Implementar el registro, inicio de sesión y menú principal de la aplicación. | H1, H2, H3 |
| 2 | 13 | Desarrollar el mapa, planificación de rutas y consulta de saldo. | H4, H5, H6, H7 |
| 3 | 14 | Implementar el historial de transacciones y la generación y visualización del código QR. | H8, H9, H10 |
| 4 | 15 | Mejorar la navegación de regreso al menú principal y proporcionar mensajes de validación al usuario. | H11, H12 |
