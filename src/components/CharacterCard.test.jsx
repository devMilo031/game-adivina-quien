import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { CharacterCard } from './CharacterCard'

const character = { id: 1, name: 'Luffy', image: '/luffy.jpg' }

describe('CharacterCard', () => {
  it('llama a onToggle al hacer clic', async () => {
    const onToggle = vi.fn()
    render(
      <CharacterCard
        character={character}
        anime="one-piece"
        isEliminated={false}
        isSelected={false}
        isSecret={false}
        disabled={false}
        onToggle={onToggle}
        onSelect={() => {}}
      />,
    )
    await userEvent.click(screen.getByRole('button', { name: /disponible/i }))
    expect(onToggle).toHaveBeenCalledOnce()
  })
})
