# Who is? — ¡Adivina Quién! (Anime)

Juego web tipo **"Adivina Quién"** con personajes de anime. El jugador descarta sospechosos en un tablero, elige un candidato y tiene **3 intentos** para adivinar el personaje secreto.

Proyecto desarrollado como SPA cliente (sin backend) con **Vite + React**.

## Demo / captura

<!-- Añade aquí una captura o GIF del juego -->
<!-- ![Captura del juego](docs/screenshot.png) -->

Para probarlo localmente, sigue la sección de instalación y ejecuta `npm run dev`.

## Tecnologías

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- JavaScript (JSX), sin TypeScript
- [Vitest](https://vitest.dev/) + [Testing Library](https://testing-library.com/) para tests
- ESLint 9 (flat config)

## Requisitos

- Node.js `^20.19.0` o `>=22.12.0` (ver `.nvmrc` / `package.json#engines`)
- npm (incluido con Node)

## Instalación

```bash
npm install
```

## Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Levanta el servidor de desarrollo de Vite |
| `npm run build` | Genera el build de producción en `dist/` |
| `npm run preview` | Sirve localmente el build de producción |
| `npm run lint` | Ejecuta ESLint (los warnings fallan por `--max-warnings 0`) |
| `npm run lint:fix` | Ejecuta ESLint aplicando correcciones automáticas |
| `npm test` | Ejecuta los tests con Vitest (modo watch) |
| `npm test -- --run` | Ejecuta los tests una sola vez (útil en CI) |

## Cómo jugar

1. Escribe tu nombre (se guarda en `localStorage`).
2. Elige un anime: **One Piece** o **Kimetsu no Yaiba**.
3. Se genera una partida con un tablero de **10 personajes únicos** elegidos al azar; el personaje secreto pertenece a ese tablero.
4. Pulsa una carta para **descartarla/recuperarla** (las descartadas se voltean mostrando el logo).
5. Usa **"Elegir candidato"** en una carta disponible para marcar tu sospechoso.
6. Pulsa **"Adivinar"** para confirmar. Tienes **3 intentos**.
7. La partida termina en **victoria** o **derrota** y se revela el personaje secreto. Puedes iniciar una nueva partida con **"Nuevo juego"** / **"Jugar otra vez"**.

## Estructura del proyecto

```text
.
├── public/                  # Assets estáticos (logos locales, _headers)
├── src/
│   ├── components/          # Componentes de UI
│   │   └── styles/          # CSS por componente
│   ├── game/                # Lógica pura del juego y datos
│   │   ├── characters.js    # Catálogo de animes/personajes
│   │   ├── logic.js         # Reglas de la partida (testeable)
│   │   ├── logic.test.js    # Tests de la lógica
│   │   └── storage.js       # Helpers seguros para localStorage
│   ├── hooks/
│   │   └── useGame.js       # Estado de una partida (hook)
│   ├── mooks/               # Datos JSON de personajes ("mocks")
│   ├── test/
│   │   └── setup.js         # Setup de Testing Library / Vitest
│   ├── App.jsx              # Shell de la app y preferencias
│   ├── App.css              # Layout del shell
│   ├── index.css            # Estilos base globales
│   └── main.jsx             # Punto de entrada
├── .github/
│   ├── workflows/ci.yml     # CI (lint, test, build)
│   └── dependabot.yml       # Actualizaciones automáticas de dependencias
├── docs/                    # Plan por fases y hallazgos
├── eslint.config.js         # Configuración ESLint (flat config)
├── index.html               # HTML base
└── vite.config.js           # Configuración de Vite/Vitest
```

## Variables de entorno

Este proyecto **no requiere variables de entorno**. No se consume ninguna API externa desde el cliente y no se debe exponer ningún secreto con el prefijo `VITE_` (Vite lo incrustaría en el bundle).

Los archivos `.env` están ignorados por Git. Si en el futuro se necesita una API con clave, debe consumirse desde un backend o función serverless.

## Tests

Los tests cubren la lógica pura del juego (`src/game/logic.test.js`) y un componente de UI (`src/components/CharacterCard.test.jsx`).

```bash
npm test -- --run
```

## Despliegue

La app es estática (salida en `dist/`), así que puede desplegarse en cualquier hosting de archivos estáticos.

### Netlify

1. Conecta el repositorio.
2. Build command: `npm run build`
3. Publish directory: `dist`
4. El archivo `public/_headers` aplica cabeceras de seguridad básicas (CSP, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`).

### Vercel

1. Importa el repositorio.
2. Vercel detecta Vite automáticamente (build `npm run build`, output `dist`).
3. Si necesitas las mismas cabeceras, configura un `vercel.json` equivalente.

### GitHub Pages

1. Si se publica bajo un subdirectorio (por ejemplo `/<repo>/`), configura `base` en `vite.config.js`.
2. Añade un workflow de despliegue a GitHub Pages.
3. GitHub Pages no permite cabeceras personalizadas fácilmente; para CSP estricta usa un CDN/proxy delante.

### Notas de despliegue

- No subas `.env` ni secretos.
- Verifica que las imágenes remotas de personajes cargan en producción (la CSP actual permite `img-src https:`).
- Prueba la URL final en móvil y escritorio.
- Si autoalojas todas las imágenes, puedes endurecer la CSP a `img-src 'self' data:`.

## CI

GitHub Actions ejecuta en pushes/PRs a `main`: `npm ci`, `npm run lint`, `npm test -- --run` y `npm run build`.

Dependabot está configurado para abrir PRs semanales de actualización de dependencias npm.

## Créditos y aviso

- Las imágenes de personajes pertenecen a sus respectivos autores/licenciatarios y se usan con fines recreativos, sin ánimo de lucro.
- Diseñado para uso recreativo. Con inspiración y con amor para Hanna ❤️.
