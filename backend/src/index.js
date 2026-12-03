// -----------------------------------------------------------------------------
// ARCHIVO: index.js
// CAPA: Punto de entrada (entry point)
//
// ¿Que hace este archivo?
// - Importa la app ya configurada en app.js.
// - Define el puerto.
// - Arranca el servidor con app.listen(...).
//
// Piensalo asi:
// - app.js configura "que hace la API"
// - index.js decide "en que puerto vive" y la enciende.
// -----------------------------------------------------------------------------

const { app } = require("./app");

const PORT = process.env.PORT || 8787;
// process.env.PORT:
// - Valor opcional que viene del entorno (hosting/cloud).
// || 8787:
// - Si no existe variable de entorno, usamos 8787 por defecto.

app.listen(PORT, () => {
  // Mensaje de confirmacion para saber que el servidor arranco bien.
  console.log(`TSuggest backend escuchando en http://localhost:${PORT}`);
});
