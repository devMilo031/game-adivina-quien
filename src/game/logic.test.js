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
