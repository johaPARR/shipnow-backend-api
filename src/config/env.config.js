
import dotenv from "dotenv";

dotenv.config();

const requiredEnvVariables = [
    "PORT",
    "MONGODB_URI",
    "NODE_ENV"
];

// Validar variables obligatorias
for (const variable of requiredEnvVariables) {
    if (!process.env[variable]) {
        throw new Error(
            `Missing required environment variable: ${variable}`
        );
    }
}

// Centralizar configuración
const envConfig = {
    PORT: Number(process.env.PORT),
    MONGODB_URI: process.env.MONGODB_URI,
    NODE_ENV: process.env.NODE_ENV
};

// Validar puerto
if (
    !Number.isInteger(envConfig.PORT) ||
    envConfig.PORT <= 0 ||
    envConfig.PORT > 65535
) {
    throw new Error("PORT must be a valid port number.");
}

// Exportar configuración inmutable
export default Object.freeze(envConfig);
