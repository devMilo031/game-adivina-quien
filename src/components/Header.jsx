import './styles/Header.css'

const BANNER_SRC =
  'https://somoskudasai.com/wp-content/uploads/2023/06/portada_kimetsu-337.jpg'
const BANNER_FALLBACK = '/logo.png'

function handleBannerError(event) {
  event.currentTarget.onerror = null
  event.currentTarget.src = BANNER_FALLBACK
}

export function Header({ name }) {
  const greeting = name?.trim() ? `¡Hola ${name.trim()}!` : '¡Adivina el personaje!'

  return (
    <header>
      <img
        className="imgHeader"
        src={BANNER_SRC}
        alt="Personajes de anime"
        loading="eager"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={handleBannerError}
      />
      <h1 className="titleHeader">¡Adivina Quién!</h1>
      <p className="nameHeader">{greeting}</p>
    </header>
  )
}
