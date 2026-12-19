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

// Mensajes de éxito
// (los mensajes de error ahora están en error-dictionary.js)
export const SUCCESS_MESSAGES = Object.freeze({
    API_RUNNING: "ShipNow API is running.",
    PRODUCT_CREATED: "Product created successfully.",
    PRODUCT_UPDATED: "Product updated successfully.",
    PRODUCT_DELETED: "Product deleted successfully.",
    USER_CREATED: "User created successfully.",
    USER_UPDATED: "User updated successfully.",
    USER_DELETED: "User deleted successfully.",
    MOCKS_SEEDED: "Mock data inserted successfully."
});