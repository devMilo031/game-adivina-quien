# 00 — Resumen y hallazgos

> **Nota de estado:** este documento describe los hallazgos iniciales del
> proyecto, antes de las fases 1–3. Para el estado actual, consulta
> `docs/README.md`. La lógica del juego ya se implementó en la fase 3.

## 1. Qué es el proyecto

**Who is? / ¡Adivina Quién!** es una aplicación web tipo SPA construida con:

- **React 18**
- **Vite 5** con el plugin **SWC**
- **CSS plano** (hoja base tipo water.css + estilos por componente)
- Datos locales en JSON

La idea es un juego para adivinar personajes de anime. El tablero muestra 10 cartas y cada una alterna entre el logo del anime y la imagen de un personaje al hacer clic.

### Estructura relevante

```text
src/
├── main.jsx
├── App.jsx
├── App.css                  # Sin importar (código muerto)
├── index.css                # Hoja base extensa (~1690 líneas)
├── mooks/                   # Typo: debería ser "mocks"
│   ├── onepiece.json        # 10 personajes de One Piece
│   └── kimetsu.json         # 10 personajes de Kimetsu no Yaiba
└── components/
    ├── Board.jsx
    ├── CharacterCard.jsx
    ├── Header.jsx
    ├── Footer.jsx
    └── styles/
        ├── Board.css
        ├── CharacterCard.css
        ├── Header.css
        └── Footer.css
```

## 2. Qué hace hoy

- Renderiza un tablero de **10 cartas solo de One Piece**.
- Cada carta elige un personaje aleatorio de forma independiente al montarse.
- Al hacer clic, la carta alterna entre el logo del anime y la imagen del personaje.
- El header muestra una imagen remota y el nombre fijo `Hanna`.
- El footer muestra un texto fijo.
- La dependencia `confetti` está instalada pero no se usa.

**En resumen:** es un prototipo visual, no un juego funcional.

## 3. Qué falta / lógica pendiente

| Área | Pendiente |
|---|---|
| Objetivo | Elegir un personaje secreto que el jugador deba adivinar |
| Tablero | Garantizar 10 personajes únicos y barajados |
| Interacción | Distinguir entre voltear, eliminar y seleccionar sospechoso |
| Reglas | Intentos máximos, acierto, error, victoria, derrota |
| Reinicio | Botón de “Nuevo juego” que regenere la partida |
| Animes | Selector One Piece / Kimetsu (Kimetsu ya está importado pero sin usar) |
| Jugador | Nombre editable en lugar de `Hanna` fijo |
| Persistencia | Opcional: guardar nombre, partida o récord en `localStorage` |
| Responsive | Tablero adaptable a escritorio, no solo 2 columnas |
| Accesibilidad | Cartas como botones, foco, teclado, ARIA, `aria-live` |
| Robustez | Fallback de imágenes y validación de listas vacías |
| Calidad | Tests, CI, README real y configuración de despliegue |

## 4. Problemas encontrados

### 4.1 Seguridad

| Severidad | Hallazgo | Detalle |
|---|---|---|
| **Crítico** | `.env` versionado con `KEY_API` | ~~El archivo está en el repositorio y en el historial de Git.~~ **Mitigado parcialmente (fase 0):** `.env` se eliminó del índice y del historial, y las ramas `main`/`remote` se reescribieron y force-pushearon. **Pendiente:** rotar/revocar la clave (servicio desconocido). GitHub aún sirve el commit antiguo por SHA (`80af925`). Ver `01-fase-0-seguridad.md`. |
| **Alto** | Dependencias vulnerables | `npm audit` reporta **24 vulnerabilidades: 3 críticas, 9 altas y 12 moderadas**. Directas afectadas: `confetti` (crítica) y `vite` (alta). |
| **Medio** | Hotlink de imágenes | Logos e imágenes se cargan desde dominios externos (seeklogo, wikia, medios, redes). Riesgo de privacidad, disponibilidad y contenido sustituido. |
| **Bajo** | Sin cabeceras de seguridad | No hay CSP ni cabeceras como `X-Content-Type-Options` o `Referrer-Policy` al desplegar. |
| **Bajo** | Futuro XSS/localStorage | Hoy no hay inputs ni `dangerouslySetInnerHTML`. Al añadir nombre y persistencia habrá que validar y no inyectar HTML. |

