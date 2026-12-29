# Luna Kit

Sistema de diseño de las apps de alendeluna: tokens, componentes React y documentación en Storybook.
Primera app que lo usa: LunaType Lab (repo `programa-fuentes`).

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm install` | instala dependencias (una vez, o tras hacer Pull si cambian) |
| `npm run storybook` | abre la documentación en http://localhost:6006 |
| `npm run tokens` | regenera `src/styles/tokens.css` desde `tokens/tokens.json` |
| `npm run build` | compila el paquete en `dist/` (lo que usan las apps) |
| `npm run build-storybook` | genera la web estática de la documentación en `storybook-static/` |

## Estructura

```
tokens/tokens.json        tokens exportados de Figma (fuente de verdad)
scripts/                  generador de tokens.css y copia de CSS a dist
src/styles/tokens.css     variables CSS (generado, no editar a mano)
src/styles/components.css estilos de componentes (clases lk-*)
src/components/           componentes React + sus historias (*.stories.tsx)
src/stories/docs/         páginas de Storybook: Empieza aquí y Fundamentos
.storybook/               configuración y tema visual de Storybook
vercel.json               publicación de la documentación en Vercel
```

## Publicar la documentación

Proyecto de Vercel conectado a este repo. Vercel lee `vercel.json`: ejecuta `npm run build-storybook` y publica `storybook-static/`.
El repo y la web de documentación son públicos.

## Versiones

Todo cambio en `src/` o `tokens/` tiene que subir `version` en `package.json`; `.github/workflows/version.yml` lo comprueba en el PR y, al fusionar, crea la etiqueta y la release. Las apps llaman a `.github/workflows/actualizar-app.yml`, que les abre un PR con la versión nueva. Cómo conectar una app: Storybook, «Cómo usarlo en una app».

## Fuentes

Solo fuentes libres (Plus Jakarta Sans, OFL, vía `@fontsource`). No añadir aquí fuentes con licencia restrictiva.

## Nota sobre TypeScript

`tsc` es TypeScript 7 (`@typescript/native`) y el paquete `typescript` es la 6, porque Storybook todavía lo necesita para leer las props. Es lo que recomienda Storybook; no tocar.
