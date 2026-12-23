# Around the U.S. — aplicación full stack

Aplicación web para descubrir lugares de Estados Unidos mediante fotografías. Incluye un cliente React, una API REST con Express y persistencia en MongoDB.

## Despliegues

- **Cliente:** [webprojectaroundfull-client-dcm.vercel.app](https://webprojectaroundfull-client-dcm.vercel.app/)
- **API:** [webprojectaroundfull-server-dcm.vercel.app](https://webprojectaroundfull-server-dcm.vercel.app/)
- **Video de demostración:** [Ver en Loom](https://www.loom.com/share/312a1f1739b14a3492b17ec9e94ef4c7)

## Funcionalidades

### Cliente

- Registro e inicio de sesión; las rutas de la aplicación requieren autenticación.
- `/` muestra todas las tarjetas. `/me` muestra el perfil y las tarjetas del usuario autenticado.
- `/:id` carga el perfil y las tarjetas del usuario con ese ID. Es una ruta de consulta: la interfaz no muestra controles para editar el perfil, cambiar avatar, agregar tarjetas ni eliminarlas.
- Dar y quitar likes, abrir imágenes en vista ampliada y formularios con validación.
- En `/me`, el usuario puede editar nombre, descripción y avatar, crear tarjetas y eliminar las propias.
- Diseño adaptable para escritorio y móvil.

### API

- Registro (`POST /signup`) e inicio de sesión (`POST /signin`) con JWT.
- Consultar usuarios (`GET /users`, `/users/me`, `/users/:id`) y tarjetas (`GET /cards`, `/cards/all`, `/cards/user/:id`).
- Actualizar el perfil y avatar propios (`PATCH /users/me`, `/users/me/avatar`).
- Crear tarjetas (`POST /cards`), eliminarlas por ID (`DELETE /cards/:id`) y agregar/quitar likes (`PUT`/`DELETE /cards/:id/likes`).
- Validación de datos, validación de URLs de imagen para tarjetas y avatar, control de errores, limitación de intentos de login/registro y CORS configurable.
- Las rutas de usuarios y tarjetas requieren un token `Bearer` válido.

En la API, `GET /cards` devuelve las tarjetas propias; `GET /cards/all` devuelve todas las tarjetas y `GET /cards/user/:id` consulta las de un usuario por ID. Todas requieren autenticación.

## Capturas

|                           Galería de escritorio                           |                               Galería móvil                               |
| :-----------------------------------------------------------------------: | :-----------------------------------------------------------------------: |
| ![Galería en escritorio](./docs/images/Screenshot_screen_1024_logged.png) | ![Galería en móvil](./docs/images/Screenshot_screen_320_logged_close.png) |

![Menú de cuenta móvil abierto](./docs/images/Screenshot_screen_320_logged_open.png)

Hay más capturas de registro, inicio de sesión y errores en [`docs/images`](./docs/images/).

## Tecnologías y técnicas

- **Cliente:** React 19, TypeScript, Vite, React Router, Context API, Fetch y CSS con BEM, Flexbox, Grid y media queries.
- **Servidor:** Node.js, Express 5, TypeScript, MongoDB y Mongoose. `jsonwebtoken` firma/verifica JWT; `bcrypt` cifra contraseñas; `dotenv` carga la configuración del entorno.
- **Middlewares de Express:** `cors` controla los orígenes permitidos; `express.json()` y `express.urlencoded()` procesan solicitudes; middleware propio verifica el JWT; `express-rate-limit` limita intentos de registro e inicio de sesión; los handlers centralizan errores y rutas inexistentes.
- **Cliente:** React Router protege rutas y resuelve perfiles por URL; Context API comparte autenticación, perfil y tarjetas; Fetch gestiona solicitudes HTTP; CSS usa BEM, Flexbox, Grid y media queries.
- Configuración de `base` de Vite compatible con GitHub Pages y Vercel.

## Ejecución local

Requisitos: Node.js, npm y una instancia MongoDB. Instala los paquetes desde la raíz:

```bash
npm run install:all
```

Configura las variables del servidor (`MONGO_URI`, `JWT_SECRET`, `PORT` y `CLIENT_ORIGIN`; consulta `server/.env.example`) y ejecuta en terminales separadas:

```bash
npm run dev:server
npm run dev:client
```

En local, el cliente usa `http://localhost:3000` y el servidor `http://localhost:3001`.

## Estructura

```text
client/       # Cliente React y estilos
server/       # API Express y modelos MongoDB
docs/images/  # Capturas de la aplicación
```

Consulta [`client/README.md`](./client/README.md) y [`server/README.md`](./server/README.md) para más detalles.

## Autor

[DuverneyCM](https://github.com/DuverneyCM)
