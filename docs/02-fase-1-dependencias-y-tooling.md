# Fase 1 — Dependencias y tooling

**Prioridad:** Alta
**Objetivo:** reducir la superficie de vulnerabilidades, eliminar dependencias sin usar y dejar una única configuración de lint.

## Contexto

`npm audit` reporta **24 vulnerabilidades**:

- **3 críticas:** `confetti` (directa), `cross-spawn` y `yayson` (transitivas).
- **9 altas:** `vite` (directa), `brace-expansion`, `flatted`, `js-yaml`, `minimatch`, `nanoid`, `postcss`, `rollup`, `source-map-js`.
- **12 moderadas.**

La mayoría son de herramientas de desarrollo/build, pero `confetti` y `vite` son dependencias directas y deben atenderse.

Además:

- `confetti` está instalado y no se usa.
- `standard` está instalado y no se usa; su configuración duplica a `.eslintrc.cjs`.
- `package.json` tiene un bloque `eslintConfig` que apunta a `standard`.

## Tareas

- [x] Revisar la versión de Node y fijar una versión compatible.
- [x] Eliminar `confetti` o actualizarlo a `5.x` si se usará en la victoria.
- [x] Eliminar `standard` y el bloque `eslintConfig`.
- [x] Decidir si se mantiene ESLint 8 con `.eslintrc.cjs` o se migra a ESLint 9 con flat config.
- [x] Actualizar `vite`, `eslint` y plugins.
- [x] Ejecutar `npm audit fix` y revisar los cambios.
- [x] Verificar que `npm run lint` y `npm run build` funcionan.
- [ ] Añadir scripts de apoyo (`lint:fix`, `test`). — `lint:fix` añadido; `test` se deja para la Fase 5, cuando se instale Vitest.
- [x] Opcional: añadir `engines` en `package.json` y `.nvmrc`.

## 1. Revisar Node

```bash
node -v
npm -v
```

Vite moderno requiere Node 20 o superior. Si el equipo usa una versión anterior, fijar la versión en `package.json`:

```json
"engines": {
  "node": ">=20.19.0"
}
```

Y crear `.nvmrc`:

```text
20
```

## 2. Eliminar paquetes sin usar

Si `confetti` no se va a usar:

```bash
npm uninstall confetti
```

Si se usará para celebrar la victoria, actualizarlo:

```bash
npm install confetti@^5.0.0
```

Eliminar `standard`:

```bash
npm uninstall -D standard
```

Y borrar el bloque `eslintConfig` de `package.json`:

```json
"eslintConfig": {
  "extends": "./node_modules/standard/eslintrc.json"
}
```

## 3. Unificar ESLint

Actualmente conviven `.eslintrc.cjs` y `eslintConfig` en `package.json`. ESLint usa `.eslintrc.cjs`, por lo que `standard` es código muerto.

### Opción A: mantener ESLint 8 y `.eslintrc.cjs`

- Conservar `.eslintrc.cjs`.
- Eliminar `standard` y `eslintConfig`.
- Actualizar `eslint` dentro de la rama 8.x si no se quiere migrar.

### Opción B: migrar a ESLint 9 y flat config

Crear `eslint.config.js` y eliminar `.eslintrc.cjs`. Ejemplo orientativo:

```js
import js from '@eslint/js'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import globals from 'globals'

export default [
  { ignores: ['dist'] },
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: {
      react,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...react.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      'react/react-in-jsx-scope': 'off',
      'react/prop-types': 'off',
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
    settings: { react: { version: 'detect' } },
  },
]
```

Instalar las dependencias necesarias:

```bash
npm install -D @eslint/js globals
```

## 4. Actualizar dependencias

```bash
npm outdated
npm audit fix
```

Revisar el resultado antes de aplicar cambios mayores:

```bash
npm audit fix --force
```

`--force` puede introducir breaking changes; usarlo solo después de leer qué actualiza.

Actualizar Vite y ESLint de forma explícita:

```bash
npm install -D vite@latest eslint@latest
```

Si se migra a ESLint 9, actualizar también los plugins:

```bash
npm install -D eslint-plugin-react@latest eslint-plugin-react-hooks@latest eslint-plugin-react-refresh@latest
```

También es recomendable actualizar React:

```bash
npm install react@latest react-dom@latest
npm install -D @types/react@latest @types/react-dom@latest
```

> Revisar las notas de migración de Vite y React antes de saltar de versión mayor.

## 5. Scripts de `package.json`

Propuesta:

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "lint": "eslint . --ext js,jsx --report-unused-disable-directives --max-warnings 0",
  "lint:fix": "eslint . --ext js,jsx --fix",
  "preview": "vite preview",
  "test": "vitest"
}
```

Si se migra a flat config, el script puede quedar como `eslint .`.

## 6. Verificación

```bash
npm run lint
npm run build
npm audit
```

## Archivos afectados

- `package.json`
- `package-lock.json`
- `.nvmrc` (nuevo, opcional)
- `.eslintrc.cjs` o `eslint.config.js`
- `vite.config.js` (si se añade configuración de tests)

## Criterios de aceptación

- [x] No quedan dependencias declaradas sin usar (`confetti`, `standard`).
- [x] Existe una sola configuración de ESLint.
- [x] `npm run lint` termina con 0 errores y 0 warnings.
- [x] `npm run build` termina correctamente.
- [x] `npm audit` no tiene vulnerabilidades críticas ni altas, o quedan documentadas y justificadas.
- [x] La versión de Node está documentada y es compatible con Vite.

## Notas

- No actualizar todo a ciegas: hacerlo por bloques y verificar build/lint después de cada cambio.
- Si una actualización mayor rompe el proyecto, documentar la versión fijada y el motivo.

## Resultado de la ejecución (2026-12-12)

- **Node:** 24.19.0. `engines` fijado a `^20.19.0 || >=22.12.0` (rango soportado por Vite 8) y `.nvmrc` con `24`.
- **Paquetes eliminados:** `confetti` y `standard`. También se eliminó el bloque `eslintConfig` y `.eslintrc.cjs`.
- **ESLint:** 9.39.5 con `eslint.config.js` (flat config). Se mantiene en 9.x porque `eslint-plugin-react@7.37.5` todavía declara compatibilidad hasta ESLint 9; ESLint 10 queda pendiente hasta que el plugin la soporte.
- **Dependencias actualizadas:** Vite 8.4.2, `@vitejs/plugin-react-swc` 4.3.3, React/React DOM 19.3.1, `eslint-plugin-react` 7.37.5, `eslint-plugin-react-hooks` 7.1.1, `eslint-plugin-react-refresh` 0.5.8.
- **Scripts:** `lint` y `lint:fix` usan `eslint .` (flat config). No se añadió `test` para no dejar un script que falle sin un runner instalado; se añadirá junto con Vitest en la Fase 5.
- **Auditoría:** `npm audit fix` resolvió `brace-expansion`; `npm audit` termina con **0 vulnerabilidades**.
- **Ajustes mínimos de lint:** se adelantaron correcciones de la Fase 2 (import sin usar en `App.jsx`, `setBoard` y `key` en `Board.jsx`, `setLap` y llamada impura a `Math.random` en `CharacterCard.jsx`).
