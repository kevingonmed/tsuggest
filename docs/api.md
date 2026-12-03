# Contrato API v1 - Proyecto TSuggest

Este documento define el **acuerdo tecnico** entre cliente (teclado/app iOS) y backend.
Si todos respetan este contrato, la integracion funciona sin sorpresas.

## Endpoint principal

- **Metodo:** `POST`
- **Ruta:** `/suggest`
- **Objetivo:** revisar texto y devolver correccion + variaciones de tono.

---

## Request (entrada)

```json
{
  "text": "i go to office yesterday",
  "sourceLang": "es",
  "targetLang": "en",
  "tone": "neutral"
}
```

### Reglas de validacion

- `text`:
  - obligatorio
  - tipo `string`
  - no vacio (despues de trim)
  - maximo 2000 caracteres
- `sourceLang`:
  - obligatorio
  - tipo `string`
  - formato ISO simple (ej: `es`, `en`)
- `targetLang`:
  - obligatorio
  - tipo `string`
  - formato ISO simple (ej: `es`, `en`)
- `tone`:
  - obligatorio
  - valores permitidos: `casual | neutral | formal`

---

## Response 200 (exito)

```json
{
  "isCorrect": false,
  "corrected": "I went to the office yesterday.",
  "explanation": "Past tense needed: 'went' instead of 'go'.",
  "alternativeTones": {
    "casual": "I went to the office yesterday.",
    "neutral": "I went to the office yesterday.",
    "formal": "I went to the office yesterday."
  }
}
```

### Campos de respuesta

- `isCorrect` (`boolean`): si el texto original ya era correcto/natural.
- `corrected` (`string`): version recomendada para reemplazar.
- `explanation` (`string`): explicacion corta del ajuste.
- `alternativeTones` (`object`): variantes por tono.
  - `casual` (`string`)
  - `neutral` (`string`)
  - `formal` (`string`)

---

## Response de error

### 400 - Datos invalidos

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid request payload",
    "details": [
      {
        "field": "tone",
        "message": "Tone must be one of: casual, neutral, formal"
      }
    ]
  }
}
```

### 429 - Limite diario alcanzado

```json
{
  "error": {
    "code": "DAILY_LIMIT_REACHED",
    "message": "You have reached your daily suggestions limit"
  }
}
```

### 500 - Error interno

```json
{
  "error": {
    "code": "INTERNAL_ERROR",
    "message": "Something went wrong"
  }
}
```

---

## Nota de versionado

- Version actual del contrato: **v1**
- Cambios que rompan compatibilidad deben crear un contrato `v2`.
