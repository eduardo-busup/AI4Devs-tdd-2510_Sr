# Prompt utilizado y pasos ejecutados

## Prompt

> Actúa como un **desarrollador Full Stack senior con sólida experiencia en QA y testing automatizado**.
>
> Tu misión es **preparar el proyecto para poder ejecutar tests unitarios desde consola usando el comando `npm test`**.
>
> ### Contexto del proyecto
> * El código está escrito en **TypeScript**.
> * Se debe utilizar **Jest** como framework de testing.
> * La mejor opción para integrar TypeScript con Jest es **ts-jest**.
>
> ### Objetivo
> Configurar correctamente el entorno para que:
> 1. Se puedan escribir tests unitarios en TypeScript.
> 2. Los tests se ejecuten correctamente mediante `npm test`.
> 3. No sea necesario compilar manualmente el proyecto antes de ejecutar los tests.
> 4. La configuración siga buenas prácticas de proyectos productivos.
>
> ### Requisitos técnicos
> * Instalar: `jest`, `ts-jest`, `@types/jest`
> * Inicializar la configuración de `ts-jest`.
> * Configurar `jest.config.js` y `tsconfig.json`.
> * Añadir el script `"test": "jest"` en `package.json`.

---

## Pasos ejecutados

### 1. Análisis del proyecto existente

Se inspeccionó la estructura del proyecto:
- `backend/package.json` — ya contenía `jest`, `ts-jest` y `@types/jest` en `devDependencies` y el script `"test": "jest"`.
- `backend/tsconfig.json` — existía pero no incluía archivos de test.
- No existía ningún `jest.config.js` ni archivos de test (`.test.ts` / `.spec.ts`).

### 2. Creación de `backend/jest.config.js`

Archivo de configuración de Jest con preset `ts-jest`:

```js
/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src'],
  testMatch: [
    '**/__tests__/**/*.ts',
    '**/*.spec.ts',
    '**/*.test.ts',
  ],
  transform: { '^.+\\.ts$': 'ts-jest' },
  moduleFileExtensions: ['ts', 'js', 'json'],
  clearMocks: true,
};
```

### 3. Actualización de `backend/tsconfig.json`

Se ampliaron los campos `include` y `exclude` para cubrir archivos de test:

```diff
-  "include": ["src/**/*.ts"],
-  "exclude": ["node_modules"]
+  "include": ["src/**/*.ts", "src/**/*.spec.ts", "src/**/*.test.ts", "src/**/__tests__/**/*.ts"],
+  "exclude": ["node_modules", "dist"]
```

### 4. Instalación de dependencias

```bash
cd backend
npm install
```

### 5. Creación de tests de ejemplo

Se creó el archivo `backend/src/application/__tests__/validator.test.ts` con **12 tests unitarios** que cubren la función `validateCandidateData`:

- Datos válidos (happy path).
- `firstName` vacío, demasiado corto, con números.
- Email con formato inválido.
- Teléfono español con formato incorrecto.
- Teléfono `undefined` (campo opcional).
- Dirección que supera 100 caracteres.
- Entradas de educación inválidas.
- Entradas de experiencia laboral inválidas.
- Datos de CV inválidos.
- Modo edición (con `id` presente): no lanza ningún error.

### 6. Ejecución de `npm test`

```bash
cd backend
npm test
```

Resultado: ✅ **12/12 tests pasaron** en 1.205 s.
