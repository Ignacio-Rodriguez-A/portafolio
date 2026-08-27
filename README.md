# Portafolio — Ignacio Rodríguez

Portafolio personal en React 18 + Vite, con un caso de diseño detallado
del sitio corporativo de GCV.

**En vivo:** pendiente de despliegue

---

## Desarrollo

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # genera dist/
npm run preview   # sirve dist/ localmente
```

## Estructura

```
public/
  gcv/                       Capturas del caso, en WebP
  arquitectura-incendios.svg Diagrama de la plataforma de datos
  CV-Ignacio-Rodriguez.pdf   Currículum descargable
src/
  data/content.js            Todo el contenido editable
  components/                Header, Footer y primitivas
  pages/Home.jsx             Página principal
  pages/CaseGCV.jsx          Caso de diseño de GCV
  styles.css                 Sistema de diseño: tokens, tipografía, layout
prerender.mjs                Genera preview/ estático sin JS
```

Para actualizar experiencia, proyectos o formación basta editar
`src/data/content.js`. No hace falta tocar los componentes.

## Despliegue en Vercel

1. Importar el repositorio en Vercel.
2. Framework: **Vite**. Build: `npm run build`. Salida: `dist`.
3. `vercel.json` ya define las reescrituras del SPA y las cabeceras de caché.

En Settings → General → Project Name conviene dejar un nombre corto,
para que la URL quede limpia.

## Sistema de diseño

| | |
|---|---|
| Fondo | `#0A0A0A` |
| Texto | `#FFFFFF` / `#8A8A8A` |
| Acento | `#FF4D8D` |
| Titulares | Sofia Sans Condensed, mayúsculas, 800 |
| Cuerpo | Sofia Sans |
| Metadatos | Spline Sans Mono |
| Bordes | Sin radio |

## Decisiones técnicas

- **BrowserRouter con reescrituras en Vercel.** Permite URLs limpias
  (`/caso/gcv`) en vez de rutas con hash. Si el sitio se moviera a
  GitHub Pages habría que volver a `HashRouter` o añadir el fallback
  de `404.html`.
- **CSS propio con custom properties, sin framework.** El portafolio
  postula a cargos que piden CSS avanzado; escribir el sistema a mano
  —tokens, escala tipográfica con `clamp()`, grid— es parte de lo que
  demuestra.
- **Contenido separado de la presentación.** `content.js` concentra los
  datos para que actualizar el CV no implique tocar JSX.
- **Imágenes en WebP.** Las capturas de GCV pasaron de 1,7 MB a 301 KB.
- **Prerender estático.** `prerender.mjs` genera HTML sin JavaScript,
  útil para revisar el sitio sin levantar un servidor.

## Accesibilidad y SEO

- Enlace de salto al contenido, un solo `h1` por página y jerarquía `h2`/`h3` consistente.
- Todas las imágenes con `alt` y con `width`/`height` declarados, para evitar saltos de layout.
- Contraste verificado sobre fondo negro: los grises de texto cumplen WCAG AA.
- Ruta 404 propia en vez de redirigir silenciosamente al inicio.
- Favicon SVG, `canonical`, Open Graph y `twitter:card` para las previsualizaciones de enlace.
- La hora local calcula el desfase real de `America/Santiago`, que cambia con el horario de verano.

Al desplegar hay que actualizar las URL de `canonical`, `og:url` y `og:image` en `index.html`
con el dominio definitivo.

## Contenido bloqueado

Las capturas del sistema de Teletón Chile no se publican hasta su salida
a producción, por acuerdo con el cliente. La tarjeta del proyecto lo
declara explícitamente.
