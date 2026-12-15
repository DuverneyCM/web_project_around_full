# API — Around the U.S.

API REST desarrollada con Express para servir perfiles y tarjetas de lugares de la aplicación Around the U.S. Persiste los datos en MongoDB y ofrece operaciones para consultar y actualizar usuarios, gestionar tarjetas y registrar likes.

## Funcionalidad

- Consultar usuarios, el usuario actual y usuarios por ID.
- Crear usuarios con los datos enviados o con un usuario de plantilla.
- Actualizar nombre, descripción y avatar.
- Consultar y crear tarjetas; eliminar tarjetas por ID.
- Añadir y quitar likes a las tarjetas.
- Validar datos e IDs y responder con errores HTTP centralizados.

El servidor usa CORS para aceptar solicitudes del cliente local (`http://localhost:3000`). Actualmente asigna un ID fijo a `req.user` como usuario de desarrollo; la API no valida aquí el token de la sesión de React. El registro e inicio de sesión del cliente usan el servicio de autenticación de TripleTen.

## Tecnologías y técnicas

- Node.js, Express 5 y TypeScript.
- MongoDB y Mongoose para modelos y consultas.
- API REST organizada en rutas, controladores y modelos.
- Middleware para CORS, parsing JSON, usuario de desarrollo y manejo de errores.
- ES Modules y modo de desarrollo con `tsx watch`.
- ESLint para revisar el código.

## Capturas de la aplicación cliente

El servidor no tiene interfaz gráfica; estas imágenes muestran el cliente que consume la API:

| Escritorio | Móvil |
|:--:|:--:|
| ![Cliente en escritorio](../docs/images/Screenshot_screen_1024_logged.png) | ![Cliente en móvil](../docs/images/Screenshot_screen_320_logged_close.png) |

## Requisitos y ejecución

- Node.js y npm.
- MongoDB local disponible en `mongodb://127.0.0.1:27017/aroundb`.

Desde la raíz del repositorio, instala las dependencias con `npm run install:all`. Asegúrate de que MongoDB esté activo y ejecuta:

```bash
npm run dev:server
```

El servidor escucha en `http://localhost:3001`.

Desde esta carpeta, los comandos equivalentes son:

```bash
npm install
npm run dev
```

## Rutas disponibles

### Usuarios

| Método | Ruta | Descripción |
|:--|:--|:--|
| `GET` | `/users` | Lista todos los usuarios. |
| `GET` | `/users/me` | Devuelve el usuario actual asignado por el middleware. |
| `GET` | `/users/:id` | Busca un usuario por ID. |
| `POST` | `/users` | Crea un usuario con `name`, `about` y `avatar`. |
| `POST` | `/users/new` | Crea un usuario con datos de plantilla. |
| `PATCH` | `/users/me` | Actualiza `name` y `about` del usuario actual. |
| `PATCH` | `/users/me/avatar` | Actualiza el avatar del usuario actual. |
| `PATCH` | `/users/:id` | Actualiza `name` y `about` por ID. |
| `PATCH` | `/users/:id/avatar` | Actualiza el avatar por ID. |

### Tarjetas

| Método | Ruta | Descripción |
|:--|:--|:--|
| `GET` | `/cards` | Lista las tarjetas. |
| `POST` | `/cards` | Crea una tarjeta con `name` y `link`. |
| `DELETE` | `/cards/:id` | Elimina una tarjeta por ID. |
| `PUT` | `/cards/:id/likes` | Añade el like del usuario actual. |
| `DELETE` | `/cards/:id/likes` | Quita el like del usuario actual. |

Las solicitudes de actualización reciben JSON. Ejemplo de perfil:

```json
{
  "name": "Ada Lovelace",
  "about": "Mathematician and writer"
}
```

Ejemplo para actualizar el avatar:

```json
{
  "avatar": "https://example.com/avatar.jpg"
}
```

## Estructura

```text
src/
├── controllers/  # Lógica de usuarios y tarjetas
├── middleware/   # Tipos de request y manejo de errores
├── models/       # Esquemas de Mongoose
├── routes/       # Rutas HTTP
├── types/        # Extensiones de tipos de Express
└── app.ts        # Configuración del servidor y conexión MongoDB
```
