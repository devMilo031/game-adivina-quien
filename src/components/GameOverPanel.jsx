import { GAME_STATUS } from '../game/logic'
import './styles/GameOverPanel.css'

const fallbackImage = '/logo.png'

function handleImageError(event) {
  event.currentTarget.onerror = null
  event.currentTarget.src = fallbackImage
}

export function GameOverPanel({ game, secret, onReset }) {
  if (!game || game.status === GAME_STATUS.PLAYING || !secret) return null

  const won = game.status === GAME_STATUS.WON

  return (
    <section
      className={`game-over ${won ? 'game-over--won' : 'game-over--lost'}`}
      aria-label="Resultado de la partida"
    >
      <h2>{won ? '¡Victoria!' : 'Fin de la partida'}</h2>
      <p>
        El personaje secreto era <strong>{secret.name}</strong>.
      </p>
      <img
        className="game-over__image"
        src={secret.image}
        alt={secret.name}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={handleImageError}
      />
      <button type="button" className="game-over__reset" onClick={onReset}>
        Jugar otra vez
      </button>
    </section>
  )
}
