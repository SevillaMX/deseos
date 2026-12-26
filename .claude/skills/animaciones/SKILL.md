---
name: animaciones
description: Crear animaciones y videos animados para LucidOS o sus clientes (intros, explicadores, reels, logo, íconos, microinteracciones).
---
# Animaciones

Primero corre `bash .claude/skills/animaciones/instalar.sh`. Deja todo en `~/.cache/lucidos-animaciones/`.
Luego lee solo el SKILL.md de la herramienta que toca:

| Para | Herramienta | SKILL.md (dentro de la carpeta) |
|---|---|---|
| Video con tu marca: intro, promo, subtítulos (por defecto, Apache 2.0) | HyperFrames | `hyperframes/skills/hyperframes/SKILL.md` |
| Explicador o historia dibujada, con música | Animate | `animate/plugins/animate/skills/animate/SKILL.md` |
| Que no se sienta tieso: tiempos y curvas | Motion Design | `motion-design-skill/skills/motion-design/SKILL.md` |
| Logo o ícono animado para la app | Text-to-Lottie | `lottie/skills/text-to-lottie/SKILL.md` |
| Explicar una idea, funnel o número | Manim (`pip install manim`) | `manim_skill/skills/manimce-best-practices/SKILL.md` |
| Reels por estilo (mapa, gráfica, desarme) | Claude Animation Skills | `claude-animation-skills/skills/<estilo>/SKILL.md` |
| Plantilla que se rehace muchas veces | Remotion | `skills/skills/remotion-create/SKILL.md` |

## Reglas de la casa (mandan sobre la herramienta)
- Marca primero: la del BranDNA del cliente. LucidOS: carbón #1D1D1F, hueso #EFE8DA, yema #FFC94A solo en lo de hoy y el botón; Funnel Display y Outfit; entrada `cubic-bezier(.23,1,.32,1)`; el huevo del logo, sin redibujar.
- Fluido, no stop motion. Una sola cosa grande por escena. Nada infantil ni saturado.
- Antes de animar, acordar guion en escenas. Un video al final, pocas pruebas.
- Sí de Pepe antes de gastar (voces o créditos) o publicar.
- Los estilos que imitan marcas o juegos ajenos (roblox, minecraft, sims, ps2, anthropic y similares) no se usan.
- Remotion es gratis solo para personas y equipos de hasta 3; revisar su licencia antes de usarlo con clientes.

## Probar HyperFrames en la nube
`npm i hyperframes gsap`, `npx hyperframes telemetry disable`, y
`PRODUCER_HEADLESS_SHELL_PATH=/opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell`
(la ruta completa, sin asterisco). Ejemplo que ya corrió: `ejemplo/hoy.html`.
