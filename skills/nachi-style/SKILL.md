---
name: nachi-style
description: Look base de Nacho, sacado de su app Resto. Fondo negro puro, tipo blanco grande y apretado, grises tranquilos, atmosfera de brillo central, vignette y grano, springs, vidrio solo en capas flotantes y un unico acento por app. Tokens, tipo, radios, sombras, componentes shadcn tematizados y prohibiciones. Usala al armar o retocar UI, landings, nav, cards, botones, dialogos, o cuando el resultado "parece hecho por IA". Reemplaza a hallmark.
---

# nachi-style (base Resto)

La base visual de todas las apps es Resto (ojedavecellio/resto,
https://resto-sigma-silk.vercel.app). Escenario negro, una sola cosa
brillante por pantalla. Tipo display grande, peso medio, tracking
negativo, interlineado menor a 1. Grises tranquilos: blanco a baja
opacidad, nunca de color, nunca bold. Atmosfera sin decoracion:
brillo suave al centro, vignette y grano fino. El movimiento es
fisico: springs, numeros que cuentan, entradas con stagger. Vidrio
solo en capas que flotan sobre el contenido. Cada app elige un solo
acento.

Base fija: negro y grises, Geist, movimiento con springs y vidrio en
capas flotantes. El acento no es fijo: lo elige cada app. Otras
referencias visuales: `sladstudio.com` y `rawtunda.com`, con una estética limpia,
rápida y de vidrio al estilo Apple, sin atarse a una sola plantilla.

Esta skill absorbe el checklist que antes estaba en `hallmark`.
No hay un segundo pase de look. Si el proyecto ya escribio otra
paleta en `PROJECT_MEMORY.md`, esa manda.

Los valores de abajo salen del codigo de Resto. Los primitivos estan
en `components/ui/` (shadcn sobre Radix, con estos tokens). No
instales el Vercel UI SDK. No uses MUI, Chakra ni Ant Design.

## Principios

1. Fondo negro, tipo blanco y un solo foco por pantalla (una palabra
   gigante, un numero gigante, un campo de puntos).
2. Display grande y apretado.
3. Secundarios en blanco a baja opacidad.
4. Atmosfera sin ilustraciones ni degrades en botones.
5. Movimiento con springs.
6. Mobile first: sin saltos, sin taps accidentales, areas seguras.
7. Pocas palabras, fuertes. Rioplatense corto.

## Tokens

Solo oscuro. `color-scheme: dark`, `theme-color` `#000000`.
Variables en `styles/nachi.css`.

| Token | Valor | Uso |
| --- | --- | --- |
| `--bg` | `#000000` | Fondo de todo |
| `--surface-panel` (`--bg-elevated`) | `#050505` | Panel, bottom sheet, card solida |
| `--text` (`--fg`) | `#ffffff` | Texto principal, numeros grandes |
| `--text-strong` | `rgba(255,255,255,0.80)` | Frase bajo el numero grande |
| `--text-body` | `rgba(255,255,255,0.70)` | Bajada del panel, texto del hint |
| `--text-muted` (`--muted`) | `rgba(255,255,255,0.55)` | Opcion inactiva, "% restante" |
| `--text-faint` (`--faint`) | `rgba(255,255,255,0.45)` | Prompt, boton de texto secundario |
| `--text-label` | `rgba(255,255,255,0.40)` | Etiqueta chica en mayusculas, linea mono |
| `--text-faintest` | `rgba(255,255,255,0.35)` | Notas, caption mono |
| `--border` | `rgba(255,255,255,0.15)` | Contorno del segmentado |
| `--border-soft` | `rgba(255,255,255,0.10)` | Borde del panel, borde del hint |
| `--fill-subtle` | `rgba(255,255,255,0.045)` | Banda de seleccion |
| `--scrim` | `rgba(0,0,0,0.70)` | Fondo detras del panel |
| `--chip-bg` | `rgba(0,0,0,0.55)` | Hint chip |
| Boton primario | `#ffffff`, hover `#ededed`, texto `#000000` | |
| `--dot-lived` | `#ffffff` | Lo vivido, lo hecho |
| `--dot-left` | `#333333` | Lo que falta |
| `--focus` | `rgba(255,255,255,0.70)` | Foco de teclado, 1 px, separado 3 px |
| `--accent` | `#ffffff` por default | El unico acento de la app. Lo define el proyecto |

En datos: **vivido o hecho = blanco, restante o pendiente =
`#333333`**. Nacho lo pidio asi.

### Atmosfera

Clase `.veil`, fija sobre toda la app, `pointer-events-none`:

```css
background:
  radial-gradient(ellipse at 50% 38%, rgba(255, 255, 255, 0.055), transparent 42%),
  radial-gradient(ellipse at center, transparent 46%, rgba(0, 0, 0, 0.82) 100%);
```

Grano en `.veil::after`: ruido SVG `feTurbulence` (`fractalNoise`,
`baseFrequency 0.85`, `numOctaves 2`), tile 160x160, `opacity: 0.14`,
`mix-blend-mode: overlay`. La pieza es `Atmosphere`.

Opcional detras del titulo de entrada: orbe blanco
`h-56 w-56 rounded-full bg-white/[0.07] blur-3xl`. Blanco, nunca de
color.

## Acento: uno por app

La regla no fija un color de acento. **Cada app elige exactamente un
acento** y lo escribe en `PROJECT_MEMORY.md`. En el codigo es una
sola variable, `--accent`, que el proyecto pisa despues de importar
`styles/nachi.css`:

```css
:root {
  --accent: <el color de esta app>;
}
```

En Tailwind: `text-accent`, `bg-accent`, `border-accent`.

Mientras el proyecto no elija, `--accent` es blanco y la app queda
en negro y grises.

Uso:

- Solo en cosas chicas: un marcador, una etiqueta seleccionada,
  un anillo fino, una serie chica de un grafico.
- Nunca fondos de pantalla, nunca degrades grandes, nunca texto de
  cuerpo.
- El boton primario sigue blanco.
- Nada de rojo (es de Fredy).
- Un solo acento. No sumes un segundo color para estados: usa los
  grises y el blanco.

Ejemplos de acentos posibles, solo como referencia, no como paleta
obligatoria: ambar `#E8A15A`, cian suave `#7FB7C9`, verde salvia
`#9DBF8E`, lavanda apagado `#A79BD1`.

## Tipo

Geist Variable, via `next/font`, en el scope del modulo, aplicada en
`<html>`. Geist Mono Variable solo para lineas chicas de datos
secundarios, nunca para titulos. `-webkit-font-smoothing:
antialiased`, `text-rendering: optimizeLegibility`. Peso medio (500)
en todo lo que tiene presencia. Numeros con `tabular-nums`, formato
`es-AR`.

| Rol | Detalle |
| --- | --- |
| Wordmark / hero | `clamp(3.15rem, 14vw, 5.25rem)`, interlineado 0.86, tracking -0.07em, medio |
| Frase fuerte | `clamp(1.65rem, 7.2vw, 3.25rem)`, interlineado 0.95, tracking -0.045em, medio |
| Numero grande | `clamp(2.7rem, 12vw, 4.5rem)`, interlineado 1, tracking -0.05em, medio, tabular |
| Numero secundario | 1.35rem, medio, tracking tight; unidad 15px normal, blanco 55% |
| Frase de unidad | 17px, blanco 80% |
| Bajada del panel | 15px, interlineado snug, tracking -0.02em, blanco 70% |
| Prompt | 14px, blanco 45% |
| Boton | 15px, medio |
| Boton de texto | 13px, blanco 45% |
| Segmento | 13px, medio |
| Etiqueta en mayusculas | 13px, medio, tracking 0.16em, blanco 40% |
| Nota | 12px, blanco 35% |
| Linea mono | mono 13px, blanco 40%; caption mono 12px, blanco 35% |

En pantallas bajas (`max-height: 520px`) el hero baja a 2.15rem y la
frase fuerte a 1.35rem.

## Radios, espaciado y sombras

- Botones e inputs: `8px` (`rounded-lg`). No son pastillas.
- Panel, dialog y cards: `16px` (`rounded-2xl`).
- Segmentado, su thumb y el hint chip: `9999px`.
- No el mismo radio en todo.

Espaciado en base 4. Padding lateral `24px` (`px-6`), `20px` en
pantallas bajas. Columna de entrada `max-w-[26rem]`, `md:max-w-[34rem]`.
Panel `p-5`, `sm:p-6`, `max-w-[440px]`, gutter `px-4 pt-4`, `sm:p-8`.
Boton primario `h-12` (48px, 40px en pantallas muy bajas), segmento
`h-11` (44px). Areas seguras: `pt-[max(0.75rem,env(safe-area-inset-top))]`,
`pb-[max(1.25rem,calc(env(safe-area-inset-bottom)+0.85rem))]`, con
`viewport-fit=cover`.

Sombra: solo el panel, `0 30px 90px rgba(0,0,0,0.72)`. Nada mas
proyecta sombra.

Foco de teclado: `outline: 1px solid rgba(255,255,255,0.70)`,
`outline-offset: 3px`.

## Vidrio

El vidrio es parte de la base, **solo en capas flotantes sobre el
contenido**: nav, panel, bottom sheet, dialog, menu, popover, hint
chip, header sticky o barra inferior. Nunca en cards de contenido,
nunca en el fondo, nunca en todas las cards.

| Superficie | Clase | Tratamiento |
| --- | --- | --- |
| Panel, bottom sheet, dialog | `.glass-panel` | `rgba(12,12,12,0.62)`, `blur(24px) saturate(140%)`, borde `rgba(255,255,255,0.12)`, brillo arriba `inset 0 1px 0 rgba(255,255,255,0.08)`, sombra del panel |
| Nav flotante, header sticky, barra | `.glass-nav`, `.glass-chrome` | `rgba(0,0,0,0.55)`, `blur(18px) saturate(130%)`, borde `rgba(255,255,255,0.08)` a `0.10`, brillo fino arriba |
| Hint chip, pastillas flotantes | `.glass-chip` | `rgba(0,0,0,0.45)`, `blur(14px)`, borde `rgba(255,255,255,0.10)` |

Reglas:

- Maximo dos capas de vidrio visibles a la vez.
- El blur va siempre con borde fino y brillo arriba. Sin eso parece
  transparencia comun.
- Siempre `-webkit-backdrop-filter` junto con `backdrop-filter`.
- Sin soporte de `backdrop-filter`: fallback opaco, `#050505` en el
  panel y `rgba(0,0,0,0.85)` en el resto. Ya esta en el CSS.
- El texto sobre vidrio mantiene las opacidades de la tabla.
- No animes `backdrop-filter`.
- Cards de contenido: solidas, `#050505` con borde blanco 10%.

Receta y animacion: `glass-patterns`.

## Componentes

Se copia el patron. Cada proyecto pone su logo, sus links y su
contenido.

| Pieza | Donde | Nota |
| --- | --- | --- |
| `Button` | `components/ui/button.tsx` | Blanco solido, texto negro, radio 8px, alto 48px, 15px medio, sin iconos ni flechas. Hover `#ededed`, toque escala 0.985. `ghost`: texto 13px blanco 45%, sin borde |
| `Card` | `components/ui/card.tsx` | Solida `#050505`, borde blanco 10%, radio 16px, sin sombra, sin raya a la izquierda |
| `Input` | `components/ui/input.tsx` | Radio 8px, borde blanco 15%, fondo blanco 4.5% |
| `Dialog` | `components/ui/dialog.tsx` | Como el panel de Resto: scrim negro 70%, panel de vidrio `.glass-panel`, radio 16px. Bottom sheet en mobile, centrado desde `sm` |
| `GlassNav` | `components/glass-nav.tsx` | Pastilla de vidrio `.glass-nav`, porque flota |
| `SiteFooter` | `components/site-footer.tsx` | Transparente sobre negro, borde superior blanco 10%. Con `glass` solo si flota |
| `MailtoLink` | `components/mailto-link.tsx` | Blanco 70%, blanco en hover. Sin brillo |
| `ThemeToggle` | `components/theme-toggle.tsx` | Resto es solo oscuro. Usalo solo si el proyecto definio un tema claro en la memoria |
| `Atmosphere` | `components/atmosphere.tsx` | Brillo central, vignette y grano de Resto |
| `SmoothScroll` | `components/smooth-scroll.tsx` | Lenis, 1.1. Se apaga con reduced motion |
| `Reveal` | `components/reveal.tsx` | `useGSAP`, curva de Resto. El hero no arranca en opacity 0 |
| `useReducedMotion` | `hooks/use-reduced-motion.ts` | |
| `siteMetadata` | `lib/site-metadata.ts` | `metadataBase` + OG |
| `OgImage` | `lib/og.tsx` | 1200x630, blanco sobre negro, sin degrade |

Otros patrones de Resto, si hacen falta: segmentado (track
`rounded-full border border-white/15 p-1`, thumb blanco que se
desliza, activo negro, inactivo blanco 55%), hint chip
(`glass-chip rounded-full px-3 py-1.5 text-[12px]`), numero grande que cuenta.

`components.json` esta en la raiz para el CLI de shadcn. Los
componentes nuevos de shadcn se copian y se tematizan con estos
tokens. No se dejan con el zinc de fabrica.

## Movimiento

Curva firma: `cubic-bezier(0.16, 1, 0.3, 1)`. Springs de Resto
(valores para Motion):

| Spring | Valor |
| --- | --- |
| `springSlow` (cambio de pantalla, panel) | stiffness 160, damping 28, mass 1.15 |
| `springSnappy` (botones, thumb) | stiffness 460, damping 36, mass 0.75 |
| `springSoft` (hint, cambio de unidad) | stiffness 280, damping 30, mass 0.9 |
| `springCount` (numeros) | visualDuration 1.25, bounce 0.08 |

| Momento | Movimiento |
| --- | --- |
| Entrada con stagger | items desde `y 18`, stagger 0.08 |
| Panel | overlay 0.38 s con la curva firma; sheet `y 28` con `springSlow` |
| Botones | toque escala 0.985 |
| Cambio de color de segmento | 0.18 s |

GSAP se escribe con `useGSAP` de `@gsap/react`. No uses
`useLayoutEffect` + `gsap.context`. Motion (`motion`) para botones,
transiciones y gestos.

El hero se ve en el primer frame. Nada de `opacity: 0` en el
candidato a LCP. `Reveal` con `priority` solo mueve unos pixeles.

Reduced motion: tiempos casi a cero, sin desplazamientos ni blur,
solo fundidos de opacidad. Sin Lenis.

No el mismo fade hacia arriba en cada bloque. No rebotes elasticos.

## Mobile

- En pantallas tactiles, que la altura no salte cuando aparece o se
  esconde la barra del browser.
- Foco en overlays con `focus({ preventScroll: true })`.
- Un overlay recien abierto no recibe el mismo tap que lo abrio.
- Overlays cerrados: `inert`. Nada oculto recibe taps.
- Abrir un overlay no mueve el contenido de atras.
- Botones: `-webkit-tap-highlight-color: transparent`,
  `touch-action: manipulation`.
- Pantallas bajas: media queries de alto (740px, 520px, 420px) para
  achicar espacios y tipo.

## Copy

Rioplatense, voseo. Lineas cortas y declarativas. Botones con verbos
o imperativos cortos, solo texto, sin flechas. Numeros en formato
es-AR. Sin em dash.

## Prohibido

- Em dash y en dash en copy visible.
- `border-l` de color en una card comun. Borde o raya vertical en el
  canto izquierdo de una card.
- Degrades violeta, indigo o celeste. `bg-clip-text` arcoiris.
  Halos de color. Neon sobre negro. Manchas violeta o azul.
- Elegir Inter, Geist o Space Grotesk sin decision. Geist si, como
  default de esta skill. Inter solo si esta en la memoria.
- Hero plantilla: badge, titulo centrado enorme, "Get Started", orbe
  de color.
- Tres cards iguales con icono. La secuencia hero, logos, tres
  cards, testimonios, precios, FAQ, como plantilla fija.
- Un solo radio grande para cards, inputs, botones e imagenes.
- Vidrio en el contenido, en el fondo o en todas las cards. Blur en
  todo.
- Mas de un acento en la misma app.
- Flechas o iconos adentro de botones (salvo el ícono de link externo si sale del sitio).
- Ventana falsa de Mac, metricas inventadas (`10.000+ clientes felices`,
  `99,9% uptime`), badges "New" o
  "Popular" falsos, slogans vacios, "no es solo X, es Y".
- Emojis en headings. Buzzwords de IA ("Unlock", "Elevate", "Seamless",
  "Effortless", "Supercharge") o jerga técnica o interna: usá palabras
  simples (`Archivos`, `Copias de seguridad`, `Subir archivos`).
  Testimonios inventados.
- Look Vercel: grillas, papel cuadriculado o fondos blueprint, texto con degrade,
  bordes hairline grises por todos lados.
- Look Fredy: acento rojo, tipografias de matriz de puntos, mascota
  de puntos, botones pastilla altos.
- Las franjas violeta y celeste del logo de slad.
- Modales anidados, o un modal si la tarea no necesita interrumpir.
  Resolvelo inline (por ejemplo con un desplegable) o en la misma vista.
- Copy de UI poético o de relleno.
- Emojis como íconos de UI, ni sparkles (✨). Usá íconos de línea.
  Fotos falsas ilustradas o con degradé donde va una foto real.
- Toasts para cambios que ya se ven (un switch). Errores genéricos
  ("Oops! Something went wrong"): decí la causa real y la acción.
- Fade-in lento al cargar la página: el contenido inicial se pinta
  ya. Los reveals de GSAP al hacer scroll siguen valiendo.
- Cero puntos de color (`●`) adelante de títulos, encabezados o
  etiquetas de estado, sin excepciones (ni siquiera para estados
  "en vivo" o "Escuchando").
- Caracteres decorativos (`§ 1`, `01 / 02`). Kickers de marketing
  genéricos ("Features", "Why us"). La etiqueta en mayúsculas de
  Resto no cuenta.
- Cards con degradé.

## UI de producto

- Borrá subtítulos de más, ayuda bajo campos obvios, banners de
  bienvenida de relleno y cards de stats decorativas.
- El botón nombra la acción exacta (`Enviar invitación`,
  `Archivar`), nunca `Submit`, `OK` o `Confirm`. Acción y
  objeto, en 2 a 4 palabras.
- Color y badges de estado solo para excepciones que piden atención.
  Nunca tags de color al azar ni un "OK" verde en cada fila.
- Pocos tamaños de tipo, con jerarquía de 3 niveles. El mismo
  control para ajustes idénticos. Scrollbars finas.
- `Outer radius = Inner radius + Padding`. `Label gap < Group gap`.
  Padding de botón: `Horizontal = 2 x Vertical`.
- Cero layout shift: imágenes con `width`/`height` o
  `aspect-ratio`, o sacalas si no suman.
- La fila entera de una lista es clickeable, con hover sutil, no un
  `Ver` chico a la derecha.
- Una sola app: mismos títulos, divisores, botones y ancho entre
  pantallas y tabs, con alineación vertical exacta.
- Un solo botón primario por vista (el resto `outline` o `ghost`).
  Sin cajas dentro de cajas: alineación y divisores finos.
- Un solo formato de fechas y números. Columnas numéricas o de
  precio a la derecha, con `tabular-nums`.
- Patrones de apps reales: barra sticky abajo con el total y la
  acción principal, en el checkout mobile.
- El skeleton copia la forma del layout final.
- Cubrí los 4 estados: `loading`, `empty`, `error`, `disabled`.
- El hero se lee en 3 segundos.

Para cazarlos en el repo: `/slop`.
