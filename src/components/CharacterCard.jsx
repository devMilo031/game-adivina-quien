import { ANIMES } from '../game/characters'
import './styles/CharacterCard.css'

const fallbackImage = '/logo.png'

function handleImageError(event) {
  event.currentTarget.onerror = null
  event.currentTarget.src = fallbackImage
}

export function CharacterCard({
  character,
  anime,
  isEliminated,
  isSelected,
  isSecret,
  disabled,
  onToggle,
  onSelect,
}) {
  if (!character) return null

  const animeInfo = ANIMES[anime]
  const logo = animeInfo?.logo ?? fallbackImage
  const isFaceDown = isEliminated && !isSecret

  const cardClassNames = [
    'wi-character-card',
    isFaceDown ? 'is-eliminated' : '',
    isSelected ? 'is-selected' : '',
    isSecret ? 'is-secret' : '',
  ]
    .filter(Boolean)
    .join(' ')

  let badge = null
  if (isSecret) {
    badge = 'Secreto'
  } else if (isSelected) {
    badge = 'Candidato'
  } else if (isEliminated) {
    badge = 'Descartado'
  }

  const ariaLabel = isSecret
    ? `Personaje secreto: ${character.name}`
    : isEliminated
      ? `${character.name}. Descartado. Pulsa para recuperarlo.`
      : `${character.name}. Disponible.`

  const canSelect = !isEliminated && !isSecret && !disabled
  const candidateLabel = isSecret
    ? `Personaje secreto: ${character.name}`
    : isEliminated
      ? `${character.name} está descartado`
      : isSelected
        ? `Quitar a ${character.name} como candidato`
        : `Elegir a ${character.name} como candidato`

  let candidateText = 'Elegir candidato'
  if (isSecret) {
    candidateText = 'Secreto'
  } else if (isEliminated) {
    candidateText = 'Descartado'
  } else if (isSelected) {
    candidateText = 'Quitar candidato'
  }

  return (
    <div className="wi-character-card-slot">
      <button
        type="button"
        className={cardClassNames}
        onClick={() => onToggle(character.id)}
        disabled={disabled}
        aria-pressed={isEliminated}
        aria-label={ariaLabel}
      >
        <span className="wi-character-card__inner">
          <span className="wi-character-card__face wi-character-card__face--front">
            <img
              src={character.image}
              alt={character.name}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={handleImageError}
            />
          </span>
          <span
            className="wi-character-card__face wi-character-card__face--back"
            aria-hidden="true"
          >
            <img src={logo} alt="" loading="lazy" />
          </span>
        </span>
        {badge ? <span className="wi-character-card__badge">{badge}</span> : null}
      </button>

      <button
        type="button"
        className={`candidate-button${isSelected ? ' is-selected' : ''}`}
        onClick={() => onSelect(character.id)}
        disabled={!canSelect}
        aria-pressed={isSelected}
        aria-label={candidateLabel}
      >
        {candidateText}
      </button>
    </div>
  )
}
