# API — Around the U.S.

API REST con Express y MongoDB para autenticación, perfiles de usuario y tarjetas de lugares.

## Despliegue

- **API:** [webprojectaroundfull-server-dcm.vercel.app](https://webprojectaroundfull-server-dcm.vercel.app/)
- **Cliente:** [webprojectaroundfull-client-dcm.vercel.app](https://webprojectaroundfull-client-dcm.vercel.app/)
- **Demostración:** [Video en Loom](https://www.loom.com/share/312a1f1739b14a3492b17ec9e94ef4c7)

## Funcionalidades

- Registro e inicio de sesión con contraseñas cifradas y tokens JWT.
- Operaciones de consulta y actualización de usuarios y perfiles.
- Consulta de todas las tarjetas, las propias o las de un usuario por ID.
- Creación y eliminación de tarjetas, y alta/baja de likes.
- Validación de URLs HTTP/HTTPS y comprobación de que las imágenes respondan con un tipo `image/*` al crear tarjetas o actualizar el avatar.
- CORS configurable, limitadores para login/registro y manejo centralizado de errores.

## Middlewares

- `cors`: permite los orígenes indicados en `CLIENT_ORIGIN`.
- `express.json()` y `express.urlencoded()`: procesan cuerpos JSON y formularios.
- `auth`: valida el token Bearer con `jsonwebtoken` y asigna el usuario autenticado a la petición.
- `express-rate-limit`: limita intentos de login (10 por 15 minutos) y registro (20 por hora).
- `errorHandler` y `notFoundHandler`: devuelven errores HTTP centralizados y respuestas para rutas inexistentes.
- `trust proxy`: habilita la lectura correcta de IP detrás del proxy de Vercel para los limitadores.

Las rutas de usuarios y tarjetas requieren `Authorization: Bearer <token>`. Las rutas de autenticación `/signup` y `/signin` son públicas.

## Rutas

### Autenticación

| Método | Ruta      | Descripción                                 |
| :----- | :-------- | :------------------------------------------ |
| `POST` | `/signup` | Registra una cuenta con email y contraseña. |
| `POST` | `/signin` | Inicia sesión y devuelve usuario y JWT.     |
| `GET`  | `/health` | Comprueba que la API está disponible.       |

### Usuarios (requieren JWT)

| Método  | Ruta                | Descripción                                                                                         |
| :------ | :------------------ | :-------------------------------------------------------------------------------------------------- |
| `GET`   | `/users`            | Lista usuarios.                                                                                     |
| `GET`   | `/users/me`         | Devuelve el usuario autenticado.                                                                    |
| `GET`   | `/users/:id`        | Busca un usuario por ID.                                                                            |
| `PATCH` | `/users/me`         | Actualiza nombre y descripción propios.                                                             |
| `PATCH` | `/users/me/avatar`  | Actualiza el avatar propio.                                                                         |
| `PATCH` | `/users/:id`        | Actualiza nombre y descripción por ID; el controller restringe la operación al usuario autenticado. |
| `PATCH` | `/users/:id/avatar` | Actualiza avatar por ID; restringido al usuario autenticado.                                        |

### Tarjetas (requieren JWT)

| Método   | Ruta               | Descripción                                                           |
| :------- | :----------------- | :-------------------------------------------------------------------- |
| `GET`    | `/cards`           | Lista las tarjetas del usuario autenticado.                           |
| `GET`    | `/cards/all`       | Lista todas las tarjetas e indica si el usuario autenticado dio like. |
| `GET`    | `/cards/user/:id`  | Lista las tarjetas de un usuario.                                     |
| `POST`   | `/cards`           | Crea una tarjeta con `name` y `link`.                                 |
| `DELETE` | `/cards/:id`       | Elimina una tarjeta propia.                                           |
| `PUT`    | `/cards/:id/likes` | Da like a una tarjeta.                                                |
| `DELETE` | `/cards/:id/likes` | Quita el like.                                                        |

## Configuración local

Requisitos: Node.js, npm y MongoDB. Usa `.env.example` como referencia para crear `.env` y configura `MONGO_URI`, `JWT_SECRET`, `PORT` y `CLIENT_ORIGIN`. `CLIENT_ORIGIN` acepta una lista separada por comas. No publiques secretos ni credenciales.

Desde la raíz instala dependencias con `npm run install:all`; luego inicia:

```bash
npm run dev:server
```

Desde esta carpeta también puedes usar `npm install`, `npm run dev` o `npm run build`.

## Tecnologías

Node.js, Express 5, TypeScript, MongoDB, Mongoose, `jsonwebtoken`, bcrypt, dotenv, CORS y `express-rate-limit`.

## Estructura

```text
src/controllers/  # Controladores de usuarios y tarjetas
src/middleware/   # Autenticación, rate limiting y errores
src/models/       # Esquemas Mongoose
src/routes/       # Rutas HTTP
src/app.ts        # Configuración y conexión a MongoDB
```
