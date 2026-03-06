# Evaluación Final Módulo 6: Sistema de Registro de Mascotas con Node.js, Express y Axios

Se creó un sistema de registro de mascotas desarrollado con **Node.js y Express**, permite almacenar el nombre de la mascota y el rut del dueño en un archivo JSON.

El sistema incluye un **frontend simple que utiliza Axios** para comunicarse con el servidor y permitir registrar y visualizar mascotas desde el navegador.



## Objetivo de la aplicación

El objetivo de este proyecto es implementar un servidor web que permita registrar y consultar mascotas utilizando una API REST, almacenando la información en un archivo JSON.

Además se implementa un frontend que consume la API utilizando Axios.



## Paso 1 – Inicializar proyecto Node

Primero se crea la carpeta del proyecto y se inicializa Node utilizando el comando:

npm init -y

Se instala **Express** y **Nodemon** para crear el servidor y reiniciarlo automáticamente durante el desarrollo.

![Paso 1](img/01.1.iniciar-node.png)

![Paso 1](img/01.2.instalar-express.png)

![Paso 1](img/01.3.instalar-axiosnodemon.png)

![Paso 1](img/01.4.configurar-script.png)



## Paso 2 – Crear archivo mascotas.json

Se crea una carpeta llamada **data** y dentro de ella el archivo **mascotas.json** que funcionará como base de datos del sistema.

Este archivo se inicia con un arreglo vacío donde se almacenarán las mascotas registradas.

![Paso 2](img/02.1.mascotas-json.png)



## Paso 3 – Crear servidor Express

Se crea el archivo **server.js** donde se configura el servidor utilizando Express.

También se agregan funciones para leer y escribir el archivo JSON utilizando el módulo **fs**.

![Paso 3](img/03.1.server-js.png)

![Paso 3](img/03.2.server-funcionando.png)



## Paso 4 – Crear buscador de mascotas

Se implementa la ruta **GET /mascotas** que permite obtener todas las mascotas registradas.

Se agregan parámetros de consulta para buscar mascotas por **nombre** o por **rut del dueño**.

![Paso 4](img/04.1.buscador-mascotas.png)

![Paso 4](img/04.2.buscador-mascotas.png)



## Paso 5 – Búsqueda de mascota por nombre

Se implementa la funcionalidad para buscar una mascota utilizando su nombre.

Si la mascota existe se retorna su información junto con el rut del dueño.

![Paso 5](img/05.1.mascota-nombre.png)

![Paso 5](img/05.2.mascota-nombre.png)



## Paso 6 – Registrar mascota con POST

Se crea la ruta **POST /mascotas** que permite registrar una nueva mascota en el archivo JSON.

La solicitud se realiza utilizando Thunder Client enviando el nombre de la mascota y el rut del dueño.

![Paso 6](img/06.1.crear-post.png)

![Paso 6](img/06.2.thunder-post.png)

![Paso 6](img/06.3.mascotas-json.png)



## Paso 7 – Eliminar mascota por nombre

Se implementa la ruta **DELETE /mascotas** utilizando el parámetro **nombre** para eliminar una mascota específica.

La prueba se realiza utilizando Thunder Client y también desde el navegador.

![Paso 7](img/07.1.crear-delete.png)

![Paso 7](img/07.2.thunder-delete.png)

![Paso 7](img/07.3.pagina-delete.png)



## Paso 8 – Eliminar mascotas por rut

Se implementa la posibilidad de eliminar todas las mascotas asociadas a un rut específico.

Esto permite eliminar múltiples registros al mismo tiempo.

![Paso 8](img/08.1.post-mascotasrut.png)

![Paso 8](img/08.2.delete-mascotarut.png)

![Paso 8](img/08.3.delete-pagina.png)



## Paso 9 – Crear interfaz web

Se crea una interfaz simple en **index.html** para interactuar con el sistema desde el navegador.

Igual se crea el archivo **app.js** donde se implementan las solicitudes al backend utilizando Axios.

![Paso 9](img/09.1.crear-indexhtml.png)

![Paso 9](img/09.2.crear-appjs.png)



## Paso 10 – Probar sistema desde el navegador

Se prueba el sistema desde el navegador registrando mascotas y visualizando los datos almacenados.

Esto demuestra que el frontend se comunica correctamente con el backend.

![Paso 10](img/10.1.probar-navegador.png)

![Paso 10](img/10.2.probar-navegador.png)

![Paso 10](img/10.3.probar-navegador.png)



## Archivos del proyecto

**server.js**: Archivo principal del servidor donde se implementa la API REST y la lógica del sistema.

**package.json**: Archivo de configuración del proyecto Node que contiene las dependencias utilizadas.

**package-lock.json**: Archivo generado automáticamente por npm que registra las versiones exactas de las dependencias.

**node_modules/**: Carpeta que contiene todas las librerías instaladas con npm.

**data/mascotas.json**: Archivo JSON donde se almacenan todas las mascotas registradas en el sistema.

**public/index.html**: Interfaz web simple que permite registrar y visualizar mascotas desde el navegador.

**public/app.js**: Archivo JavaScript que utiliza Axios para comunicarse con el servidor.

**img/**:Carpeta que contiene las capturas de pantalla utilizadas como evidencia del desarrollo paso a paso.



## Autor

Patricio Valenzuela



## Repositorio GitHub

https://github.com/PATRICIORVH/modulo-06-evaluacionfinal