// Portfolio Joaquín Mora: genera el diseño completo en Figma.
// Crea variables de color, estilos de texto, componentes (con variantes y
// propiedades de texto) y la página de escritorio armada con instancias.

const BASE = 'https://joaquin-mora-portfolio.vercel.app/assets/img/';
const W = 1440, G = 48, CW = W - G * 2;

const COLORS = {
  paper: '#ECEBE7', paper2: '#E2E0DA', ink: '#161616', mute: '#6B6A66',
  yellow: '#E8DD82', blue: '#2563E0', ochre: '#D9A23B', blush: '#E2CACB',
};

// ---------- Contenido ----------
const ROOMS = [
  { l: 'P', label: 'Estar 24 m²', c: 'Yellow' },
  { l: 'O', label: 'Cocina 12 m²', c: 'Paper' },
  { l: 'R', label: 'Taller 30 m²', c: 'Blue' },
  { l: 'T', label: 'Paso 6 m²', c: 'Paper' },
  { l: 'F', label: 'Patio 18 m²', c: 'Blush' },
  { l: 'O', label: 'Dormitorio 14 m²', c: 'Paper' },
  { l: 'L', label: 'Biblioteca 16 m²', c: 'Ochre' },
  { l: 'I', label: 'Baño 5 m²', c: 'Paper' },
  { l: 'O', label: 'Estudio 20 m²', c: 'Yellow' },
];
const DOORS = [[0, 'BR'], [1, 'BL'], [3, 'TL'], [4, 'TR'], [5, 'BL'], [7, 'TR'], [8, 'TR']];

const INDEX = [
  ['01', 'Sobre mí', 'Quién soy y cómo miro el espacio'],
  ['02', 'NutriPlan', 'Cimientos, 3º año (2024)'],
  ['03', 'Toad Path', 'Estructura, 4º año (2025)'],
  ['04', 'C.R.O.P.', 'Dirección de obra, 5º año (2026)'],
  ['05', 'Referencias', 'La arquitectura que me inspira'],
  ['06', 'Currículum', 'Formación, herramientas e idiomas'],
];

const ABOUT = [
  'Lo que más me apasiona es el diseño interior: cómo la luz, los materiales y la disposición de un ambiente cambian la forma en que se vive. Mucho de eso lo aprendí caminando Recoleta con mi abuela, que me lleva a ver sus edificios y me cuenta la historia de cada uno. Es mi barrio favorito para mirar arquitectura.',
  'Estudio en la Escuela ORT, en la especialización TIC, y me gradúo en 2026. Mis proyectos vienen de la tecnología: una app, un videojuego y una plataforma. En los tres terminé haciendo lo mismo: diseñar cómo se recorre y cómo se siente un espacio, aunque fuera digital.',
  'Me atrae el estilo nórdico: colores claros, mucha madera y nada que sobre. En 2027 empiezo Arquitectura en la Universidad Torcuato Di Tella, donde ya estoy inscripto.',
];

const PROJECTS = [
  {
    color: 'Yellow', phase: 'Cimientos, 2024', title: 'NutriPlan', sub: 'Mi primer contacto con el diseño',
    label: 'Fase 01 de 03 — Cimientos',
    lede: 'Una app que genera dietas a medida. Fue mi primer contacto real con el diseño: conocí Figma y Photoshop, y descubrí que diseñar no se me hacía una carga. Lo disfrutaba.',
    sheet: [['Año', '2024, 3º año'], ['Programa', 'App generadora de dietas'], ['Herramientas', 'Figma, Photoshop'], ['Equipo', '3 personas'], ['Rol', 'Diseño de la interfaz']],
    body: [
      ['El terreno', 'Lo hicimos en un equipo de tres, en el colegio. Como en una obra, antes de levantar nada había que conocer el terreno: aprender las herramientas, entender qué necesitaba quien iba a usar la app y ordenar la información.'],
      ['El plano y la obra', 'Lo más difícil fue entender que puedo tener mil bocetos, pero si no se pueden llevar a la app o al código, no sirven. En arquitectura pasa lo mismo: un plano que no se puede construir es solo un dibujo.'],
      ['Lo que aprendí', 'Que el diseño no se me hacía una carga. Disfrutaba de terminar cada pantalla, y ahí entendí que ese era el lugar donde quería estar.'],
    ],
  },
  {
    color: 'Blue', phase: 'Estructura, 2025', title: 'Toad Path', sub: 'Diseñar lugares para recorrer en primera persona',
    label: 'Fase 02 de 03 — Estructura',
    lede: 'Un videojuego en primera persona sobre un samurái. Me enfoqué en los escenarios y descubrí cómo funciona el diseño fuera de una página web: acá había que diseñar lugares.',
    sheet: [['Año', '2025, 4º año'], ['Programa', 'Videojuego en primera persona'], ['Herramientas', 'Blender'], ['Foco', 'Escenarios y mapas'], ['Estética', 'Low poly']],
    body: [
      ['Diseñar un lugar', 'En primera persona, el jugador no mira una pantalla: camina un espacio. Pensé cada mapa como se piensa un edificio: por dónde se entra, qué se ve primero, dónde se abre el espacio y dónde se cierra.'],
      ['Menos caras, más forma', 'Me obsesioné con el low poly: pocas caras, formas simples, nada que sobre. Es lo mismo que me atrae del minimalismo nórdico: reducir la forma a lo esencial y dejar que la luz y el material hagan el resto.'],
      ['Lo que aprendí', 'Cuánto más me gustaba diseñar que programar. El código hacía que el juego funcionara, pero lo que me entusiasmaba era decidir cómo se iba a sentir caminar por ese mundo.'],
    ],
  },
  {
    color: 'Ochre', phase: 'Dirección de obra, 2026', title: 'C.R.O.P.', sub: 'Coordinar un proyecto como se dirige una obra',
    label: 'Fase 03 de 03 — Dirección de obra',
    lede: 'Riesgo agroclimático, a la vista. Una plataforma que les muestra a las entidades que le prestan al agro el riesgo climático de su cartera, antes de prestar un peso. Acá mi rol fue otro: coordinar al equipo, como lo hace un director de obra.',
    sheet: [['Año', '2026, 5º año'], ['Programa', 'Plataforma para el agro'], ['Rol', 'Project manager'], ['Producto', 'Dashboard y app móvil'], ['Equipo', '4 integrantes']],
    body: [
      ['El problema', 'Las entidades que financian al agro muchas veces deciden sin la información que necesitan. C.R.O.P. la reúne en un solo lugar: un dashboard para analizar y una app para consultar desde el celular.'],
      ['La dirección de obra', 'Fui el project manager del equipo. Un arquitecto no pone cada ladrillo: define el programa, coordina a los gremios y ordena los tiempos para que todo responda a una misma idea. Ese fue mi trabajo: definir qué necesitaba el producto, repartir las tareas y sostener el cronograma.'],
      ['Diseñar sin dibujar', 'No dibujé las pantallas, pero cuidé que el diseño respondiera al problema y que el dashboard y la app contaran lo mismo. Aprendí que organizar a un equipo también es diseñar. Presentamos C.R.O.P. en varias exposiciones, entre ellas el Community Meetup del Parque de Innovación de Buenos Aires, y hoy estamos trabajando para convertirlo en una startup real.'],
    ],
    photo: { file: 'crop-meetup.jpg', w: 900, h: 495, caption: 'Presentación de C.R.O.P. en el Community Meetup, Parque de Innovación de Buenos Aires, 29 de octubre.' },
  },
];

