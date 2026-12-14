import kimetsuData from '../mooks/kimetsu.json'
import onePieceData from '../mooks/onepiece.json'

export const ANIMES = {
  onepiece: {
    id: 'onepiece',
    label: 'One Piece',
    logo: '/logo-op.png',
    characters: onePieceData.charactersOnePiece,
  },
  kimetsu: {
    id: 'kimetsu',
    label: 'Kimetsu no Yaiba',
    logo: '/logo-kny.png',
    characters: kimetsuData.charactersKimetsu,
  },
}

export const DEFAULT_ANIME_ID = 'onepiece'
