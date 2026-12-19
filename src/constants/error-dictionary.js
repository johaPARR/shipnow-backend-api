import { HTTP_STATUS } from "./index.js";

// Diccionario de errores: cada código tiene su status HTTP y su mensaje.
// Es la única fuente de verdad: los errores del dominio y el middleware
// consultan acá, así no quedan mensajes ni status escritos a mano.
export const ERROR_CODES = Object.freeze({
    // Generales
    ROUTE_NOT_FOUND: "ROUTE_NOT_FOUND",
    INTERNAL_SERVER_ERROR: "INTERNAL_SERVER_ERROR",
    VALIDATION_ERROR: "VALIDATION_ERROR",
    INVALID_ID: "INVALID_ID",
    INVALID_VALUE: "INVALID_VALUE",
    INVALID_JSON: "INVALID_JSON",
    DUPLICATE_VALUE: "DUPLICATE_VALUE",

    // Productos
    PRODUCT_NOT_FOUND: "PRODUCT_NOT_FOUND",
    PRODUCT_PRICE_NEGATIVE: "PRODUCT_PRICE_NEGATIVE",
    PRODUCT_STOCK_INVALID: "PRODUCT_STOCK_INVALID",
    INVALID_FILTER_VALUE: "INVALID_FILTER_VALUE",

    // Usuarios
    USER_NOT_FOUND: "USER_NOT_FOUND",
    EMAIL_REQUIRED: "EMAIL_REQUIRED",
    EMAIL_ALREADY_REGISTERED: "EMAIL_ALREADY_REGISTERED",
    PASSWORD_TOO_SHORT: "PASSWORD_TOO_SHORT",

    // Pedidos y entregas
    ORDER_NOT_FOUND: "ORDER_NOT_FOUND",
    INVALID_ORDER_STATUS: "INVALID_ORDER_STATUS",
    DELIVERY_NOT_FOUND: "DELIVERY_NOT_FOUND",
    INVALID_DELIVERY_STATUS: "INVALID_DELIVERY_STATUS",

    // Mocks
    MOCK_INVALID_QUANTITY: "MOCK_INVALID_QUANTITY",
    MOCK_NEGATIVE_VALUE: "MOCK_NEGATIVE_VALUE",
    MOCK_SEED_FAILED: "MOCK_SEED_FAILED"
});

export const ERROR_DICTIONARY = Object.freeze({
    // Generales
    [ERROR_CODES.ROUTE_NOT_FOUND]: {
        status: HTTP_STATUS.NOT_FOUND,
        message: "Route not found."
    },
    [ERROR_CODES.INTERNAL_SERVER_ERROR]: {
        status: HTTP_STATUS.INTERNAL_SERVER_ERROR,
        message: "Internal server error."
    },
    [ERROR_CODES.VALIDATION_ERROR]: {
        status: HTTP_STATUS.BAD_REQUEST,
        message: "Validation failed."
    },
    [ERROR_CODES.INVALID_ID]: {
        status: HTTP_STATUS.BAD_REQUEST,
        message: "Invalid ID format."
    },
    [ERROR_CODES.INVALID_VALUE]: {
        status: HTTP_STATUS.BAD_REQUEST,
        message: "Invalid value provided."
    },
    [ERROR_CODES.INVALID_JSON]: {
        status: HTTP_STATUS.BAD_REQUEST,
        message: "Invalid JSON body."
    },
    [ERROR_CODES.DUPLICATE_VALUE]: {
        status: HTTP_STATUS.CONFLICT,
        message: "Duplicate value for a unique field."
    },

    // Productos
    [ERROR_CODES.PRODUCT_NOT_FOUND]: {
        status: HTTP_STATUS.NOT_FOUND,
        message: "Product not found."
    },
    [ERROR_CODES.PRODUCT_PRICE_NEGATIVE]: {
        status: HTTP_STATUS.BAD_REQUEST,
        message: "Product price cannot be negative."
    },
    [ERROR_CODES.PRODUCT_STOCK_INVALID]: {
        status: HTTP_STATUS.BAD_REQUEST,
        message: "Product stock must be a non-negative integer."
    },
    [ERROR_CODES.INVALID_FILTER_VALUE]: {
        status: HTTP_STATUS.BAD_REQUEST,
        message: "minPrice and maxPrice must be valid numbers."
    },

    // Usuarios
    [ERROR_CODES.USER_NOT_FOUND]: {
        status: HTTP_STATUS.NOT_FOUND,
        message: "User not found."
    },
    [ERROR_CODES.EMAIL_REQUIRED]: {
        status: HTTP_STATUS.BAD_REQUEST,
        message: "Email is required and must be a non-empty string."
    },
    [ERROR_CODES.EMAIL_ALREADY_REGISTERED]: {
        status: HTTP_STATUS.CONFLICT,
        message: "Email already registered."
    },
    [ERROR_CODES.PASSWORD_TOO_SHORT]: {
        status: HTTP_STATUS.BAD_REQUEST,
        message: "Password must be a string with at least 8 characters."
    },

    // Pedidos y entregas
    [ERROR_CODES.ORDER_NOT_FOUND]: {
        status: HTTP_STATUS.NOT_FOUND,
        message: "Order not found."
    },
    [ERROR_CODES.INVALID_ORDER_STATUS]: {
        status: HTTP_STATUS.BAD_REQUEST,
        message: "Invalid order status."
    },
    [ERROR_CODES.DELIVERY_NOT_FOUND]: {
        status: HTTP_STATUS.NOT_FOUND,
        message: "Delivery not found."
    },
    [ERROR_CODES.INVALID_DELIVERY_STATUS]: {
        status: HTTP_STATUS.BAD_REQUEST,
        message: "Invalid delivery status."
    },

    // Mocks
    [ERROR_CODES.MOCK_INVALID_QUANTITY]: {
        status: HTTP_STATUS.BAD_REQUEST,
        message: "qty must be an integer within the allowed range."
    },
    [ERROR_CODES.MOCK_NEGATIVE_VALUE]: {
        status: HTTP_STATUS.BAD_REQUEST,
        message: "qty cannot be negative."
    },
    [ERROR_CODES.MOCK_SEED_FAILED]: {
        status: HTTP_STATUS.INTERNAL_SERVER_ERROR,
        message: "Mock data could not be inserted into the database."
    }
});