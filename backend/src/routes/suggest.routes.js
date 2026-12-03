// -----------------------------------------------------------------------------
// ARCHIVO: suggest.routes.js
// CAPA MVC: Routes
//
// ¿Que es una ruta (route)?
// - Es la "direccion" que el cliente llama en el servidor.
// - Combina metodo HTTP + path.
// - Ejemplo aqui: POST /suggest
//
// ¿Que hace este archivo?
// - Declara la ruta /suggest.
// - Define el orden de ejecucion de middlewares y controller.
// -----------------------------------------------------------------------------

const express = require("express");
const { postSuggest } = require("../controllers/suggest.controller");
const { validateSuggestRequest } = require("../middlewares/validateSuggestRequest");
const { suggestRateLimit } = require("../middlewares/suggestRateLimit");

const suggestRouter = express.Router();

// Flujo exacto cuando llega POST /suggest:
// 1) suggestRateLimit: revisa si no excedio limite diario.
// 2) validateSuggestRequest: revisa que el body tenga forma valida.
// 3) postSuggest: ejecuta logica y responde al cliente.
suggestRouter.post("/", suggestRateLimit, validateSuggestRequest, postSuggest);

module.exports = {
  suggestRouter
};
