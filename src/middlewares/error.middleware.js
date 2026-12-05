import AppError from "../utils/app-error.js";
import {
    ERROR_MESSAGES,
    HTTP_STATUS,
    RESPONSE_STATUS
} from "../constants/index.js";

// Rutas inexistentes (404)
export const notFoundHandler = (req, res) => {
    return res.status(HTTP_STATUS.NOT_FOUND).json({
        status: RESPONSE_STATUS.ERROR,
        message: ERROR_MESSAGES.ROUTE_NOT_FOUND
    });
};

// Único lugar donde se decide el status code de un error.
// Los controllers solo hacen next(error).
export const errorHandler = (error, req, res, next) => {
    if (res.headersSent) {
        return next(error);
    }

    let statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR;
    let message = ERROR_MESSAGES.INTERNAL_SERVER_ERROR;

    if (error instanceof AppError) {
        // Errores de negocio lanzados por los services
        statusCode = error.statusCode;
        message = error.message;
    } else if (error.name === "ValidationError") {
        // Validaciones del esquema de Mongoose
        statusCode = HTTP_STATUS.BAD_REQUEST;
        message = error.message;
    } else if (error.name === "CastError") {
        // ID u otro valor con formato inválido
        statusCode = HTTP_STATUS.BAD_REQUEST;
        message = error.path === "_id"
            ? ERROR_MESSAGES.INVALID_ID
            : ERROR_MESSAGES.INVALID_VALUE;
    } else if (error.code === 11000) {
        // Valor duplicado en un campo único
        statusCode = HTTP_STATUS.CONFLICT;
        message = ERROR_MESSAGES.DUPLICATE_VALUE;
    } else if (error.type === "entity.parse.failed") {
        // JSON mal formado en el body
        statusCode = HTTP_STATUS.BAD_REQUEST;
        message = ERROR_MESSAGES.INVALID_JSON;
    } else {
        // Error inesperado: se registra en consola y no se expone al cliente
        console.error(error);
    }

    return res.status(statusCode).json({
        status: RESPONSE_STATUS.ERROR,
        message
    });
};