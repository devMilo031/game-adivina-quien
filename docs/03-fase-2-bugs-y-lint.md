# Fase 2 — Bugs y lint

**Prioridad:** Alta
**Objetivo:** dejar el código actual sin errores de lint, sin duplicados en el tablero y sin código muerto, antes de implementar la lógica del juego.

## Errores actuales de lint

`npm run lint` falla con:

```text
src/App.jsx
  1:10  error  'charactersKimetsu' is defined but never used  no-unused-vars

src/components/Board.jsx
   8:19  error  'setBoard' is assigned a value but never used  no-unused-vars
  15:25  error  Missing "key" prop for element in iterator     react/jsx-key

src/components/CharacterCard.jsx
  10:17  error  'setLap' is assigned a value but never used  no-unused-vars
```

## Tareas

- [ ] Corregir `App.jsx` (import sin usar o implementar selección de anime).
- [ ] Corregir `Board.jsx` (estado sin usar, `key`, selección única, typo de clase).
- [ ] Corregir `CharacterCard.jsx` (estado sin usar, props, booleano, `alt`).
- [ ] Corregir la imagen duplicada en `kimetsu.json`.
- [ ] Resolver `App.css` sin importar.
- [ ] Revisar `index.css` y el límite de `max-width`.
- [ ] Corregir `lang` en `index.html`.
- [ ] Validar listas vacías y añadir fallback de imágenes.
- [ ] Ejecutar `npm run lint` y `npm run build`.

## 1. `src/App.jsx`

Actualmente:

```jsx
import { charactersKimetsu } from './mooks/kimetsu.json'
```

`charactersKimetsu` no se usa. Dos opciones:

**Opción A (rápida):** eliminar el import.

**Opción B (preferida):** implementar el selector de anime en la Fase 3 y usar ambos datasets. Mientras tanto, se puede dejar preparado:

```jsx
import { charactersKimetsu } from './mooks/kimetsu.json'
import { charactersOnePiece } from './mooks/onepiece.json'
```

Y elegir el dataset según el anime activo.

> Nota: Vite permite imports nombrados desde JSON, pero si se quiere máxima compatibilidad se puede usar `import onePieceData from './mooks/onepiece.json'` y acceder a la propiedad.

## 2. `src/components/Board.jsx`

Problemas:

- `setBoard` no se usa.
- Falta `key` en el `map`.
- Se pasa el array completo `cards` a cada carta, y cada carta elige un personaje al azar → duplicados.
- Typo `.contanainer-wi-board`.

Propuesta de corrección (sin implementar todavía la lógica completa del juego):

```jsx
import { useMemo } from 'react'
import { CharacterCard } from './CharacterCard'
import './styles/Board.css'

function shuffle(items) {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function GameBoard({ cards, anime }) {
  const boardCharacters = useMemo(
    () => shuffle(cards).slice(0, 10),
    [cards],
  )

  return (
    <div className="container-wi-board">
      <div className="wi-board">
        {boardCharacters.map((character) => (
          <CharacterCard
            key={character.id}
            character={character}
            anime={anime}
          />
        ))}
      </div>
    </div>
  )
}
```

En la Fase 3 este estado se elevará a un hook de juego para controlar volteo, eliminación e intentos.

Actualizar `Board.css`:

```css
.container-wi-board {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 20px;
}
```

## 3. `src/components/CharacterCard.jsx`

Problemas:

- `setLap` no se usa.
- El personaje se elige dentro de la carta, lo que impide controlar duplicados.
- Se usan strings `'none'` / `'active'` en lugar de un booleano.
- Los logos usan `alt="logo.png"`.

Propuesta:

```jsx
import './styles/CharacterCard.css'

const logoOp = '...'
const logoKny = '...'

export function CharacterCard({ character, anime, isFlipped, onToggle }) {
  const logo = anime === 'one-piece' ? logoOp : logoKny
  const image = isFlipped ? character.image : logo
  const alt = isFlipped ? character.name : 'Logo del anime'

  return (
    <button
      type="button"
      className={`wi-character-card ${isFlipped ? 'active' : 'none'}`}
      onClick={onToggle}
      aria-pressed={isFlipped}
      aria-label={isFlipped ? character.name : 'Carta oculta'}
    >
      <img
        src={image}
        alt={alt}
        onError={(event) => {
          event.currentTarget.src = '/logo.png'
        }}
      />
    </button>
  )
}
```

Ajustar `CharacterCard.css` para que el `button` no herede estilos del navegador:

```css
.wi-character-card {
  display: flex;
  flex-direction: column;
  max-width: 150px;
  width: 100%;
  height: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  border-radius: 10px;
  box-shadow: 5px 2px 10px 1px #000;
  cursor: pointer;
}
```

> En la Fase 4 se completará la accesibilidad y la animación de volteo.

## 4. Corregir datos de Kimetsu

En `src/mooks/kimetsu.json`, los personajes `id: 2` (Iguro Obanai) y `id: 6` (Kocho Shinobu) comparten la misma URL de imagen. Reemplazar la de Shinobu por una URL propia o alojar la imagen localmente.

También revisar:

- Enlaces de imágenes externas que puedan haber caducado.
- Tamaño del bundle: `onepiece.json` incluye dos imágenes en base64 (Robin y Jinbe). Valorar moverlas a `public/` o a un CDN.

## 5. `App.css` e `index.css`

- `src/App.css` no se importa en ningún archivo. Opciones:
  - Importarlo en `main.jsx` o `App.jsx`.
  - Eliminarlo y mover el reset a `index.css`.
- `src/index.css` es la hoja completa de water.css (~1690 líneas). Considerar:
  - Conservar solo los estilos base necesarios.
  - O reemplazarla por un reset propio más pequeño.
- Revisar `body { max-width: 800px }`, que limita el tablero en escritorio. Se ajustará en la Fase 4.

## 6. `index.html`

- Cambiar `<html lang="en">` a `<html lang="es">`.
- Añadir una meta descripción.
- Revisar el favicon (`/logo.png`).

## 7. Listas vacías y errores

- Validar que `cards` tenga al menos 10 elementos antes de renderizar.
- Mostrar un mensaje si no hay personajes.
- Añadir `onError` en las imágenes para evitar imágenes rotas.

## Archivos afectados

- `src/App.jsx`
- `src/components/Board.jsx`
- `src/components/CharacterCard.jsx`
- `src/components/styles/Board.css`
- `src/components/styles/CharacterCard.css`
- `src/mooks/kimetsu.json`
- `src/App.css` / `src/index.css`
- `index.html`

## Criterios de aceptación

- [ ] `npm run lint` termina con 0 errores y 0 warnings.
- [ ] No hay cartas duplicadas en el tablero.
- [ ] No hay warnings de React por `key`.
- [ ] La aplicación no rompe si una lista está vacía o una imagen falla.
- [ ] `npm run build` funciona.
- [ ] Los estilos de las cartas siguen viéndose correctamente tras cambiar el `div` por `button`.
