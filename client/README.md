# Cliente — Around the U.S.

Interfaz web adaptable para explorar lugares de Estados Unidos. Permite crear una cuenta, iniciar sesión, consultar perfiles y tarjetas, editar el perfil propio, publicar tarjetas, dar likes y abrir fotografías en una vista ampliada.

## Funcionalidad

- Registro e inicio de sesión con rutas públicas y protegidas.
- `/` muestra todas las tarjetas; `/me` muestra el perfil y las tarjetas del usuario autenticado.
- `/:id` muestra el perfil y las tarjetas del usuario con ese ID. No presenta controles para editar perfil/avatar, agregar tarjetas o eliminar tarjetas.
- Likes disponibles en las galerías. En `/me`, el usuario también puede crear tarjetas y eliminar las propias.
- Edición del nombre, descripción y avatar en el perfil propio.
- Validación de campos y comprobación de que las URLs HTTP/HTTPS entreguen una imagen.
- Popups para editar, confirmar acciones y comunicar el resultado del registro.
- Header adaptable con menú móvil para la cuenta.

## Capturas

| Escritorio | Móvil |
|:--:|:--:|
| ![Galería en escritorio](../docs/images/Screenshot_screen_1024_logged.png) | ![Galería en móvil](../docs/images/Screenshot_screen_320_logged_close.png) |

![Menú de cuenta móvil abierto](../docs/images/Screenshot_screen_320_logged_open.png)

Más capturas de registro e inicio de sesión: [`../docs/images`](../docs/images/).

## Tecnologías y técnicas

- React 19, TypeScript y Vite.
- React Router para rutas públicas, protegidas y redirecciones.
- Context API para el estado de autenticación, perfil y tarjetas.
- Hooks reutilizables para estado y validación de formularios.
- Fetch y `async`/`await` para comunicarse con la API de autenticación y la API local.
- CSS modular con BEM, Flexbox, Grid y media queries.
- Validación nativa de formularios y verificación de que una URL HTTP/HTTPS carga una imagen.

El login redirige a `/me`. Las solicitudes a las rutas protegidas de la API incluyen el token Bearer guardado durante la autenticación.

## Requisitos y ejecución

Se necesita Node.js y npm. Desde la raíz del repositorio, instala ambos paquetes con `npm run install:all`. Después inicia la API en una terminal:

```bash
npm run dev:server
```

Y el cliente en otra:

```bash
npm run dev:client
```

Vite se configura para el puerto `3000`; abre la URL que indique la terminal. El cliente consulta la API Express en `http://localhost:3001` para autenticación y datos.

También puedes trabajar desde esta carpeta:

```bash
npm install
npm run dev
```

## Comandos

Desde la raíz:

```bash
npm run build --prefix client
npm run lint --prefix client
```

## Estructura

```text
src/
├── blocks/       # Estilos BEM y media queries
├── components/   # Header, páginas, tarjetas, formularios y popups
├── contexts/     # Providers y contextos de auth, usuario y tarjetas
├── hooks/        # Hooks de autenticación y validación
├── images/       # Logos, iconos e ilustraciones SVG
├── interfaces/   # Tipos de datos de la aplicación
└── utils/        # Clientes HTTP de la API local y de autenticación
```
