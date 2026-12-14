import './styles/PlayerName.css'

const MAX_NAME_LENGTH = 20

export function PlayerName({ value, onChange }) {
  return (
    <div className="player-name">
      <label className="player-name__label" htmlFor="player-name">
        Tu nombre
      </label>
      <input
        id="player-name"
        className="player-name__input"
        type="text"
        value={value}
        maxLength={MAX_NAME_LENGTH}
        autoComplete="nickname"
        placeholder="Escribe tu nombre"
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}
