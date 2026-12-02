export const SITE = 'https://programasdefidelizacion.com';
export const DOMINIO = 'programasdefidelizacion.com';
export const NOMBRE = 'Expediente Abierto';
export const CORREO = 'hola@programasdefidelizacion.com';
// UTM (D7): utm_campaign = <lugar>__<ruta>. lugar: bloque | transicion | barra | guia. ruta: slug de la página («home» para «/»).
export const ruta = (path: string) => path.replace(/^\/+|\/+$/g, '') || 'home';
export const almendroUrl = (lugar: 'bloque' | 'transicion' | 'barra' | 'guia', path: string) =>
  `https://merchant.almendroapp.com/business/sign_up?utm_source=programasdefidelizacion.com&utm_medium=referral&utm_campaign=${lugar}__${ruta(path)}`;

export const NAV = [
  { href: '/ejemplos-de-programas-de-fidelizacion/', label: 'Ejemplos' },
  { href: '/tipos-de-programas-de-fidelizacion/', label: 'Tipos' },
  { href: '/como-crear-un-programa-de-fidelizacion/', label: 'Crear' },
  { href: '/plantilla-analisis-programa-de-fidelizacion/', label: 'Ficha' },
];

// Cajón de expedientes: orden por volumen de búsqueda (ficha T23)
export const EXPEDIENTES = [
  { href: '/programa-de-fidelizacion-de-clientes/', folio: '011', t: 'Programa de fidelización de clientes', d: 'Qué es, de qué piezas está hecho y cómo saber si está funcionando.' },
  { href: '/tipos-de-programas-de-fidelizacion/', folio: '012', t: 'Tipos de programas de fidelización', d: 'Ocho modelos lado a lado: cómo se gana, cómo se canjea y qué te exige cada uno.' },
  { href: '/ejemplos-de-programas-de-fidelizacion/', folio: '013', t: 'Ejemplos de programas de fidelización', d: 'Siete programas de ejemplo abiertos con la misma ficha de cuatro campos.' },
  { href: '/como-crear-un-programa-de-fidelizacion/', folio: '014', t: 'Cómo crear un programa de fidelización', d: 'Ocho pasos, de la pregunta «¿para qué?» al primer premio entregado.' },
  { href: '/plantilla-analisis-programa-de-fidelizacion/', folio: '015', t: 'Ficha de radiografía (plantilla)', d: 'Llena cuatro campos y te devolvemos el expediente con su revisión.' },
];

export const orgLd = {
  '@type': 'Organization',
  '@id': `${SITE}/#org`,
  name: NOMBRE,
  url: `${SITE}/`,
  logo: `${SITE}/icon-512.png`,
  email: CORREO,
};

export const websiteLd = {
  '@type': 'WebSite',
  '@id': `${SITE}/#web`,
  name: NOMBRE,
  url: `${SITE}/`,
  inLanguage: 'es',
  publisher: { '@id': `${SITE}/#org` },
};

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: `${SITE}${it.path}`,
  })),
});

export const faqLd = (qs: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: qs.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
});

export const howToLd = (name: string, steps: { name: string; text: string }[]) => ({
  '@type': 'HowTo',
  name,
  step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })),
});