const STRIPS = ['Recorrido', 'Geometría', 'Transparencia', 'Textura', 'Madera', 'Altura', 'Luz'];

const CV_ROWS = [
  [
    { title: 'Formación', rows: [['Escuela ORT, especialización TIC', 'Egreso 2026'], ['Arquitectura, Universidad Torcuato Di Tella', 'Inscripto, 2027']] },
    { title: 'Proyectos', rows: [['NutriPlan', '2024'], ['Toad Path', '2025'], ['C.R.O.P.', '2026']] },
  ],
  [
    { title: 'Habilidades', tags: ['Diseño de interfaces', 'Wireframes y prototipos', 'Diseño de escenarios 3D', 'Modelado low poly', 'Gestión de proyectos', 'Trabajo en equipo'] },
    { title: 'Herramientas', tags: ['Figma', 'Blender', 'Photoshop', 'HTML y CSS', 'JavaScript', 'Python'] },
  ],
  [
    { title: 'Idiomas', rows: [['Español', 'Nativo'], ['Inglés', 'C2, Cambridge']] },
    { title: 'Contacto', rows: [['joacomora13@gmail.com', ''], ['LinkedIn', '']] },
  ],
];

const SKETCH = 'M 40 380 L 60 250 L 140 250 L 150 380 M 60 250 L 52 150 Q 50 130 70 130 L 120 130 Q 138 130 136 150 L 140 250 M 70 300 L 145 300 M 190 270 L 370 270 M 210 270 L 200 390 M 350 270 L 362 390 M 280 270 L 280 120 M 280 120 Q 250 120 240 80 L 320 80 Q 310 120 280 120 M 230 270 Q 232 240 250 240 L 262 240 Q 272 240 272 270';

// ---------- Utilidades ----------
const V = {};
const TS = {};
let F = {};

function rgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255 };
}
function paint(key, opacity) {
  const p = { type: 'SOLID', color: rgb(COLORS[key]) };
  if (opacity != null) p.opacity = opacity;
  return V[key] ? figma.variables.setBoundVariableForPaint(p, 'color', V[key]) : p;
}

async function T(chars, style, color, opts) {
  opts = opts || {};
  const t = figma.createText();
  t.fontName = TS[style].fontName;
  t.characters = chars;
  await t.setTextStyleIdAsync(TS[style].id);
  t.fills = [paint(color || 'ink')];
  t.name = opts.name || chars.slice(0, 32);
  if (opts.align) t.textAlignHorizontal = opts.align;
  if (opts.width) { t.resize(opts.width, t.height); t.textAutoResize = 'HEIGHT'; }
  return t;
}

function frame(name, dir, o) {
  o = o || {};
  const f = figma.createFrame();
  f.name = name;
  f.fills = o.fill ? [paint(o.fill)] : [];
  f.clipsContent = !!o.clip;
  if (dir) {
    f.layoutMode = dir;
    f.itemSpacing = o.gap || 0;
    const p = o.pad || [0, 0, 0, 0];
    f.paddingTop = p[0]; f.paddingRight = p[1]; f.paddingBottom = p[2]; f.paddingLeft = p[3];
    f.primaryAxisAlignItems = o.main || 'MIN';
    f.counterAxisAlignItems = o.cross || 'MIN';
  }
  f.resize(o.w || 100, o.h || 100);
  if (dir) {
    f.layoutSizingHorizontal = o.w ? 'FIXED' : 'HUG';
    f.layoutSizingVertical = o.h ? 'FIXED' : 'HUG';
  }
  return f;
}
function add(parent, child, sizing) {
  parent.appendChild(child);
  if (sizing && sizing.includes('fill-x')) child.layoutSizingHorizontal = 'FILL';
  if (sizing && sizing.includes('fill-y')) child.layoutSizingVertical = 'FILL';
  return child;
}
function strokeSides(node, color, t, r, b, l, opacity) {
  node.strokes = [paint(color, opacity)];
  node.strokeAlign = 'INSIDE';
  node.strokeTopWeight = t; node.strokeRightWeight = r; node.strokeBottomWeight = b; node.strokeLeftWeight = l;
}
function textProp(owner, name, textNode) {
  const key = owner.addComponentProperty(name, 'TEXT', textNode.characters);
  textNode.componentPropertyReferences = { characters: key };
}
function setP(inst, obj) {
  const props = inst.componentProperties;
  const out = {};
  for (const n of Object.keys(obj)) {
    const k = Object.keys(props).find((x) => x.split('#')[0] === n);
    if (k) out[k] = obj[n];
  }
  inst.setProperties(out);
  return inst;
}
async function image(file, gray) {
  try {
    const im = await figma.createImageAsync(BASE + file);
    const p = { type: 'IMAGE', imageHash: im.hash, scaleMode: 'FILL' };
    if (gray) p.filters = { saturation: -1, contrast: 0.05 };
    return p;
  } catch (e) {
    return paint('paper2');
  }
}
function vector(name, data, color, weight, opacity) {
  const v = figma.createVector();
  v.name = name;
  v.vectorPaths = [{ windingRule: 'NONE', data: data }];
  v.fills = [];
  v.strokes = [paint(color, opacity)];
  v.strokeWeight = weight;
  v.strokeCap = 'ROUND';
  v.strokeJoin = 'ROUND';
  return v;
}

