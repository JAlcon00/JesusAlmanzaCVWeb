# agent.md · Reglas de trabajo para agentes en JesusAlmanzaCVWeb

Este archivo es contrato. Cualquier agente (Claude u otro) que edite este proyecto debe leerlo junto con `context.md` antes de tocar código. Si una regla choca con una petición, se pregunta al dueño antes de romperla.

## 1. Design read (no cambiar sin aprobación)

> Portafolio de ingeniero de software y datos para reclutadores y líderes técnicos del sector financiero, con lenguaje técnico-editorial sobrio y una pieza "viva" que demuestra el trabajo real (pipeline de MatchCount). Astro + Tailwind v4 + islas React con Motion.

Dials: `DESIGN_VARIANCE 8` · `MOTION_INTENSITY 6` · `VISUAL_DENSITY 5` (rediseño de componentes 2026-12-28: se retiró la capa cyber; el mismo día el dueño pidió las cinco animaciones de scroll de §6.2).

## 2. Stack fijo

| Capa | Decisión | Notas |
|---|---|---|
| Framework | Astro 7, salida estática | Todo es HTML estático salvo islas explícitas |
| Estilos | Tailwind v4 vía `@tailwindcss/vite` | Tokens en `src/styles/global.css` (`@theme inline`). Nada de `tailwind.config.js` |
| Interactividad | React 19 como islas (`client:visible` por defecto, `client:load` solo sobre el pliegue) | Una isla = un archivo `.tsx` en `src/components/islands/` |
| Animación | `motion/react` | Nunca GSAP ni Three.js en el mismo árbol |
| Iconos (solo tema, correo en móvil, copiar y tecnologías sin logo) | `@phosphor-icons/react`, peso `regular` (o `duotone` en iconos de 28px+) | En `.astro` importar desde `@phosphor-icons/react/dist/ssr`. En islas, desde `@phosphor-icons/react` |
| Logos de tecnologías | `simple-icons` (paths oficiales, render en build) | Monocromo `currentColor`. Si falta el logo (C#, SQL Server, AWS), se usa un glifo Phosphor. Nunca dibujar SVG a mano |
| Tipografía | Geist Variable (`@fontsource-variable/geist`, self-hosted), una sola familia | Escala en `global.css`: `.t-display`, `.t-section`, `.t-product`, `.t-title`, `.t-lead`, `.t-body`. Sin monoespaciada, nada de Google Fonts por `<link>`, nada de Inter, nada de serif |

Antes de importar una librería nueva: revisar `package.json`, dar el comando de instalación y justificarla aquí.

## 2.1 Idiomas (i18n)

- Inglés es el idioma por defecto (`/`); español vive en `/es/`. Config en `astro.config.mjs` (`i18n`, `defaultLocale: 'en'`, `prefixDefaultLocale: false`).
- Ningún componente contiene texto visible ni `aria-label` fijo: todo sale de `getContent(Astro.currentLocale)` (`src/i18n/`).
- Cualquier texto nuevo se agrega a `types.ts` y a AMBOS archivos (`es.ts`, `en.ts`) en el mismo cambio.
- Las islas React reciben su copy por props y solo importan `i18n/fill.ts`, `i18n/shared.ts` e `i18n/types.ts` (nunca `i18n/index.ts`, para no mandar ambos idiomas al navegador). Las props deben ser serializables: plantillas con `{placeholder}`, no funciones.
- Inglés: americano, primera persona, verbos activos, sin rayas largas, mismas cifras reales que el español. CTA de contacto en inglés: "Get in touch".
- Tras tocar copy: `npm run build` y revisar que `dist/index.html` (inglés) no tenga restos en español ni `dist/es/index.html` restos en inglés.

## 3. Paleta 60/30/10 (definida por el dueño el 2026-12-28)

| Token | Hex | Rol | Uso permitido |
|---|---|---|---|
| Silk | `#F3E3D4` | 60% en modo claro | Fondo de página |
| Abyss | `#014E64` | 60% en modo oscuro | Fondo de página; en claro, texto secundario, líneas e iconos |
| Nebula | `#28AFCB` | 30% en ambos temas | Bloques completos (`.tone-nebula`: Perfil, Stack, DashBI), puntos de datos, estado correcto / en operación |
| Pulse | `#FF3D8E` | 10% en ambos temas | Donde interviene una persona: botón primario, revisión humana, panel de Contacto (`.tone-pulse`) |

Derivados por contraste WCAG AA (calculados, no sustituir):

- Tinta `#011F29`: texto principal en claro y TODO el texto sobre Nebula (6.6:1) y Pulse (5.1:1). El blanco no pasa sobre Nebula (2.6:1) ni sobre Pulse en texto chico (3.3:1).
- Texto en oscuro `#F1FAFB` (8.7:1), secundario `#B9DFE8` (6.5:1), iconos y acentos de texto `#8FD9E8`.
- Superficies: `#FBF5EF` en claro, `#013B4C` en oscuro.
- Nebula y Pulse nunca van como texto sobre Silk (2.1:1 y 2.7:1), ni Pulse sobre Abyss (2.8:1). Para texto o icono de revisión humana: `--pulse-ink` (`#B8165A` en claro, `#FFA6CA` en oscuro).
- Botón primario: fondo Pulse, texto tinta. Hover `#FF73AE`. Dentro de un bloque de color: fondo tinta, texto claro.

Reglas: los bloques `.tone-*` redefinen los tokens de todo su contenido y se ven igual en ambos temas. No se agregan colores fuera de esta tabla ni de sus derivados. La paleta anterior (índigo, menta, navy, pizarra) queda descartada: no reintroducir.

## 4. Sistema de forma y layout

- **Lo redondo se opera, lo recto se lee.** Botones `rounded-full` (`.btn`, `.btn-solid`, `.btn-line`) y la demo del umbral `rounded-2xl`. Todo lo demás (bloques de color, cintas, fotos) va recto. Sin tarjetas, bordes decorativos, sombras, chips ni íconos en círculo.
- **La cinta es el motivo de la marca.** Banda maciza que representa un dato real: una cuenta (portada), una confianza (demo) o un periodo (Experiencia). Nunca como adorno.
- Los bloques de color van a sangre, de borde a borde de la ventana.
- Contenedor: `max-w-[1280px] mx-auto px-5 md:px-8`.
- Hero: las cintas de `HeroFlow.astro` desembocan en el bloque Nebula de Perfil; no poner nada entre ambos.
- Cada sección usa una familia de layout distinta (ver `context.md` §4). No repetir familias.
- Todo layout multicolumna declara su colapso `< 768px` en el mismo componente.
- Z-index solo desde la escala de `global.css` (`--z-nav`, `--z-skip`).

## 5. Tema

- Claro y oscuro desde el inicio, por variables CSS y atributo `data-theme` en `<html>`.
- Por defecto sigue `prefers-color-scheme`; el toggle guarda la preferencia en `localStorage` (con try/catch).
- `color-scheme: only light` y `darkreader-lock` evitan que el navegador o Dark Reader inviertan el tema claro. No quitarlos.
- Un solo tema por página. Ninguna sección invierte el tema; los bloques `.tone-nebula` y `.tone-pulse` son color de marca, no un tema.

## 6. Movimiento

- Toda animación responde "¿qué comunica?" (jerarquía, narrativa, feedback, cambio de estado). Si no, se quita.
- Solo `transform`, `opacity` y `clip-path` (revelado de cintas). Springs `stiffness 100, damping 20` o easing `[0.16, 1, 0.3, 1]`.
- `prefers-reduced-motion`: obligatorio. Islas usan `useReducedMotion()`; CSS usa `@media (prefers-reduced-motion: no-preference)`.
- El revelado línea por línea es solo para titulares y la frase de Perfil (`data-lines`), nunca para párrafos ni efectos hover en contenido que no se opera.
- Prohibido `window.addEventListener('scroll')` y `useState` para valores continuos.
- El reemplazo del núcleo 3D son las cinco animaciones de scroll que definió el dueño (§6.2); no agregar otra sin su aprobación.
- Las animaciones de scroll son CSS (`animation-timeline`), dentro de `prefers-reduced-motion: no-preference` y `@supports`. Sin soporte, la sección se lee completa y estática.
- No volver a activar Lightning CSS en `astro.config.mjs`: funde `animation` con `animation-timeline` y apaga estas animaciones solo en el build. Probar siempre con `npm run build && npm run preview`, no con `dev`.
- `esbuild` es dependencia directa porque minifica ese CSS (`cssMinify: 'esbuild'`) y Astro dejó de instalarlo desde la 7.5. No quitarlo mientras exista esa opción.

## 6.2 Animaciones vigentes

| Pieza | Implementación | Motivo |
|---|---|---|
| Cintas de la portada | `.ribbons` en `HeroFlow.astro` (`ribbon-in`, una vez al cargar, solo escritorio) | Cuenta el recorrido del ERP al data warehouse |
| Franja de Experiencia | `.band` (`ribbon-in` con `animation-timeline: view()`) | Dibuja la duración de cada puesto |
| Parallax | `.layer-near` y `.layer-mid` en `Hero.astro`, `.portrait` en `Profile.astro`, `.drift` en `SceneImage.astro` | Profundidad: el titular va cerca, las cintas al fondo |
| Reveal | `data-lines` + `src/scripts/lines.ts` + `.line` en `global.css` | Marca el inicio de cada capítulo, línea por línea |
| Pinned | `.pinned` y `.steps` en `Projects.astro` (sticky, desde 1024px) | El producto sigue a la vista mientras pasan sus cuatro decisiones |
| Expand | `.expand` en `Experience.astro` | Entra al lugar de trabajo actual |
| Scroll horizontal | `.runway` y `.track` en `Stack.astro` | Recorre el stack grupo por grupo |
| Demo del umbral | `ConfidenceRouter.tsx`, cambio de color de barra | Respuesta al control |
| Progreso de lectura | `.nav-progress` | Orientación |
| Sección activa en la nav | IntersectionObserver en `Nav.astro` | Orientación |

Retirado el 2026-12-28 (no reintroducir): grano, piso de retícula, aurora, corchetes HUD, scanlines, borde iluminado, regla de datos, eyebrow que se decodifica, cursor de terminal, titulares palabra por palabra, cifras que cuentan, parallax con el puntero, botones magnéticos y marquee.

Retrato: sin marco ni elementos detrás (rechazado por el dueño: recuadro, nombre gigante y anillo). Va de pie sobre el borde inferior del bloque Nebula.

## 6.1 Imágenes

- Toda imagen de contenido pasa por `SceneImage.astro` (o `Portrait.astro`) y vive en `src/assets/`, nunca en `public/`, para que `astro:assets` la optimice.
- Estilo: fotografía editorial en duotono de la paleta con filtro SVG (`DuotoneFilters.astro`: sombras Abyss, luces Silk; nunca con capas CSS de color encima, porque un modo oscuro forzado las aclara y tapa la foto), sin texto legible, sin logos y sin personas. Nada de fotos de stock genéricas ni capturas de UI falsas.
- Cada imagen lleva `alt` descriptivo en español y proporción fija (`aspect`) para CLS 0.
- Si una imagen no existe, no se muestra nada: prohibidos los recuadros vacíos o de relleno.

## 7. Copy (español de México, tono profesional y directo)

- CERO rayas largas (em-dash `—`) y cero en-dash (`–`). Solo guion `-`.
- Nunca inventar métricas, puestos, tecnologías ni logros. Las cifras reales están en `context.md` §3. Cualquier ejemplo ficticio se etiqueta como "ejemplo ilustrativo".
- Sin verbos de relleno (potenciar, revolucionar, elevar, sin fisuras).
- Titulares de sección ≤ 8 palabras. Subtexto del hero ≤ 20 palabras.
- Sin eyebrows (etiqueta chica en mayúsculas sobre un título).
- Una etiqueta por intención de CTA: contacto = "Escríbeme" / "Get in touch", proyectos = "Ver proyectos" / "View projects", descarga = "Descargar CV" / "Download CV".

## 8. Accesibilidad (no negociable)

- Contraste AA mínimo en ambos temas, incluyendo botones, chips y placeholders.
- Skip link, landmarks (`header`, `main`, `footer`), un solo `h1`, jerarquía de headings sin saltos.
- Iconos decorativos con `aria-hidden`; botones solo-icono con `aria-label`.
- Foco visible: `outline` de 2px en `--accent` con offset. Nunca `outline: none` sin reemplazo.
- Objetivos táctiles ≥ 44px.
- Contenido de islas legible sin JS (SSR de Astro).

## 9. Rendimiento

- Objetivos: LCP < 2.5s, INP < 200ms, CLS < 0.1, Lighthouse ≥ 95 en las 4 categorías.
- Imágenes con `astro:assets` (`<Image>`), dimensiones explícitas.
- Islas con `client:visible` salvo el hero. No hidratar nada que no sea interactivo.
- Fuentes self-hosted con `font-display: swap`.

## 10. Checklist antes de dar algo por terminado

1. `npm run build` pasa sin errores (`astro check` incluido).
2. Revisar la página en claro y oscuro, desktop (1440) y móvil (375).
3. `grep -rn "—\|–" src/` devuelve vacío.
4. Confirmar que no hay eyebrows y que ninguna sección repite familia de layout.
5. Probar con `prefers-reduced-motion: reduce`.
6. Actualizar `context.md` si cambió contenido, secciones o decisiones.
