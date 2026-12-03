# Portafolio · Joaquín Pérez

Portafolio personal hecho con React y Vite. Reúne mi presentación, biografía, tecnologías, proyectos, noticias y contacto.

## Funcionalidades

- Presentación personal con fotografía y biografía.
- Tecnologías que uso (Python, Java, React, Kotlin…).
- Proyectos con imagen, descripción, tecnologías y filtro por categoría (Web / Móvil).
- Noticias personales y notas de aprendizaje.
- Enlaces a GitHub y redes sociales.
- Formulario de contacto con validación local (no envía correos).
- Diseño adaptable a escritorio y móvil.

## Instalación y ejecución

```powershell
npm install
npm run dev
```

Abre http://localhost:5173/.

## Compilación

```powershell
npm run build
npm run preview
```

## Pruebas

```powershell
npm run test -- --run       # pruebas unitarias (JSDOM)
npx playwright install chromium
npm run test:browser        # pruebas en Chromium
npm run test:coverage       # cobertura
```

## Personalización

Todo el contenido está en `src/data/perfil.json`: nombre, rol, biografía, foto, frases, habilidades, proyectos, noticias y redes. Usa `"ia": null` para ocultar la sección de IA, o completa ese objeto (`descripcion`, `detalle`, `herramientas`) para mostrarla.

Las imágenes van en `public/images/joaquin/`. En el JSON se escriben como `/images/joaquin/foto.jpg` (sin `public`).

Para que aparezca el botón "Ver proyecto" en una tarjeta, rellena el campo `enlace` del proyecto.

## Estructura

```text
src/
├── components/   (atoms, molecules, organisms, templates — Atomic Design)
├── data/perfil.json
├── pages/PortfolioPage.jsx
├── App.jsx
├── main.jsx
└── styles.css
```

## Publicación en GitHub Pages

El workflow `.github/workflows/deploy-pages.yml` publica el sitio al hacer push a `main`. En el repositorio ve a **Settings → Pages → Build and deployment** y elige **GitHub Actions**. Como Vite usa `base: './'`, funciona con cualquier nombre de repositorio: la dirección será `https://joako-aux.github.io/<nombre-del-repo>/`.

## Referencia visual

Diseño inspirado en [el portafolio de Tamal Sen](https://tamalsen.dev/).
