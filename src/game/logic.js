export const GAME_STATUS = {
  PLAYING: 'playing',
  WON: 'won',
  LOST: 'lost',
}

export const BOARD_SIZE = 10
export const MAX_ATTEMPTS = 3

function normalizeOptions(options) {
  const { boardSize = BOARD_SIZE, maxAttempts = MAX_ATTEMPTS } = options ?? {}

  return {
    boardSize:
      Number.isInteger(boardSize) && boardSize > 0 ? boardSize : BOARD_SIZE,
    maxAttempts:
      Number.isInteger(maxAttempts) && maxAttempts > 0
        ? maxAttempts
        : MAX_ATTEMPTS,
  }
}

/**
 * Devuelve una copia de la lista sin personajes inválidos ni ids repetidos.
 * Se conserva la primera aparición de cada id.
 */
export function normalizeCharacters(characters) {
  if (!Array.isArray(characters)) return []

  const seenIds = new Set()

  return characters.filter((character) => {
    if (!character || character.id == null || seenIds.has(character.id)) {
      return false
    }

    seenIds.add(character.id)
    return true
  })
}

export function shuffle(items) {
  if (!Array.isArray(items)) return []

  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function createGame(characters, options) {
  const { boardSize, maxAttempts } = normalizeOptions(options)
  const availableCharacters = normalizeCharacters(characters)

  if (availableCharacters.length < boardSize) {
    throw new Error(
      `Se necesitan al menos ${boardSize} personajes únicos para iniciar la partida`,
    )
  }

  const board = shuffle(availableCharacters).slice(0, boardSize)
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
  if (!game || game.status !== GAME_STATUS.PLAYING) return game
  if (!game.board.some((character) => character.id === characterId)) return game

  const isEliminated = game.eliminatedIds.includes(characterId)
  const eliminatedIds = isEliminated
    ? game.eliminatedIds.filter((id) => id !== characterId)
    : [...game.eliminatedIds, characterId]
  const selectedId =
    !isEliminated && game.selectedId === characterId ? null : game.selectedId

  return { ...game, eliminatedIds, selectedId }
}

export function selectCharacter(game, characterId) {
  if (!game || game.status !== GAME_STATUS.PLAYING) return game
  if (
    characterId != null &&
    (!game.board.some((character) => character.id === characterId) ||
      game.eliminatedIds.includes(characterId))
  ) {
    return game
  }

  return {
    ...game,
    selectedId: game.selectedId === characterId ? null : characterId,
  }
}

export function makeGuess(game) {
  if (!game || game.status !== GAME_STATUS.PLAYING || game.selectedId == null) {
    return game
  }

  if (!game.board.some((character) => character.id === game.selectedId)) {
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
    selectedId: null,
    lastGuessId: game.selectedId,
    status:
      attempts >= game.maxAttempts ? GAME_STATUS.LOST : GAME_STATUS.PLAYING,
  }
}

export function getRemainingAttempts(game) {
  if (!game) return 0
  return Math.max(0, game.maxAttempts - game.attempts)
}

export function resetGame(characters, options) {
  return createGame(characters, options)
}
