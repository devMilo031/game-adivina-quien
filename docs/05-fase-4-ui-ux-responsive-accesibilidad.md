# Fase 4 — UI/UX, responsive y accesibilidad

**Prioridad:** Media
**Objetivo:** que el juego se vea bien en todos los tamaños de pantalla y sea usable con teclado y lectores de pantalla.

## Contexto

Actualmente:

- El tablero siempre usa 2 columnas (`.wi-board` con `grid-template-columns: repeat(2, 1fr)`).
- `body` tiene `max-width: 800px` por la hoja base, lo que limita el diseño en escritorio.
- Las cartas son `div` con `onClick`, sin foco ni semántica de botón.
- No hay mensajes accesibles para el estado del juego.
- Las imágenes son enlaces externos sin fallback.
- `index.html` declara `lang="en"`.

## Tareas

- [ ] Hacer el tablero responsive (2 / 4 / 5 columnas).
- [ ] Ampliar el contenedor principal para escritorio.
- [ ] Convertir las cartas en botones accesibles.
- [ ] Añadir foco visible y estilos `:focus-visible`.
- [ ] Añadir `aria-pressed`, `aria-label` y `aria-live`.
- [ ] Respetar `prefers-reduced-motion`.
- [ ] Añadir animación de volteo.
- [ ] Gestionar errores de imágenes.
- [ ] Corregir `lang`, meta descripción y favicon.
- [ ] Revisar contraste y tamaños táctiles.

## 1. Grid responsive

```css
.wi-board {
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

@media (min-width: 640px) {
  .wi-board {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .wi-board {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
}
```

Ajustar el contenedor:

```css
.container-wi-board {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto 24px;
  padding: 0 16px;
}
```

Y revisar el `body` de `index.css`:

```css
body {
  max-width: none;
  margin: 0;
  padding: 0;
}
```

> Si se recorta `index.css`, conservar solo el reset y los estilos base que realmente se usan.

## 2. Cartas como botones

En la Fase 2 ya se propone cambiar `div` por `button`. Completar con:

```jsx
<button
  type="button"
  className={`wi-character-card ${isFlipped ? 'active' : 'none'}`}
  onClick={onToggle}
  aria-pressed={isFlipped}
  aria-label={isFlipped ? character.name : 'Carta oculta'}
  disabled={disabled}
>
  ...
</button>
```

Estilos de foco:

```css
.wi-character-card:focus-visible {
  outline: 3px solid #0096bf;
  outline-offset: 3px;
}
```

- Asegurar un tamaño táctil mínimo de ~44×44 px.
- No depender solo del color para indicar estado.

## 3. Mensajes accesibles

Añadir una región `aria-live` para anunciar cambios:

```jsx
<p role="status" aria-live="polite" className="game-status">
  {message}
</p>
```

Mensajes sugeridos:

- “Te quedan 2 intentos.”
- “¡Correcto! Era Roronoa Zoro.”
- “Incorrecto. El personaje era Nami.”
- “Partida reiniciada.”

## 4. Animación de volteo

```css
.wi-character-card img {
  transition: transform 0.35s ease;
}

@media (prefers-reduced-motion: reduce) {
  .wi-character-card img {
    transition: none;
  }
}
```

Si se implementa un volteo 3D:

```css
.wi-character-card {
  perspective: 800px;
}

.wi-character-card .card-inner {
  transition: transform 0.4s ease;
  transform-style: preserve-3d;
}

.wi-character-card.active .card-inner {
  transform: rotateY(180deg);
}

@media (prefers-reduced-motion: reduce) {
  .wi-character-card .card-inner {
    transition: none;
  }
}
```

## 5. Imágenes

- Preferir imágenes locales en `public/` o un CDN controlado.
- Si se mantienen externas:
  - Añadir `referrerPolicy="no-referrer"`.
  - Añadir `loading="lazy"` en imágenes fuera de la primera pantalla.
  - Añadir `onError` con fallback local.
- Evitar depender de dominios que puedan caducar o bloquear hotlink.

Ejemplo:

```jsx
<img
  src={image}
  alt={alt}
  loading="lazy"
  referrerPolicy="no-referrer"
  onError={(event) => {
    event.currentTarget.onerror = null
    event.currentTarget.src = '/logo.png'
  }}
/>
```

## 6. `index.html`

```html
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta
      name="description"
      content="Juego para adivinar personajes de anime estilo Adivina Quién."
    />
    <link rel="icon" href="/logo.png" />
    <title>Who is? — ¡Adivina Quién!</title>
  </head>
  ...
</html>
```

## 7. Revisión visual

- [ ] Móvil (320–480 px): 2 columnas, sin desbordes.
- [ ] Tablet (640–1023 px): 4 columnas.
- [ ] Escritorio (≥ 1024 px): 5 columnas en 2 filas.
- [ ] Header y footer legibles.
- [ ] Contraste suficiente en modo claro y oscuro.
- [ ] Botones con estados hover, focus, active y disabled.
- [ ] Sin scroll horizontal.

## Archivos afectados

- `src/components/styles/Board.css`
- `src/components/styles/CharacterCard.css`
- `src/components/styles/Header.css`
- `src/index.css`
- `src/components/CharacterCard.jsx`
- `src/components/Header.jsx`
- `index.html`

## Criterios de aceptación

- [ ] El tablero se adapta a móvil, tablet y escritorio.
- [ ] Todas las cartas se pueden activar con teclado.
- [ ] El foco es visible.
- [ ] Los cambios de estado se anuncian con `aria-live`.
- [ ] La animación respeta `prefers-reduced-motion`.
- [ ] No hay imágenes rotas sin fallback.
- [ ] El documento está en español (`lang="es"`).
