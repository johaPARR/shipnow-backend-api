import { HTTP_STATUS } from "../constants/index.js";

// Error tipado: además del mensaje, lleva el código HTTP que corresponde.
// Los services lo lanzan y el middleware de errores lo traduce a la respuesta.
class AppError extends Error {
    constructor(message, statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR) {
        super(message);

        this.name = "AppError";
        this.statusCode = statusCode;

        Error.captureStackTrace(this, this.constructor);
    }
}

export default AppError;