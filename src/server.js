
import app from "./app.js";
import envConfig from "./config/env.config.js";
import mongoose from "mongoose";

// Iniciar servidor y conectar con MongoDB
const startServer = async () => {
    try {
        await mongoose.connect(envConfig.MONGODB_URI);

        console.log("MongoDB connected successfully.");

        app.listen(envConfig.PORT, () => {
            console.log(
                `ShipNow API running on port ${envConfig.PORT}`
            );
            console.log(`Environment: ${envConfig.NODE_ENV}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();

/*
    SERVER.JS - RESPONSABILIDADES

    1. Importa la aplicación Express configurada.
    2. Obtiene la configuración centralizada del entorno.
    3. Establece la conexión con MongoDB.
    4. Inicia el servidor HTTP en el puerto configurado.
    5. Gestiona los errores durante el inicio del servidor.

    IMPORTANTE:
    La configuración de Express pertenece a app.js.
    La conexión a la base de datos y el inicio del servidor
    pertenecen a server.js.
*/
