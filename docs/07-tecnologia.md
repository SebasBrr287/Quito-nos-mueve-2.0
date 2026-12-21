
# 07. Tecnología

## Qué usamos y por qué

Para el desarrollo de QuitoNosMueve 2.0 utilizamos la plantilla del curso, basada en HTML5, CSS3 y JavaScript, sin necesidad de utilizar herramientas de compilación (build).

Las tecnologías utilizadas cumplen las siguientes funciones:

- **HTML5:** estructura las diferentes pantallas y los elementos de la aplicación, como formularios, botones, menús y secciones.
- **CSS3:** permite diseñar la interfaz, establecer los colores, las tipografías, los tamaños y adaptar la presentación a dispositivos móviles.
- **JavaScript:** permite desarrollar las funcionalidades interactivas, gestionar la navegación entre pantallas, consultar rutas, administrar perfiles, simular saldos y generar códigos QR de demostración.

Como herramienta de inteligencia artificial se utilizó Antigravity (Gemini) y CHATGPT, como consta en la declaración de uso de IA del proyecto.

La aplicación se publica mediante GitHub Pages, mientras que GitHub se utiliza para almacenar el código fuente y gestionar las modificaciones del proyecto.

**Ventaja:** la plantilla permite desarrollar y ejecutar el prototipo directamente desde un navegador web, sin instalaciones complejas ni dependencias adicionales.

**Limitación:** al ser un prototipo web sin conexión a un servidor ni a una base de datos externa, la información de transporte es simulada y los datos se almacenan localmente en el navegador, sin sincronización entre dispositivos.

## Cómo se ejecuta

Para ejecutar QuitoNosMueve 2.0 en un computador se deben seguir los siguientes pasos:

1. Ingresar al repositorio de GitHub: https://github.com/SebasBrr287/Quito-nos-mueve-2.0
2. Descargar el proyecto mediante la opción Code → Download ZIP.
3. Descomprimir el archivo descargado en el computador.
4. Abrir la carpeta del proyecto y localizar el archivo `index.html`, ubicado en la carpeta principal.
5. Hacer doble clic sobre `index.html` para abrir la aplicación en el navegador web.

También se puede utilizar Visual Studio Code o IntelliJ IDEA para revisar y modificar los archivos del proyecto. Durante el desarrollo se recomienda utilizar un servidor local, como Live Server, para visualizar los cambios realizados.

No es necesario ejecutar comandos como `npm install` o `npm run dev`, debido a que el proyecto utiliza HTML, CSS y JavaScript sin un proceso de compilación.

## Cómo se publica

QuitoNosMueve 2.0 se encuentra publicado mediante **GitHub Pages**, servicio que permite alojar aplicaciones web estáticas directamente desde un repositorio de GitHub.

El prototipo está disponible públicamente en el siguiente enlace:

https://sebasbrr287.github.io/Quito-nos-mueve-2.0/#/menu

Para publicar una actualización de la aplicación se deben seguir estos pasos:

1. Ingresar al repositorio de GitHub.
2. Realizar las modificaciones necesarias en los archivos del proyecto.
3. Guardar los cambios mediante un commit.
4. Subir los cambios a la rama principal (`main`) mediante la opción Push.
5. GitHub Pages detectará los cambios y realizará automáticamente la actualización de la aplicación.
6. Ingresar al enlace público para comprobar que la nueva versión se encuentre disponible.

La publicación utiliza la rama `main` y la carpeta raíz del repositorio. Por lo tanto, cada actualización enviada a dicha rama se despliega automáticamente, sin necesidad de realizar una instalación adicional.

## Qué tendría que saber otra persona para seguir

El proyecto mantiene una estructura organizada que facilita su comprensión, mantenimiento y ampliación por parte de otros desarrolladores.

La distribución de los principales archivos y carpetas es la siguiente:

- **`index.html`:** contiene la estructura principal de la aplicación y las diferentes pantallas, entre ellas inicio de sesión, registro de usuarios, menú principal, mapa, planificación de viajes, consulta de saldo y generación de códigos QR.
- **`css/tokens.css`:** contiene las variables de diseño, como colores y otros valores visuales utilizados en la interfaz.
- **`css/estilos.css`:** contiene los estilos visuales, la distribución de los elementos y la adaptación de la aplicación a dispositivos móviles.
- **`js/datos.js`:** administra la lectura, almacenamiento y eliminación de información utilizando `localStorage` del navegador.
- **`js/app.js`:** controla la navegación entre las diferentes pantallas de la aplicación.
- **`js/red.js`:** contiene la información simulada de las líneas de transporte, paradas, conexiones y tiempos utilizados para calcular recorridos.
- **`js/qr.js`:** contiene la funcionalidad para dibujar los códigos QR de demostración.
- **`js/interfaz.js`:** administra las interacciones de la aplicación, el registro de usuarios, los perfiles, el mapa, la planificación de rutas, los saldos y los movimientos.
- **`img/`:** carpeta destinada a los recursos gráficos e imágenes del proyecto.
- **`docs/`:** contiene la documentación técnica y académica del proyecto.
- **`manifest.json`:** contiene la configuración que permite identificar la aplicación como una aplicación web instalable.

En cuanto al almacenamiento, se utiliza `localStorage`, que permite conservar información en el navegador, como los perfiles registrados, las preferencias de visualización, los saldos simulados y los movimientos de cada perfil. Esta información permanece asociada al navegador y dispositivo donde se utiliza la aplicación. No existe una base de datos externa ni sincronización entre usuarios o dispositivos.

Es importante considerar que las paradas, las conexiones, los tiempos de espera y los recorridos corresponden a información simulada para demostrar el funcionamiento del prototipo. De igual manera, las recargas, los saldos y los códigos QR son demostrativos y no representan transacciones reales ni permiten acceder al transporte público.

Para continuar con el desarrollo, otra persona debe revisar primero la estructura de los archivos, identificar las funciones existentes y mantener la organización del proyecto al incorporar nuevas funcionalidades.

Finalmente, por seguridad, no se deben incluir contraseñas, claves privadas, tokens ni credenciales de acceso dentro del código fuente o de los archivos del repositorio.
