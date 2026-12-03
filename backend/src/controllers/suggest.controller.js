// -----------------------------------------------------------------------------
// ARCHIVO: suggest.controller.js
// CAPA MVC: Controller
//
// ¿Que hace un controller?
// - Recibe la peticion HTTP (req) y prepara la respuesta HTTP (res).
// - No deberia tener reglas complejas de negocio.
// - Su trabajo principal es coordinar: tomar datos -> llamar service -> responder.
//
// req = request (lo que entra)
// res = response (lo que sale)
// next = funcion de Express para pasar errores al manejador global
// -----------------------------------------------------------------------------

const { buildMockSuggestion } = require("../services/suggest.service");

function postSuggest(req, res, next) {
  try {
    // Este payload ya viene validado por el middleware validateSuggestRequest.
    // Eso evita que el service reciba datos incompletos o incorrectos.
    const payload = req.validatedBody;

    // Llamamos al service que contiene la logica de negocio.
    const suggestion = buildMockSuggestion(payload);

    // Respondemos 200 porque el proceso fue exitoso.
    return res.status(200).json(suggestion);
  } catch (error) {
    // Si algo falla, next(error) envia el error al manejador centralizado.
    return next(error);
  }
}

module.exports = {
  postSuggest
};
