# Biblioteca Digital (MERN)

Proyecto desarrollado en la materia FullStack 1 utilizando la pila MERN (MongoDB, Express, React y Node.js).  
Se trata de una biblioteca digital sencilla que permite a los usuarios explorar libros y guardar los que quieran en una lista personal de lectura.  
Incluye un rol de administrador con permisos para gestionar libros, y un rol de usuario normal para manejar su propia lista de lectura.  

El proyecto se desplegó en la nube de Oracle Cloud, utilizando una instancia propia.  
En dicha instancia se configuró el servidor backend y se trabajó con la IP pública de la instancia para acceder al servicio.  
La base de datos MongoDB también se ejecutó en la misma instancia.


## Funcionalidades
- Registro e inicio de sesión con autenticación JWT.
- Roles: Administrador y Usuario.
- CRUD de libros (solo para administrador).
- Catálogo de libros accesible para todos los usuarios.
- Lista personal de “Por leer” (agregar y eliminar).
- Frontend con React y navegación básica (Login, Registro, Catálogo, Mi Lista, Panel Admin).


## Tecnologías utilizadas
- Frontend: React, React Router, Axios.
- Backend: Node.js, Express.
- Base de datos: MongoDB (instalada y configurada en la instancia de Oracle Cloud).
- Autenticación: JSON Web Tokens (JWT).
- Infraestructura: Instancia en Oracle Cloud Infrastructure (OCI).

## NOTA
El proyecto se desplegó originalmente en Oracle Cloud con una instancia propia, pero actualmente la instancia ya no está activa, por lo que el proyecto solo puede ejecutarse en local.