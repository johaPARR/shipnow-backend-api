
import express from "express";
import routes from "./routes/index.js";

const app = express();

// Middlewares globales
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas principales de la API
app.use("/api", routes);

// Ruta para verificar que la API está funcionando
app.get("/health", (req, res) => {
    return res.status(200).json({
        status: "success",
        message: "ShipNow API is running."
    });
});

// Manejo de rutas inexistentes
app.use((req, res) => {
    return res.status(404).json({
        status: "error",
        message: "Route not found."
    });
});

export default app;

/*
    APP.JS - RESPONSABILIDADES

    1. Configura la aplicación Express.
    2. Registra los middlewares globales.
    3. Configura el procesamiento de datos JSON y URL-encoded.
    4. Conecta las rutas principales de la API.
    5. Define el endpoint de health check.
    6. Gestiona las solicitudes a rutas inexistentes (404).

    IMPORTANTE:
    Este archivo configura la aplicación, pero no inicia
    el servidor. Esa responsabilidad corresponde a server.js.
*/