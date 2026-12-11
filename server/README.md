# Around the U.S. — API Express

API de backend del proyecto **Around the U.S.**, una aplicación para explorar lugares de Estados Unidos y administrar perfiles de usuario. Este servicio entrega información de usuarios y tarjetas, y permite actualizar el nombre, la descripción y el avatar de un usuario.

## Funcionalidades

- Leer y guardar los datos en MongoDB.
- Consultar la lista de usuarios o un usuario por su ID, o el actualmente logueado.
- Crear un nuevo usuario desde un template de la API, o a partir de los datos enviados en el body de la solicitud.
- Actualizar el nombre y la descripción de un usuario, o el avatar, ya se del usuario logueado o por id.
- Consultar las tarjetas de lugares asociadas al usuario logueado.
- Agregar/Eliminar tarjetas de la lista de tarjetas del usuario logueado.
- Agregar/Remover un like de una tarjeta, asociando el like al id del usuario logueado.
- Responder con un error `404` cuando no se encuentra el usuario o tarjeta solicitada, o una ruta no existe.
- Responder con un error `500` cuando hay un error en el server no especifico.

## Tecnologías y técnicas

- **Node.js** como entorno de ejecución.
- **MongoDB** como base de datos (noSQL) utilizada en este caso.
- **Express 5** para crear el servidor HTTP, organizar rutas y procesar solicitudes JSON.
- **TypeScript** para definir tipos y mantener el código del servidor.
- **ES Modules** para importar y exportar módulos.
- **`node:fs/promises`** para leer y escribir los archivos de datos de forma asíncrona.
- **Rutas y controladores separados** para organizar las solicitudes de usuarios y tarjetas.
- **Custom Middleware** como handler de errores en la gestion de la API request.
- **ESLint y Prettier** para revisar y dar formato al código.

## Capturas de la aplicación

Las siguientes imágenes muestran la interfaz web asociada al proyecto Around the U.S. (repositorio React). Se incluyen como referencia visual de los datos que sirve esta API; no son pantallas del servidor Express, y aún no está conectado el front con esta API.

|                                     Escritorio                                      |                                   Móvil                                    |
| :---------------------------------------------------------------------------------: | :------------------------------------------------------------------------: |
| ![Vista de escritorio de Around the U.S.](./docs/images/Screenshot_screen_1024.png) | ![Vista móvil de Around the U.S.](./docs/images/Screenshot_screen_320.png) |

## Video de demostración

<div align="center">
  <iframe src="https://www.loom.com/share/28e717106204450981783ee48bbb2df1" title="Demostración de Around the U.S." width="800" height="450" frameborder="0" allowfullscreen></iframe>
</div>

[Ver el video directamente en Loom](https://www.loom.com/share/28e717106204450981783ee48bbb2df1)

## Requisitos

- Node.js y npm instalados.

## Instalación y ejecución

```bash
# Instalar dependencias
npm install

# Iniciar en modo desarrollo (reinicio automático al cambiar archivos)
npm run dev
```

El servidor escucha en `http://localhost:3000`.

```bash
# Compilar TypeScript en dist/
npm run build

# Iniciar la versión compilada
npm start

# Revisar el código con ESLint
npm run lint
```

## Rutas disponibles

| Método   | Ruta                | Descripción                                                                |
| :------- | :------------------ | :------------------------------------------------------------------------- |
| `GET`    | `/users`            | Devuelve todos los usuarios.                                               |
| `GET`    | `/users/me`         | Devuelve el usuario "logueado".                                            |
| `GET`    | `/users/:id`        | Devuelve el usuario con ese ID.                                            |
| `POST`   | `/users/`           | Crea un nuevo usuario, pasando en el body `name`, `about` y `avatar`.      |
| `POST`   | `/users/new`        | Crea un nuevo usuario, inicializado con un template generado poa la API.   |
| `PATCH`  | `/users/me`         | Actualiza la user info `name` y `about` del usuario logueado.              |
| `PATCH`  | `/users/me/avatar`  | Actualiza el `avatar` url del usuario logueado.                            |
| `PATCH`  | `/users/:id`        | Actualiza la user info `name` y `about` del usuario con ese userID         |
| `DELETE` | `/cards`            | Devuelve todas las tarjetas del usuario logueado.                          |
| `PATCH`  | `/users/:id/avatar` | Actualiza el `avatar` url del usuario con ese userID.                      |
| `GET`    | `/cards`            | Devuelve todas las tarjetas del usuario logueado.                          |
| `POST`   | `/cards`            | Crea/agrega una nueva tarjeta a la lista del usuario logueado.             |
| `DELETE` | `/cards/:id`        | Elimina una nueva tarjeta de la lista del usuario logueado.                |
| `PUT`    | `/cards/:id/likes`  | Añade un like asociado al usuario logueado, a la tarjeta con ese cardId    |
| `DELETE` | `/cards/:id/likes`  | Remueve el like asociado al usuario logueado, de la tarjeta con ese cardId |

Las solicitudes de actualización reciben JSON. Por ejemplo:

```json
{
  "name": "Ada Lovelace",
  "about": "Mathematician, writer"
}
```

Para actualizar el avatar, envía un objeto con la propiedad `avatar` y un url valido, que retorne como contenido una imagen:

```json
{
  "avatar": "https://example.com/avatar.jpg"
}
```

Prueba rápida después de iniciar el servidor:

```bash
curl http://localhost:3000/cards
curl http://localhost:3000/users
```

## Estructura del proyecto

```text
.
├── docs/images/          # Capturas de la interfaz asociada
├── src/
│   ├── controllers/      # Lógica de usuarios y tarjetas
|   ├── middleware/       # middleware custom, como el errorHandler global
|   ├── models/           # Definición de los DB Schemes de User y Card
│   ├── routes/           # Rutas de Express
|   ├── types/            # Definición temporal de req.user?._id
│   └── app.ts            # Configuración e inicio del servidor
├── package.json
└── tsconfig.json
```

## Enlaces

- [Repositorio de la interfaz React](https://github.com/DuverneyCM/web_project_around_react)
- [Repositorio de la API Express](https://github.com/DuverneyCM/web_project_around_express)

## 👤 Author

- **[DuverneyCM, M.Eng](https://github.com/DuverneyCM)** - _Web Development, SoC-FPGA & Embedded Systems_
