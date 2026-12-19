# ShipNow API

🇬🇧 English | [🇦🇷 Español](#shipnow-api-español)

## Description

ShipNow is a REST API developed with Node.js, Express, and MongoDB. The project provides product and user management through CRUD operations, following a layered architecture (Router → Controller → Service → Repository) that separates responsibilities.

It also includes a mocking module to generate realistic test data for users, couriers, orders, and deliveries using Faker.js, with the option to insert generated records into MongoDB.

## Technologies

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- bcryptjs
- @faker-js/faker
- Nodemon

## Project Architecture

```text
src/
├── config/
│   └── env.config.js
├── constants/
│   ├── index.js
│   └── error-dictionary.js
├── controllers/
│   ├── products.controller.js
│   ├── users.controller.js
│   └── mocks.controller.js
├── middlewares/
│   └── error.middleware.js
├── models/
│   ├── product.model.js
│   ├── user.model.js
│   ├── order.model.js
│   └── delivery.model.js
├── repositories/
│   ├── products.repository.js
│   ├── users.repository.js
│   └── mocks.repository.js
├── routes/
│   ├── index.js
│   ├── products.routes.js
│   ├── users.routes.js
│   └── mocks.routes.js
├── services/
│   ├── products.service.js
│   ├── users.service.js
│   └── mocks.service.js
├── utils/
│   ├── app-error.js
│   └── domain-errors.js
├── app.js
└── server.js
```

## Why Service and Repository are separate

Every request goes through **Router → Controller → Service → Repository**, and each layer has a single responsibility:

- **Repository (data access):** it is the only layer that knows Mongoose/MongoDB. It builds the queries, applies default projections (it never returns `password` or `__v`) and returns plain objects. It contains no business rules.
- **Service (business logic):** it validates and normalizes the data, hashes passwords with bcryptjs, decides the product `status` from its `stock`, converts query params to the right type and throws a domain error (see Error Handling). It never touches Mongoose directly.
- **Controller (HTTP):** it reads `req`, calls the Service and sends the response. It does not know about the database or about business rules.

For example, `GET /api/products?inStock=true`: the Service converts the string `"true"` into a boolean, and the Repository only translates that boolean into the query `{ stock: { $gt: 0 } }`.

Keeping them apart means business rules can be changed or tested without a database, and the database layer can be replaced by rewriting only the repositories.

## Error Handling

Every error goes through a single common layer; no route or controller builds an error response on its own.

- `src/constants/error-dictionary.js`: **error dictionary**. Each error code has its HTTP status and its message.
- `src/utils/app-error.js`: base `AppError`. It takes a code from the dictionary and optional `details`.
- `src/utils/domain-errors.js`: **domain errors** (`UserNotFoundError`, `ProductNotFoundError`, `OrderNotFoundError`, `InvalidOrderStatusError`, `InvalidMockQuantityError`, `NegativeMockValueError`, `MockSeedFailedError`, etc.).
- `src/middlewares/error.middleware.js`: **global middleware**. It is the only place where an error response is built (it also handles Mongoose validation errors, invalid IDs, duplicate keys, invalid JSON and unknown routes).

Flow: the **Service** detects the problem and throws a domain error → the **Controller** only calls `next(error)` → the **middleware** sends the response.

### Error response structure

Every error responds with the same JSON structure:

```json
{
  "status": "error",
  "code": "MOCK_INVALID_QUANTITY",
  "message": "qty must be an integer within the allowed range.",
  "details": { "field": "qty", "received": "abc", "min": 2, "max": 100 }
}
```

| Field | Description |
|---|---|
| `status` | Always `"error"`. |
| `code` | Stable error code from the dictionary, meant to be read by code. |
| `message` | Human-readable message. |
| `details` | Optional. Extra context (affected field, allowed range, failed stage, etc.). |

Unexpected errors respond with `500` and `INTERNAL_SERVER_ERROR`; the technical detail is only logged on the server.

### Main error codes

| Code | HTTP | When |
|---|---|---|
| `ROUTE_NOT_FOUND` | 404 | The route does not exist |
| `INVALID_JSON` | 400 | Malformed JSON body |
| `INVALID_ID` | 400 | The ID has an invalid format |
| `VALIDATION_ERROR` | 400 | Mongoose schema validation failed (`details` lists the fields) |
| `DUPLICATE_VALUE` | 409 | Duplicate value in a unique field |
| `USER_NOT_FOUND` / `PRODUCT_NOT_FOUND` / `ORDER_NOT_FOUND` / `DELIVERY_NOT_FOUND` | 404 | The resource does not exist |
| `EMAIL_REQUIRED` / `PASSWORD_TOO_SHORT` | 400 | Invalid user data |
| `EMAIL_ALREADY_REGISTERED` | 409 | The email is already in use |
| `PRODUCT_PRICE_NEGATIVE` / `PRODUCT_STOCK_INVALID` / `INVALID_FILTER_VALUE` | 400 | Invalid product data or filters |
| `INVALID_ORDER_STATUS` / `INVALID_DELIVERY_STATUS` | 400 | Status not allowed |
| `MOCK_INVALID_QUANTITY` | 400 | `qty` is not an integer or is outside 2-100 |
| `MOCK_NEGATIVE_VALUE` | 400 | `qty` is negative |
| `MOCK_SEED_FAILED` | 500 | The insertion into MongoDB failed (the run is rolled back) |

The full list is in `src/constants/error-dictionary.js`.

### How to test invalid cases

With the server running (`npm run dev`), these requests are also in `test.http`:

| Request | Expected result |
|---|---|
| `GET /api/mocks/users?qty=-5` | `400` · `MOCK_NEGATIVE_VALUE` |
| `GET /api/mocks/users?qty=abc` | `400` · `MOCK_INVALID_QUANTITY` |
| `GET /api/mocks/orders?qty=2.5` | `400` · `MOCK_INVALID_QUANTITY` |
| `GET /api/mocks/all?qty=1` or `qty=101` | `400` · `MOCK_INVALID_QUANTITY` (range is 2-100) |
| `POST /api/mocks/seed?qty=-1` | `400` · `MOCK_NEGATIVE_VALUE` (nothing is inserted) |
| `POST /api/mocks/seed?qty=5` with MongoDB stopped after the server started | `500` · `MOCK_SEED_FAILED` (`details.stage` tells where it failed and `details.rollback` whether the rollback completed) |
| `GET /api/nada` | `404` · `ROUTE_NOT_FOUND` |
| `GET /api/products?minPrice=abc` | `400` · `INVALID_FILTER_VALUE` |
| `GET /api/users/abc` | `400` · `INVALID_ID` |
| `POST /api/users` with body `{ "password": "12345678" }` | `400` · `EMAIL_REQUIRED` |

Example with `curl`:

```bash
curl -i "http://localhost:3000/api/mocks/users?qty=-5"
```

```json
{
  "status": "error",
  "code": "MOCK_NEGATIVE_VALUE",
  "message": "qty cannot be negative.",
  "details": { "field": "qty", "received": "-5", "min": 2, "max": 100 }
}
```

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

### Mocking

The mocking module uses **Faker.js** to generate realistic test data without manually creating records.

It generates:

- **Users:** fictitious users with valid roles, including regular users and couriers.
- **Orders:** fictitious orders associated with users, including items, quantities, prices, totals, statuses, and priorities.
- **Deliveries:** fictitious deliveries associated with orders and, when required, couriers.

The generated data respects the constants defined in the application, including user roles, order statuses, order priorities, and delivery statuses.

The module follows the same layered architecture as the rest of the application:

**Router → Controller → Service → Repository → Models**

#### Mocking Endpoints

All endpoints are available under `/api/mocks`.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/mocks/users?qty=10` | Generate mock users and couriers |
| GET | `/api/mocks/orders?qty=10` | Generate mock orders |
| GET | `/api/mocks/deliveries?qty=10` | Generate mock deliveries |
| GET | `/api/mocks/all?qty=10` | Generate all mock data |
| POST | `/api/mocks/seed?qty=10` | Insert mock data into MongoDB |

#### Response Examples

`GET /api/mocks/users?qty=2` (passwords are never returned):

```json
{
  "status": "success",
  "data": [
    { "_id": "6b26aa10587f348989a5fe8d", "firstName": "Velma", "lastName": "Bode", "email": "velma.bode.ymxejed0@shipnow.test", "role": "USER" },
    { "_id": "6b26aa10587f348989a5fe8e", "firstName": "Merlin", "lastName": "Nikolaus-Haag", "email": "merlin.nikolaus-haag.k3d9aq1z@shipnow.test", "role": "COURIER" }
  ]
}
```

`GET /api/mocks/orders?qty=2` (same format for `/deliveries`, with `order`, `courier`, `address` and `status`):

```json
{
  "status": "success",
  "data": [
    {
      "_id": "6b26aa10587f348989a5fe91",
      "user": "6b26aa10587f348989a5fe8d",
      "items": [{ "productName": "Ergonomic Steel Chair", "quantity": 2, "unitPrice": 15400.5 }],
      "total": 30801,
      "status": "CONFIRMED",
      "priority": "HIGH"
    }
  ]
}
```

`GET /api/mocks/all?qty=2` returns `{ "status": "success", "data": { "users": [...], "orders": [...], "deliveries": [...] } }`.

`POST /api/mocks/seed?qty=10`:

```json
{
  "status": "success",
  "message": "Mock data inserted successfully.",
  "data": {
    "inserted": { "users": 10, "orders": 10, "deliveries": 10 },
    "collections": { "users": "users", "orders": "orders", "deliveries": "deliveries" }
  }
}
```

#### Quantity Validation

- Default quantity: 10 records.
- Minimum quantity: 2 records.
- Maximum quantity: 100 records.

Invalid quantities are rejected before generating or inserting anything and return `MOCK_INVALID_QUANTITY` (not an integer, or outside the range) or `MOCK_NEGATIVE_VALUE` (negative). See [Error Handling](#error-handling).

#### Generate Mock Data Without Persistence

Example:

`GET http://localhost:3000/api/mocks/all?qty=10`

GET endpoints generate and return fictitious data without saving it to MongoDB.

#### Insert Mock Data into MongoDB

Example:

`POST http://localhost:3000/api/mocks/seed?qty=10`

The seed endpoint inserts users, orders, and deliveries into MongoDB while maintaining their relationships.

Passwords are hashed with bcryptjs before users are inserted.

The response reports the number of inserted documents in each collection.

**Note:** Each seed execution inserts a new set of records. It does not replace or delete previously inserted records.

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

### Mocking

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/mocks/users?qty=10` | Generate mock users and couriers |
| GET | `/api/mocks/orders?qty=10` | Generate mock orders |
| GET | `/api/mocks/deliveries?qty=10` | Generate mock deliveries |
| GET | `/api/mocks/all?qty=10` | Generate all mock data |
| POST | `/api/mocks/seed?qty=10` | Insert mock data into MongoDB |

## Testing

HTTP requests can be executed using the REST Client extension for Visual Studio Code. Example requests are available in the `test.http` file.

The file includes requests for products, users, and mocking endpoints, including the invalid cases described in [Error Handling](#error-handling).

## Security

- Passwords are hashed using bcryptjs.
- Passwords are excluded from API responses.
- Environment variables are managed through a `.env` file, which is excluded from version control.
- Mock user passwords are hashed before being inserted into MongoDB.

---

**Project developed as part of the Backend III course at Coderhouse.**

---

# ShipNow API (Español)

## Descripción

ShipNow es una API REST desarrollada con Node.js, Express y MongoDB. El proyecto permite gestionar productos y usuarios mediante operaciones CRUD, siguiendo una arquitectura por capas (Router → Controller → Service → Repository) que separa las responsabilidades.

También incluye un módulo de mocking para generar datos de prueba realistas de usuarios, repartidores, pedidos y entregas utilizando Faker.js, con la posibilidad de insertar los registros generados en MongoDB.

## Tecnologías utilizadas

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- bcryptjs
- @faker-js/faker
- Nodemon

## Arquitectura del proyecto

```text
src/
├── config/
│   └── env.config.js
├── constants/
│   ├── index.js
│   └── error-dictionary.js
├── controllers/
│   ├── products.controller.js
│   ├── users.controller.js
│   └── mocks.controller.js
├── middlewares/
│   └── error.middleware.js
├── models/
│   ├── product.model.js
│   ├── user.model.js
│   ├── order.model.js
│   └── delivery.model.js
├── repositories/
│   ├── products.repository.js
│   ├── users.repository.js
│   └── mocks.repository.js
├── routes/
│   ├── index.js
│   ├── products.routes.js
│   ├── users.routes.js
│   └── mocks.routes.js
├── services/
│   ├── products.service.js
│   ├── users.service.js
│   └── mocks.service.js
├── utils/
│   ├── app-error.js
│   └── domain-errors.js
├── app.js
└── server.js
```

## Por qué separé Service y Repository

Cada solicitud pasa por **Router → Controller → Service → Repository**, y cada capa tiene una única responsabilidad:

- **Repository (acceso a datos):** es la única capa que conoce Mongoose/MongoDB. Arma las consultas, aplica proyecciones por defecto (nunca devuelve `password` ni `__v`) y devuelve objetos planos. No contiene reglas de negocio.
- **Service (lógica de negocio):** valida y normaliza los datos, encripta contraseñas con bcryptjs, decide el `status` del producto según su `stock`, convierte los query params al tipo correcto y lanza un error del dominio (ver Manejo de errores). Nunca usa Mongoose directamente.
- **Controller (HTTP):** lee `req`, llama al Service y envía la respuesta. No conoce la base de datos ni las reglas de negocio.

Por ejemplo, en `GET /api/products?inStock=true`: el Service convierte el string `"true"` en booleano y el Repository solo traduce ese booleano a la consulta `{ stock: { $gt: 0 } }`.

Mantenerlas separadas permite cambiar o probar las reglas de negocio sin una base de datos, y reemplazar la capa de datos reescribiendo solo los repositories.

## Manejo de errores

Todos los errores pasan por una única capa común; ninguna ruta ni controller arma respuestas de error por su cuenta.

- `src/constants/error-dictionary.js`: **diccionario de errores**. Cada código de error tiene su status HTTP y su mensaje.
- `src/utils/app-error.js`: `AppError` base. Recibe un código del diccionario y `details` opcionales.
- `src/utils/domain-errors.js`: **errores del dominio** (`UserNotFoundError`, `ProductNotFoundError`, `OrderNotFoundError`, `InvalidOrderStatusError`, `InvalidMockQuantityError`, `NegativeMockValueError`, `MockSeedFailedError`, etc.).
- `src/middlewares/error.middleware.js`: **middleware global**. Es el único lugar donde se arma la respuesta de error (también maneja errores de validación de Mongoose, IDs inválidos, claves duplicadas, JSON mal formado y rutas inexistentes).

Flujo: el **Service** detecta el problema y lanza un error del dominio → el **Controller** solo llama a `next(error)` → el **middleware** envía la respuesta.

### Estructura de la respuesta de error

Todos los errores responden con la misma estructura JSON:

```json
{
  "status": "error",
  "code": "MOCK_INVALID_QUANTITY",
  "message": "qty must be an integer within the allowed range.",
  "details": { "field": "qty", "received": "abc", "min": 2, "max": 100 }
}
```

| Campo | Descripción |
|---|---|
| `status` | Siempre `"error"`. |
| `code` | Código de error estable del diccionario, pensado para leerse por código. |
| `message` | Mensaje legible. |
| `details` | Opcional. Contexto adicional (campo afectado, rango permitido, etapa que falló, etc.). |

Los errores inesperados responden `500` con `INTERNAL_SERVER_ERROR`; el detalle técnico solo se registra en el servidor.

### Códigos de error principales

| Código | HTTP | Cuándo |
|---|---|---|
| `ROUTE_NOT_FOUND` | 404 | La ruta no existe |
| `INVALID_JSON` | 400 | El body tiene un JSON mal formado |
| `INVALID_ID` | 400 | El ID tiene un formato inválido |
| `VALIDATION_ERROR` | 400 | Falló la validación del esquema de Mongoose (`details` lista los campos) |
| `DUPLICATE_VALUE` | 409 | Valor duplicado en un campo único |
| `USER_NOT_FOUND` / `PRODUCT_NOT_FOUND` / `ORDER_NOT_FOUND` / `DELIVERY_NOT_FOUND` | 404 | El recurso no existe |
| `EMAIL_REQUIRED` / `PASSWORD_TOO_SHORT` | 400 | Datos de usuario inválidos |
| `EMAIL_ALREADY_REGISTERED` | 409 | El email ya está en uso |
| `PRODUCT_PRICE_NEGATIVE` / `PRODUCT_STOCK_INVALID` / `INVALID_FILTER_VALUE` | 400 | Datos o filtros de producto inválidos |
| `INVALID_ORDER_STATUS` / `INVALID_DELIVERY_STATUS` | 400 | Estado no permitido |
| `MOCK_INVALID_QUANTITY` | 400 | `qty` no es un entero o está fuera de 2-100 |
| `MOCK_NEGATIVE_VALUE` | 400 | `qty` es negativo |
| `MOCK_SEED_FAILED` | 500 | Falló la inserción en MongoDB (se revierte la carga) |

La lista completa está en `src/constants/error-dictionary.js`.

### Cómo probar los casos inválidos

Con el servidor corriendo (`npm run dev`). Estas solicitudes también están en `test.http`:

| Solicitud | Resultado esperado |
|---|---|
| `GET /api/mocks/users?qty=-5` | `400` · `MOCK_NEGATIVE_VALUE` |
| `GET /api/mocks/users?qty=abc` | `400` · `MOCK_INVALID_QUANTITY` |
| `GET /api/mocks/orders?qty=2.5` | `400` · `MOCK_INVALID_QUANTITY` |
| `GET /api/mocks/all?qty=1` o `qty=101` | `400` · `MOCK_INVALID_QUANTITY` (el rango es 2-100) |
| `POST /api/mocks/seed?qty=-1` | `400` · `MOCK_NEGATIVE_VALUE` (no se inserta nada) |
| `POST /api/mocks/seed?qty=5` con MongoDB detenido después de iniciar el servidor | `500` · `MOCK_SEED_FAILED` (`details.stage` indica dónde falló y `details.rollback` si la reversión se completó) |
| `GET /api/nada` | `404` · `ROUTE_NOT_FOUND` |
| `GET /api/products?minPrice=abc` | `400` · `INVALID_FILTER_VALUE` |
| `GET /api/users/abc` | `400` · `INVALID_ID` |
| `POST /api/users` con body `{ "password": "12345678" }` | `400` · `EMAIL_REQUIRED` |

Ejemplo con `curl`:

```bash
curl -i "http://localhost:3000/api/mocks/users?qty=-5"
```

```json
{
  "status": "error",
  "code": "MOCK_NEGATIVE_VALUE",
  "message": "qty cannot be negative.",
  "details": { "field": "qty", "received": "-5", "min": 2, "max": 100 }
}
```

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

### Mocking

El módulo de mocking utiliza **Faker.js** para generar datos de prueba realistas sin necesidad de crear registros manualmente.

Genera:

- **Usuarios:** usuarios ficticios con roles válidos, incluyendo usuarios comunes y repartidores.
- **Pedidos:** pedidos ficticios asociados a usuarios, con productos, cantidades, precios, totales, estados y prioridades.
- **Entregas:** entregas ficticias asociadas a pedidos y, cuando corresponde, a repartidores.

Los datos generados respetan las constantes definidas en la aplicación, incluyendo roles de usuario, estados de pedidos, prioridades y estados de entrega.

El módulo sigue la misma arquitectura por capas que el resto de la aplicación:

**Router → Controller → Service → Repository → Models**

#### Endpoints de Mocking

Todos los endpoints están disponibles bajo `/api/mocks`.

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/mocks/users?qty=10` | Generar usuarios y repartidores ficticios |
| GET | `/api/mocks/orders?qty=10` | Generar pedidos ficticios |
| GET | `/api/mocks/deliveries?qty=10` | Generar entregas ficticias |
| GET | `/api/mocks/all?qty=10` | Generar todos los datos ficticios |
| POST | `/api/mocks/seed?qty=10` | Insertar datos ficticios en MongoDB |

#### Ejemplos de respuesta

`GET /api/mocks/users?qty=2` (nunca se devuelven las contraseñas):

```json
{
  "status": "success",
  "data": [
    { "_id": "6b26aa10587f348989a5fe8d", "firstName": "Velma", "lastName": "Bode", "email": "velma.bode.ymxejed0@shipnow.test", "role": "USER" },
    { "_id": "6b26aa10587f348989a5fe8e", "firstName": "Merlin", "lastName": "Nikolaus-Haag", "email": "merlin.nikolaus-haag.k3d9aq1z@shipnow.test", "role": "COURIER" }
  ]
}
```

`GET /api/mocks/orders?qty=2` (mismo formato para `/deliveries`, con `order`, `courier`, `address` y `status`):

```json
{
  "status": "success",
  "data": [
    {
      "_id": "6b26aa10587f348989a5fe91",
      "user": "6b26aa10587f348989a5fe8d",
      "items": [{ "productName": "Ergonomic Steel Chair", "quantity": 2, "unitPrice": 15400.5 }],
      "total": 30801,
      "status": "CONFIRMED",
      "priority": "HIGH"
    }
  ]
}
```

`GET /api/mocks/all?qty=2` devuelve `{ "status": "success", "data": { "users": [...], "orders": [...], "deliveries": [...] } }`.

`POST /api/mocks/seed?qty=10`:

```json
{
  "status": "success",
  "message": "Mock data inserted successfully.",
  "data": {
    "inserted": { "users": 10, "orders": 10, "deliveries": 10 },
    "collections": { "users": "users", "orders": "orders", "deliveries": "deliveries" }
  }
}
```

#### Validación de cantidad

- Cantidad predeterminada: 10 registros.
- Cantidad mínima: 2 registros.
- Cantidad máxima: 100 registros.

Las cantidades inválidas se rechazan antes de generar o insertar nada y devuelven `MOCK_INVALID_QUANTITY` (no es un entero o está fuera del rango) o `MOCK_NEGATIVE_VALUE` (negativo). Ver [Manejo de errores](#manejo-de-errores).

#### Generar datos ficticios sin persistencia

Ejemplo:

`GET http://localhost:3000/api/mocks/all?qty=10`

Los endpoints GET generan y devuelven datos ficticios sin guardarlos en MongoDB.

#### Insertar datos ficticios en MongoDB

Ejemplo:

`POST http://localhost:3000/api/mocks/seed?qty=10`

El endpoint seed inserta usuarios, pedidos y entregas en MongoDB, manteniendo las relaciones entre ellos.

Las contraseñas de los usuarios se almacenan con hashing mediante bcryptjs antes de la inserción.

La respuesta informa la cantidad de documentos insertados en cada colección.

**Nota:** cada ejecución de seed agrega un nuevo conjunto de registros. No reemplaza ni elimina los registros insertados anteriormente.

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

### Mocking

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/mocks/users?qty=10` | Generar usuarios y repartidores ficticios |
| GET | `/api/mocks/orders?qty=10` | Generar pedidos ficticios |
| GET | `/api/mocks/deliveries?qty=10` | Generar entregas ficticias |
| GET | `/api/mocks/all?qty=10` | Generar todos los datos ficticios |
| POST | `/api/mocks/seed?qty=10` | Insertar datos ficticios en MongoDB |

## Pruebas

Las solicitudes HTTP pueden ejecutarse utilizando la extensión REST Client de Visual Studio Code. Los ejemplos de solicitudes se encuentran en el archivo `test.http`.

El archivo incluye solicitudes para productos, usuarios y endpoints de mocking, incluidos los casos inválidos descritos en [Manejo de errores](#manejo-de-errores).

## Seguridad

- Las contraseñas se almacenan utilizando hashing con bcryptjs.
- Las contraseñas no se incluyen en las respuestas de la API.
- Las variables de entorno se gestionan mediante un archivo `.env`, excluido del repositorio.
- Las contraseñas de los usuarios ficticios también se hashean antes de insertarse en MongoDB.

---

**Proyecto desarrollado como parte del curso Backend III de Coderhouse.**