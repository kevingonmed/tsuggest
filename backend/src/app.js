// -----------------------------------------------------------------------------
// ARCHIVO: app.js
// CAPA: Configuracion de aplicacion (Express app)
//
// ¿Que hace este archivo?
// - Crea la aplicacion Express.
// - Conecta middlewares globales (cors, json, logs).
// - Registra rutas de negocio.
// - Agrega manejo de errores y 404.
//
// Regla mental:
// - app.js "arma la casa"
// - index.js "prende la casa" (inicia el servidor)
// -----------------------------------------------------------------------------

const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const { suggestRouter } = require("./routes/suggest.routes");
const { notFoundHandler, globalErrorHandler } = require("./utils/errors");

const app = express();

// CORS:
// Permite peticiones desde otros origenes (por ejemplo, app cliente o tools de prueba).
app.use(cors());

// express.json():
// Convierte JSON del request body a objeto JavaScript en req.body.
app.use(express.json());

// morgan("dev"):
// Muestra logs cortos de cada peticion (metodo, ruta, estado, tiempo).
app.use(morgan("dev"));

// GET /health:
// Endpoint de verificacion rapida para saber si el backend esta corriendo.
app.get("/health", (req, res) => {
  res.status(200).json({ ok: true, service: "tsuggest-backend" });
});

// Rutas de negocio:
// Todo lo que entre por /suggest se maneja en suggestRouter.
app.use("/suggest", suggestRouter);

// Si ninguna ruta coincide, devolvemos 404.
app.use(notFoundHandler);

// Manejador global:
// Captura errores inesperados y responde 500 con formato consistente.
app.use(globalErrorHandler);

module.exports = { app };
