// -----------------------------------------------------------------------------
// ARCHIVO: validateSuggestRequest.js
// CAPA MVC: Middleware
//
// ¿Que es un middleware?
// - Es una funcion que se ejecuta "en medio" del flujo HTTP.
// - Se usa para tareas previas al controlador: validar, autenticar, loguear, etc.
//
// ¿Que hace este middleware?
// - Revisa si req.body cumple SuggestRequestSchema.
// - Si NO cumple: responde error 400 y NO deja continuar.
// - Si SI cumple: guarda los datos limpios en req.validatedBody y sigue al controller.
//
// ¿Que es req.validatedBody?
// - Es una propiedad custom que agregamos a req.
// - Contiene el body ya validado, listo para usar con confianza.
// -----------------------------------------------------------------------------

const { SuggestRequestSchema } = require("../models/suggest.model");

function validateSuggestRequest(req, res, next) {
  // safeParse intenta validar y devuelve un resultado SIN lanzar excepcion.
  // parsed.success = true  -> validacion correcta
  // parsed.success = false -> validacion incorrecta
  const parsed = SuggestRequestSchema.safeParse(req.body);

  if (!parsed.success) {
    // parsed.error.issues trae una lista de errores de validacion.
    // Aqui los convertimos a un formato simple para el cliente.
    const details = parsed.error.issues.map((issue) => ({
      field: issue.path.join(".") || "body",
      message: issue.message
    }));

    // Retornamos 400 (Bad Request) porque el cliente envio datos invalidos.
    return res.status(400).json({
      error: {
        code: "VALIDATION_ERROR",
        message: "Invalid request payload",
        details
      }
    });
  }

  // Guardamos la version validada para que el controller no use datos "sucios".
  req.validatedBody = parsed.data;

  // next() significa: "todo bien, continua con el siguiente paso del flujo".
  return next();
}

module.exports = {
  validateSuggestRequest
};
