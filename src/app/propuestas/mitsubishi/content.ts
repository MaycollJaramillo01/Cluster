import type { ProposalData } from '../_components/Proposal';

const brand = 'Mitsubishi';
const assets = '/assets/mitsubishi';

export const mitsubishi = {
  slug: 'mitsubishi',
  brand,
  client: `${brand} Honduras`,
  recipient: { name: 'Alejandra Figueroa', greeting: 'Alejandra' },
  vehicle: { name: 'Mitsubishi L200', withArticle: 'la L200' },
  year: 2027,
  photos: {
    hero: {
      src: `${assets}/l200-drive-1-2x.webp`,
      alt: 'Mitsubishi L200 en un camino de tierra',
    },
    conversation: `${assets}/l200-drive-2-2x.webp`,
    journey: `${assets}/l200-drive-3-2x.webp`,
    destination: `${assets}/l200-drive-6-2x.webp`,
    vehicle: `${assets}/l200-recorte.webp`,
  },
  video: {
    src: `${assets}/fuera-de-ruta-presentacion.mp4`,
    durationSeconds: 116.733333,
    cropPortrait: true,
  },
  contactUrl: `https://wa.me/50495876851?text=${encodeURIComponent(`Hola, me gustaría conversar sobre la propuesta Fuera de Ruta para ${brand}.`)}`,
} satisfies ProposalData;
