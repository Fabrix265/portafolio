# FAB.EXE — Portafolio de Fabrizio Vidal

Portafolio con estilo 8-bit (rojo y negro) hecho con [Astro](https://astro.build).

## Comandos

| Comando | Qué hace |
|---|---|
| `npm install` | Instala dependencias |
| `npm run dev` | Servidor local en `http://localhost:4321` |
| `npm run build` | Genera el sitio estático en `dist/` |
| `npm run preview` | Sirve `dist/` para revisarlo |

## Dónde editar

- **Proyectos, skills y datos de contacto:** `src/data/projects.ts` (`featured: true` = aparece en *Boss Levels*).
- **Página:** `src/pages/index.astro`
- **Tarjetas:** `src/components/BossCard.astro` (destacados) y `src/components/QuestCard.astro` (resto).
- **Colores y estilos base:** `src/styles/global.css` (variables en `:root`).
- **Fotos:** `public/img/` (`avatar-pixel.png` es la versión pixelada de `avatar.png`).

Easter egg: código Konami ↑↑↓↓←→←→BA.
