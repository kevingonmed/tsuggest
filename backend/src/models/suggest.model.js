// -----------------------------------------------------------------------------
// ARCHIVO: suggest.model.js
// CAPA MVC: Model
//
// ¿Que hace este archivo?
// - Define "la forma correcta" de los datos que deben llegar al backend.
// - Si los datos llegan mal, este archivo ayuda a detectarlo antes de procesar.
//
// ¿Que es Zod?
// - Zod es una libreria de validacion para JavaScript/Node.
// - Sirve para revisar si un objeto cumple reglas (tipos, campos obligatorios, etc.).
// - Piensalo como un "filtro de calidad" para datos de entrada.
//
// ¿Que es un request?
// - "Request" es la peticion que manda el cliente (app iOS/teclado) al servidor.
// - En nuestro caso, el request llega al endpoint POST /suggest con un "body" JSON.
// - "body" significa: los datos que van dentro de la peticion.
// -----------------------------------------------------------------------------

const { z } = require("zod");

// ToneEnum:
// - Es una "regla reutilizable" creada con Zod.
// - Solo acepta estos 3 textos exactos:
//   "casual", "neutral", "formal".
// - Si llega otro valor (ej: "serio"), la validacion debe fallar.
const ToneEnum = z.enum(["casual", "neutral", "formal"]);

// SuggestRequestSchema:
// - Es el esquema principal del request.
// - "Schema" = plantilla/reglas de como debe verse el objeto de entrada.
// - Este schema valida req.body cuando se llama POST /suggest.
//
// Campos esperados:
// 1) text:
//    - Debe ser texto (string)
//    - .trim() quita espacios al inicio/fin
//    - .min(1) exige que no quede vacio
//    - .max(2000) evita textos demasiado grandes
//
// 2) sourceLang:
//    - Idioma de origen (ej: "es")
//    - Minimo 2 caracteres, maximo 10
//
// 3) targetLang:
//    - Idioma objetivo (ej: "en")
//    - Minimo 2 caracteres, maximo 10
//
// 4) tone:
//    - Debe cumplir ToneEnum (casual/neutral/formal)
const SuggestRequestSchema = z.object({
  text: z
    .string()
    .trim()
    .min(1, "Text is required")
    .max(2000, "Text must be 2000 characters or fewer"),
  sourceLang: z
    .string()
    .trim()
    .min(2, "sourceLang is required")
    .max(10, "sourceLang is too long"),
  targetLang: z
    .string()
    .trim()
    .min(2, "targetLang is required")
    .max(10, "targetLang is too long"),
  tone: ToneEnum
});

module.exports = {
  // Exportamos estas variables para usarlas en otros archivos.
  // Ejemplo: el middleware de validacion importa SuggestRequestSchema.
  ToneEnum,
  SuggestRequestSchema
};
