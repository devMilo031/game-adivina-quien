# Fase 5 — Calidad, documentación y despliegue

**Prioridad:** Media
**Objetivo:** dejar el proyecto mantenible, testeado, documentado y listo para publicar.

## Tareas

- [ ] Añadir tests de lógica y de componentes.
- [ ] Añadir un `ErrorBoundary`.
- [ ] Reescribir el `README.md`.
- [ ] Añadir CI con GitHub Actions.
- [ ] Activar Dependabot.
- [ ] Configurar cabeceras de seguridad.
- [ ] Desplegar en un hosting estático.
- [ ] Documentar el proceso de despliegue.

## 1. Tests

Instalar:

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
```

Configurar Vitest en `vite.config.js`:

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.js',
  },
})
```

Crear `src/test/setup.js`:

```js
import '@testing-library/jest-dom/vitest'
```

### Tests de lógica

`src/game/logic.test.js`:

```js
import { describe, expect, it } from 'vitest'
import { GAME_STATUS, createGame, makeGuess, selectCharacter } from './logic'

const characters = Array.from({ length: 12 }, (_, index) => ({
  id: index + 1,
  name: `Personaje ${index + 1}`,
  image: '',
}))

describe('createGame', () => {
  it('crea un tablero con personajes únicos', () => {
    const game = createGame(characters)
    const ids = game.board.map((character) => character.id)
    expect(new Set(ids).size).toBe(10)
  })

  it('elige un secreto que está en el tablero', () => {
    const game = createGame(characters)
    expect(game.board.some((character) => character.id === game.secretId)).toBe(true)
  })
})

describe('makeGuess', () => {
  it('gana al adivinar el secreto', () => {
    const game = createGame(characters)
    const guessed = selectCharacter(game, game.secretId)
    expect(makeGuess(guessed).status).toBe(GAME_STATUS.WON)
  })

  it('descuenta intento al fallar', () => {
    const game = createGame(characters)
    const wrongId = game.board.find((character) => character.id !== game.secretId).id
    const guessed = selectCharacter(game, wrongId)
    expect(makeGuess(guessed).attempts).toBe(1)
  })
})
```

### Tests de componente

`src/components/CharacterCard.test.jsx`:

```jsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { CharacterCard } from './CharacterCard'

const character = { id: 1, name: 'Luffy', image: '/luffy.jpg' }

describe('CharacterCard', () => {
  it('llama a onToggle al hacer clic', async () => {
    const onToggle = vi.fn()
    render(<CharacterCard character={character} anime="one-piece" isFlipped={false} onToggle={onToggle} />)
    await userEvent.click(screen.getByRole('button'))
    expect(onToggle).toHaveBeenCalledOnce()
  })
})
```

Instalar `@testing-library/user-event` si se usa.

## 2. `ErrorBoundary`

```jsx
import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error(error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <main>
          <h1>Algo salió mal</h1>
          <button type="button" onClick={() => window.location.reload()}>
            Recargar
          </button>
        </main>
      )
    }
    return this.props.children
  }
}
```

Envolver `<App />` en `main.jsx`.

## 3. README

Reemplazar el template de Vite por:

- Nombre y descripción del proyecto.
- Captura o demo.
- Tecnologías.
- Requisitos (Node).
- Instalación y scripts.
- Reglas del juego.
- Estructura del proyecto.
- Variables de entorno (sin secretos).
- Cómo ejecutar tests.
- Cómo desplegar.
- Créditos de imágenes y aviso de uso recreativo.

## 4. CI con GitHub Actions

Crear `.github/workflows/ci.yml`:

```yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm test -- --run
      - run: npm run build
```

## 5. Dependabot

Crear `.github/dependabot.yml`:

```yaml
version: 2
updates:
  - package-ecosystem: npm
    directory: /
    schedule:
      interval: weekly
```

## 6. Cabeceras de seguridad

Al desplegar en un hosting estático, añadir cabeceras. Ejemplo para Netlify (`public/_headers`):

```text
/*
  Content-Security-Policy: default-src 'self'; img-src 'self' data: https:; style-src 'self' 'unsafe-inline'; script-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'
  Referrer-Policy: no-referrer
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
```

> Ajustar la CSP según las fuentes de imágenes. Si se autoalojan las imágenes, se puede restringir `img-src` a `'self' data:`.

Para Vercel, usar `vercel.json`; para GitHub Pages, no hay cabeceras personalizadas fáciles, así que se puede usar un CDN delante.

## 7. Despliegue

Opciones:

- **Netlify:** conectar el repositorio, build `npm run build`, carpeta `dist`.
- **Vercel:** detección automática de Vite.
- **GitHub Pages:** usar `base` en `vite.config.js` si se publica en un subdirectorio, y un workflow de despliegue.

Recordar:

- No subir `.env`.
- Verificar que las imágenes externas funcionan en producción.
- Probar la URL final en móvil y escritorio.

## Archivos afectados / nuevos

- `vite.config.js`
- `src/test/setup.js`
- `src/game/logic.test.js`
- `src/components/CharacterCard.test.jsx`
- `src/components/ErrorBoundary.jsx`
- `src/main.jsx`
- `README.md`
- `.github/workflows/ci.yml`
- `.github/dependabot.yml`
- `public/_headers` o equivalente

## Criterios de aceptación

- [ ] `npm test` pasa.
- [ ] El CI está en verde en cada PR.
- [ ] El README explica qué es el juego, cómo ejecutarlo y cómo desplegarlo.
- [ ] Hay un `ErrorBoundary` que evita pantallas en blanco.
- [ ] El despliegue funciona y las cabeceras de seguridad están aplicadas.
- [ ] Dependabot abre PRs de actualización.
- [ ] No hay secretos en el repositorio ni en el bundle.
