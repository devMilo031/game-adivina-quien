import { useState } from 'react'
import { ANIMES, DEFAULT_ANIME_ID } from './game/characters'
import { readStorage, writeStorage } from './game/storage'
import { AnimeSelector } from './components/AnimeSelector'
import { Footer } from './components/Footer'
import { Game } from './components/Game'
import { Header } from './components/Header'
import { PlayerName } from './components/PlayerName'
import './App.css'

const STORAGE_KEYS = {
  playerName: 'whois.player-name',
  anime: 'whois.anime',
}

const DEFAULT_PLAYER_NAME = 'Hanna'
const MAX_NAME_LENGTH = 20

function getInitialPlayerName() {
  const storedName = readStorage(STORAGE_KEYS.playerName, DEFAULT_PLAYER_NAME)
  return typeof storedName === 'string'
    ? storedName.slice(0, MAX_NAME_LENGTH)
    : DEFAULT_PLAYER_NAME
}

function getInitialAnime() {
  const storedAnime = readStorage(STORAGE_KEYS.anime, DEFAULT_ANIME_ID)
  return ANIMES[storedAnime] ? storedAnime : DEFAULT_ANIME_ID
}

function App() {
  const [playerName, setPlayerName] = useState(getInitialPlayerName)
  const [animeId, setAnimeId] = useState(getInitialAnime)

  const handleNameChange = (value) => {
    const nextName = value.slice(0, MAX_NAME_LENGTH)
    setPlayerName(nextName)
    writeStorage(STORAGE_KEYS.playerName, nextName)
  }

  const handleAnimeChange = (nextAnimeId) => {
    if (!ANIMES[nextAnimeId] || nextAnimeId === animeId) return

    setAnimeId(nextAnimeId)
    writeStorage(STORAGE_KEYS.anime, nextAnimeId)
  }

  return (
    <main className="app-shell">
      <Header name={playerName.trim()} />

      <div className="game-controls">
        <AnimeSelector value={animeId} onChange={handleAnimeChange} />
        <PlayerName value={playerName} onChange={handleNameChange} />
      </div>

      <Game key={animeId} animeId={animeId} />
      <Footer />
    </main>
  )
}

export default App
