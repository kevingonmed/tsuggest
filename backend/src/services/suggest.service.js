// -----------------------------------------------------------------------------
// ARCHIVO: suggest.service.js
// CAPA MVC: Service
//
// ¿Que hace un service?
// - Vive entre el controller y el mundo externo (IA, DB, APIs, etc.).
// - Aqui van las reglas de negocio reales.
// - El controller solo coordina; el service "piensa".
//
// En este paso usamos un MOCK:
// - "Mock" significa respuesta simulada, sin llamar aun a Claude/OpenAI.
// - Esto permite probar el flujo completo sin gastar dinero ni depender de internet.
// -----------------------------------------------------------------------------

/**
 * buildMockSuggestion:
 * - Funcion principal del service en este MVP.
 * - Recibe un objeto "input" (texto, idiomas y tono).
 * - Devuelve un objeto con la forma del contrato API (isCorrect, corrected, etc.).
 *
 * ¿Por que existe?
 * - Para que la app y el teclado puedan integrarse desde hoy,
 *   aunque todavia no conectemos la IA real.
 *
 * @param {object} input
 * @param {string} input.text
 * @param {string} input.sourceLang
 * @param {string} input.targetLang
 * @param {"casual"|"neutral"|"formal"} input.tone
 */
function buildMockSuggestion(input) {
  // trim() quita espacios de los extremos para evitar ruido.
  const originalText = input.text.trim();

  // Esta es una regla de ejemplo didactica:
  // Si encontramos un patron parecido a "i go ... yesterday",
  // asumimos que la frase esta en tiempo verbal incorrecto.
  //
  // /.../i es una expresion regular:
  // - busca coincidencias de texto
  // - "i" significa ignorar mayusculas/minusculas
  const maybeIncorrect = /i go .*yesterday/i.test(originalText);

  if (maybeIncorrect) {
    // Si detectamos posible error, devolvemos una correccion.
    return {
      isCorrect: false,
      corrected: "I went to the office yesterday.",
      explanation: "Past tense is needed: use 'went' instead of 'go'.",
      alternativeTones: {
        casual: "I went to the office yesterday.",
        neutral: "I went to the office yesterday.",
        formal: "I went to the office yesterday."
      }
    };
  }

  // Si no detectamos ese patron, marcamos texto como correcto
  // y devolvemos el original para todos los tonos.
  return {
    isCorrect: true,
    corrected: originalText,
    explanation: "Your sentence looks natural for the selected target language.",
    alternativeTones: {
      casual: originalText,
      neutral: originalText,
      formal: originalText
    }
  };
}

module.exports = {
  buildMockSuggestion
};
