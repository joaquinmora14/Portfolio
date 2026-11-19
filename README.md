# Joaquín Mora — Portfolio

Plantilla de portfolio digital con lenguaje de arquitectura. HTML, CSS y JS sin dependencias: abrí `index.html` en el navegador o publicalo en GitHub Pages, Netlify o Vercel.

## Concepto

- **Portada:** la palabra PORTFOLIO dibujada como una planta. Cada letra es un ambiente con rótulo y m², puertas con arco de apertura, escalera, norte y un rótulo de lámina con la escala. Los muros se dibujan al cargar la página.
- **Relato:** los tres proyectos se presentan como las fases de una obra:
  1. **Cimientos** (primer año): descubrir qué diseño te gusta.
  2. **Estructura** (segundo año): el código como lo que sostiene la forma.
  3. **Envolvente** (último año): tecnología pensada para ser habitada.
- **Paleta del moodboard:** amarillo `#E8DD82`, cobalto `#2563E0`, ocre `#D9A23B`, rosa `#E2CACB` sobre gris papel `#ECEBE7`.
- **Tipografías:** Archivo (sans de ancho variable) + Brygada 1918 (serif editorial).

## Secciones

| # | Sección | Qué contiene |
|---|---|---|
| 00 | Portada | Planta con la palabra PORTFOLIO, tu nombre, tu teléfono, años |
| 01 | Índice | Como el índice de un portfolio impreso |
| 02 | Sobre mí | Foto, nota sobre el portfolio, biografía (inspirado en el layout de Eren Kavcı) |
| 03 | Manifiesto | Una frase grande entre los años 2023 y 2026 (inspirado en la referencia "auren") |
| 04 | Proyectos | 3 portadas a pantalla completa + estudio de caso por proyecto: ficha técnica, imagen principal, tres textos y galería |
| 05 | Proceso | 7 tiras verticales en B/N que se expanden y toman color |
| 06 | Currículum | Formación, experiencia, habilidades, herramientas, idiomas, descargas, con dibujo de línea |
| 07 | Contacto | Mail grande, teléfono y redes |

## Cómo editar

Buscá `EDITAR` en `index.html`; ahí van tus datos.

**Imágenes** (en `assets/img/`): las fotos de arquitectura escandinava minimalista son de [Unsplash](https://unsplash.com/license) (uso libre, sin atribución obligatoria). Para usar tus propias fotos, reemplazá el archivo con el mismo nombre. El retrato (`retrato.svg`) es un placeholder para tu foto.

| Archivo | Uso | Tamaño sugerido |
|---|---|---|
| `retrato.svg` | Foto en Sobre mí | 900×1200 |
| `pN-hero.jpg` | Portada e imagen principal del proyecto N | 2400×1400 |
| `pN-a.jpg`, `pN-b.jpg` | Galería del proyecto N | 1600×1200 / 1200×1500 |
| `proceso-1…7.jpg` | Tiras de proceso | 600×1600 |

Usá JPG o WebP comprimidos (menos de 400 KB cada uno) para que la página cargue rápido.

## Qué debe tener un portfolio profesional (investigación)

- **Curar, no acumular.** Pocos proyectos fuertes, empezando por el mejor. Mostrar todo diluye el impacto.
- **Cada proyecto con contexto.** Para cada uno: imagen principal, ficha técnica y tres textos cortos (desafío, idea, resultado o aprendizaje). La plantilla ya los trae.
- **Mostrar el proceso.** Bocetos, maquetas y descartes muestran cómo pensás.
- **Sobre mí con postura.** Tu filosofía de diseño, no solo tus datos.
- **CV y contacto claros.** Teléfono, mail y un PDF descargable.
- **Rendimiento.** Imágenes optimizadas, carga diferida (`loading="lazy"`) y diseño responsive.
- **Mantenerlo actualizado.**

Fuentes: [Format: guía de portfolio de arquitectura](https://format.com/magazine/architecture-portfolio-guide) · [Portfoliobox: cómo estructurar un portfolio de arquitectura](https://www.portfoliobox.com/magazine/how-to-structure-a-modern-architecture-portfolio-for-top) · [Pixpa: cómo hacer un portfolio de arquitectura](https://pixpa.com/blog/how-to-make-an-architecture-portfolio) · [uxfolio: plantillas de portfolio de arquitectura](https://blog.uxfol.io/architecture-portfolio-template/)

## Skills de diseño incluidas (`.claude/skills/`)

- `frontend-design` (Anthropic): dirección visual distintiva, sin aspecto genérico.
- `impeccable` (pbakaus, Apache 2.0): críticas, auditorías, pulido y animación de frontend.
- `theme-factory` (Anthropic): temas de color y tipografía.
- `webapp-testing` (Anthropic): pruebas y capturas con Playwright.

## Créditos de imágenes (Unsplash)

| Archivo | Foto |
|---|---|
| `p1-hero.jpg` | [photo-1542718610-a1d656d1884c](https://images.unsplash.com/photo-1542718610-a1d656d1884c) |
| `p1-a.jpg` | [photo-1518780664697-55e3ad937233](https://images.unsplash.com/photo-1518780664697-55e3ad937233) |
| `p1-b.jpg` | [photo-1595521624992-48a59aef95e3](https://images.unsplash.com/photo-1595521624992-48a59aef95e3) |
| `p2-hero.jpg` | [photo-1600585154340-be6161a56a0c](https://images.unsplash.com/photo-1600585154340-be6161a56a0c) |
| `p2-a.jpg` | [photo-1600585152220-90363fe7e115](https://images.unsplash.com/photo-1600585152220-90363fe7e115) |
| `p2-b.jpg` | [photo-1600585154526-990dced4db0d](https://images.unsplash.com/photo-1600585154526-990dced4db0d) |
| `p3-hero.jpg` | [photo-1618221195710-dd6b41faaea6](https://images.unsplash.com/photo-1618221195710-dd6b41faaea6) |
| `p3-a.jpg` | [photo-1524758631624-e2822e304c36](https://images.unsplash.com/photo-1524758631624-e2822e304c36) |
| `p3-b.jpg` | [photo-1586023492125-27b2c045efd7](https://images.unsplash.com/photo-1586023492125-27b2c045efd7) |
| `proceso-1.jpg` | [photo-1502005229762-cf1b2da7c5d6](https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6) |
| `proceso-2.jpg` | [photo-1487958449943-2429e8be8625](https://images.unsplash.com/photo-1487958449943-2429e8be8625) |
| `proceso-3.jpg` | [photo-1600573472550-8090b5e0745e](https://images.unsplash.com/photo-1600573472550-8090b5e0745e) |
| `proceso-4.jpg` | [photo-1486718448742-163732cd1544](https://images.unsplash.com/photo-1486718448742-163732cd1544) |
| `proceso-5.jpg` | [photo-1600566753190-17f0baa2a6c3](https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3) |
| `proceso-6.jpg` | [photo-1511818966892-d7d671e672a2](https://images.unsplash.com/photo-1511818966892-d7d671e672a2) |
| `proceso-7.jpg` | [photo-1630699144867-37acec97df5a](https://images.unsplash.com/photo-1630699144867-37acec97df5a) |
