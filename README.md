# ShipNow API

🇬🇧 English | [🇦🇷 Español](#shipnow-api-español)

## Description

ShipNow is a REST API developed with Node.js, Express, and MongoDB. The project provides product and user management through CRUD operations, following a layered architecture (Router → Controller → Service → Repository) that separates responsibilities.

## Technologies

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- bcryptjs
- Nodemon

## Project Architecture

```text
src/
├── config/
│   └── env.config.js
├── constants/
│   └── index.js
├── controllers/
│   ├── products.controller.js
│   └── users.controller.js
├── middlewares/
│   └── error.middleware.js
├── models/
│   ├── product.model.js
│   └── user.model.js
├── repositories/
│   ├── products.repository.js
│   └── users.repository.js
├── routes/
│   ├── index.js
│   ├── products.routes.js
│   └── users.routes.js
├── services/
│   ├── products.service.js
│   └── users.service.js
├── utils/
│   └── app-error.js
├── app.js
└── server.js
```

## Why Service and Repository are separate

Every request goes through **Router → Controller → Service → Repository**, and each layer has a single responsibility:

- **Repository (data access):** it is the only layer that knows Mongoose/MongoDB. It builds the queries, applies default projections (it never returns `password` or `__v`) and returns plain objects. It contains no business rules.
- **Service (business logic):** it validates and normalizes the data, hashes passwords with bcryptjs, decides the product `status` from its `stock`, converts query params to the right type and throws an `AppError` with the proper HTTP status code. It never touches Mongoose directly.
- **Controller (HTTP):** it reads `req`, calls the Service and sends the response. It does not know about the database or about business rules.

For example, `GET /api/products?inStock=true`: the Service converts the string `"true"` into a boolean, and the Repository only translates that boolean into the query `{ stock: { $gt: 0 } }`.

Keeping them apart means business rules can be changed or tested without a database, and the database layer can be replaced by rewriting only the repositories.

## Error Handling

- Constants for roles, product status, HTTP codes and all error/success messages live in `src/constants/index.js`.
- Services throw `AppError` (`src/utils/app-error.js`), a custom error that carries a `statusCode`.
- Controllers do not choose status codes for errors: they call `next(error)` and the middleware in `src/middlewares/error.middleware.js` builds the response (it also handles Mongoose validation errors, invalid IDs, duplicate keys and invalid JSON bodies).

## Main Features

### Products
- Create products.
- Retrieve all products, with optional filters.
- Retrieve a product by ID.
- Update products.
- Delete products.
- Manage product prices, stock, and status.

### Users
- Register users.
- Retrieve all users.
- Retrieve a user by ID.
- Update users.
- Delete users.
- Validate required fields and duplicate email addresses.
- Hash passwords using bcryptjs.

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/johaPARR/shipnow-backend-api.git
```

### 2. Navigate to the project directory

```bash
cd shipnow-backend-api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Copy `.env.example` to `.env` in the project root directory and complete the values:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/shipnow
NODE_ENV=development
```

### 5. Start the development server

```bash
npm run dev
```

To start the server normally:

```bash
npm start
```

## API Endpoints

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check API status |

### Products

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Retrieve all products |
| GET | `/api/products/:id` | Retrieve a product by ID |
| POST | `/api/products` | Create a product |
| PUT | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |

Optional query params for `GET /api/products`: `status` (`AVAILABLE` or `OUT_OF_STOCK`), `minPrice`, `maxPrice` and `inStock=true`.

### Users

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/users` | Retrieve all users |
| GET | `/api/users/:id` | Retrieve a user by ID |
| POST | `/api/users` | Register a user |
| PUT | `/api/users/:id` | Update a user |
| DELETE | `/api/users/:id` | Delete a user |

## Testing

HTTP requests can be executed using the REST Client extension for Visual Studio Code. Example requests are available in the `test.http` file.

## Security

- Passwords are hashed using bcryptjs.
- Passwords are excluded from API responses.
- Environment variables are managed through a `.env` file, which is excluded from version control.

---

**Project developed as part of the Backend III course at Coderhouse.**

---

# ShipNow API (Español)

## Descripción

ShipNow es una API REST desarrollada con Node.js, Express y MongoDB. El proyecto permite gestionar productos y usuarios mediante operaciones CRUD, siguiendo una arquitectura por capas (Router → Controller → Service → Repository) que separa las responsabilidades.

## Tecnologías utilizadas

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- bcryptjs
- Nodemon

## Arquitectura del proyecto

```text
src/
├── config/
│   └── env.config.js
├── constants/
│   └── index.js
├── controllers/
│   ├── products.controller.js
│   └── users.controller.js
├── middlewares/
│   └── error.middleware.js
├── models/
│   ├── product.model.js
│   └── user.model.js
├── repositories/
│   ├── products.repository.js
│   └── users.repository.js
├── routes/
│   ├── index.js
│   ├── products.routes.js
│   └── users.routes.js
├── services/
│   ├── products.service.js
│   └── users.service.js
├── utils/
│   └── app-error.js
├── app.js
└── server.js
```

## Por qué separé Service y Repository

Cada solicitud pasa por **Router → Controller → Service → Repository**, y cada capa tiene una única responsabilidad:

- **Repository (acceso a datos):** es la única capa que conoce Mongoose/MongoDB. Arma las consultas, aplica proyecciones por defecto (nunca devuelve `password` ni `__v`) y devuelve objetos planos. No contiene reglas de negocio.
- **Service (lógica de negocio):** valida y normaliza los datos, encripta contraseñas con bcryptjs, decide el `status` del producto según su `stock`, convierte los query params al tipo correcto y lanza un `AppError` con el código HTTP adecuado. Nunca usa Mongoose directamente.
- **Controller (HTTP):** lee `req`, llama al Service y envía la respuesta. No conoce la base de datos ni las reglas de negocio.

Por ejemplo, en `GET /api/products?inStock=true`: el Service convierte el string `"true"` en booleano y el Repository solo traduce ese booleano a la consulta `{ stock: { $gt: 0 } }`.

Mantenerlas separadas permite cambiar o probar las reglas de negocio sin una base de datos, y reemplazar la capa de datos reescribiendo solo los repositories.

## Manejo de errores

- Las constantes de roles, estados de producto, códigos HTTP y todos los mensajes de error y de éxito están en `src/constants/index.js`.
- Los services lanzan `AppError` (`src/utils/app-error.js`), un error propio que incluye un `statusCode`.
- Los controllers no eligen el status code de los errores: llaman a `next(error)` y el middleware de `src/middlewares/error.middleware.js` arma la respuesta (también maneja errores de validación de Mongoose, IDs inválidos, claves duplicadas y JSON mal formado).

## Características principales

### Productos
- Crear productos.
- Obtener todos los productos, con filtros opcionales.
- Buscar productos por ID.
- Actualizar productos.
- Eliminar productos.
- Gestionar precios, stock y estados de los productos.

### Usuarios
- Registrar usuarios.
- Obtener todos los usuarios.
- Buscar usuarios por ID.
- Actualizar usuarios.
- Eliminar usuarios.
- Validar campos obligatorios y correos electrónicos duplicados.
- Encriptar contraseñas mediante bcryptjs.

## Instalación y configuración

### 1. Clonar el repositorio

```bash
git clone https://github.com/johaPARR/shipnow-backend-api.git
```

### 2. Ingresar al directorio del proyecto

```bash
cd shipnow-backend-api
```

### 3. Instalar las dependencias

```bash
npm install
```

### 4. Configurar las variables de entorno

Copiar `.env.example` como `.env` en la raíz del proyecto y completar los valores:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/shipnow
NODE_ENV=development
```

### 5. Iniciar el servidor en modo desarrollo

```bash
npm run dev
```

Para iniciar el servidor en modo normal:

```bash
npm start
```

## Endpoints de la API

### Health Check

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/health` | Verificar el estado de la API |

### Productos

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/products` | Obtener todos los productos |
| GET | `/api/products/:id` | Obtener un producto por ID |
| POST | `/api/products` | Crear un producto |
| PUT | `/api/products/:id` | Actualizar un producto |
| DELETE | `/api/products/:id` | Eliminar un producto |

Query params opcionales de `GET /api/products`: `status` (`AVAILABLE` o `OUT_OF_STOCK`), `minPrice`, `maxPrice` e `inStock=true`.

### Usuarios

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/users` | Obtener todos los usuarios |
| GET | `/api/users/:id` | Obtener un usuario por ID |
| POST | `/api/users` | Registrar un usuario |
| PUT | `/api/users/:id` | Actualizar un usuario |
| DELETE | `/api/users/:id` | Eliminar un usuario |

## Pruebas

Las solicitudes HTTP pueden ejecutarse utilizando la extensión REST Client de Visual Studio Code. Los ejemplos de solicitudes se encuentran en el archivo `test.http`.

## Seguridad

- Las contraseñas se almacenan utilizando hashing con bcryptjs.
- Las contraseñas no se incluyen en las respuestas de la API.
- Las variables de entorno se gestionan mediante un archivo `.env`, excluido del repositorio.

---

**Proyecto desarrollado como parte del curso Backend III de Coderhouse.**