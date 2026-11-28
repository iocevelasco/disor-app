# disor-app

## Entornos (local vs cloud)

- **Qué corre dónde**
  - *Cloud (Claude Code en claude.ai/code)*: edición de código, build, tests y agentes que sólo
    necesitan API keys por HTTPS (inyectadas por el proxy como Network secrets).
  - *Local (tu máquina)*: agentes que usan claves de api.anthropic.com, contraseñas de base de
    datos, llaves SSH u OAuth interactivo. Se corren desde Claude Desktop o con
    `claude remote-control` en la carpeta del proyecto.
- **Variables**: la lista de nombres y para qué sirve cada una está en `.env.example`
  (sin valores).
- **Secretos**: en local van en `.env.local` (ignorado por git); en la nube van en
  *Network secrets* del entorno. Nunca en el repo, en `.mcp.json` ni en `.claude/agents/*.md`:
  ahí sólo se referencian como `${VARIABLE}`.
- **Flujo git**: iterar en cloud en una rama → PR (draft) → merge. En local, `git pull` y correr
  los agentes que necesitan credenciales de tu máquina.

## Marca
Antes de diseñar o escribir copy para la web, leé `docs/brand.md` (colores, tipografía, logo, tono y
titulares del manual de identidad de Disor). No inventes colores ni tipografías fuera de ese sistema. La web usa la paleta Orange / Jet / Moonstone (sección "Paleta web" de `docs/brand.md`).

## Desarrollo
- Stack: Next.js 16 (App Router) + React 19 + Tailwind CSS 4 + TypeScript 5.
- `npm ci` · `npm run dev` · `npm run build` (debe pasar antes de cada PR: un error de tipos rompe el deploy).
- Todo el copy está en `src/content/site.ts`; lo marcado como `PLACEHOLDER` falta confirmarlo.
- Tokens de marca en `src/app/globals.css` (`@theme`), que reflejan `docs/brand.md`.
- Logotipo y símbolo en `public/brand/` (y favicon en `src/app/icon.svg`), generados con
  `node scripts/build-logos.mjs`: para cambiar colores o geometría, editá el script y volvé a correrlo.
  Son una reconstrucción del manual; si llegan los SVG originales del diseñador, reemplazan a estos.

## Deploy (Vercel)
- Vercel está conectado al repo por su integración con GitHub (sin `vercel.json`: detecta Next.js solo).
- Push a `main` → deploy a producción. Cada PR → *preview deployment* con su propia URL.
- Variables de entorno del sitio (si las hubiera) se cargan en Vercel → Project → Settings →
  Environment Variables, nunca en el repo. Los nombres van en `.env.example`.
- Antes de mergear, `npm run build` tiene que pasar: es el mismo comando que corre Vercel.
