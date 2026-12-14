# Fase 3 — Lógica del juego

**Prioridad:** Alta
**Objetivo:** convertir el prototipo visual en un juego funcional de “Adivina Quién”.

## Reglas propuestas

Estas reglas se pueden ajustar; conviene confirmarlas antes de implementar:

1. Al iniciar una partida se elige un **personaje secreto**.
2. El tablero muestra **10 personajes únicos** barajados.
3. El jugador puede **voltear/eliminar** cartas para descartar sospechosos.
4. El jugador selecciona un sospechoso y pulsa **“Adivinar”**.
5. Si acierta → **victoria**.
6. Si falla → pierde un intento. Con 0 intentos → **derrota**.
7. Al terminar se revela el personaje secreto.
8. **“Nuevo juego”** reinicia todo.

### Decisión pendiente

- ¿El personaje secreto sale del mismo tablero de 10 o de la lista completa del anime?
  - **Desde el tablero:** más sencillo y coherente visualmente.
  - **Desde la lista completa:** más difícil, pero requiere mostrar el secreto fuera del tablero.

> **Decisión aplicada:** el personaje secreto se elige del mismo tablero de 10.
> Se usan **3 intentos** por partida. Cambiar de anime reinicia la partida.

## Arquitectura propuesta

Separar la lógica pura de la UI para poder testearla:

```text
src/
├── game/
│   ├── characters.js   # Normaliza los JSON de One Piece y Kimetsu
│   └── logic.js        # Barajar, crear partida, eliminar, adivinar
├── hooks/
│   └── useGame.js      # Estado de React y acciones
└── components/
    ├── GameBoard.jsx
    ├── CharacterCard.jsx
    ├── GameStatus.jsx
    └── AnimeSelector.jsx
```

## 1. `src/game/logic.js`

```js
export const GAME_STATUS = {
  PLAYING: 'playing',
  WON: 'won',
  LOST: 'lost',
}

export function shuffle(items) {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function createGame(characters, { boardSize = 10, maxAttempts = 3 } = {}) {
  if (!Array.isArray(characters) || characters.length < boardSize) {
    throw new Error(`Se necesitan al menos ${boardSize} personajes`)
  }

  const board = shuffle(characters).slice(0, boardSize)
  const secret = board[Math.floor(Math.random() * board.length)]

  return {
    status: GAME_STATUS.PLAYING,
    board,
    secretId: secret.id,
    eliminatedIds: [],
    selectedId: null,
    attempts: 0,
    maxAttempts,
    lastGuessId: null,
  }
}

export function toggleEliminated(game, characterId) {
  if (game.status !== GAME_STATUS.PLAYING) return game
  const eliminatedIds = game.eliminatedIds.includes(characterId)
    ? game.eliminatedIds.filter((id) => id !== characterId)
    : [...game.eliminatedIds, characterId]
  return { ...game, eliminatedIds }
}

export function selectCharacter(game, characterId) {
  if (game.status !== GAME_STATUS.PLAYING) return game
  return { ...game, selectedId: characterId }
}

export function makeGuess(game) {
  if (game.status !== GAME_STATUS.PLAYING || game.selectedId == null) {
    return game
  }

  if (game.selectedId === game.secretId) {
    return {
      ...game,
      status: GAME_STATUS.WON,
      lastGuessId: game.selectedId,
    }
  }

  const attempts = game.attempts + 1
  return {
    ...game,
    attempts,
    lastGuessId: game.selectedId,
    status: attempts >= game.maxAttempts ? GAME_STATUS.LOST : GAME_STATUS.PLAYING,
  }
}

export function resetGame(characters, options) {
  return createGame(characters, options)
}
```

## 2. `src/game/characters.js`

Normalizar ambos JSON para que la UI no dependa del nombre de la propiedad:

```js
import kimetsuData from '../mooks/kimetsu.json'
import onePieceData from '../mooks/onepiece.json'

export const ANIMES = {
  onepiece: {
    id: 'onepiece',
    label: 'One Piece',
    characters: onePieceData.charactersOnePiece,
  },
  kimetsu: {
    id: 'kimetsu',
    label: 'Kimetsu no Yaiba',
    characters: kimetsuData.charactersKimetsu,
  },
}
```

> Si se prefiere no tocar `App.jsx`, se puede mantener el import nombrado. Lo importante es que la UI reciba una lista plana de personajes.

## 3. `src/hooks/useGame.js`

