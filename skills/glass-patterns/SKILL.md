---
name: glass-patterns
description: Vidrio de nachi-style (base Resto), solo en capas flotantes sobre el contenido: nav, panel, bottom sheet, dialog, menu, hint chip, barras sticky. Receta CSS con fallback opaco y animacion con useGSAP. No es liquid glass ni feDisplacementMap.
---

# Vidrio

El look y las reglas estan en `nachi-style`. El vidrio es parte de
la base, solo en capas flotantes sobre el contenido. No cuando
decora una card, un articulo o el fondo de la pagina.

No uses `feDisplacementMap`, mapas de displacement, ni el demo de
"liquid glass".

## Donde

Si: nav flotante, panel, bottom sheet, dialog, menu, popover, hint
chip, header sticky o barra inferior, barra de contacto o de compra
que flota.

No: cards de contenido, dashboards, secciones enteras, el fondo de
la pagina, tres capas apiladas, borde violeta, neon.

La card va solida: `#050505`, borde blanco 10%, radio 16px.

## Receta

Clases en `styles/nachi.css`:

| Clase | Uso |
| --- | --- |
| `glass-panel` | Panel, bottom sheet, dialog. `rgba(12,12,12,0.62)`, blur 24px, saturate 140%, borde blanco 12%, brillo arriba, sombra del panel |
| `glass-nav` | Nav flotante o header sticky. `rgba(0,0,0,0.55)`, blur 18px, saturate 130%, borde blanco 8% |
| `glass-chrome` | Barras flotantes. Igual que la nav, borde blanco 10% |
| `glass-chip` | Hint chip y pastillas flotantes. `rgba(0,0,0,0.45)`, blur 14px, borde blanco 10% |

- Maximo dos capas de vidrio visibles a la vez.
- El blur va siempre con borde fino y brillo arriba.
- Siempre `-webkit-backdrop-filter` junto con `backdrop-filter`.
  Sin el prefijo, Safari no desenfoca.
- Fallback sin soporte: `#050505` en el panel, `rgba(0,0,0,0.85)`
  en el resto. Ya esta en el CSS.
- `.silver-rim` quedo de v2 por compatibilidad: hoy es solo un borde
  fino.

No animes `backdrop-filter`.

## Animacion

`useGSAP` de `@gsap/react`. No `useLayoutEffect` ni `gsap.context`.
Curva de Resto: `expo.out` en GSAP, cerca de
`cubic-bezier(0.16, 1, 0.3, 1)`.

La pieza nace visible. No arranques en `opacity: 0`. Un desplazamiento
corto esta bien. Si es el hero o el LCP, ni siquiera lo bajes de
opacidad en el CSS.

```tsx
"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function FloatingBar({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !ref.current) return;
      gsap.fromTo(
        ref.current,
        { y: 12 },
        { y: 0, duration: 0.38, ease: "expo.out" },
      );
    },
    { scope: ref, dependencies: [reduced] },
  );

  return (
    <div ref={ref} className="glass-chrome pill">
      {children}
    </div>
  );
}
```

Con `prefers-reduced-motion`, no hay movimiento. `SmoothScroll` ya
no monta Lenis en ese caso.
