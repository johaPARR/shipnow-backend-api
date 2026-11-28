# ShipNow API

## Description

ShipNow is a REST API developed with Node.js, Express, and MongoDB. The project provides product and user management through CRUD operations, following a modular architecture that separates responsibilities into controllers, services, and repositories.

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
├── constants/
├── controllers/
├── models/
├── repositories/
├── routes/
├── services/
├── utils/
├── app.js
└── server.js
```

## Main Features

### Products
- Create products.
- Retrieve all products.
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
- Validate duplicate email addresses.
- Hash passwords using bcryptjs.

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/johaPARR/shipnow-backend-api.git
```

### 2. Navigate to the project directory

```bash
cd shipnow-project
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root directory:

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


in Spanish*****

# ShipNow API

## Descripción

ShipNow es una API REST desarrollada con Node.js, Express y MongoDB. El proyecto permite gestionar productos y usuarios mediante operaciones CRUD, siguiendo una arquitectura modular que separa las responsabilidades en controladores, servicios y repositorios.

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
├── constants/
├── controllers/
├── models/
├── repositories/
├── routes/
├── services/
├── utils/
├── app.js
└── server.js
```

## Características principales

### Productos
- Crear productos.
- Obtener todos los productos.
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
- Validar correos electrónicos duplicados.
- Encriptar contraseñas mediante bcryptjs.

## Instalación y configuración

### 1. Clonar el repositorio

```bash
git clone URL_DEL_REPOSITORIO
```

### 2. Ingresar al directorio del proyecto

```bash
cd shipnow-project
```

### 3. Instalar las dependencias

```bash
npm install
```

### 4. Configurar las variables de entorno

Crear un archivo `.env` en la raíz del proyecto:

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