> **Nota:** `KEY_API` no se lee mediante `import.meta.env`, por lo que no se inyecta en el bundle. El riesgo es que está publicado en el repositorio. Nunca deben usarse variables `VITE_` para secretos, porque terminan en el cliente.

### 4.2 Lint y bugs de código

`npm run lint` falla con **4 errores**:

| Archivo | Error |
|---|---|
| `src/App.jsx` | `charactersKimetsu` importado y sin usar |
| `src/components/Board.jsx` | `setBoard` asignado y sin usar |
| `src/components/Board.jsx` | Falta la prop `key` en el `map` |
| `src/components/CharacterCard.jsx` | `setLap` asignado y sin usar |

Otros problemas:

- Cada carta elige su personaje con `Math.random()` de forma independiente → **duplicados casi garantizados**.
- Si la lista de personajes está vacía, `characters[0]` es `undefined` y puede romper el render.
- El estado `board` se crea pero nunca se modifica.
- `App.css` existe pero no se importa en ningún archivo.
- `index.css` impone `body { max-width: 800px }`, limitando el diseño de escritorio.
- Typos: `.contanainer-wi-board`, carpeta `mooks`.
- Header con imagen y nombre hardcodeados.
- `alt="logo.png"` en los logos, poco descriptivo.
- `index.html` declara `lang="en"` con contenido en español.
- `package.json` tiene doble configuración de ESLint (`.eslintrc.cjs` + `eslintConfig` con `standard`) y `standard` no se usa.
- `README.md` es el template genérico de Vite.
- En `kimetsu.json`, los personajes `id: 2` (Iguro) y `id: 6` (Shinobu) comparten la misma imagen.

### 4.3 Dependencias directas

| Paquete | Estado | Acción sugerida |
|---|---|---|
| `confetti` | Instalado, sin usar; audit crítica | Eliminar o actualizar a `5.x` |
| `vite` | Audit alta; versión 5.1 antigua | Actualizar a la última estable compatible con Node |
| `standard` | Sin usar; configuración duplicada | Eliminar |
| `eslint` y plugins | Versiones antiguas | Actualizar junto con la configuración |
| `react` / `react-dom` | 18.2 | Opcional: actualizar a 18.3 o 19 |

## 5. Plan de trabajo

El plan se divide en seis fases. Cada documento incluye objetivo, tareas, archivos afectados, comandos y criterios de aceptación.

1. **Fase 0 — Seguridad:** rotar la clave, sacar `.env` del control de versiones y purgar el historial.
2. **Fase 1 — Dependencias y tooling:** limpiar paquetes, actualizar y dejar ESLint con una sola configuración.
3. **Fase 2 — Bugs y lint:** corregir los errores actuales, duplicados y código muerto.
4. **Fase 3 — Lógica del juego:** implementar la partida completa.
5. **Fase 4 — UI/UX, responsive y accesibilidad:** adaptar el diseño y hacerlo operable.
6. **Fase 5 — Calidad, documentación y despliegue:** tests, CI, README y cabeceras.

## 6. Decisiones pendientes de confirmar

1. ¿El personaje secreto sale del mismo tablero de 10 o de la lista completa?
2. ¿Cuántos intentos permite el juego?
3. ¿Se implementa selector de anime y nombre de jugador editable?
4. ¿Se usa `confetti` para la victoria o se elimina?
5. ¿A qué servicio pertenece `KEY_API` y hay que rotarla de inmediato?
