# Simple Product Shop

Tienda online simple con catálogo de productos, carrito de compras, descuentos y login demo, construida con React + TypeScript + Vite + Tailwind CSS v4 y testing completo (unit, integración y E2E).

---

## 📋 Tabla de Contenidos

- [Descripción Funcional](#-descripción-funcional)
- [Stack Tecnológico](#-stack-tecnológico)
- [Metodologías de Desarrollo](#-metodologías-de-desarrollo)
- [Estructura de Carpetas](#-estructura-de-carpetas)
- [Reglas de Negocio](#-reglas-de-negocio)
- [Dependencias](#-dependencias)
- [Cómo Ejecutar](#-cómo-ejecutar)
- [Scripts Disponibles](#-scripts-disponibles)
- [Testing](#-testing)
- [Calidad de Código](#-calidad-de-código)
- [El Prompt Original](#-el-prompt-original)

---

## 🛒 Descripción Funcional

**Simple Product Shop** es una tienda online minimalista con las siguientes funcionalidades:

### Catálogo de Productos (`product-catalog`)
- Muestra una grilla responsive de 6 productos con imagen, nombre, descripción y precio formateado.
- Botón **"Add to Cart"** con feedback de estado (idle → loading → success → error).
- Esqueleto de carga (`ProductCardSkeleton`) para estados de carga.

### Carrito de Compras (`shopping-cart`)
- Añadir / quitar items y modificar cantidades con botones `+` / `-`.
- Cálculo de **subtotal**, **descuentos** y **total** en tiempo real.
- **Persistencia en `localStorage`** (el carrito sobrevive a recargas).
- Contador de items en el header y en el carrito.
- Resumen de compra (`CartSummary`) con desglose de descuentos y botón `Checkout`.

### Descuentos
- **Bulk Discount**: 10% de descuento al comprar 5+ unidades del mismo producto.
- **Order Discount**: 15% de descuento en pedidos mayores a $100.
- Los descuentos se aplican de forma encadenada mediante un patrón **Strategy**.

### Login Demo (`auth`)
- Formulario de login simulado con validación de email y contraseña.
- **Fuerza de contraseña** con barra de progreso y requisitos visuales (12+ chars, mayúscula, minúscula, número, símbolo).
- Bloqueo de cuenta tras 3 intentos fallidos.

---

## 🧰 Stack Tecnológico

| Capa          | Tecnología                                             |
|---------------|--------------------------------------------------------|
| UI            | [React 19](https://react.dev) + TypeScript (estricto)   |
| Build         | [Vite 8](https://vite.dev) + `@vitejs/plugin-react`     |
| Estilos       | [Tailwind CSS v4](https://tailwindcss.com) con plugin Vite (`@tailwindcss/vite`) |
| Tests unit    | [Vitest 4](https://vitest.dev) + [Testing Library](https://testing-library.com) + jsdom |
| Coverage      | `@vitest/coverage-v8` (umbral 80%)                     |
| Tests E2E     | [Playwright 1.62](https://playwright.dev) (Chromium)    |
| Lint          | ESLint 10 + `typescript-eslint` + SonarJS + jsx-a11y + oxlint |
| Hooks         | Husky 9 (pre-commit / pre-push)                        |
| Gestor de paq.| pnpm                                                  |

---

## 🧠 Metodologías de Desarrollo

### TDD (Test-Driven Development)
Ciclo **Red → Green → Refactor**:
1. Escribir el test **primero**.
2. Verificar que **falla** (Red).
3. Implementar el código **mínimo** para pasar (Green).
4. Refactorizar si es necesario.

### Scope Rule (organización por alcance)
- **GLOBAL SCOPE** (`src/shared/`): código reutilizable en múltiples features → `types/`, `utils/`, `constants/`, `components/`, `strategies/`, `hooks/`, `data/`.
- **LOCAL SCOPE** (`src/features/X/`): código específico de una feature → `product-catalog/`, `shopping-cart/`, `auth/`.
- **Context global**: `src/context/`.
- **Infraestructura**: `src/infrastructure/` (preparado para Sentry, env, ErrorBoundary).

### Verificación continua
- Después de cada feature: `pnpm test:run && pnpm build`.
- Al terminar E2E: agregar `pnpm test:e2e`.
- Al final: `pnpm verify` (lint + typecheck + tests + e2e + build).

---

## 📁 Estructura de Carpetas

```
e_commerce/
├── e2e/                              # Tests end-to-end (Playwright)
│   ├── pages/                        # Page Objects
│   │   ├── ProductCatalogPage.ts
│   │   └── ShoppingCartPage.ts
│   ├── app.spec.ts                   # Render de título
│   ├── shopping-journey.spec.ts      # Flujo completo de compra
│   └── visual.spec.ts                # Regresión visual (snapshots)
├── src/
│   ├── features/                     # Scope local (código por feature)
│   │   ├── product-catalog/
│   │   │   ├── components/
│   │   │   │   ├── ProductCard.tsx
│   │   │   │   └── ProductCardSkeleton.tsx
│   │   │   └── ProductCatalog.tsx
│   │   ├── shopping-cart/
│   │   │   ├── components/
│   │   │   │   ├── CartItem.tsx
│   │   │   │   └── CartSummary.tsx
│   │   │   └── ShoppingCart.tsx
│   │   └── auth/
│   │       ├── components/PasswordInput.tsx
│   │       └── LoginDemo.tsx
│   ├── shared/                       # Scope global (código reutilizable)
│   │   ├── types/                    # Product, CartItem
│   │   ├── utils/                    # formatPrice, calculateSubtotal, calculateBulkDiscount, validatePassword
│   │   ├── constants/                # businessRules
│   │   ├── data/                     # products (catálogo)
│   │   ├── components/               # Skeleton, Toast
│   │   └── strategies/               # DiscountStrategy, BulkDiscountStrategy, OrderDiscountStrategy, DiscountCalculator
│   ├── context/                      # Estado global
│   │   ├── CartContext.tsx           # Provider + hook useCart
│   │   ├── cartReducer.ts            # Reducer y persistencia
│   │   └── types.ts                  # CartState, CartAction
│   ├── infrastructure/               # (preparado) sentry, env, ErrorBoundary
│   ├── test/                         # setup.ts (jest-dom)
│   ├── App.tsx                       # Layout principal
│   └── main.tsx                      # Entry point
├── .husky/                           # Git hooks
├── e2e/                              # Plan de pruebas E2E
├── eslint.config.js                  # Config ESLint
├── .oxlintrc.json                    # Config oxlint
├── playwright.config.ts              # Config Playwright
├── vite.config.ts                    # Config Vite + Vitest
└── tsconfig.*.json                   # Config TypeScript
```

---

## 💼 Reglas de Negocio

Definidas centralizadamente en `src/shared/constants/businessRules.ts`:

| Regla                  | Valor |
|------------------------|-------|
| Descuento bulk         | 10% al comprar **5+** unidades del mismo producto |
| Descuento por pedido   | 15% en pedidos **> $100** |
| Cantidad mínima por item | 1 |
| Cantidad máxima por item | 99 |
| Feedback del botón     | 1500 ms |

---

## 📦 Dependencias

### Dependencias de producción
- `react@^19.2.8`
- `react-dom@^19.2.8`

### Dependencias de desarrollo
- **Build/Bundler**: `vite@^8.2.0`, `@vitejs/plugin-react@^6.0.4`
- **Estilos**: `tailwindcss@^4.3.3`, `@tailwindcss/vite@^4.3.3`
- **Testing unit**: `vitest@^4.1.10`, `@vitest/coverage-v8@^4.1.10`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom`
- **Testing E2E**: `@playwright/test@^1.62.1`
- **Lint**: `eslint@^10.8.1`, `@eslint/js`, `typescript-eslint`, `eslint-plugin-sonarjs`, `eslint-plugin-jsx-a11y`, `oxlint`
- **Hooks**: `husky@^9.1.7`
- **Lenguaje**: `typescript@~6.0.2`, `@types/node`, `@types/react`, `@types/react-dom`

---

## 🚀 Cómo Ejecutar

> Requisito previo: [Node.js](https://nodejs.org) y [pnpm](https://pnpm.io)

```bash
# 1. Instalar dependencias
pnpm install

# 2. Iniciar servidor de desarrollo (http://localhost:5173)
pnpm dev

# 3. Build de producción (genera dist/)
pnpm build

# 4. Previsualizar el build (http://localhost:4173)
pnpm preview
```

---

## 📜 Scripts Disponibles

| Comando            | Descripción                                        |
|--------------------|----------------------------------------------------|
| `pnpm dev`         | Servidor de desarrollo Vite                        |
| `pnpm build`       | Typecheck + build de producción                    |
| `pnpm preview`     | Previsualiza el build generado                     |
| `pnpm lint`        | Ejecuta ESLint                                     |
| `pnpm lint:fix`    | Corrige errores de lint automáticamente            |
| `pnpm typecheck`   | Tipo en todo el proyecto (`tsc --noEmit`)          |
| `pnpm test`        | Ejecuta Vitest en modo watch                       |
| `pnpm test:run`    | Ejecuta Vitest una sola vez                        |
| `pnpm test:coverage` | Ejecuta tests con reporte de cobertura           |
| `pnpm test:e2e`    | Ejecuta tests de Playwright (E2E)                  |
| `pnpm quality`     | `lint + typecheck + test`                          |
| `pnpm verify`      | `quality + E2E + build` (verificación completa)    |

---

## 🧪 Testing

### Unit / Integración
- **Entorno**: jsdom.
- **Framework**: Vitest + Testing Library (`getByRole` priorizando queries accesibles sobre `getByTestId`).
- **Setup global**: `src/test/setup.ts` con `@testing-library/jest-dom/vitest`.
- **Cobertura**: umbral mínimo del **80%** (statements, branches, functions, lines), con excepción de esqueletos, índices y `main.tsx`.

### E2E (Playwright)
- Configurado en `playwright.config.ts` con proyecto **Chromium**.
- Usa **Page Objects** (`e2e/pages/`) para encapsular selectores.
- Incluye **regresión visual** mediante snapshots (`e2e/visual.spec.ts`).
- Ejecuta el build (via `pnpm preview`) automáticamente en `http://localhost:4173`.

---

## 🛡️ Calidad de Código

### ESLint
- Configuración en `eslint.config.js`: base recomendada de ESLint + `typescript-eslint` + **SonarJS** + **jsx-a11y** (accesibilidad).
- Reglas destacadas: complejidad cognitiva máx. 15, sin duplicar strings/return, sin anidamiento condicional.

### oxlint
- `.oxlintrc.json`: reglas de React (rules-of-hooks, only-export-components) y TypeScript.

### Huskyd (Git hooks)
- **pre-commit**: ejecuta `pnpm lint && pnpm typecheck`.
- **pre-push**: ejecuta `pnpm test --run && pnpm build`.

### Convenciones de código
- TypeScript **estricto** (`strict` implícito en tsconfig).
- Tailwind CSS para estilos.
- Nombres descriptivos en **inglés**.
- Componentes funcionales con hooks.
- Alias de ruta `@/` → `src/`.

---

## 📝 El Prompt Original

El siguiente prompt fue la especificación original del proyecto y refleja la metodología colaborativa con la que se construyó:

```
Vamos a construir juntos una aplicación e-commerce llamada "Simple Product Shop".

SOBRE EL PROYECTO:
- Tienda online simple con catálogo de productos y carrito de compras
- Stack: React + TypeScript + Vite + Tailwind CSS v4
- Testing: Vitest + Testing Library + Playwright (E2E)

METODOLOGÍA DE TRABAJO:

1. TDD (Test-Driven Development):
   - Siempre escribir el test PRIMERO
   - Verificar que FALLA (Red)
   - Implementar código MÍNIMO para pasar (Green)
   - Refactorizar si es necesario

2. Scope Rule para organización de carpetas:
   - GLOBAL SCOPE (src/shared/): Código usado en múltiples features
     → types/, utils/, constants/, components/, strategies/, hooks/
   - LOCAL SCOPE (src/features/X/): Código específico de una feature
     → product-catalog/, shopping-cart/, auth/
   - Context global: src/context/
   - Infraestructura: src/infrastructure/

3. Verificación continua:
   - Después de cada feature: pnpm test:run && pnpm build
   - Después de E2E (video 7+): agregar pnpm test:e2e
   - Al final: pnpm verify (lint + typecheck + tests + e2e + build)

MI ROL COMO ESTUDIANTE:
- Te daré los REQUISITOS de lo que necesito
- Tú generas el código basándote en esos requisitos
- Yo ejecuto, verifico que funciona, y continuamos

TU ROL COMO ASISTENTE:
- NO me des código que no te pida
- Cuando pida un TEST, genera SOLO el test
- Cuando pida la IMPLEMENTACIÓN, genera SOLO la implementación
- Sigue las convenciones del proyecto (Scope Rule, TDD, etc.)
- Si algo no está claro, pregunta antes de generar

REGLAS DE CÓDIGO:
- TypeScript estricto
- Tailwind CSS para estilos
- Testing Library con queries accesibles (getByRole > getByTestId)
- Componentes funcionales con hooks
- Nombres descriptivos en inglés

¿Entendido? Cuando confirmes, comenzamos con el primer paso.
```

---

## 🔗 Versión Corta (para recordar en medio de la sesión)

```
Recuerda:
- TDD: test primero, implementación después
- Scope Rule: shared/ = global, features/X/ = local
- Solo genera lo que te pido (test O implementación, no ambos)
- Verificar con: pnpm test:run && pnpm build
```

---

## ⏳ Para Retomar una Sesión

```
Continuamos con el proyecto "Simple Product Shop".

Estado actual:
- Video [X] completado
- Tests pasando: [N] unit + [M] e2e
- Último componente creado: [nombre]

Vamos a continuar con [siguiente paso].

Recuerda:
- TDD: test primero, implementación después
- Scope Rule: shared/ = global, features/X/ = local
- Solo genera lo que te pido
```

---

## 🎓 Notas Metodológicas

**Metodología TDD** describe el ciclo Red-Green-Refactor.

**Scope Rule** define la organización de carpetas por alcance (global vs. local).

**Roles definidos**: el estudiante da requisitos, el asistente genera solo lo que se pide (test O implementación, no ambos).

**Límites claros**: el asistente no genera más código del solicitado.

**Verificación**: siempre correr tests después de cada paso.

El estudiante aprende a comunicar requisitos claramente, trabajar en pasos pequeños e incrementales, verificar antes de continuar y usar la IA como herramienta (no como muleta).

---

## 🏁 Resultado Final del Proyecto (Roadmap de Referencia)

Estado objetivo al completar todos los videos. Se construye de forma incremental (TDD), feature por feature.

### Estructura objetivo

```
📁 simple-product-shop/
├── src/
│   ├── features/
│   │   ├── product-catalog/    # ProductCard, ProductCatalog
│   │   ├── shopping-cart/      # CartItem, CartSummary, ShoppingCart
│   │   └── auth/               # LoginDemo, PasswordInput
│   ├── shared/
│   │   ├── types/              # Product, CartItem
│   │   ├── utils/              # formatPrice, calculateSubtotal, validatePassword
│   │   ├── strategies/         # DiscountStrategy, BulkDiscount, OrderDiscount
│   │   ├── constants/          # businessRules
│   │   └── components/         # Skeleton, Toast
│   ├── context/                # CartContext
│   ├── infrastructure/         # sentry, env, ErrorBoundary
│   └── test/                   # setup
├── e2e/
│   ├── pages/                  # Page Objects
│   └── *.spec.ts               # E2E tests
├── .husky/                     # Git hooks
└── vitest.config.ts            # Test config
```

### Métricas objetivo

- ~60 unit/integration tests
- ~7 E2E tests
- 80%+ coverage
- 0 lint errors
- Build < 200KB gzipped
- Lighthouse A11y 90+
