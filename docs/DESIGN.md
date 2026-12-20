---
version: "1.0"
name: Quito Nos Mueve 2.0
description: Acceso rápido al perfil y cuatro opciones de viaje fáciles de identificar en el celular.
colors:
  plano-fondo: "#E7EBF1"
  plano-verde: "#D7E8DA"
  plano-parque: "#BDDFC9"
  plano-rio: "#B6D6F1"
  pastilla: "#E4F5EC"
  aviso: "#FFF2DB"
  primary: "#1659CE"
  primary-strong: "#124CAF"
  on-primary: "#FFFFFF"
  supporting: "#DCE8FF"
  accent: "#D52B3F"
  surface: "#FFFFFF"
  surface-alt: "#F6F8FC"
  avatar: "#EAF1FF"
  on-surface: "#172B4D"
  on-surface-muted: "#5C6C82"
  line: "#DFE6F0"
  field: "#73819A"
  success: "#24624E"
  error: "#B42318"
  focus: "#102C56"
  frame: "#172B4D"
  backdrop: "#E7EEF9"
  route: "#34765F"
  wallet: "#945212"
  qr: "#6343A8"
  glass: "rgb(255 255 255 / 12%)"
  overlay: "rgb(23 43 77 / 66%)"
typography:
  title: {fontFamily: Inter, fontSize: 32px, fontWeight: 700, lineHeight: 1.15}
  welcome: {fontFamily: Inter, fontSize: 28px, fontWeight: 700, lineHeight: 1.22}
  heading: {fontFamily: Inter, fontSize: 24px, fontWeight: 700, lineHeight: 1.3}
  section: {fontFamily: Inter, fontSize: 20px, fontWeight: 700, lineHeight: 1.4}
  option: {fontFamily: Inter, fontSize: 18px, fontWeight: 700, lineHeight: 1.3}
  body: {fontFamily: Inter, fontSize: 16px, fontWeight: 400, lineHeight: 1.5}
  label: {fontFamily: Inter, fontSize: 16px, fontWeight: 600, lineHeight: 1.3}
rounded:
  sm: 12px
  md: 16px
  profile: 20px
  card: 22px
  header: 36px
  frame: 44px
spacing:
  xs: 4px
  sm: 8px
  gap: 12px
  md: 16px
  pad: 20px
  lg: 24px
  xl: 32px
  xxl: 40px
  touch-target: 44px
components:
  button-primary: {backgroundColor: "{colors.primary}", textColor: "{colors.on-primary}", rounded: "{rounded.sm}", height: 48px}
  card: {backgroundColor: "{colors.surface}", rounded: "{rounded.card}", padding: 20px}
  phone-frame: {width: 390px, height: 844px, border: 10px, rounded: "{rounded.frame}"}
---

# Sistema visual de Quito Nos Mueve 2.0

## Objetivo

Una persona que viaja con prisa debe distinguir su perfil del registro y reconocer las cuatro acciones del menú. El orden, el texto y los iconos se mantienen al cambiar de tamaño. [Pantallas de referencia](03-figma.md).

## Color

| Uso | Color | Contraste aproximado |
|---|---|---|
| Cabecera, registro, Mapa y Generar QR | Azul `#1659CE` con blanco | 6,26 a 1 |
| Planificar viaje y Consultar saldo | Rojo `#D52B3F` con blanco | 4,95 a 1 |
| Títulos sobre fondo claro | Azul oscuro `#172B4D` sobre `#F6F8FC` | 13,26 a 1 |
| Indicaciones y pie | Gris `#5C6C82` sobre `#F6F8FC` | 5,04 a 1 |
| Mensajes de error | Rojo oscuro `#B42318` sobre blanco | 6,57 a 1 |

El rojo también identifica acciones normales en el menú. Por eso, los errores incluyen un mensaje junto al campo. El contorno de foco combina dos colores para distinguirse en fondos claros y oscuros.

## Tipografía

Inter en pesos 400, 600 y 700, con Arial como alternativa. El título de inicio usa 32 px, la bienvenida 28 px, el registro 24 px, las secciones 20 px y las acciones 18 px. Los textos de apoyo de 10 a 14 px del prototipo suben a 16 px para lectura en movimiento. Las descripciones se muestran en blanco opaco para conservar contraste. El ajuste «Texto grande» cambia la base de 16 a 20 px sin bloquear el zoom.

## Distribución

**Vista: celular.** El ancho de referencia es 390 px. En el teléfono se usa el ancho disponible y en computadora se centra un marco de 390 × 844 px, limitado por la altura de la ventana. La página puede desplazarse verticalmente. La cabecera azul tiene esquinas inferiores redondeadas. Los márgenes laterales son de 24 px y se reducen en teléfonos estrechos. El menú usa dos columnas con 12 px entre ellas. Al ampliar el texto o si falta espacio, pasa a una sola columna en el mismo orden.

## Componentes y estados

- **Perfil.** Tarjeta blanca, iniciales a la izquierda, nombre y texto «Perfil de viajero». La flecha indica que se puede entrar. El nombre puede ocupar más de una línea.
- **Registro.** Cada campo tiene una etiqueta visible. El foco resalta el borde. Si falta información, el mensaje explica cómo completarla y el foco se mueve al primer campo incorrecto.
- **Botones.** Área táctil mínima de 44 × 44 px. La acción principal mide al menos 48 px de alto. Al pulsar cambia el brillo. El estado desactivado usa texto legible y sin interacción.
- **Menú.** Icono, título y descripción forman un único botón. Las descripciones responden a una petición de 3 de 3 personas entrevistadas. «Cerrar sesión» incluye texto visible porque 1 de 2 participantes necesitó ayuda para ubicarlo.
- **Mapa.** Plano de 360 px de alto, botones de 44 px y etiquetas de parada. La inicial, el nombre y el color identifican la línea. M es Metro, T es Trolebús, E es Ecovía y B es bus urbano. La lista permite seleccionar incluso con texto ampliado. Al elegir una parada, dos bloques separan caminata y llegada porque 1 de 2 participantes confundió los tiempos.
- **Planificador.** Campos con sugerencias, control para invertir el sentido y pasos por tramo. La selección admite clic, toque, flechas, Intro y Escape. La ruta más rápida aparece primero.
- **Saldo.** El valor actual se destaca a 36 px. Las recargas y los viajes muestran el signo del importe, además de su color. El mensaje confirma el saldo final.
- **QR.** El código ocupa hasta 242 px con fondo blanco y un margen libre de cuatro módulos. El estado, la advertencia de uso ficticio y la hora se presentan como texto. La actualización es automática y manual. La simulación de viaje se desactiva si falta saldo.

## Consistencia

Los valores de este encabezado se reflejan en [tokens.css](../css/tokens.css). Las reglas de componentes están en [estilos.css](../css/estilos.css). Los iconos son complementarios al texto. Las pantallas se identifican por su encabezado y las instrucciones se muestran junto a la tarea.
