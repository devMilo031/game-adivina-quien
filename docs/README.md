# Documentación — Who is? / ¡Adivina Quién!

Documentación técnica, hallazgos y plan de trabajo del proyecto.

## Contenido

| Documento | Contenido | Prioridad |
|---|---|---|
| [00 — Resumen y hallazgos](./00-resumen-y-hallazgos.md) | Qué es el proyecto, estado actual, lógica pendiente y problemas detectados | Informativo |
| [Fase 0 — Seguridad](./01-fase-0-seguridad.md) | Rotación de secretos, limpieza de `.env` e historial de Git | **Crítica** |
| [Fase 1 — Dependencias y tooling](./02-fase-1-dependencias-y-tooling.md) | Auditoría, actualización de paquetes y configuración de ESLint | **Alta** |
| [Fase 2 — Bugs y lint](./03-fase-2-bugs-y-lint.md) | Corrección de errores de lint, duplicados, teclas y estilos muertos | **Alta** |
| [Fase 3 — Lógica del juego](./04-fase-3-logica-del-juego.md) | Personaje secreto, turnos, intentos, victoria/derrota y reinicio | **Alta** |
| [Fase 4 — UI/UX, responsive y accesibilidad](./05-fase-4-ui-ux-responsive-accesibilidad.md) | Diseño responsive, semántica, teclado, ARIA e imágenes | Media |
| [Fase 5 — Calidad, documentación y despliegue](./06-fase-5-calidad-documentacion-despliegue.md) | Tests, CI, README, cabeceras de seguridad y despliegue | Media |

## Resumen ejecutivo

El proyecto es una SPA de **React 19 + Vite 8 (SWC)** para jugar a “Adivina Quién” con personajes de anime. La fase 3 incorpora la lógica completa de la partida: personaje secreto, intentos, victoria/derrota, reinicio y selector de anime. Quedan las fases de UI/UX y de calidad/despliegue.

Los riesgos y pendientes principales son:

1. **`.env` versionado con una clave API expuesta** en un repositorio público de GitHub.
2. **La fase 1 dejó `npm audit` limpio** (0 vulnerabilidades) tras actualizar dependencias.
3. **La lógica del juego ya está implementada** (fase 3); quedan responsive, accesibilidad y pruebas.
4. **Pendientes de UI/UX:** responsive fino, accesibilidad completa y revisión de las imágenes remotas de personajes.
5. **Sin tests, CI, README real ni configuración de despliegue**.

## Estado general

- [ ] Fase 0 — Seguridad
- [x] Fase 1 — Dependencias y tooling
- [ ] Fase 2 — Bugs y lint
- [x] Fase 3 — Lógica del juego
- [ ] Fase 4 — UI/UX, responsive y accesibilidad
- [ ] Fase 5 — Calidad, documentación y despliegue

## Cómo usar esta documentación

1. Leer primero `00-resumen-y-hallazgos.md` para entender el punto de partida.
2. Ejecutar las fases **en orden**: la seguridad y las dependencias van antes de añadir funcionalidad.
3. Marcar las tareas completadas en cada documento.
4. Validar los **criterios de aceptación** al final de cada fase antes de pasar a la siguiente.

## Criterios globales de cierre

- `npm run lint` termina con 0 errores y 0 warnings.
- `npm audit` no reporta vulnerabilidades críticas ni altas (o quedan documentadas y justificadas).
- `npm run build` genera el bundle sin errores.
- Una partida completa se puede jugar de principio a fin con ambos animes.
- La interfaz funciona en móvil, tablet y escritorio, y es operable con teclado.
- `npm test` pasa y el CI está en verde.
