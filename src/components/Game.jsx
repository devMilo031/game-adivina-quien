import { useMemo } from 'react'
import { ANIMES } from '../game/characters'
import { BOARD_SIZE, normalizeCharacters } from '../game/logic'
import { useGame } from '../hooks/useGame'
import { GameBoard } from './Board'
import { GameOverPanel } from './GameOverPanel'
import { GameStatus } from './GameStatus'
import './styles/Game.css'

function GameSession({ animeId, characters }) {
  const { game, secret, onToggle, onSelect, onGuess, onReset } = useGame(
    characters,
  )

  return (
    <section className="game" aria-label="Partida de Adivina Quién">
      <GameStatus
        game={game}
        secret={secret}
        onGuess={onGuess}
        onReset={onReset}
      />
      <GameBoard
        game={game}
        anime={animeId}
        onToggle={onToggle}
        onSelect={onSelect}
      />
      <GameOverPanel game={game} secret={secret} onReset={onReset} />
    </section>
  )
}

export function Game({ animeId }) {
  const anime = ANIMES[animeId]
  const characters = useMemo(
    () => normalizeCharacters(anime?.characters ?? []),
    [anime],
  )

  if (characters.length < BOARD_SIZE) {
    return (
      <p className="board-empty" role="status">
        No hay suficientes personajes únicos para iniciar la partida.
      </p>
    )
  }

  return <GameSession animeId={animeId} characters={characters} />
}
