'use client';

import { useEffect, useRef, useState } from 'react';
import { trackEvent } from '@/lib/analytics';

function timeLabel(value: number) {
  if (!Number.isFinite(value)) return '0:00';
  const seconds = Math.floor(value);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

export function ProposalVideo({ videoUrl, captionsUrl }: { videoUrl: string; captionsUrl: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const player = useRef<HTMLElement>(null);
  const pointerStarted = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(false);
  const [duration, setDuration] = useState(0);
  const [current, setCurrent] = useState(0);
  const [error, setError] = useState(false);
  const [captions, setCaptions] = useState(Boolean(captionsUrl));

  useEffect(() => {
    if (video.current && Number.isFinite(video.current.duration)) setDuration(video.current.duration);
  }, []);

  async function togglePlay() {
    const element = video.current;
    if (!element) return;
    if (!element.paused) { element.pause(); return; }
    try { await element.play(); } catch { setError(true); }
  }

  function onPlay() {
    if (!started && pointerStarted.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.current?.animate(
        [{ opacity: 0.25, transform: 'scale(0.92)' }, { opacity: 1, transform: 'scale(1)' }],
        { duration: 280, easing: 'cubic-bezier(.23,1,.32,1)' },
      );
    }
    pointerStarted.current = false;
    setStarted(true);
    setPlaying(true);
    setError(false);
    trackEvent('mitsubishi_video_play');
  }

  return <section className="mt-12 overflow-hidden bg-ink-900 text-paper" aria-label="Presentación de Fuera de Ruta">
    <section className="grid items-center gap-8 p-6 md:grid-cols-2 md:gap-12 md:p-12">
      <section className="order-2 md:order-1">
        <p className="font-mono text-xs uppercase tracking-widest text-red-500">Una conversación para Mitsubishi</p>
        <h3 className="mt-5 max-w-md font-display text-5xl leading-none md:text-7xl">HABLEMOS DE FUERA DE RUTA</h3>
        <p className="mt-5 max-w-sm text-base leading-relaxed text-paper/70">Una idea para llevar las historias de Honduras un poco más lejos.</p>
      </section>
      <section className="order-1 mx-auto w-full max-w-xs md:order-2">
        <section ref={player} className="relative aspect-portrait overflow-hidden bg-ink-950" aria-label="Reproductor de video">
          <video ref={video} playsInline preload="metadata" poster="/assets/mitsubishi/presentacion-portada.webp" className="h-full w-full object-contain" onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)} onDurationChange={(event) => { if (Number.isFinite(event.currentTarget.duration)) setDuration(event.currentTarget.duration); }} onTimeUpdate={(event) => { setCurrent(event.currentTarget.currentTime); if (Number.isFinite(event.currentTarget.duration) && !duration) setDuration(event.currentTarget.duration); }} onPlay={onPlay} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onVolumeChange={(event) => setMuted(event.currentTarget.muted)} onError={() => setError(true)}><source src={videoUrl} />{captionsUrl && <track kind="captions" src={captionsUrl} srcLang="es" label="Español" default />} Su navegador no admite video.</video>
          {!started && <button type="button" onPointerDown={() => { pointerStarted.current = true; }} onKeyDown={() => { pointerStarted.current = false; }} onClick={togglePlay} aria-label="Reproducir presentación" className="absolute inset-0 flex items-end justify-center bg-ink-950/10 pb-28 focus-visible:outline focus-visible:outline-4 focus-visible:outline-white"><b aria-hidden="true" className="flex h-16 w-16 items-center justify-center rounded-academy-full border border-white/80 bg-ink-950/70 text-white shadow-lg transition-transform hover:scale-110 motion-reduce:transition-none"><svg viewBox="0 0 24 24" className="ml-1 h-7 w-7" fill="currentColor"><path d="M8 4.5v15l12-7.5z" /></svg></b></button>}
          <section className="absolute inset-x-0 bottom-0 bg-ink-950/90 px-3 pb-2 pt-3" aria-label="Controles de reproducción">
            <input type="range" min={0} max={Number.isFinite(duration) && duration > 0 ? duration : 0} step="0.1" value={Math.min(current, duration || 0)} onChange={(event) => { if (video.current) video.current.currentTime = Number(event.target.value); }} aria-label="Posición del video" aria-valuetext={`${timeLabel(current)} de ${timeLabel(duration)}`} className="block w-full accent-red-600" />
            <section className="mt-1 flex items-center gap-1">
              <button type="button" onPointerDown={() => { pointerStarted.current = true; }} onKeyDown={() => { pointerStarted.current = false; }} onClick={togglePlay} aria-label={playing ? 'Pausar' : 'Reproducir'} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-academy-full hover:bg-paper/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"><svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">{playing ? <path d="M6 4h4v16H6zm8 0h4v16h-4z" /> : <path d="M7 4v16l13-8z" />}</svg></button>
              <p className="flex-1 whitespace-nowrap font-mono text-xs tabular-nums text-white">{timeLabel(current)} / {timeLabel(duration)}</p>
              <button type="button" onClick={() => { if (video.current) video.current.muted = !video.current.muted; }} aria-label={muted ? 'Activar sonido' : 'Silenciar'} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-academy-full hover:bg-paper/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"><svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 9v6h4l5 4V5L8 9H4z" />{muted ? <path d="m17 9 4 6m0-6-4 6" /> : <path d="M16 9c1.5 1.5 1.5 4.5 0 6m2-9c3 3 3 9 0 12" />}</svg></button>
              {captionsUrl && <button type="button" aria-label={captions ? 'Ocultar subtítulos' : 'Mostrar subtítulos'} aria-pressed={captions} onClick={() => { const track = video.current?.textTracks[0]; if (track) { track.mode = captions ? 'hidden' : 'showing'; setCaptions(!captions); } }} className="h-11 px-2 text-xs font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">CC</button>}
              <button type="button" onClick={() => { if (document.fullscreenElement) { void document.exitFullscreen(); } else if (player.current?.requestFullscreen) { void player.current.requestFullscreen(); } else { const element = video.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null; element?.webkitEnterFullscreen?.(); } }} aria-label="Pantalla completa" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-academy-full hover:bg-paper/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"><svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5" /></svg></button>
            </section>
          </section>
        </section>
        {error && <p role="alert" className="pt-3 text-sm">No se pudo reproducir el video. <a className="underline" href={videoUrl}>Abrir video</a></p>}
      </section>
    </section>
  </section>;
}
