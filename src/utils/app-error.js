import { ERROR_DICTIONARY } from "../constants/error-dictionary.js";

// Error base de la API. Recibe un código del diccionario de errores
// y toma de ahí el mensaje y el status HTTP. "details" es opcional y
// sirve para dar contexto (campo afectado, rango permitido, etc.).
// Los services lo lanzan y el middleware lo traduce a la respuesta.
class AppError extends Error {
    constructor(code, details) {
        const definition = ERROR_DICTIONARY[code];

        super(definition.message);

        this.name = "AppError";
        this.code = code;
        this.statusCode = definition.status;

        if (details !== undefined) {
            this.details = details;
        }

        Error.captureStackTrace(this, this.constructor);
    }
}

export default AppError;