import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { createElement as h } from 'react';
import fs from 'node:fs';
import App from './src/App.jsx';

const css = fs.readFileSync('./src/styles.css', 'utf8');
const head = fs.readFileSync('./index.html', 'utf8')
  .match(/<link rel="preconnect"[\s\S]*?rel="stylesheet" \/>/)[0];

function page(route, title) {
  const body = renderToStaticMarkup(h(MemoryRouter, { initialEntries: [route] }, h(App)));
  return `<!doctype html><html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
${head}
<style>${css}</style>
</head><body><div id="root">${body}</div></body></html>`;
}

fs.mkdirSync('./preview', { recursive: true });
fs.writeFileSync('./preview/1-inicio.html', page('/', 'Vista previa — Inicio'));
fs.writeFileSync('./preview/2-caso-gcv.html', page('/caso/gcv', 'Vista previa — Caso GCV'));
fs.writeFileSync('./preview/3-caso-incendios.html', page('/caso/incendios', 'Vista previa — Caso incendios'));
console.log('render OK');
