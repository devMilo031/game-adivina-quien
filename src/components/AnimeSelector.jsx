import { ANIMES } from '../game/characters'
import './styles/AnimeSelector.css'

export function AnimeSelector({ value, onChange }) {
  return (
    <section className="anime-selector" aria-labelledby="anime-selector-title">
      <h2 id="anime-selector-title" className="anime-selector__title">
        Anime
      </h2>

      <div
        className="anime-selector__options"
        role="group"
        aria-label="Elige un anime"
      >
        {Object.values(ANIMES).map((anime) => {
          const isActive = anime.id === value

          return (
            <button
              key={anime.id}
              type="button"
              className={`anime-option${isActive ? ' anime-option--active' : ''}`}
              aria-pressed={isActive}
              onClick={() => onChange(anime.id)}
            >
              <img
                className="anime-option__logo"
                src={anime.logo}
                alt=""
                aria-hidden="true"
              />
              <span>{anime.label}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
