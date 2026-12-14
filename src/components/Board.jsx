import { GAME_STATUS } from '../game/logic'
import { CharacterCard } from './CharacterCard'
import './styles/Board.css'

export function GameBoard({ game, anime, onToggle, onSelect }) {
  if (!game || game.board.length === 0) {
    return <p className="board-empty">No hay personajes disponibles.</p>
  }

  const isOver = game.status !== GAME_STATUS.PLAYING

  return (
    <div className="container-wi-board">
      <div className="wi-board">
        {game.board.map((character) => {
          const isEliminated = game.eliminatedIds.includes(character.id)
          const isSelected = game.selectedId === character.id
          const isSecret = isOver && game.secretId === character.id

          return (
            <CharacterCard
              key={character.id}
              character={character}
              anime={anime}
              isEliminated={isEliminated}
              isSelected={isSelected}
              isSecret={isSecret}
              disabled={isOver}
              onToggle={onToggle}
              onSelect={onSelect}
            />
          )
        })}
      </div>
    </div>
  )
}
