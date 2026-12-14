import { GAME_STATUS, getRemainingAttempts } from '../game/logic'
import './styles/GameStatus.css'

function getMessage(game, secret) {
  if (game.status === GAME_STATUS.WON) {
    return `¡Correcto! Era ${secret?.name ?? 'el personaje secreto'}.`
  }

  if (game.status === GAME_STATUS.LOST) {
    return `Te quedaste sin intentos. El personaje secreto era ${
      secret?.name ?? 'el personaje secreto'
    }.`
  }

  const selected = game.board.find(
    (character) => character.id === game.selectedId,
  )

  if (selected) {
    return `Sospechoso elegido: ${selected.name}.`
  }

  const lastGuess = game.board.find(
    (character) => character.id === game.lastGuessId,
  )

  if (lastGuess) {
    const remaining = getRemainingAttempts(game)
    return `Incorrecto, ${lastGuess.name} no era. Te quedan ${remaining} ${
      remaining === 1 ? 'intento' : 'intentos'
    }.`
  }

  return 'Descarta sospechosos pulsando sus cartas y elige un candidato.'
}

export function GameStatus({ game, secret, onGuess, onReset }) {
  const isPlaying = game.status === GAME_STATUS.PLAYING
  const remaining = getRemainingAttempts(game)
  const canGuess = isPlaying && game.selectedId != null
  const message = getMessage(game, secret)

  return (
    <section className="game-status" aria-label="Estado de la partida">
      <div className="game-status__summary">
        <p className="game-status__attempts">
          {isPlaying ? (
            <>
              Intentos restantes: <strong>{remaining}</strong> de{' '}
              {game.maxAttempts}
            </>
          ) : (
            'Partida finalizada.'
          )}
        </p>
        <p className="game-status__message" role="status" aria-live="polite">
          {message}
        </p>
      </div>

      <div className="game-status__actions">
        <button
          type="button"
          className="game-status__guess"
          onClick={onGuess}
          disabled={!canGuess}
        >
          Adivinar
        </button>
        <button
          type="button"
          className="game-status__reset"
          onClick={onReset}
        >
          Nuevo juego
        </button>
      </div>
    </section>
  )
}
