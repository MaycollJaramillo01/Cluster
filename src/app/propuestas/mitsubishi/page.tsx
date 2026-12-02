import { Proposal } from './proposal';

export default function Page() {
  return <Proposal videoUrl={process.env.NEXT_PUBLIC_MITSUBISHI_VIDEO_URL || '/assets/mitsubishi/fuera-de-ruta-presentacion.mp4'} captionsUrl={process.env.NEXT_PUBLIC_MITSUBISHI_CAPTIONS_URL || ''} contactUrl={process.env.NEXT_PUBLIC_MITSUBISHI_CONTACT_URL || ''} />;
}
