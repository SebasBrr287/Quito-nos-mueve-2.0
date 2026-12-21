# 03. Prototipo de Figma

- **Enlace al archivo de Figma** (con permiso de vista): [Quito Nos Mueve 2.0](https://www.figma.com/proto/A75ZS6fqru9XpeepNA9Ke6/Quito-Nos-Mueve-2.0?node-id=192-3&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=192%3A3)
- **Flujo principal** (en orden): Inicio de sesión → Registro de usuario → Menú principal → Mapa, Planificar viaje, Consultar saldo o Generar QR.

## Pantallas

### Pantalla 1: Inicio de sesión

![Inicio de sesión](figma/inicio.png)

- **Para qué sirve:** Elegir un perfil guardado o registrar uno nuevo.
- **Textos exactos** (títulos, botones, etiquetas, mensajes): "Quito Nos Mueve", "2.0", «Inicio de sesión", "Selecciona tu perfil para continuar tu viaje por Quito.", "Quién está viajando?", "U1", "Usuario 1", "Perfil de viajero", "Registrar nuevo usuario" y "Movilidad inteligente para una ciudad que avanza."
- **Qué pasa al tocar cada botón:** Usuario 1 abre el menú principal. Registrar nuevo usuario abre el formulario de registro.

### Pantalla 2: Registro de usuario

![Registro de usuario](figma/registro.png)

- **Para qué sirve:** Crear un perfil de viajero con nombres, apellidos y número de cédula.
- **Textos exactos:** "Registro de usuario", "Crea tu perfil", "Ingresa tus datos para comenzar a moverte por Quito.", "NOMBRES", «Ej. María Fernanda", "APELLIDOS", "Ej. Pérez Andrade", "NÚMERO DE CÉDULA", "10 dígitos" y "Crear perfil". Los [mensajes de error](figma/error.png) son "Ingresa al menos un nombre.", "Ingresa al menos un apellido." y "La cédula debe tener 10 dígitos."
- **Qué pasa al tocar cada botón:** La flecha vuelve al inicio. Crear perfil señala los campos que se deben corregir. Si los datos son válidos, la aplicación confirma Perfil creado y abre el menú principal.

### Pantalla 3: Menú principal

![Menú principal](figma/menu.png)

- **Para qué sirve:** Elegir una de las cuatro funciones o cambiar de perfil.
- **Textos exactos:** "Quito Nos Mueve", "2.0", "Cerrar sesión", "Bienvenido", "Quito te espera.", "Elige una opción para tu viaje", "Mapa", "Consulta mapa, recorrido y tiempo estimado", "Planificar viaje", "Consulta rutas desde tu punto de origen", "Consultar saldo", "Consulta el saldo de tu cuenta", "Generar QR" y "Paga de forma rápida sin tarjeta ni efectivo".
- **Qué pasa al tocar cada botón:** Mapa abre Explora Quito. Planificar viaje abre el formulario de origen y destino. Consultar saldo muestra el estado del saldo. Generar QR muestra el código de viaje. Cerrar sesión vuelve a la selección de perfiles.

### Pantalla 4: Explora Quito

![Explora Quito](figma/mapa.png)

- **Para qué sirve:** Buscar paradas y consultar el recorrido y los tiempos de llegada.
- **Textos exactos:** "Explora Quito", "Todos", "Metro", "Trolebús", "Ecovía", "Mapa esquemático · Referencial", "Toca una parada para ver su información", "Paradas cercanas", "A pie", "Naciones Unidas", "La Y", "El Ejido", "La Marín", "La Carolina" y "Tiempos y distancias referenciales."
- **Qué pasa al tocar cada botón:** Metro, [«Trolebús»](figma/trole.png) y Ecovía filtran las paradas. Todos recupera la lista completa. Al tocar [«La Y»](figma/detalle.png) aparecen el recorrido, 9 min a pie y Unidad en 4 min. La mira centra el mapa, + lo acerca y − lo aleja. La flecha vuelve al menú.

### Pantalla 5: Planificar viaje

![Planificar viaje](figma/planificar.png)

- **Para qué sirve:** Buscar rutas entre dos puntos.
- **Textos exactos:** "Planificar viaje", "¿A dónde vamos?", "Explora las opciones para tu próximo viaje.", "ORIGEN", "Escribe tu punto de partida", "DESTINO", "Escribe a dónde quieres ir" y "Consultar rutas".
- **Qué pasa al tocar cada botón:** Consultar rutas inicia la búsqueda con el origen y el destino ingresados. La flecha vuelve al menú.

### Pantalla 6: Consultar saldo

![Consultar saldo](figma/saldo.png)

- **Para qué sirve:** Consultar el saldo disponible en la cuenta de transporte del usuario.
- **Textos exactos:** "Consultar saldo", "Tu saldo de transporte", "Saldo no disponible" y "Este prototipo no está conectado a una cuenta de transporte."
- **Qué pasa al tocar cada botón:** La flecha de regreso permite volver al menú principal.

### Pantalla 7: Generar QR

![Generar QR](figma/qr.png)

- **Para qué sirve:** Visualizar el código QR de viaje y comprobar su disponibilidad.
- **Textos exactos:** "Tu código de viaje", "QR disponible", "Actualizado a las 9:41 · Demostración", "QR de demostración · No válido para viajar", "Tu código se mantiene disponible durante el trayecto y se actualiza automáticamente" y "Actualización automática: estado de ejemplo."
- **Qué pasa al tocar cada botón:** Al seleccionar Generar QR desde el menú principal, se muestra el código QR de demostración junto con su estado de disponibilidad y la hora de actualización.

## Cambios del P2 respecto a la interfaz original

| Cambio | Dato que lo justifica (con su n) | Pantalla |
|---|---|---|
| Permitir el ingreso con un perfil guardado | 8 de 27 encuestados calificaron el ingreso como difícil o muy difícil. | Inicio de sesión |
| Separar Registrar nuevo usuario de los perfiles guardados | 1 de 2 participantes abrió un perfil existente al intentar registrarse. | Inicio de sesión |
| Incluir Cerrar sesión | 1 de 27 encuestados pidió un botón para cerrar la sesión. | Menú principal |
| Añadir una descripción a cada opción | 3 de 3 entrevistados pidieron explicaciones breves. | Menú principal |
| Filtrar las paradas por tipo de transporte | 11 de 27 encuestados tuvieron dificultades para buscar una parada y consultar una ruta. | Explora Quito |
| Mostrar el tiempo de llegada de la unidad | 2 de 3 entrevistados pidieron conocerlo. | Explora Quito |
| Dar acceso directo al QR desde el menú | 7 de 27 encuestados calificaron el acceso al QR como difícil o muy difícil. | Menú principal |
