# TSuggest Backend (Paso 1)

Backend MVP con arquitectura MVC para el endpoint `POST /suggest`.

## 1) Instalar dependencias

```bash
npm install
```

## 2) Levantar servidor

```bash
npm run dev
```

Servidor por defecto: `http://localhost:8787`

## 3) Probar healthcheck

`GET http://localhost:8787/health`

## 4) Probar POST /suggest en PowerShell

```powershell
$body = @{
  text = "i go to office yesterday"
  sourceLang = "es"
  targetLang = "en"
  tone = "neutral"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:8787/suggest" `
  -Method Post `
  -ContentType "application/json" `
  -Body $body
```

## Estructura MVC

- `src/routes`: define rutas HTTP.
- `src/controllers`: adapta HTTP a logica de negocio.
- `src/services`: reglas de negocio (mock en este paso).
- `src/models`: schemas/validaciones.
- `src/middlewares`: validaciones y rate limit.
- `src/utils`: manejo de errores comunes.