// ---------- Fundaciones ----------
async function foundations() {
  const fonts = await figma.listAvailableFontsAsync();
  const has = (fam, st) => fonts.some((f) => f.fontName.family === fam && f.fontName.style === st);
  const pick = (fam, styles, fb) => {
    for (const s of styles) if (has(fam, s)) return { family: fam, style: s };
    return fb;
  };
  const inter = (s) => ({ family: 'Inter', style: s });
  F = {
    sansR: pick('Archivo', ['Regular'], inter('Regular')),
    sansM: pick('Archivo', ['Medium'], inter('Medium')),
    sansSB: pick('Archivo', ['SemiBold'], inter('Semi Bold')),
    sansB: pick('Archivo', ['Bold'], inter('Bold')),
    sansXB: pick('Archivo', ['ExtraBold'], inter('Extra Bold')),
    condB: pick('Archivo', ['Condensed Bold', 'SemiCondensed Bold', 'Bold'], inter('Bold')),
    condXB: pick('Archivo', ['Condensed ExtraBold', 'SemiCondensed ExtraBold', 'ExtraBold'], inter('Extra Bold')),
    condSB: pick('Archivo', ['SemiCondensed SemiBold', 'SemiBold'], inter('Semi Bold')),
    serifR: pick('Brygada 1918', ['Regular'], inter('Regular')),
    serifI: pick('Brygada 1918', ['Italic'], inter('Italic')),
  };
  for (const k of Object.keys(F)) await figma.loadFontAsync(F[k]);

  const col = figma.variables.createVariableCollection('Portfolio');
  const mode = col.modes[0].modeId;
  col.renameMode(mode, 'Claro');
  for (const k of Object.keys(COLORS)) {
    const v = figma.variables.createVariable('color/' + k, col, 'COLOR');
    v.setValueForMode(mode, rgb(COLORS[k]));
    V[k] = v;
  }

  const styles = [
    ['Display/Portada', F.condXB, 156, 78, -2],
    ['Display/Proyecto', F.condB, 144, 90, -4.5],
    ['Display/Sección', F.condB, 136, 85, -5],
    ['Display/Mail', F.sansSB, 108, 100, -4.5],
    ['Título/Manifiesto', F.sansM, 54, 108, -2.5],
    ['Título/Índice', F.condSB, 44, 100, -2],
    ['Título/H2', F.sansSB, 44, 110, -2],
    ['Título/Bajada', F.sansM, 24, 130, 0],
    ['Serif/Nombre XL', F.serifR, 84, 95, -1.5],
    ['Serif/Nombre', F.serifR, 44, 110, 0],
    ['Serif/Lede', F.serifR, 24, 150, 0],
    ['Serif/Cuerpo', F.serifR, 17, 160, 0],
    ['Serif/Itálica', F.serifI, 17, 150, 0],
    ['Serif/Itálica L', F.serifI, 24, 150, 0],
    ['Sans/Cuerpo', F.sansR, 17, 150, 0],
    ['Sans/Chico', F.sansR, 14, 145, 0],
    ['Sans/Chico fuerte', F.sansSB, 14, 145, 0],
    ['Sans/Chico medio', F.sansM, 14, 145, 0],
    ['Sans/Epígrafe', F.sansR, 12, 140, 0],
    ['Sans/Rótulo', F.sansR, 10, 120, 2],
    ['Sans/Marca', F.sansXB, 15, 120, -1],
  ];
  for (const s of styles) {
    const st = figma.createTextStyle();
    st.name = s[0];
    st.fontName = s[1];
    st.fontSize = s[2];
    st.lineHeight = { unit: 'PERCENT', value: s[3] };
    st.letterSpacing = { unit: 'PERCENT', value: s[4] };
    TS[s[0]] = st;
  }
}

// ---------- Componentes ----------
const C = {};

