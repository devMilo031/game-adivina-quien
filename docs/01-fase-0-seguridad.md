# Fase 0 — Seguridad

**Prioridad:** Crítica
**Objetivo:** eliminar la exposición de secretos y dejar el repositorio limpio antes de tocar funcionalidad.

## Contexto

El archivo `.env` está versionado en Git y contiene una variable `KEY_API`. El repositorio remoto es público:

```text
https://github.com/devMilo031/game-adivina-quien
```

Aunque la clave no se usa actualmente en el código, está publicada y debe considerarse comprometida. **Rotar la clave es obligatorio incluso si se borra del historial.**

## Tareas

- [x] Identificar a qué servicio pertenece `KEY_API`.
  - No se pudo determinar: el código nunca la lee y el historial no menciona el servicio.
    El propietario confirmó que no se usa y que puede descartarse.
- [ ] **Rotar o revocar la clave** en el panel del servicio.
  - **Pendiente y obligatorio.** Al no conocerse el servicio, hay que localizarlo en el
    panel correspondiente y revocar la clave `2143afdd…8e2b`. La clave estuvo pública
    desde febrero de 2024, así que debe considerarse comprometida.
- [ ] Verificar que la clave antigua ya no funciona.
  - Pendiente hasta completar la rotación.
- [x] Añadir `.env` y variantes a `.gitignore`.
- [x] Sacar `.env` del índice de Git.
  - Se usó `git rm .env` (borrado del índice **y** del disco) al no necesitarse la variable.
- [x] Crear `.env.example` sin valores reales.
  - **No aplica:** el proyecto no necesita variables de entorno. Se optó por la variante
    de la sección 4: eliminar `.env` y `.env.example` y documentarlo en el README.
- [x] Purgar `.env` del historial de Git.
- [x] Forzar la actualización del remoto y avisar a colaboradores.
  - No hay forks, colaboradores ni tags en el remoto, por lo que no hay nadie a quien avisar.
- [x] Revisar si el repositorio debe pasar a privado mientras se limpia.
  - Ver "Estado de ejecución": GitHub aún sirve el commit antiguo por SHA.
- [x] Confirmar que no hay otros secretos en el historial (`git log -p`, claves, tokens, `.pem`, etc.).

## Estado de ejecución

Fecha: 2026-12-12.

Lo ejecutado en el repositorio local y en el remoto:

1. Se eliminó `.env` del disco y del índice, y se añadieron las reglas de `.gitignore`:

   ```gitignore
   .env
   .env.*
   !.env.example
   ```

2. Se documentó en `README.md` que la SPA no usa variables de entorno y que no deben
   subirse secretos.
3. Se hizo un commit de limpieza (`c457ca3`, luego reescrito a `3de00e1`).
4. Se creó una copia de seguridad mirror del repositorio antes de reescribir.
5. Se purgó `.env` de todo el historial con `git filter-repo --path .env --invert-paths`,
   cubriendo las ramas `main` y `remote`.
6. Se restauró `origin` y se ejecutó `git push --force --all` + `git push --force --tags`.
7. Verificaciones:

   ```text
   git ls-files | findstr /I ".env"          -> sin resultados
   git log --all --oneline -- .env           -> sin resultados
   git fsck --unreachable --no-reflogs       -> sin objetos inalcanzables
   ```

   Escaneo de contenido en todos los commits (`api_key`, `secret`, `token`, `password`,
   `PRIVATE KEY`, `ghp_`, `sk-…`): solo coincidencias benignas (`js-tokens` de npm y la
   propia documentación).

Commits reescritos:

| Rama | Antes | Después |
| --- | --- | --- |
| `main` | `80af925` | `3de00e1` |
| `remote` | `e90e66a` | `b009aba` |

### Pendiente crítico: la clave sigue accesible en caché de GitHub

Tras el force push, GitHub **todavía responde con el `.env` antiguo** si se accede por el
SHA del commit viejo:

```text
200  https://raw.githubusercontent.com/devMilo031/game-adivina-quien/80af925/.env
```

Es el comportamiento esperado (commits colgantes en caché). Consecuencias:

- El historial actual del repositorio ya está limpio.
- La única protección real es **rotar/revocar la clave**.
- Opcionalmente, contactar a GitHub Support para que purgue el commit cacheado, o poner
  el repositorio en privado mientras se resuelve.
