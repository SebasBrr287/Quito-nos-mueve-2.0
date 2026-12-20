# 03. Prototipo de Figma y versión interactiva

[Abrir el prototipo interactivo de Quito Nos Mueve 2.0](https://www.figma.com/proto/A75ZS6fqru9XpeepNA9Ke6/Quito-Nos-Mueve-2.0?node-id=192-3&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=192%3A3)

El enlace del informe del P2 abre «Planificar Viaje Interactivo». El contenido identifica la aplicación como Quito Nos Mueve 2.0. Las referencias PNG se capturaron en la vista de presentación del 20 de diciembre de 2026, sin la barra de Figma. Los recortes muestran el contenido del teléfono.

## Recorrido

- **Primera visita (H1).** Inicio de sesión → Registrar nuevo usuario → Registro de usuario → Crear perfil → Menú principal.
- **Visita posterior (H2).** Inicio de sesión → Seleccionar perfil → Menú principal.
- **Cambio de cuenta (H3).** Menú principal → Cerrar sesión → Inicio de sesión.

La aplicación tiene siete pantallas. Desde `#/inicio` se puede pasar a `#/registro` o `#/menu`. Desde el menú se abren `#/mapa`, `#/planificar`, `#/saldo` y `#/qr`. Las historias y sus criterios de aceptación están en el [backlog](https://github.com/SebasBrr287/Quito-nos-mueve-2.0/blob/main/docs/04-backlog.md).

## 1. Inicio de sesión

<img src="figma/inicio.png" width="270" alt="Inicio con un perfil de viajero y la opción de registrar otro usuario">

| Elemento | Texto y comportamiento |
|---|---|
| Cabecera | "Quito Nos Mueve", "2.0", "Inicio de sesión" y "Selecciona tu perfil para continuar tu viaje por Quito." |
| Lista | "¿Quién está viajando?". El ejemplo incluye "U1", "Usuario 1" y "Perfil de viajero". Tocar el perfil abre el menú. Los perfiles creados aparecen en esta misma lista. |
| Registro | "Registrar nuevo usuario" abre el formulario sin elegir una cuenta existente. |
| Pie | "Movilidad inteligente para una ciudad que avanza." |

## 2. Registro de usuario

| Formulario | Campos incompletos |
|---|---|
| <img src="figma/registro.png" alt="Formulario de registro" width="245"> | <img src="figma/error.png" alt="Tres mensajes debajo de los campos del formulario" width="245"> |

La flecha regresa al inicio. La pantalla dice "Registro de usuario", "Crea tu perfil" e "Ingresa tus datos para comenzar a moverte por Quito.".

| Etiqueta | Ejemplo del campo | Mensaje de error |
|---|---|---|
| NOMBRES | Ej. María Fernanda | Ingresa al menos un nombre. |
| APELLIDOS | Ej. Pérez Andrade | Ingresa al menos un apellido. |
| NÚMERO DE CÉDULA | 10 dígitos | La cédula debe tener 10 dígitos. |

**Crear perfil** lleva al menú al completar el formulario, de acuerdo con H1. Si faltan datos, la página muestra los mensajes junto a los campos y conserva lo que la persona ya escribió. La demostración admite nombres compuestos y comprueba el formato de diez dígitos. Si se ingresan números en los nombres o apellidos, muestra "Escribe tu nombre sin números ni símbolos especiales." o "Escribe tu apellido sin números ni símbolos especiales.". No comprueba identidades.

## 3. Menú principal

<img src="figma/menu.png" width="270" alt="Menú con las cuatro acciones principales, su descripción y el control para cerrar sesión">

La cabecera muestra "Quito Nos Mueve", "2.0", "Bienvenido" y "Quito te espera.". La pregunta de acceso se reemplaza por «Elige una opción para tu viaje». **Cerrar sesión** regresa a la selección sin borrar los perfiles guardados.

| Opción de Figma | Descripción exacta | Destino en el prototipo | Desarrollo previsto |
|---|---|---|---|
| Mapa | Consulta mapa, recorrido y tiempo estimado | [Explora Quito](figma/mapa.png) | H4 · Sprint 2 |
| Planificar viaje | Consulta rutas desde tu punto de origen | [Planificar viaje](figma/planificar.png) | H5 y H6 · Sprint 2 |
| Consultar saldo | Consulta el saldo de tu cuenta | [Consultar saldo](figma/saldo.png) | H7 · Sprint 2 |
| Generar QR | Paga de forma rápida sin tarjeta ni efectivo | [Código de demostración](figma/qr.png) | H9 y H10 · Sprint 3 |

En H3, "Planificar ruta" y "Consulta de saldo" nombran las mismas acciones que "Planificar viaje" y "Consultar saldo» en Figma. Los rótulos de los botones siguen el prototipo. El texto de apoyo del QR en la aplicación dice «Simula un viaje y revisa tu código". Cada opción abre una pantalla con sus propios controles. Las capturas de este documento sirven para comparar el diseño.

## 4. Destinos en el prototipo de Figma

| Vista | Interacción observada en Figma |
|---|---|
| [Explora Quito](figma/mapa.png) | "Todos", "Metro", "Trolebús" y "Ecovía" filtran las paradas. El mapa ofrece "Centrar ubicación", "Acercar mapa" y "Alejar mapa". Debajo se lee "Toca una parada para ver su información". |
| [Trolebús](figma/trole.png) | La lista "Paradas cercanas" se reduce a La Y y El Ejido. "Todos" recupera la lista inicial. |
| [Detalle de La Y](figma/detalle.png) | Al seleccionar La Y se muestra el recorrido hasta El Ejido. El ejemplo indica 650 m, 9 min a pie y "Unidad en 4 min". Son tiempos referenciales. |
| [Planificar viaje](figma/planificar.png) | "¿A dónde vamos?" y "Explora las opciones para tu próximo viaje.". Se completan "ORIGEN" y "DESTINO" con las ayudas "Escribe tu punto de partida" y "Escribe a dónde quieres ir". La acción es "Consultar rutas". |
| [Consultar saldo](figma/saldo.png) | "Tu saldo de transporte", "Saldo no disponible" y "Este prototipo no está conectado a una cuenta de transporte.". |
| [Generar QR](figma/qr.png) | "Tu código de viaje", "QR disponible" y "QR de demostración · No válido para viajar". La captura conserva el aviso de demostración y excluye el nombre del perfil. |

## 5. Por qué cambiamos la interfaz original

| Cambio | Evidencia del equipo | Pantalla |
|---|---|---|
| Diferenciar el acceso guardado del registro | En la encuesta, 2 de 27 pidieron poder registrarse. En la validación, 1 de 2 abrió primero una cuenta de ejemplo cuando quería registrarse. | Inicio |
| Hacer visible la salida con texto e icono | 1 de 2 necesitó ayuda para encontrarla. | Menú |
| Añadir una frase a cada función | 3 de 3 entrevistados pidieron descripciones. Tras incorporarlas, 2 de 2 participantes mostraron comprensión de las opciones descritas. | Menú |
| Elegir las cuatro opciones del menú | 25 de 27 preferencias se distribuyeron entre rutas, mapa, saldo y QR. | Menú |
| Separar caminata y llegada | 1 de 2 confundió los dos tiempos. | Mapa y detalle |
| Mostrar la vigencia del código | Hallazgo F2 de la inspección del P1. El contador original indicaba una actualización en 15 segundos. | QR |

## 6. Ajustes de la versión web

- **Lectura.** Los textos de 10 a 14 px de Figma pasan a un mínimo de 16 px. "Texto grande" aumenta la escala. Se conserva la jerarquía y se permite que el contenido crezca. El criterio procede del apartado de accesibilidad de [00-proyecto.md](00-proyecto.md) y de las reglas del curso.
- **Salida.** "Cerrar sesión" queda en la esquina superior derecha, con un área táctil de al menos 44 px. Es la posición descrita en el informe del P2. La captura muestra una disposición distinta en la cabecera.
- **Datos de prueba.** "Usa datos ficticios. La cédula no se guarda." evita solicitar una identidad real en una demostración pública. "Perfil creado." confirma el registro. Si el navegador bloquea el almacenamiento, se avisa de que el perfil solo durará en la pestaña actual.
- **Alcance.** Las cuatro opciones contienen controles interactivos. Una flecha y el enlace "Volver al menú" permiten salir de cada pantalla sin cerrar la sesión.

Las decisiones se basan en los [hallazgos del P1](01-persona.md), la [validación del P2](02-investigacion.md) y el [sistema visual](DESIGN.md).

## 7. Cómo probar las cuatro pantallas web

### Mapa

Elige "Todos", "Metro", "Trolebús", "Ecovía" o "Bus". Los filtros agrupan las paradas por su línea principal. Toca un marcador o un nombre de la lista para consultar "A pie", "Próxima unidad", el horario y las conexiones. Con "Trolebús" se muestran La Y y El Ejido. Pulsa "Planificar desde aquí" para llevar el origen al formulario. El plano admite desplazamiento, botones de zoom y centrado. No solicita acceso a la ubicación.

### Planificar viaje

Elige "Origen" y "Destino" en la lista o escribe un nombre. "Intercambiar" cambia el sentido. "Consultar rutas" ordena los recorridos por duración y ofrece una alternativa si existe. Para comparar se suman los minutos de viaje de cada tramo, la espera al abordar y dos minutos por cambio de línea. "Ver en el mapa" dibuja el recorrido. Al volver se conservan las paradas. Una entrada desconocida o repetida genera una indicación para corregirla.

### Consultar saldo

Cada perfil comienza con $3,50 ficticios. Se puede elegir $1, $2 o $5 y confirmar la recarga. "Movimientos" registra el importe, la hora y el tipo de operación. Si hay más de tres, se puede desplegar el historial completo. Se sustituyó el mensaje "Saldo no disponible" de Figma por un saldo local para ensayar H7 y H8. En la encuesta, 5 de 27 personas eligieron la consulta de saldo como su función más utilizada.

### Generar QR

La pantalla muestra el perfil, la vigencia, la hora de actualización, el saldo y un código de demostración. Se renueva al pulsar "Actualizar QR", después de un viaje o tras 60 segundos. Solo "Simular viaje por $0,35" descuenta del saldo ficticio. Si no alcanza, se indica "Saldo insuficiente" y se ofrece "Recargar saldo". Al escanear el QR se lee un mensaje de demostración con una referencia sin nombre ni cédula.

Todos los importes, llegadas, frecuencias y enlaces entre paradas son supuestos para practicar. No describen tarifas ni itinerarios oficiales. El contador del QR y la simulación de viaje permiten comprobar el estado del código y la actualización del saldo sin usar dinero real.