async function components(page) {
  let x = 0, y = 0;
  const place = (node, gapY) => { page.appendChild(node); node.x = x; node.y = y; y += node.height + (gapY || 80); };

  // Nav
  {
    const c = figma.createComponent();
    c.name = 'Nav';
    c.layoutMode = 'HORIZONTAL'; c.primaryAxisAlignItems = 'SPACE_BETWEEN'; c.counterAxisAlignItems = 'CENTER';
    c.paddingTop = c.paddingBottom = 18; c.paddingLeft = c.paddingRight = G;
    c.fills = [];
    c.resize(W, 60); c.layoutSizingHorizontal = 'FIXED'; c.layoutSizingVertical = 'HUG';
    c.appendChild(await T('J—M', 'Sans/Marca', 'ink', { name: 'Marca' }));
    const links = frame('Links', 'HORIZONTAL', { gap: 36 });
    for (const l of ['Proyectos', 'Sobre mí', 'Currículum']) links.appendChild(await T(l, 'Sans/Chico', 'ink'));
    c.appendChild(links);
    c.appendChild(await T('Contacto', 'Sans/Chico', 'ink'));
    place(c); C.nav = c;
  }

  // Ambiente (variantes de color)
  {
    const variants = [];
    for (const col of ['Paper', 'Yellow', 'Blue', 'Blush', 'Ochre']) {
      const key = col.toLowerCase();
      const fg = col === 'Blue' ? 'paper' : 'ink';
      const c = figma.createComponent();
      c.name = 'Color=' + col;
      c.layoutMode = 'VERTICAL'; c.primaryAxisAlignItems = 'CENTER'; c.counterAxisAlignItems = 'CENTER';
      c.resize(436, 164); c.layoutSizingHorizontal = 'FIXED'; c.layoutSizingVertical = 'FIXED';
      c.fills = [paint(key)];
      c.strokes = [paint('ink')]; c.strokeWeight = 1.5; c.strokeAlign = 'INSIDE';
      c.clipsContent = true;
      const letter = await T('P', 'Display/Portada', fg, { name: 'Letra' });
      c.appendChild(letter);
      const label = await T('Estar 24 m²', 'Sans/Rótulo', fg, { name: 'Rótulo' });
      label.opacity = 0.75;
      c.appendChild(label);
      label.layoutPositioning = 'ABSOLUTE'; label.x = 10; label.y = 8;
      variants.push(c);
    }
    variants.forEach((v) => page.appendChild(v));
    const set = figma.combineAsVariants(variants, page);
    set.name = 'Ambiente';
    set.layoutMode = 'HORIZONTAL'; set.itemSpacing = 24; set.paddingTop = set.paddingBottom = set.paddingLeft = set.paddingRight = 24;
    set.layoutSizingHorizontal = 'HUG'; set.layoutSizingVertical = 'HUG';
    const kL = set.addComponentProperty('Letra', 'TEXT', 'P');
    const kR = set.addComponentProperty('Rótulo', 'TEXT', 'Estar 24 m²');
    for (const v of set.children) {
      v.findOne((n) => n.name === 'Letra').componentPropertyReferences = { characters: kL };
      v.findOne((n) => n.name === 'Rótulo').componentPropertyReferences = { characters: kR };
    }
    set.x = x; set.y = y; y += set.height + 80;
    C.room = set;
  }

  // Puerta (variantes de orientación)
  {
    const S = 76, k = S * 0.5523;
    const paths = {
      BR: [`M ${S} ${S} L ${S} 0`, `M ${S} 0 C ${S - k} 0 0 ${S - k} 0 ${S}`],
      BL: [`M 0 ${S} L 0 0`, `M 0 0 C ${k} 0 ${S} ${S - k} ${S} ${S}`],
      TR: [`M ${S} 0 L ${S} ${S}`, `M ${S} ${S} C ${S - k} ${S} 0 ${k} 0 0`],
      TL: [`M 0 0 L 0 ${S}`, `M 0 ${S} C ${k} ${S} ${S} ${k} ${S} 0`],
    };
    const variants = [];
    for (const o of Object.keys(paths)) {
      const c = figma.createComponent();
      c.name = 'Orientación=' + o;
      c.resize(S, S); c.fills = []; c.clipsContent = false;
      const leaf = vector('Hoja', paths[o][0], 'ink', 2);
      const arc = vector('Arco', paths[o][1], 'ink', 1);
      arc.dashPattern = [4, 4];
      c.appendChild(arc); c.appendChild(leaf);
      leaf.x = o.includes('R') ? S : 0; leaf.y = 0;
      arc.x = 0; arc.y = 0;
      variants.push(c);
    }
    variants.forEach((v) => page.appendChild(v));
    const set = figma.combineAsVariants(variants, page);
    set.name = 'Puerta';
    set.layoutMode = 'HORIZONTAL'; set.itemSpacing = 24; set.paddingTop = set.paddingBottom = set.paddingLeft = set.paddingRight = 24;
    set.layoutSizingHorizontal = 'HUG'; set.layoutSizingVertical = 'HUG';
    set.x = x; set.y = y; y += set.height + 80;
    C.door = set;
  }

  // Rótulo de lámina (cartouche)
  {
    const c = figma.createComponent();
    c.name = 'Rótulo de lámina';
    c.layoutMode = 'HORIZONTAL'; c.itemSpacing = 20; c.counterAxisAlignItems = 'MAX';
    c.paddingTop = c.paddingBottom = 12; c.paddingLeft = c.paddingRight = 16;
    c.fills = []; c.strokes = [paint('ink')]; c.strokeWeight = 1.5; c.strokeAlign = 'INSIDE';
    c.layoutSizingHorizontal = 'HUG'; c.layoutSizingVertical = 'HUG';
    const dl = frame('Datos', 'VERTICAL', { gap: 4 });
    for (const [a, b] of [['Lámina', '00 / Portada'], ['Escala', '1:100'], ['Tel.', '+54 11 2306-0495']]) {
      const row = frame(a, 'HORIZONTAL', { gap: 8 });
      const dt = await T(a, 'Sans/Epígrafe', 'mute'); row.appendChild(dt); dt.resize(54, dt.height); dt.textAutoResize = 'HEIGHT';
      const dd = await T(b, 'Sans/Epígrafe', 'ink'); row.appendChild(dd);
      textProp(c, a, dd);
      dl.appendChild(row);
    }
    c.appendChild(dl);
    const north = frame('Norte', null, { w: 34, h: 44 });
    const circle = figma.createEllipse(); circle.resize(30, 30); circle.x = 2; circle.y = 12;
    circle.fills = []; circle.strokes = [paint('ink')]; circle.strokeWeight = 1.2;
    const arrow = figma.createVector();
    arrow.vectorPaths = [{ windingRule: 'NONZERO', data: 'M 17 13 L 23 35 L 17 30 L 11 35 Z' }];
    arrow.fills = [paint('ink')];
    const n = await T('N', 'Sans/Rótulo', 'ink'); n.x = 13; n.y = 0;
    north.appendChild(circle); north.appendChild(arrow); north.appendChild(n);
    c.appendChild(north);
    place(c); C.sheet = c;
  }

  // Fila de índice
  {
    const c = figma.createComponent();
    c.name = 'Fila de índice';
    c.layoutMode = 'HORIZONTAL'; c.itemSpacing = 16; c.counterAxisAlignItems = 'BASELINE';
    c.paddingTop = c.paddingBottom = 22;
    c.fills = [];
    c.resize(915, 80); c.layoutSizingHorizontal = 'FIXED'; c.layoutSizingVertical = 'HUG';
    strokeSides(c, 'ink', 0, 0, 1, 0);
    const n = await T('01', 'Sans/Chico', 'mute', { name: 'Número' }); c.appendChild(n); n.resize(32, n.height); n.textAutoResize = 'HEIGHT';
    const nm = await T('Sobre mí', 'Título/Índice', 'ink', { name: 'Nombre' }); add(c, nm, 'fill-x');
    const d = await T('Quién soy y cómo miro el espacio', 'Serif/Itálica', 'mute', { name: 'Descripción', align: 'RIGHT' }); c.appendChild(d);
    textProp(c, 'Número', n); textProp(c, 'Nombre', nm); textProp(c, 'Descripción', d);
    place(c); C.indexRow = c;
  }

  // Portada de proyecto (variantes de color)
  {
    const variants = [];
    for (const col of ['Yellow', 'Blue', 'Ochre']) {
      const fg = col === 'Blue' ? 'paper' : 'ink';
      const c = figma.createComponent();
      c.name = 'Color=' + col;
      c.layoutMode = 'VERTICAL'; c.primaryAxisAlignItems = 'CENTER'; c.counterAxisAlignItems = 'CENTER'; c.itemSpacing = 12;
      c.paddingLeft = c.paddingRight = G;
      c.resize(W, 504); c.layoutSizingHorizontal = 'FIXED'; c.layoutSizingVertical = 'FIXED';
      c.fills = [paint(col.toLowerCase())];
      const frameLine = figma.createRectangle();
      frameLine.name = 'Marco de lámina';
      frameLine.fills = []; frameLine.strokes = [paint(fg, 0.5)]; frameLine.strokeWeight = 1.5; frameLine.strokeAlign = 'INSIDE';
      c.appendChild(frameLine);
      frameLine.layoutPositioning = 'ABSOLUTE';
      frameLine.x = 24; frameLine.y = 24; frameLine.resize(W - 48, 504 - 48);
      frameLine.constraints = { horizontal: 'STRETCH', vertical: 'STRETCH' };
      c.appendChild(await T('Cimientos, 2024', 'Sans/Chico', fg, { name: 'Fase', align: 'CENTER' }));
      c.appendChild(await T('NutriPlan', 'Display/Proyecto', fg, { name: 'Título', align: 'CENTER' }));
      c.appendChild(await T('Mi primer contacto con el diseño', 'Sans/Chico', fg, { name: 'Bajada', align: 'CENTER' }));
      variants.push(c);
    }
    variants.forEach((v) => page.appendChild(v));
    const set = figma.combineAsVariants(variants, page);
    set.name = 'Portada de proyecto';
    set.layoutMode = 'VERTICAL'; set.itemSpacing = 24; set.paddingTop = set.paddingBottom = set.paddingLeft = set.paddingRight = 24;
    set.layoutSizingHorizontal = 'HUG'; set.layoutSizingVertical = 'HUG';
    for (const [name, def] of [['Fase', 'Cimientos, 2024'], ['Título', 'NutriPlan'], ['Bajada', 'Mi primer contacto con el diseño']]) {
      const key = set.addComponentProperty(name, 'TEXT', def);
      for (const v of set.children) v.findOne((n) => n.name === name).componentPropertyReferences = { characters: key };
    }
    set.x = x; set.y = y; y += set.height + 80;
    C.pcover = set;
  }

  // Etiqueta de fase (variantes de color)
  {
    const variants = [];
    for (const col of ['Yellow', 'Blue', 'Ochre']) {
      const c = figma.createComponent();
      c.name = 'Color=' + col;
      c.layoutMode = 'HORIZONTAL'; c.itemSpacing = 10; c.counterAxisAlignItems = 'CENTER';
      c.fills = []; c.layoutSizingHorizontal = 'HUG'; c.layoutSizingVertical = 'HUG';
      const sq = figma.createRectangle(); sq.name = 'Color'; sq.resize(14, 14);
      sq.fills = [paint(col.toLowerCase())]; sq.strokes = [paint('ink')]; sq.strokeWeight = 1; sq.strokeAlign = 'INSIDE';
      c.appendChild(sq);
      c.appendChild(await T('Fase 01 de 03 — Cimientos', 'Sans/Chico', 'ink', { name: 'Texto' }));
      variants.push(c);
    }
    variants.forEach((v) => page.appendChild(v));
    const set = figma.combineAsVariants(variants, page);
    set.name = 'Etiqueta de fase';
    set.layoutMode = 'HORIZONTAL'; set.itemSpacing = 24; set.paddingTop = set.paddingBottom = set.paddingLeft = set.paddingRight = 24;
    set.layoutSizingHorizontal = 'HUG'; set.layoutSizingVertical = 'HUG';
    const key = set.addComponentProperty('Texto', 'TEXT', 'Fase 01 de 03 — Cimientos');
    for (const v of set.children) v.findOne((n) => n.name === 'Texto').componentPropertyReferences = { characters: key };
    set.x = x; set.y = y; y += set.height + 80;
    C.phase = set;
  }

  // Celda de ficha técnica
  {
    const c = figma.createComponent();
    c.name = 'Celda de ficha';
    c.layoutMode = 'VERTICAL'; c.itemSpacing = 4;
    c.paddingTop = c.paddingBottom = 14; c.paddingLeft = 16; c.paddingRight = 16;
    c.fills = []; c.resize(268, 60); c.layoutSizingHorizontal = 'FIXED'; c.layoutSizingVertical = 'HUG';
    strokeSides(c, 'ink', 0, 0, 0, 1);
    const a = await T('Año', 'Sans/Epígrafe', 'mute', { name: 'Dato' }); add(c, a, 'fill-x');
    const b = await T('2024, 3º año', 'Sans/Chico medio', 'ink', { name: 'Valor' }); add(c, b, 'fill-x');
    textProp(c, 'Dato', a); textProp(c, 'Valor', b);
    place(c); C.cell = c;
  }

  // Bloque de texto
  {
    const c = figma.createComponent();
    c.name = 'Bloque de texto';
    c.layoutMode = 'VERTICAL'; c.itemSpacing = 10;
    c.fills = []; c.resize(416, 100); c.layoutSizingHorizontal = 'FIXED'; c.layoutSizingVertical = 'HUG';
    const h = await T('El terreno', 'Sans/Chico fuerte', 'ink', { name: 'Título' }); add(c, h, 'fill-x');
    const p = await T('Texto del bloque.', 'Serif/Cuerpo', 'ink', { name: 'Texto' }); add(c, p, 'fill-x');
      textProp(c, 'Título', h); textProp(c, 'Texto', p);
    place(c); C.block = c;
  }

  // Etiqueta (tag)
  {
    const c = figma.createComponent();
    c.name = 'Etiqueta';
    c.layoutMode = 'HORIZONTAL';
    c.paddingTop = c.paddingBottom = 3; c.paddingLeft = c.paddingRight = 10;
    c.cornerRadius = 999; c.fills = []; c.strokes = [paint('ink')]; c.strokeWeight = 1; c.strokeAlign = 'INSIDE';
    c.layoutSizingHorizontal = 'HUG'; c.layoutSizingVertical = 'HUG';
    const t = await T('Figma', 'Sans/Chico', 'ink', { name: 'Texto' }); c.appendChild(t);
    textProp(c, 'Texto', t);
    place(c); C.tag = c;
  }

  // Fila de currículum
  {
    const c = figma.createComponent();
    c.name = 'Fila de currículum';
    c.layoutMode = 'HORIZONTAL'; c.primaryAxisAlignItems = 'SPACE_BETWEEN'; c.itemSpacing = 16;
    c.paddingTop = c.paddingBottom = 3;
    c.fills = []; c.resize(300, 26); c.layoutSizingHorizontal = 'FIXED'; c.layoutSizingVertical = 'HUG';
    const a = await T('Español', 'Sans/Chico medio', 'ink', { name: 'Ítem' }); c.appendChild(a); a.layoutSizingHorizontal = 'FILL';
    const b = await T('Nativo', 'Sans/Chico', 'mute', { name: 'Detalle', align: 'RIGHT' }); c.appendChild(b);
    textProp(c, 'Ítem', a); textProp(c, 'Detalle', b);
    place(c); C.cvRow = c;
  }

  // Tira de referencia
  {
    const c = figma.createComponent();
    c.name = 'Tira de referencia';
    c.resize(184, 608); c.fills = []; c.clipsContent = true;
    const img = figma.createRectangle(); img.name = 'Imagen'; img.resize(184, 608); img.fills = [paint('paper2')];
    img.constraints = { horizontal: 'STRETCH', vertical: 'STRETCH' };
    c.appendChild(img);
    const tag = frame('Rótulo', 'HORIZONTAL', { pad: [2, 6, 2, 6], fill: 'paper' });
    const t = await T('Recorrido', 'Sans/Epígrafe', 'ink', { name: 'Texto' }); tag.appendChild(t);
    c.appendChild(tag); tag.x = 8; tag.y = 608 - 8 - tag.height;
    tag.constraints = { horizontal: 'MIN', vertical: 'MAX' };
    textProp(c, 'Texto', t);
    place(c); C.strip = c;
  }

  // Encabezado de sección del CV
  {
    const c = figma.createComponent();
    c.name = 'Encabezado de currículum';
    c.layoutMode = 'VERTICAL'; c.paddingBottom = 8;
    c.fills = []; c.resize(300, 30); c.layoutSizingHorizontal = 'FIXED'; c.layoutSizingVertical = 'HUG';
    strokeSides(c, 'ink', 0, 0, 1, 0);
    const t = await T('Formación', 'Sans/Chico fuerte', 'ink', { name: 'Texto' }); c.appendChild(t);
    textProp(c, 'Texto', t);
    place(c); C.cvHead = c;
  }
}

