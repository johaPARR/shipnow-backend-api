import AppError from "../utils/app-error.js";
import { RouteNotFoundError } from "../utils/domain-errors.js";
import {
    ERROR_CODES,
    ERROR_DICTIONARY
} from "../constants/error-dictionary.js";
import { RESPONSE_STATUS } from "../constants/index.js";

// Rutas inexistentes: no responde, deriva el error al handler global.
export const notFoundHandler = (req, res, next) => {
    return next(
        new RouteNotFoundError({ method: req.method, path: req.originalUrl })
    );
};

// Convierte cualquier error en { code, details? } del diccionario.
const normalizeError = (error) => {
    // Errores del dominio lanzados por los services
    if (error instanceof AppError) {
        return { code: error.code, details: error.details };
    }

    // Validaciones del esquema de Mongoose
    if (error.name === "ValidationError") {
        const details = Object.values(error.errors ?? {}).map((item) => ({
            field: item.path,
            message: item.message
        }));

        return { code: ERROR_CODES.VALIDATION_ERROR, details };
    }

    // ID u otro valor con formato inválido
    if (error.name === "CastError") {
        return {
            code: error.path === "_id"
                ? ERROR_CODES.INVALID_ID
                : ERROR_CODES.INVALID_VALUE,
            details: { field: error.path }
        };
    }

    // Valor duplicado en un campo único
    if (error.code === 11000) {
        return {
            code: ERROR_CODES.DUPLICATE_VALUE,
            details: { fields: Object.keys(error.keyPattern ?? {}) }
        };
    }

    // JSON mal formado en el body
    if (error.type === "entity.parse.failed") {
        return { code: ERROR_CODES.INVALID_JSON };
    }

    // Error inesperado: se registra en consola y no se expone al cliente
    console.error(error);

    return { code: ERROR_CODES.INTERNAL_SERVER_ERROR };
};

// Único lugar donde se arma la respuesta de error.
// Estructura: { status, code, message, details? }
export const errorHandler = (error, req, res, next) => {
    if (res.headersSent) {
        return next(error);
    }

    const { code, details } = normalizeError(error);
    const { status, message } = ERROR_DICTIONARY[code];

    const body = {
        status: RESPONSE_STATUS.ERROR,
        code,
        message
    };

    if (details !== undefined) {
        body.details = details;
    }

    return res.status(status).json(body);
};