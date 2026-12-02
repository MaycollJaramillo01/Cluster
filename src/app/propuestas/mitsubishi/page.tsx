import { Proposal } from './proposal';

export default function Page() {
  return <Proposal videoUrl={process.env.NEXT_PUBLIC_MITSUBISHI_VIDEO_URL || '/assets/mitsubishi/fuera-de-ruta-presentacion.mp4'} captionsUrl={process.env.NEXT_PUBLIC_MITSUBISHI_CAPTIONS_URL || ''} contactUrl={`https://wa.me/50495876851?text=${encodeURIComponent('Hola, me gustaría conversar sobre la propuesta Fuera de Ruta para Mitsubishi.')}`} />;
}
