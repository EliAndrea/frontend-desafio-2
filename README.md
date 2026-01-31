# Frontend del desafío

Proyecto frontend construido con React, TypeScript y Vite para gestionar reservas de citas.

## Requisitos previos

- Node.js 20 o superior
- npm 10 o superior

## Instalación

```bash
npm install
```

## Scripts disponibles

- `npm run dev`: inicia el entorno de desarrollo en `http://localhost:5173`.
- `npm run build`: genera la versión optimizada para producción.
- `npm run preview`: sirve localmente la build generada.
- `npm run lint`: ejecuta las reglas de ESLint configuradas.

## Estructura principal

- `src/pages/BookingPage.tsx`: página principal para reservar citas.
- `src/http/`: configuraciones y servicios HTTP.

## Configuración de API

El cliente HTTP (`src/http/apiClient.ts`) utiliza `http://localhost:3000` como URL base. Ajusta esta dirección según tu backend.
