import type { Metadata } from 'next';
import { Proposal } from '../_components/Proposal';
import { mitsubishi } from './content';

export const metadata: Metadata = { title: `Fuera de Ruta — Cluster × ${mitsubishi.brand}` };

export default function Page() {
  const src = process.env.NEXT_PUBLIC_MITSUBISHI_VIDEO_URL || mitsubishi.video.src;
  const keepOriginalFraming = src === mitsubishi.video.src;
  const video = {
    src,
    captionsUrl: process.env.NEXT_PUBLIC_MITSUBISHI_CAPTIONS_URL || undefined,
    durationSeconds: keepOriginalFraming ? mitsubishi.video.durationSeconds : undefined,
    cropPortrait: keepOriginalFraming,
  };

  return <Proposal data={{ ...mitsubishi, video }} />;
}
