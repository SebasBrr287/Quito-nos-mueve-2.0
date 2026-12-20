# 00. Quito Nos Mueve 2.0

## Nombre de la aplicación

**Quito Nos Mueve 2.0** es una propuesta académica de rediseño de la aplicación de transporte público de Quito. En el Sprint 1 trabajamos el registro, la selección de un perfil guardado y el acceso al menú. La versión interactiva amplía el recorrido para que se puedan probar las cuatro acciones con datos simulados.

## El problema

Cuando una persona llega a la parada, necesita saber qué bus tomar y tener listo su código de acceso. En la aplicación original, el ingreso repetido y la actualización del QR interrumpen esa tarea. Además, al tocar una parada en el mapa, el pasajero espera ver las rutas y los tiempos de llegada, pero le cuesta encontrar esa información.

## La interfaz original

- **Producto evaluado.** Aplicación móvil [Quito Nos Mueve](https://quitonosmueve.quito.gob.ec/).
- **Tareas del Progreso 2.** Registrar un perfil, cambiar de cuenta, reconocer las opciones del menú y filtrar paradas para consultar los tiempos de viaje.
- **Evidencia del Progreso 1.** En la pantalla «Mi código QR - Buses», el contador anuncia otra actualización en 15 segundos. El recorte conserva el indicador y excluye el código personal.

![Cuenta regresiva de actualización de la aplicación original](figma/original.png)

## Qué significa "funcionando" en este proyecto

Los cinco puntos del Progreso 3 (no se cambian):

1. Se abre desde una URL pública en el computador del laboratorio y en un celular (si la app es solo de teléfono, en el computador se ve dentro del marco de celular: `docs/DESIGN.md`, Layout).
2. Las tareas de prueba del P2 se completan de principio a fin con datos que se guardan (`localStorage`).
3. Cada cambio respecto a la interfaz original responde a un hallazgo del P1 o a un dato del P2.
4. Tiene un modo o ajustes de accesibilidad cognitiva (lectura fácil, pasos cortos, texto más grande), según W3C COGA.
5. Repositorio con el código y declaración de cómo usaron la IA (`docs/06-ia.md`).

## Qué podemos comprobar al terminar el Sprint 1

| Historia | Comprobación |
|---|---|
| H1 · Registro | Con datos ficticios válidos se crea un perfil y se muestra el menú. Los campos incompletos indican qué falta. |
| H2 · Acceso | Al cerrar sesión y volver a abrir la aplicación, la persona puede elegir el perfil guardado y entrar sin repetir el registro. |
| H3 · Menú | El menú permite distinguir Mapa, Planificar viaje, Consultar saldo y Generar QR. La acción para cerrar sesión devuelve a los perfiles. |

La lista completa de historias está en el [backlog del equipo](https://github.com/SebasBrr287/Quito-nos-mueve-2.0/blob/main/docs/04-backlog.md). Los criterios anteriores describen el alcance del sprint. La publicación y los resultados de las pruebas del equipo se registran en el [cierre del sprint](https://github.com/SebasBrr287/Quito-nos-mueve-2.0/blob/main/docs/05-sprints.md).

## Recorrido interactivo

El mapa (H4) y el planificador (H5 y H6) usan nueve paradas de una red de ejemplo. Al seleccionar una se muestran las conexiones, la distancia a pie y la llegada de la siguiente unidad. Las rutas se calculan al elegir el origen y el destino. La pantalla de saldo (H7 y H8) guarda recargas y viajes simulados por perfil. El código QR (H9 y H10) se genera en el dispositivo y se puede renovar. La navegación conserva el perfil activo entre pantallas (H11) y los formularios indican cómo corregir los errores (H12).

El alcance inicial del Sprint 1 se conserva en el backlog. Que una interacción esté disponible en esta demo no acredita la publicación, una prueba de usuario ni el cierre de las historias.

## Límites

Usamos una red esquemática, horarios, tiempos y valores de demostración. La aplicación no se conecta a los sistemas de transporte, no obtiene la ubicación del dispositivo y no procesa pagos ni emite pases válidos. Los perfiles son locales y se crean con datos ficticios. No autenticamos identidades ni guardamos la cédula.
