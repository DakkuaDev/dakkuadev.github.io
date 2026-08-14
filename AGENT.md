# AGENT.md — Website de Daniel Guerra (DakkuaDev)

Guía para agentes de IA (o humanos) que editen este repositorio.
Léelo COMPLETO antes de tocar nada. Ignorar estas reglas rompe el sitio.

## Qué es esto

Portfolio personal de **Daniel Guerra Gallardo** — XR Developer & Product Owner.
Sitio **estático, una sola página (SPA)**, sin build step, servido por GitHub Pages
(https://dakkuadev.github.io). Vanilla HTML + CSS + JS + jQuery/Bootstrap 4 (el template
original "Cabe" se mantiene como base de estilos en `css/style.css`).

**El sitio es BILINGÜE (ES + EN).** Todo texto editable tiene dos versiones. Nunca añadas
texto solo en un idioma.

## Estructura

```
├── index.html          ← LA web completa (SPA). Hero, About, Experience, Projects,
│                          Speaking (carousel), Events, Contact. CSS propio en <style>.
├── 404.html            ← 404 minimalista de la SPA (GitHub Pages lo sirve solo)
├── js/
│   ├── projects.js     ← DATOS de proyectos + renderer + filtros + expand
│   ├── i18n.js         ← Diccionario ES/EN + lógica de cambio de idioma
│   ├── main.js         ← animaciones del template (no tocar salvo necesario)
│   └── plugin.js       ← Bootstrap + Owl inline (no tocar)
├── css/                ← bootstrap, style.css (template), font-awesome, owl
├── fonts/ images/      ← assets; NUNCA borres imágenes referenciadas en projects.js
├── hermes/             ← PDFs del CV (generados desde el vault de Obsidian)
└── deprecated/         ← archivos de la web vieja (archivo). NO enlazar desde index.html
```

## Reglas de oro

1. **Nunca toques `master`.** Trabaja en `hermes-ai` y deja que Daniel haga el merge.
   Push: `GIT_SSH_COMMAND="ssh -o StrictHostKeyChecking=no -i /opt/data/.ssh/id_ed25519_hermes" git push origin hermes-ai`
2. **Todo texto es bilingüe** (ES + EN). Si añades una sección, añade claves en `i18n.js`
   para ambos idiomas.
3. **No borres/renombres imágenes** que proyectos usen. Antes de mover nada a `deprecated/`,
   comprueba con `grep` que no esté referenciada en `index.html`, `js/projects.js` o `css/style.css`.
4. **Verifica SIEMPRE al final:** `node --check js/projects.js js/i18n.js`, y que todos los
   assets referenciados existen (`test -f`). No confíes en "funciona" sin comprobarlo.

## Cómo añadir un proyecto (lo más común)

Edita `js/projects.js` → array `projectsData`. Copia una entrada existente. Campos:

```js
{
  id: "slug-unico",
  category: "professional" | "academic" | "personal",   // define el filtro
  title: { es: "...", en: "..." },
  description: { es: "...", en: "..." },   // texto corto de la tarjeta
  long: { es: "...", en: "..." },          // texto largo al expandir "Leer más"
  year: "2025",
  role: { es: "...", en: "..." },
  image: "images/myPics/mi-captura.jpg",   // guarda la imagen en images/myPics/
  links: { github: null, itchio: null, steam: null, external: "https://..." },
  tags: ["Unity", "C#", ...]               // MÁXIMO 4 (el renderer corta a 4)
}
```

- La imagen debe existir. Si no hay captura usa `images/myPics/logo-2.png` y avisa.
- El renderer ordena por año (desc) y respeta el filtro activo.
- Los filtros (Todos/Profesional/Académico/Personal) usan `category` — no crees categorías
  nuevas sin añadir también el botón en `index.html` (`.projects-filters`) y las claves i18n
  `projects.filter_*`.

## Cómo añadir o cambiar texto

- Texto estático → en `index.html` con atributo `data-i18n="clave"` y el valor por defecto
  (ES) como contenido. La clave ES/EN vive en `js/i18n.js`.
- Si solo cambias una traducción, edita SOLO `js/i18n.js` (ES en `i18n.es`, EN en `i18n.en`).
- Claves nuevas que falten se ignoran (el texto por defecto del HTML queda).

## Features especiales (no romper)

### Filtros de proyectos
- Botones en `#projects-filters`, estado activo con `.filter-btn.active`.
- `setProjectFilter(cat)` en projects.js: cambia `activeFilter` y re-renderiza.
- El idioma y el filtro son independientes; `switchLang` re-renderiza respetando el filtro.

### Expandir tarjeta
- Cada card tiene `.project-more` (botón) + `.project-long[hidden]` (descripción larga).
- El toggle usa event delegation en `document` (sobrevive a re-renders). No añadas
  listeners por card.

### Carousel de Ponencias
- HTML: slides `.slide` + dots `.carousel-dots .dot` (UNO por slide).
- JS al final de `index.html`: `goToSlide/scrollCarousel/startAuto/stopAuto/resetAuto`.
- **Bug evitado:** cualquier navegación manual (flecha/dot/touch) llama a `resetAuto()`
  para que el auto-avance no salte 2 slides a la vez. Mantén esa lógica.
- Si añades un slide: añade también su dot y ajusta el `onclick="goToSlide(N)"`.

### Timeline (Experiencia, Formación, Eventos)
- Línea: `.timeline::before` (left 8px, width 2px → centro en 9px).
- Dots: `.timeline-item::before` (left -28px desktop / -20px móvil, box-sizing border-box).
- El centro del dot coincide con el centro de la línea. NO pongas `padding-left` inline en
  los `.timeline` (rompe la alineación móvil). Usa solo las clases.

### Responsive
- Media queries en el `<style>` de index.html: 768px y 480px.
- Si tocas paddings/márgenes, prueba en móvil (DevTools) antes de commitear.

## Cómo mover archivos viejos a deprecated/

Solo si NO se usan. Verifica con:
`grep -rn "nombre-del-archivo" index.html js/ css/style.css`

Mueve con `git mv` (preserva historial):
`git mv <archivo> deprecated/<archivo>`
`git mv <imagen> deprecated/images/myPics/<imagen>`

## Verificación final (obligatoria antes de commit)

```bash
node --check js/projects.js
node --check js/i18n.js
# assets referenciados existen:
grep -oP '(?<=image: ")[^"]*' js/projects.js | xargs -I{} test -f {} || echo "FALTA imagen"
```

Súbelo a `hermes-ai` y da a Daniel el enlace del PR. El preview local se monta con
`python3 -m http.server` + túnel (serveo NO sirve imágenes — usa cloudflared si es para revisar).

## Contexto de negocio

- Daniel: XR Developer & Product Owner (INVELON, A Coruña). Co-organizador GameDevs Asturias.
- Los proyectos profesionales = trabajo real (INVELON, ITCL, Innovae); académicos = TFG/universidad;
  personales = game jams y herramientas propias.
- El CV en `hermes/` se genera desde el vault de Obsidian (no editar los PDFs a mano).
- Repo renombrado: `DakkuaDev/personal-website` → `DakkuaDev/dakkuadev.github.io`.
