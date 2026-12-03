// -----------------------------------------------------------------------------
// ARCHIVO: errors.js
// CAPA: Utilidades de error
//
// ¿Para que sirve?
// - Mantener formato consistente en respuestas de error.
// - Evitar repetir codigo de manejo de errores en cada controller.
// -----------------------------------------------------------------------------

function notFoundHandler(req, res) {
  // Se ejecuta cuando la URL pedida no existe en nuestras rutas.
  // Ejemplo: GET /abc cuando solo existe /health y /suggest.
  return res.status(404).json({
    error: {
      code: "NOT_FOUND",
      message: `Route not found: ${req.method} ${req.originalUrl}`
    }
  });
}

function globalErrorHandler(error, req, res, next) {
  // Captura errores no manejados en otras partes del flujo.
  // Se registra en consola para depuracion.
  // En una version productiva esto iria a un sistema de monitoreo.
  console.error("Unhandled error:", error);

  // Respondemos 500 porque es un fallo interno del servidor.
  return res.status(500).json({
    error: {
      code: "INTERNAL_ERROR",
      message: "Something went wrong"
    }
  });
}

module.exports = {
  notFoundHandler,
  globalErrorHandler
};
