---
name: slop
description: Revisa el look contra las prohibiciones de nachi-style. Em dash, borde izquierdo en cards, degradés violeta, vidrio mal usado, emojis en headings, slogans vacíos, testimonios inventados.
---

Leé `nachi-style` si todavía no lo leíste en esta sesión. Después
corrés estos greps en el repo, fuera de `node_modules`, `.git` y
`.next`. Reportá archivo y línea. No arregles sin que Nacho lo pida.

El vidrio es parte de la base solo en capas flotantes. Es slop si
está en una card de contenido, en el fondo, en todas las cards o en
más de dos capas a la vez. `glass-panel`, `glass-nav`,
`glass-chrome` y `glass-chip` en capas flotantes están bien.

```bash
rg -n -e $'\u2014' -e $'\u2013' -g '!node_modules/**' -g '!.git/**' -g '!.next/**'

rg -n 'border-l(-[0-9]|-[a-z]+)?|border-inline-start|box-?[sS]hadow:[^;\n]*inset|shadow-\[inset|(::before|before:)' -g '*.tsx' -g '*.css' -g '!node_modules/**'

rg -n 'bg-clip-text|from-(purple|violet|indigo|fuchsia|sky|blue|cyan)-|to-(purple|violet|indigo|fuchsia|sky|blue|cyan)-' -g '*.tsx' -g '*.css' -g '!node_modules/**'

rg -n 'backdrop-blur|glass-nav|glass-chrome|feDisplacementMap' -g '*.tsx' -g '*.css' -g '!node_modules/**'

rg -n 'opacity-0|autoAlpha:\s*0' -g '*.tsx' -g '!node_modules/**'

rg -ni '\b(Unlock|Elevate|Seamless|Effortless|Supercharge|Get Started)\b|no es solo|not just' -g '*.tsx' -g '*.md' -g '!node_modules/**'

rg -ni '✨|\bSparkles\b|Oops|Something went wrong|Algo salió mal' -g '*.tsx' -g '*.jsx' -g '*.ts' -g '!node_modules/**'

rg -n '●' -g '!node_modules/**' -g '!.git/**' -g '!.next/**'
```

Además, a ojo en headings (`h1`, `h2`, `h3`, títulos de página):

- Emojis.
- Badges "New" o "Popular" que el producto no tiene.
- Testimonios, estrellas o cifras sin una fuente en el repo.
- La plantilla hero + logos + tres cards con ícono + testimonios +
  precios + FAQ, repetida sin decisión.
- Ventana falsa de Mac (los tres puntitos de tráfico).
- "Unlock", "Elevate", "Seamless", "Effortless".

Además, a ojo en la UI de producto:

- Modales anidados, o un modal que la tarea no necesitaba.
- Copy de relleno, subtítulos de más o cards de stats decorativas.
- Badges de estado en cada fila, incluido un "OK" verde.
- Filas de lista que no se pueden clickear enteras.
- Skeletons que no copian el layout final, o pantallas sin
  `loading`, `empty`, `error` o `disabled`.
- Pantallas o tabs con títulos, divisores, botones o anchos distintos, o más de un botón primario.
- Bordes anidados (cajas dentro de cajas) o fade-in lento al cargar.
- Puntos de color (`●`) adelante de títulos, encabezados o etiquetas
  de estado, sin excepciones (ni "en vivo" ni "Escuchando").
- Números que no van a la derecha con `tabular-nums`, o errores sin causa y acción.

Salida, corta:

**Slop:** cada hallazgo, con archivo y por qué cae en la lista.

**Acento:** cada app tiene un solo acento, `--accent`. Si ves más
de un color de acento en la misma app, es hallazgo.

**Vidrio ok:** piezas flotantes que sí cumplen la receta, en una
línea. Si no hay, no inventes la sección.

**No toqué:** dejá claro que no editaste nada.