// ---------- Página de escritorio ----------
function inst(comp, props, variant) {
  const base = comp.type === 'COMPONENT_SET' ? comp.defaultVariant : comp;
  const i = base.createInstance();
  if (variant) setP(i, variant);
  if (props) setP(i, props);
  return i;
}

async function desktop(page) {
  const D = frame('Escritorio — 1440', 'VERTICAL', { w: W, fill: 'paper' });
  page.appendChild(D);
  D.clipsContent = true;

  // 1. Portada
  const cover = frame('01 Portada', 'VERTICAL', { gap: 24, pad: [64, G, G, G], fill: 'paper' });
  add(D, cover, 'fill-x');
  const meta = frame('Meta', 'HORIZONTAL', { main: 'SPACE_BETWEEN' });
  add(cover, meta, 'fill-x');
  meta.appendChild(await T('Portfolio de arquitectura y diseño', 'Sans/Chico', 'mute'));
  meta.appendChild(await T('2024 — 2026', 'Sans/Chico', 'mute'));

  const plan = frame('Planta PORTFOLIO', null, { w: CW, h: 504, fill: 'paper' });
  plan.strokes = [paint('ink')]; plan.strokeWeight = 7; plan.strokeAlign = 'INSIDE';
  cover.appendChild(plan);
  const ix = 7, iy = 7, iw = CW - 14, ih = 504 - 14;
  const cols = [1.1, 0.95, 1.3].map((v) => (v / 3.35) * iw);
  const rows = [1, 0.9, 1.1].map((v) => (v / 3) * ih);
  const rects = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    const rx = ix + cols.slice(0, c).reduce((a, b) => a + b, 0);
    const ry = iy + rows.slice(0, r).reduce((a, b) => a + b, 0);
    const data = ROOMS[r * 3 + c];
    const i = inst(C.room, { 'Letra': data.l, 'Rótulo': data.label }, { Color: data.c });
    i.name = 'Ambiente ' + data.l;
    plan.appendChild(i);
    i.x = rx; i.y = ry; i.resize(cols[c], rows[r]);
    rects.push({ x: rx, y: ry, w: cols[c], h: rows[r] });
  }
  for (const [idx, o] of DOORS) {
    const r = rects[idx];
    const d = inst(C.door, null, { 'Orientación': o });
    plan.appendChild(d);
    const S = d.width;
    d.x = o[1] === 'R' ? r.x + r.w * 0.88 - S : r.x + r.w * 0.12;
    d.y = o[0] === 'B' ? r.y + r.h - S : r.y;
  }
  let stairData = '';
  for (let k = 1; k <= 9; k++) stairData += `M 0 ${k * 11} L 67 ${k * 11} `;
  const stair = vector('Escalera', stairData.trim(), 'paper', 1, 0.8);
  plan.appendChild(stair); stair.x = CW - 0.075 * CW; stair.y = 30;

  const foot = frame('Pie', 'HORIZONTAL', { main: 'SPACE_BETWEEN', cross: 'MAX' });
  add(cover, foot, 'fill-x');
  foot.appendChild(await T('Joaquín\nMora', 'Serif/Nombre XL', 'ink', { name: 'Nombre' }));
  foot.appendChild(inst(C.sheet));

  // 2. Índice
  const index = frame('02 Índice', 'HORIZONTAL', { gap: G, pad: [160, G, 160, G] });
  add(D, index, 'fill-x');
  const it = await T('Índice', 'Título/Bajada', 'ink', { width: 381 }); index.appendChild(it);
  const list = frame('Lista', 'VERTICAL');
  add(index, list, 'fill-x');
  strokeSides(list, 'ink', 1.5, 0, 0, 0);
  for (const [n, name, d] of INDEX) add(list, inst(C.indexRow, { 'Número': n, 'Nombre': name, 'Descripción': d }), 'fill-x');

  // 3. Sobre mí
  const about = frame('03 Sobre mí', 'VERTICAL', { gap: 32, pad: [160, G, 160, G] });
  add(D, about, 'fill-x');
  const contact = frame('Contacto', 'VERTICAL', { w: 420, pad: [0, 0, 14, 0] });
  strokeSides(contact, 'blue', 0, 0, 2, 0);
  about.appendChild(contact);
  add(contact, await T('Tel. +54 11 2306-0495', 'Sans/Chico', 'ink'), 'fill-x');
  add(contact, await T('Mail joacomora13@gmail.com', 'Sans/Chico', 'ink'), 'fill-x');
  const head = frame('Encabezado', 'VERTICAL', { gap: 4 });
  about.appendChild(head);
  head.appendChild(await T('Joaquín Mora', 'Serif/Nombre', 'ink'));
  head.appendChild(await T('Estudiante de 5º año en ORT, aspirante a arquitecto', 'Sans/Cuerpo', 'mute'));
  const aboutRow = frame('Foto y texto', 'HORIZONTAL', { gap: 88, cross: 'MAX' });
  add(about, aboutRow, 'fill-x');
  const photo = frame('Retrato', null, { w: 573, h: 764 });
  photo.clipsContent = false;
  aboutRow.appendChild(photo);
  const pimg = figma.createRectangle(); pimg.name = 'Foto'; pimg.resize(573, 764);
  pimg.fills = [await image('retrato.jpg', true)];
  pimg.strokes = [paint('blue')]; pimg.strokeWeight = 2; pimg.strokeAlign = 'INSIDE';
  photo.appendChild(pimg);
  const note = frame('Nota', 'VERTICAL', { w: 332, pad: [14, 16, 14, 16], fill: 'paper' });
  note.strokes = [paint('blue')]; note.strokeWeight = 2; note.strokeAlign = 'INSIDE';
  add(note, await T('Este portfolio reúne mis proyectos de 2024 a 2026. Ninguno es un edificio, pero los ordené como se ordena una obra: cimientos, estructura y dirección.', 'Sans/Chico', 'ink'), 'fill-x');
  photo.appendChild(note);
  note.x = 573 - 332 + 57; note.y = 764 - 61 - note.height;
  const atext = frame('Texto', 'VERTICAL', { gap: 26 });
  add(aboutRow, atext, 'fill-x');
  for (const p of ABOUT) add(atext, await T(p, 'Serif/Lede', 'ink'), 'fill-x');
  atext.appendChild(await T('Empecemos.', 'Serif/Itálica L', 'blue'));

  // 4. Manifiesto
  const st = frame('04 Manifiesto', 'HORIZONTAL', { main: 'SPACE_BETWEEN', cross: 'CENTER', pad: [200, G, 200, G] });
  add(D, st, 'fill-x');
  st.appendChild(await T('2024', 'Sans/Epígrafe', 'mute'));
  st.appendChild(await T('Diseño lugares, en una pantalla o en el espacio, pensando en cómo se recorren y cómo se habitan.', 'Título/Manifiesto', 'ink', { width: 760, align: 'CENTER' }));
  st.appendChild(await T('2026', 'Sans/Epígrafe', 'mute'));

  // 5. Portadas de proyecto
  for (const p of PROJECTS) {
    const c = inst(C.pcover, { 'Fase': p.phase, 'Título': p.title, 'Bajada': p.sub }, { Color: p.color });
    c.name = 'Portada ' + p.title;
    add(D, c, 'fill-x');
  }

  // 6. Proyectos
  for (let n = 0; n < PROJECTS.length; n++) {
    const p = PROJECTS[n];
    const cs = frame('0' + (5 + n) + ' ' + p.title, 'VERTICAL', { pad: [160, G, 160, G] });
    strokeSides(cs, 'ink', 1.5, 0, 0, 0);
    add(D, cs, 'fill-x');
    const hd = frame('Encabezado', 'VERTICAL', { gap: 20 });
    add(cs, hd, 'fill-x');
    hd.appendChild(inst(C.phase, { 'Texto': p.label }, { Color: p.color }));
    const tr = frame('Título y bajada', 'HORIZONTAL', { gap: G, cross: 'MAX' });
    add(hd, tr, 'fill-x');
    add(tr, await T(p.title, 'Display/Sección', 'ink'), 'fill-x');
    add(tr, await T(p.lede, 'Serif/Lede', 'ink'), 'fill-x');

    const sw = frame('Ficha técnica', 'HORIZONTAL', { pad: [72, 0, 0, 0] });
    add(cs, sw, 'fill-x');
    const sheet = frame('Celdas', 'HORIZONTAL');
    strokeSides(sheet, 'ink', 1, 0, 1, 0);
    add(sw, sheet, 'fill-x');
    p.sheet.forEach(([a, b], k) => {
      const cell = inst(C.cell, { 'Dato': a, 'Valor': b });
      add(sheet, cell, 'fill-x');
      if (k === 0) { cell.strokeLeftWeight = 0; cell.paddingLeft = 0; }
    });

    const body = frame('Textos', 'HORIZONTAL', { gap: G, pad: [96, 0, 0, 0] });
    add(cs, body, 'fill-x');
    for (const [h, t] of p.body) add(body, inst(C.block, { 'Título': h, 'Texto': t }), 'fill-x');

    if (p.photo) {
      const fw = frame('Foto', 'VERTICAL', { gap: 10, pad: [96, 0, 0, 0] });
      add(cs, fw, 'fill-x');
      const r = figma.createRectangle(); r.name = 'Foto del evento';
      r.resize(CW, Math.round(CW * p.photo.h / p.photo.w));
      r.fills = [await image(p.photo.file, false)];
      fw.appendChild(r);
      fw.appendChild(await T(p.photo.caption, 'Sans/Epígrafe', 'mute'));
    }
  }

  // 7. Referencias
  const refs = frame('08 Referencias', 'VERTICAL', { gap: 40, pad: [160, G, 160, G] });
  add(D, refs, 'fill-x');
  const rh = frame('Encabezado', 'HORIZONTAL', { gap: G, cross: 'MAX' });
  add(refs, rh, 'fill-x');
  rh.appendChild(await T('Referencias', 'Display/Sección', 'ink'));
  rh.appendChild(await T('La arquitectura que me inspira: luz natural, madera y líneas simples. Los espacios que quiero aprender a diseñar.', 'Serif/Lede', 'ink', { width: 600 }));
  const strips = frame('Tiras', 'HORIZONTAL', { gap: 6, pad: [6, 6, 6, 6], h: 620 });
  strips.strokes = [paint('ink')]; strips.strokeWeight = 1.5; strips.strokeAlign = 'INSIDE';
  add(refs, strips, 'fill-x');
  for (let k = 0; k < STRIPS.length; k++) {
    const s = inst(C.strip, { 'Texto': STRIPS[k] });
    add(strips, s, 'fill-x fill-y');
    const img = s.findOne((nd) => nd.name === 'Imagen');
    img.fills = [await image('proceso-' + (k + 1) + '.jpg', true)];
  }

  // 8. Currículum
  const cv = frame('09 Currículum', 'HORIZONTAL', { gap: 96, pad: [160, G, 160, G], fill: 'paper2' });
  add(D, cv, 'fill-x');
  const sk = frame('Dibujo', 'HORIZONTAL', { main: 'MAX' });
  add(cv, sk, 'fill-x');
  const sketch = vector('Silla, mesa y lámpara', SKETCH, 'ink', 1.6);
  sk.appendChild(sketch);
  sketch.rescale(1.15);
  const cvc = frame('Contenido', 'VERTICAL', { gap: 36, w: 700 });
  cv.appendChild(cvc);
  cvc.appendChild(await T('Currículum', 'Título/H2', 'ink'));
  for (const row of CV_ROWS) {
    const r = frame('Fila', 'HORIZONTAL', { gap: G });
    add(cvc, r, 'fill-x');
    for (const sec of row) {
      const s = frame(sec.title, 'VERTICAL', { gap: 12 });
      add(r, s, 'fill-x');
      add(s, inst(C.cvHead, { 'Texto': sec.title }), 'fill-x');
      if (sec.rows) for (const [a, b] of sec.rows) add(s, inst(C.cvRow, { 'Ítem': a, 'Detalle': b }), 'fill-x');
      if (sec.tags) {
        const tg = frame('Etiquetas', 'HORIZONTAL', { gap: 6 });
        add(s, tg, 'fill-x');
        tg.layoutWrap = 'WRAP'; tg.counterAxisSpacing = 6;
        for (const t of sec.tags) tg.appendChild(inst(C.tag, { 'Texto': t }));
      }
    }
  }

  // 9. Contacto
  const ct = frame('10 Contacto', 'VERTICAL', { gap: 28, pad: [160, G, G, G], fill: 'blue' });
  add(D, ct, 'fill-x');
  ct.appendChild(await T('¿Hablamos?', 'Serif/Itálica L', 'paper'));
  ct.appendChild(await T('joacomora13@gmail.com', 'Display/Mail', 'paper'));
  const cr = frame('Enlaces', 'HORIZONTAL', { gap: 32 });
  ct.appendChild(cr);
  cr.appendChild(await T('+54 11 2306-0495', 'Sans/Cuerpo', 'paper'));
  cr.appendChild(await T('LinkedIn', 'Sans/Cuerpo', 'paper'));
  const base = frame('Base', 'HORIZONTAL', { main: 'SPACE_BETWEEN', pad: [16, 0, 0, 0] });
  strokeSides(base, 'paper', 1, 0, 0, 0, 0.5);
  const spacer = frame('Espacio', 'VERTICAL', { h: 92 });
  add(ct, spacer, 'fill-x');
  add(ct, base, 'fill-x');
  for (const t of ['Joaquín Mora', 'Buenos Aires, Argentina', 'Volver arriba']) base.appendChild(await T(t, 'Sans/Epígrafe', 'paper'));

  // Nav por encima de todo
  const nav = inst(C.nav);
  D.appendChild(nav);
  nav.layoutPositioning = 'ABSOLUTE';
  nav.x = 0; nav.y = 0;
  return D;
}

// ---------- Main ----------
async function main() {
  figma.notify('Armando el portfolio…', { timeout: 2500 });
  await foundations();
  const pDesk = figma.createPage(); pDesk.name = 'Portfolio — Escritorio';
  const pComp = figma.createPage(); pComp.name = 'Componentes';
  await components(pComp);
  const D = await desktop(pDesk);
  await figma.setCurrentPageAsync(pDesk);
  figma.viewport.scrollAndZoomIntoView([D]);
  figma.closePlugin('Listo: variables, estilos de texto, componentes y la página de escritorio.');
}

main().catch((e) => {
  console.error(e);
  figma.closePlugin('Error: ' + (e && e.message ? e.message : e));
});
