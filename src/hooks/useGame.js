import { useCallback, useMemo, useState } from 'react'
import {
  createGame,
  makeGuess,
  selectCharacter,
  toggleEliminated,
} from '../game/logic'

export function useGame(characters, options) {
  const [game, setGame] = useState(() => createGame(characters, options))

  const secret = useMemo(
    () => game.board.find((character) => character.id === game.secretId),
    [game.board, game.secretId],
  )

  const onToggle = useCallback((characterId) => {
    setGame((current) => toggleEliminated(current, characterId))
  }, [])

  const onSelect = useCallback((characterId) => {
    setGame((current) => selectCharacter(current, characterId))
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
