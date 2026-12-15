# Around the U.S. — aplicación full stack

Aplicación web para descubrir lugares de Estados Unidos a través de fotografías. El proyecto reúne una interfaz React, una API REST con Express y una base de datos MongoDB.

## Funcionalidad

- Registro e inicio de sesión mediante la API de autenticación de TripleTen.
- Rutas públicas y protegidas con React Router.
- Visualización de perfil y galería de lugares.
- Edición del nombre, la descripción y el avatar del perfil.
- Creación de tarjetas con título e imagen; validación de URL y carga de la imagen antes de enviar.
- Likes, eliminación con confirmación y vista ampliada de fotografías.
- Diseño adaptable para escritorio y móvil, incluido el menú móvil de cuenta.
- Formularios con validación y mensajes de error.

El cliente obtiene y modifica los perfiles y las tarjetas a través de la API local. En el servidor actual, `req.user` se asigna a un ID fijo de desarrollo para representar al usuario actual.

## Capturas

| Escritorio | Móvil |
|:--:|:--:|
| ![Galería en escritorio](./docs/images/Screenshot_screen_1024_logged.png) | ![Galería en móvil](./docs/images/Screenshot_screen_320_logged_close.png) |

Vista del menú de cuenta móvil:

![Menú de cuenta móvil abierto](./docs/images/Screenshot_screen_320_logged_open.png)

También hay capturas de registro, inicio de sesión y del resultado de registro en [`docs/images`](./docs/images/).

## Tecnologías y técnicas

### Cliente

- React 19, TypeScript, Vite y React Router.
- Context API para autenticación, perfil y tarjetas.
- Hooks para estado, efectos, validación y callbacks.
- Fetch y `async`/`await` para las solicitudes HTTP.
- CSS modular con metodología BEM, Flexbox, Grid y media queries.
- Validación nativa de formularios y verificación asíncrona de imágenes.

### Servidor

- Node.js, Express 5 y TypeScript.
- MongoDB con Mongoose.
- API REST separada en rutas, controladores, modelos y middleware de errores.
- CORS para permitir el acceso desde el cliente local.

## Requisitos

- Node.js y npm.
- MongoDB disponible en `mongodb://127.0.0.1:27017/aroundb`.

## Instalación y ejecución

Desde la raíz del repositorio, instala las dependencias de ambos paquetes:

```bash
npm run install:all
```

Inicia el servidor y el cliente en terminales separadas:

```bash
npm run dev:server
```

```bash
npm run dev:client
```

El servidor Express escucha en `http://localhost:3001`. Vite sirve el cliente en el puerto `3000`; usa la URL que muestra la terminal al arrancar.

Para ver los comandos y detalles de cada paquete, consulta [`client/README.md`](./client/README.md) y [`server/README.md`](./server/README.md).

## Estructura

```text
.
├── client/       # Interfaz React y cliente HTTP
├── server/       # API Express y modelos MongoDB
├── docs/images/  # Capturas de la aplicación
└── package.json  # Comandos para instalar y arrancar ambos paquetes
```

## Autor

[DuverneyCM](https://github.com/DuverneyCM)