- No hay forks ni colaboradores, así que no hay copias externas que limpiar.

### Revisión de privacidad

- Remoto: `github.com/devMilo031/game-adivina-quien` — **público**, 0 forks, 0 estrellas.
- No hay colaboradores adicionales ni tags.
- Recomendación: no es necesario pasar a privado una vez rotada la clave; si se quiere
  eliminar también la copia cacheada, abrir un ticket a GitHub Support indicando el SHA
  `80af925`.

## 1. Rotar la clave

1. Entrar al servicio correspondiente.
2. Crear una clave nueva o revocar la existente.
3. Guardar la nueva clave **fuera del repositorio** (gestor de secretos o variable de entorno local).
4. Comprobar que la clave expuesta ya no tiene permisos.

> Si el servicio no permite rotación, revocar la clave y generar una nueva.

## 2. Ignorar `.env`

Editar `.gitignore`:

```gitignore
# Variables de entorno
.env
.env.*
!.env.example
```

## 3. Dejar de trackear `.env`

```bash
git rm --cached .env
```

Esto elimina el archivo del índice pero lo conserva en el disco local.

## 4. Crear `.env.example`

```dotenv
# Copiar a .env y completar los valores necesarios.
# No incluir secretos reales en este archivo.
#
# IMPORTANTE: este proyecto es una SPA. No usar variables con prefijo VITE_
# para secretos, porque se incluyen en el bundle del cliente.
KEY_API=
```

Si el proyecto no necesita variables de entorno, **eliminar `.env` y `.env.example`** y documentarlo en el README.

> **Decisión tomada:** este proyecto no lee variables de entorno, así que se eliminó
> `.env` y no se creó `.env.example`. La nota quedó documentada en `README.md`.

## 5. Purgar el historial

El `.env` ya fue publicado, así que borrarlo del commit actual no es suficiente.

### Opción recomendada: git-filter-repo

```bash
pip install git-filter-repo

# Hacer una copia de seguridad del repositorio antes de reescribir
git clone --mirror <url-del-repo> repo-backup.git

# En el clon de trabajo
git filter-repo --path .env --invert-paths

# git-filter-repo elimina el remoto "origin" por seguridad
git remote add origin https://github.com/devMilo031/game-adivina-quien.git

git push --force --all
git push --force --tags
```

### Alternativa: BFG Repo-Cleaner

```bash
bfg --delete-files .env
git reflog expire --expire=now --all
git gc --prune=now --aggressive
git push --force
```

### Consideraciones

- Coordinar con cualquier colaborador: deben **volver a clonar** el repositorio.
- GitHub puede conservar commits antiguos en caché o en forks; la rotación de la clave es la protección real.
- Si el repositorio tiene forks, revisar si conservan el secreto.

## 6. Verificación

```bash
# El archivo no debe aparecer en el índice
git ls-files | findstr /I ".env"

# No debe aparecer en el historial
git log --all --oneline -- .env

# Buscar posibles secretos restantes
git grep -I -n -E "(api[_-]?key|secret|token|password)" $(git rev-list --all)
```

## Archivos afectados

- `.gitignore`
- `.env` (eliminado del índice y del disco)
- `README.md` (nota sobre variables de entorno)
- `.env.example` (no creado: el proyecto no usa variables de entorno)
- Historial de Git (reescrito en `main` y `remote`)

## Criterios de aceptación

- [ ] La clave antigua está revocada o rotada. **Pendiente** (servicio desconocido).
- [x] `.env` no aparece en `git ls-files`.
- [x] `git log --all -- .env` no devuelve resultados.
- [x] Existe `.env.example` documentado o se ha eliminado la necesidad de variables.
  - Se eliminó la necesidad y se documentó en `README.md`.
- [x] El remoto ya no contiene el secreto en el historial actual.
  - El commit actual y las ramas `main`/`remote` están limpias. Queda la copia cacheada
    accesible por el SHA antiguo (ver "Estado de ejecución").
- [x] El equipo sabe que debe volver a clonar el repositorio.
  - No hay colaboradores ni forks; el propietario ya tiene la copia reescrita.

## Riesgos y notas

- **No** basta con añadir `.env` al `.gitignore`: si ya está trackeado, hay que sacarlo del índice.
- **No** volver a subir la clave antigua en ningún commit.
- Si en el futuro se necesita una API real, debe consumirse desde un backend o función serverless; nunca desde el cliente.