```js
import { useCallback, useMemo, useState } from 'react'
import { createGame, makeGuess, selectCharacter, toggleEliminated } from '../game/logic'

export function useGame(characters, options) {
  const [game, setGame] = useState(() => createGame(characters, options))

  const secret = useMemo(
    () => game.board.find((character) => character.id === game.secretId),
    [game.board, game.secretId],
  )

  const onToggle = useCallback((id) => {
    setGame((current) => toggleEliminated(current, id))
  }, [])

  const onSelect = useCallback((id) => {
    setGame((current) => selectCharacter(current, id))
  }, [])

  const onGuess = useCallback(() => {
    setGame((current) => makeGuess(current))
  }, [])

  const onReset = useCallback(() => {
    setGame(createGame(characters, options))
  }, [characters, options])

  return {
    game,
    secret,
    onToggle,
    onSelect,
    onGuess,
    onReset,
  }
}
```

## 4. Flujo de UI

1. **Inicio:** elegir anime y nombre, o usar valores por defecto.
2. **Tablero:** se muestran los 10 personajes barajados.
3. **Clic en carta:** la carta se voltea al logo y se marca como descartada; un segundo clic la recupera.
4. **Selección:** las cartas no descartadas muestran el botón “Elegir candidato”.
5. **Adivinar:** botón que evalúa la selección.
6. **Feedback:**
   - Acierto: mensaje de victoria (sin confetti, la dependencia se retiró).
   - Error: indicar intentos restantes.
   - Derrota: revelar el personaje secreto.
7. **Nuevo juego:** reinicia el estado.

### Componentes sugeridos

- `GameStatus`: muestra intentos, estado y mensajes.
- `AnimeSelector`: alterna entre One Piece y Kimetsu.
- `PlayerName`: input controlado (validar longitud y no inyectar HTML).
- `GameOverPanel`: revela el secreto y ofrece reiniciar.

## 5. Persistencia opcional

Se puede guardar en `localStorage`:

- Nombre del jugador.
- Anime preferido.
- Récord de victorias o mejor racha.

Validar siempre el JSON parseado:

```js
function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}
```

No guardar secretos ni información sensible.

## 6. Casos borde

- [x] Lista de personajes menor que el tamaño del tablero.
- [x] Personajes con `id` repetidos.
- [x] Imagen ausente o rota.
- [x] Intento de adivinar sin selección.
- [x] Clics después de terminar la partida.
- [x] Reinicio durante una partida.
- [x] Cambio de anime a mitad de partida (reinicia la partida).

## Archivos afectados

- `src/game/logic.js` (nuevo)
- `src/game/characters.js` (nuevo)
- `src/hooks/useGame.js` (nuevo)
- `src/components/Board.jsx`
- `src/components/CharacterCard.jsx`
- `src/App.jsx`
- `src/components/Header.jsx`
- Nuevos componentes de estado/selector

## Criterios de aceptación

- [x] Se puede iniciar una partida con 10 personajes únicos.
- [x] El personaje secreto se elige correctamente.
- [x] Voltear/eliminar cartas actualiza el estado.
- [x] Adivinar acierta o descuenta intento.
- [x] La partida termina en victoria o derrota y revela el secreto.
- [x] “Nuevo juego” genera una partida nueva.
- [x] Se puede jugar con One Piece y con Kimetsu.
- [x] La lógica pura está separada y es testeable.
- [x] No hay errores en consola ni comportamiento raro tras el reinicio.

## Implementación realizada

- `src/game/logic.js`: estados, barajado, personaje secreto, eliminación,
  selección, intentos, victoria/derrota y validación de personajes.
- `src/game/characters.js`: normalización de One Piece y Kimetsu.
- `src/game/storage.js`: persistencia segura de nombre y anime en `localStorage`.
- `src/hooks/useGame.js`: estado de React y acciones de la partida.
- `src/components/Game.jsx`, `GameStatus.jsx`, `GameOverPanel.jsx`,
  `AnimeSelector.jsx` y `PlayerName.jsx`.
- `Board.jsx` y `CharacterCard.jsx` ahora reciben el estado de la partida.
- `App.jsx` gestiona anime, nombre del jugador y reinicio al cambiar de anime.

Decisiones de interacción:

- El tablero muestra los 10 personajes desde el inicio para que se puedan evaluar.
- Al pulsar una carta se voltea al logo y se marca como descartada; se puede
  volver a pulsar para recuperarla.
- Una carta no descartada muestra el botón **Elegir candidato**.
- Descartar la carta elegida limpia la selección.
- Tras un intento fallido se limpia la selección y se descuenta un intento.
- Al terminar la partida se revela la carta del personaje secreto.
- El nombre del jugador y el anime elegido se conservan entre sesiones.
