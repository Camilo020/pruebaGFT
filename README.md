# Manejo de Fondos — BTG Pactual

Aplicación web para gestionar fondos de inversión (FPV/FIC). Permite suscribirse a fondos, cancelar participaciones y consultar el historial de transacciones, todo contra mocks locales sin dependencia de backend.

## Stack tecnológico

- Angular 21.2.0
- TypeScript 5.9.2
- Tailwind CSS 4.2
- RxJS 7.8
- Vitest 4.0 + Angular Testing Library 19

## Requisitos previos

- Node.js >= 20
- npm 11.9.0

## Instrucciones de ejecución

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo (http://localhost:4200)
npm start

# Build de producción
npm run build

# Build en modo watch (desarrollo)
npm run watch

# Ejecutar tests unitarios
npm test
```

## Estructura del proyecto

```
src/
├── app/
│   ├── core/           # Modelos, servicios y constantes globales
│   ├── features/       # Vistas principales: dashboard, fondos, historial
│   └── shared/         # Componentes, pipes y utilidades reutilizables
└── mocks/              # Handlers que simulan llamadas HTTP con delay
    ├── data/           # Arrays de datos estáticos (fondos, usuario)
    └── handlers/       # Observables con delay que simula el backend


## Datos de prueba

| ID  | Fondo                       | Monto mínimo | Categoría |
| --- | --------------------------- | ------------ | --------- |
| 1   | FPV_BTG_PACTUAL_RECAUDADORA | COP $75.000  | FPV       |
| 2   | FPV_BTG_PACTUAL_ECOPETROL   | COP $125.000 | FPV       |
| 3   | DEUDAPRIVADA                | COP $50.000  | FIC       |
| 4   | FDO-ACCIONES                | COP $250.000 | FIC       |
| 5   | FPV_BTG_PACTUAL_DINAMICA    | COP $100.000 | FPV       |

Saldo inicial del usuario: **COP $500.000**
```
