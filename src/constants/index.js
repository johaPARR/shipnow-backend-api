
 // Roles de usuario
export const USER_ROLES = Object.freeze({
    ADMIN: "ADMIN",
    USER: "USER",
    COURIER: "COURIER"
});

// Estados de producto
export const PRODUCT_STATUS = Object.freeze({
    AVAILABLE: "AVAILABLE",
    OUT_OF_STOCK: "OUT_OF_STOCK"
});

// Estados de los pedidos
export const ORDER_STATUS = Object.freeze({
    PENDING: "PENDING",
    CONFIRMED: "CONFIRMED",
    PREPARING: "PREPARING",
    IN_TRANSIT: "IN_TRANSIT",
    DELIVERED: "DELIVERED",
    CANCELLED: "CANCELLED"
});

// Estados de las entregas
// Estados de las entregas
export const DELIVERY_STATUS = Object.freeze({
    PENDING: "PENDING",
    ASSIGNED: "ASSIGNED",
    IN_TRANSIT: "IN_TRANSIT",
    DELIVERED: "DELIVERED",
    FAILED: "FAILED",
    CANCELLED: "CANCELLED"
});

// Prioridades de los pedidos
export const ORDER_PRIORITY = Object.freeze({
    LOW: "LOW",
    MEDIUM: "MEDIUM",
    HIGH: "HIGH"
});

// Estados de la respuesta JSON
export const RESPONSE_STATUS = Object.freeze({
    SUCCESS: "success",
    ERROR: "error"
});

// Códigos HTTP usados en la API
export const HTTP_STATUS = Object.freeze({
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    NOT_FOUND: 404,
    CONFLICT: 409,
    INTERNAL_SERVER_ERROR: 500
});

// Mensajes de error
export const ERROR_MESSAGES = Object.freeze({
    // Generales
    ROUTE_NOT_FOUND: "Route not found.",
    INTERNAL_SERVER_ERROR: "Internal server error.",
    INVALID_ID: "Invalid ID format.",
    INVALID_VALUE: "Invalid value provided.",
    INVALID_JSON: "Invalid JSON body.",
    DUPLICATE_VALUE: "Duplicate value for a unique field.",

    // Productos
    PRODUCT_NOT_FOUND: "Product not found.",
    PRODUCT_PRICE_NEGATIVE: "Product price cannot be negative.",
    PRODUCT_STOCK_INVALID: "Product stock must be a non-negative integer.",
    INVALID_FILTER_VALUE: "minPrice and maxPrice must be valid numbers.",

    // Usuarios
    USER_NOT_FOUND: "User not found.",
    EMAIL_REQUIRED: "Email is required and must be a non-empty string.",
    EMAIL_ALREADY_REGISTERED: "Email already registered.",
    PASSWORD_TOO_SHORT: "Password must be a string with at least 8 characters."
});

// Mensajes de éxito
export const SUCCESS_MESSAGES = Object.freeze({
    API_RUNNING: "ShipNow API is running.",
    PRODUCT_CREATED: "Product created successfully.",
    PRODUCT_UPDATED: "Product updated successfully.",
    PRODUCT_DELETED: "Product deleted successfully.",
    USER_CREATED: "User created successfully.",
    USER_UPDATED: "User updated successfully.",
    USER_DELETED: "User deleted successfully."
});
