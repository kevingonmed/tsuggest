// -----------------------------------------------------------------------------
// ARCHIVO: suggestRateLimit.js
// CAPA MVC: Middleware
//
// ¿Que es rate limiting?
// - Es poner un limite de cuantas veces alguien puede llamar un endpoint.
// - Se usa para proteger costos, evitar abuso y mantener el servicio estable.
//
// ¿Que hace este middleware?
// - Limita llamadas a POST /suggest por direccion IP.
// - En este MVP: maximo 15 solicitudes cada 24 horas por IP.
//
// Nota para futuro:
// - En produccion normalmente se usa un identificador mejor (deviceId/userId),
//   no solo IP, porque varias personas pueden compartir una misma red.
// -----------------------------------------------------------------------------

const rateLimit = require("express-rate-limit");

const suggestRateLimit = rateLimit({
  // windowMs = tamano de la ventana de tiempo.
  // 24 * 60 * 60 * 1000 = 24 horas en milisegundos.
  windowMs: 24 * 60 * 60 * 1000,

  // max = cantidad maxima permitida dentro de esa ventana.
  max: 15,

  // Headers estandar para que el cliente sepa limites/restantes/reset.
  standardHeaders: true,

  // Desactiva headers antiguos menos recomendados.
  legacyHeaders: false,

  // Mensaje que se devuelve automaticamente cuando se supera el limite.
  message: {
    error: {
      code: "DAILY_LIMIT_REACHED",
      message: "You have reached your daily suggestions limit"
    }
  }
});

module.exports = {
  suggestRateLimit
};
