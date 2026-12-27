import hero480 from '@/assets/optimized/residence-hero-480.webp';
import hero768 from '@/assets/optimized/residence-hero-768.webp';
import hero1024 from '@/assets/optimized/residence-hero-1024.webp';
import hero1280 from '@/assets/optimized/residence-hero-1280.webp';
import patio480 from '@/assets/optimized/courtyard-480.webp';
import patio768 from '@/assets/optimized/courtyard-768.webp';
import patio1024 from '@/assets/optimized/courtyard-1024.webp';
import interior480 from '@/assets/optimized/interior-480.webp';
import interior768 from '@/assets/optimized/interior-768.webp';
import interior1024 from '@/assets/optimized/interior-1024.webp';
import urban480 from '@/assets/optimized/urban-480.webp';
import urban768 from '@/assets/optimized/urban-768.webp';
import urban1024 from '@/assets/optimized/urban-1024.webp';
import terrace480 from '@/assets/optimized/terrace-480.webp';
import terrace768 from '@/assets/optimized/terrace-768.webp';
import terrace1024 from '@/assets/optimized/terrace-1024.webp';
import stair480 from '@/assets/optimized/stair-480.webp';
import stair768 from '@/assets/optimized/stair-768.webp';
import stair1024 from '@/assets/optimized/stair-1024.webp';

function responsiveImage(
  src480: string,
  src768: string,
  src1024: string,
  width: number,
  height: number,
) {
  return {
    src: src768,
    srcSet: `${src480} 480w, ${src768} 768w, ${src1024} 1024w`,
    width,
    height,
  };
}

export const images = {
  hero: {
    src: hero768,
    srcSet: `${hero480} 480w, ${hero768} 768w, ${hero1024} 1024w, ${hero1280} 1280w`,
    width: 1672,
    height: 940,
  },
  patio: responsiveImage(patio480, patio768, patio1024, 1536, 1024),
  interior: responsiveImage(interior480, interior768, interior1024, 1024, 1536),
  urban: responsiveImage(urban480, urban768, urban1024, 1536, 1024),
  terrace: responsiveImage(terrace480, terrace768, terrace1024, 1536, 1024),
  stair: responsiveImage(stair480, stair768, stair1024, 1024, 1536),
};
export const categories = ['Todos', 'Viviendas', 'Comercial', 'Intervenciones', 'Reformas'] as const;
export type Category = typeof categories[number];
export const projects = [
  { id: '01', name: 'Casa Patio', category: 'Viviendas', subtitle: 'La naturaleza como punto de partida.', image: images.patio, gallery: [images.patio, images.interior, images.hero], material: 'Hormigón, madera y piedra natural.' },
  { id: '02', name: 'Casa Luz', category: 'Viviendas', subtitle: 'La luz define cada espacio.', image: images.interior, gallery: [images.interior, images.stair, images.patio], material: 'Travertino, roble y vidrio.' },
  { id: '03', name: 'Espacio Urbano', category: 'Comercial', subtitle: 'Una nueva relación con la ciudad.', image: images.urban, gallery: [images.urban, images.interior], material: 'Piedra natural, vidrio y metal.' },
  { id: '04', name: 'Casa Terraza', category: 'Viviendas', subtitle: 'Habitar el paisaje.', image: images.terrace, gallery: [images.terrace, images.hero, images.patio], material: 'Hormigón visto y piedra.' },
  { id: '05', name: 'Intervención 01', category: 'Intervenciones', subtitle: 'Una nueva mirada sobre lo existente.', image: images.stair, gallery: [images.stair, images.interior], material: 'Revoque natural, madera y acero.' },
  { id: '06', name: 'Espacio Contemporáneo', category: 'Reformas', subtitle: 'El equilibrio está en los detalles.', image: images.hero, gallery: [images.hero, images.interior, images.stair], material: 'Madera, piedra y texturas naturales.' },
] as const;
export type Project = typeof projects[number];
export function filterProjects(category: Category) {
  return category === 'Todos' ? projects : projects.filter(project => project.category === category);
}
export const services = [
  ['Proyecto arquitectónico', 'De la primera idea a la documentación técnica. Propuestas que integran identidad, funcionalidad y precisión.'],
  ['Dirección de obra', 'Supervisión, coordinación y seguimiento para mantener la coherencia entre el diseño y su ejecución.'],
  ['Interiorismo', 'Materialidad, iluminación y detalles que construyen una experiencia integral de cada espacio.'],
  ['Consultoría', 'Una mirada profesional para evaluar posibilidades y definir el mejor camino para tu proyecto.'],
];
export const stages = [
  ['Primer encuentro', 'Escuchamos tus necesidades, expectativas y objetivos.'],
  ['Análisis', 'Estudiamos el espacio, el entorno y sus posibilidades.'],
  ['Conceptualización', 'Definimos la idea y el lenguaje arquitectónico.'],
  ['Proyecto ejecutivo', 'Desarrollamos documentación y detalles técnicos.'],
  ['Planificación', 'Organizamos recursos, tiempos y etapas.'],
  ['Dirección de obra', 'Acompañamos y supervisamos la ejecución.'],
  ['Entrega', 'La idea se transforma en un espacio para habitar.'],
];
export const studioContact = { email: '', whatsapp: '', instagram: '', address: 'Merlo, Buenos Aires', mapsUrl: '' };
export const socialLinks = [
  { name: 'Instagram', href: 'https://www.instagram.com/' },
  { name: 'WhatsApp', href: 'https://www.whatsapp.com/' },
  { name: 'Facebook', href: 'https://www.facebook.com/' },
  { name: 'X', href: 'https://x.com/' },
  { name: 'Threads', href: 'https://www.threads.net/' },
] as const;
export type SocialLinkName = (typeof socialLinks)[number]['name'];