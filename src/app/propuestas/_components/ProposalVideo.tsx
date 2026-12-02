'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { VStack } from '@astryxdesign/core/Layout';
import { trackEvent } from '@/lib/analytics';

const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';
const control = `grid size-11 shrink-0 place-items-center rounded-academy-full text-paper/85 hover:bg-paper/10 hover:text-paper ${focus}`;
const slider = 'relative h-8 w-full cursor-pointer appearance-none bg-transparent disabled:cursor-default [&::-webkit-slider-runnable-track]:h-1 [&::-webkit-slider-thumb]:-mt-1 [&::-webkit-slider-thumb]:size-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-academy-full [&::-webkit-slider-thumb]:bg-paper [&::-moz-range-track]:h-1 [&::-moz-range-thumb]:size-3 [&::-moz-range-thumb]:rounded-academy-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-paper';

function timeLabel(value: number) {
  const seconds = Math.floor(value);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

export type ProposalVideoData = {
  src: string;
  captionsUrl?: string;
  durationSeconds?: number;
  cropPortrait?: boolean;
};

export function ProposalVideo({ media, client, playEvent }: {
  media: ProposalVideoData;
  client: string;
  playEvent: string;
}) {
  const { src, captionsUrl, durationSeconds = 0, cropPortrait } = media;
  const video = useRef<HTMLVideoElement>(null);
  const player = useRef<HTMLElement>(null);
  const cover = useRef<HTMLElement>(null);
  const pointerStarted = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [duration, setDuration] = useState(0);
  const [current, setCurrent] = useState(0);
  const [error, setError] = useState(false);
  const [captions, setCaptions] = useState(Boolean(captionsUrl));

  const total = duration || durationSeconds;
  const currentLabel = timeLabel(current);
  const durationLabel = total ? timeLabel(total) : '–:––';

  function updateDuration(element: HTMLVideoElement) {
    setDuration(Number.isFinite(element.duration) ? element.duration : 0);
  }

  useEffect(() => {
    const element = video.current;
    if (element && element.readyState >= HTMLMediaElement.HAVE_METADATA) updateDuration(element);

    function syncFullscreen() {
      setFullscreen(document.fullscreenElement === player.current);
    }
    document.addEventListener('fullscreenchange', syncFullscreen);
    return () => document.removeEventListener('fullscreenchange', syncFullscreen);
  }, []);

  async function togglePlay(event: MouseEvent<HTMLButtonElement>) {
    const element = video.current;
    if (!element) return;
    if (!element.paused) {
      element.pause();
      return;
    }

    pointerStarted.current = event.detail > 0;
    setError(false);
    try {
      await element.play();
    } catch (reason) {
      if (!(reason instanceof DOMException && reason.name === 'AbortError')) setError(true);
    }
  }

  function revealVideo() {
    if (started) return;
    if (pointerStarted.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      cover.current?.animate(
        [{ opacity: 1, clipPath: 'inset(0)' }, { opacity: 0, clipPath: 'inset(0 23%)' }],
        { duration: 300, easing: 'cubic-bezier(.23,1,.32,1)' },
      );
    }
    setStarted(true);
  }

  async function toggleFullscreen() {
    const element = video.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    try {
      if (document.fullscreenElement === player.current) {
        await document.exitFullscreen();
      } else if (document.fullscreenEnabled && player.current?.requestFullscreen) {
        await player.current.requestFullscreen();
      } else {
        element?.webkitEnterFullscreen?.();
      }
    } catch {
      element?.webkitEnterFullscreen?.();
    }
  }

  function toggleCaptions() {
    const track = video.current?.textTracks[0];
    if (!track) return;
    track.mode = captions ? 'hidden' : 'showing';
    setCaptions(!captions);
  }

  return (
    <VStack
      as="figure"
      ref={player}
      gap={0}
      aria-label={`Presentación de Fuera de Ruta para ${client}`}
      className="group m-0 w-full min-w-0 overflow-hidden bg-ink-950 text-paper"
    >
      <section className="relative aspect-square w-full overflow-hidden bg-ink-850 sm:aspect-proposal-video group-[:fullscreen]:min-h-0 group-[:fullscreen]:flex-1 group-[:fullscreen]:aspect-auto">
        <video
          ref={video}
          src={src}
          playsInline
          preload="metadata"
          className={`absolute inset-0 size-full ${cropPortrait ? 'object-cover object-proposal-speaker' : 'object-contain'} group-[:fullscreen]:object-contain group-[:fullscreen]:object-center`}
          onLoadedMetadata={(event) => updateDuration(event.currentTarget)}
          onDurationChange={(event) => updateDuration(event.currentTarget)}
          onTimeUpdate={(event) => setCurrent(event.currentTarget.currentTime)}
          onPlay={() => {
            setPlaying(true);
            trackEvent(playEvent);
          }}
          onPlaying={revealVideo}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
          onError={() => setError(true)}
        >
          {captionsUrl && <track kind="captions" src={captionsUrl} srcLang="es" label="Español" default />}
          Su navegador no admite video.
        </video>
        <VStack
          as="section"
          ref={cover}
          gap={3}
          vAlign="center"
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-ink-850 px-7 sm:px-8 lg:px-10 ${started ? 'opacity-0' : 'opacity-100'}`}
        >
          <hr className="h-1 w-9 border-0 bg-red-600" />
          <p className="font-display text-6xl leading-none sm:text-7xl xl:text-8xl">FUERA DE<br />RUTA</p>
          <p className="max-w-md text-balance text-sm leading-relaxed text-paper/80 sm:text-base">Propuesta de Cluster para {client}</p>
        </VStack>
      </section>

      <VStack as="section" gap={0} role="group" aria-label="Controles de reproducción" className="border-t border-paper/15 px-3 pb-1 pt-3 sm:px-5">
        <section className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={togglePlay}
            className={`inline-flex h-11 min-w-32 items-center justify-center gap-2 rounded-academy-full bg-red-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-red-600 active:bg-red-800 motion-reduce:transition-none ${focus}`}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="currentColor">
              {playing ? <path d="M6 4h4v16H6zm8 0h4v16h-4z" /> : <path d="M7 4v16l13-8z" />}
            </svg>
            {playing ? 'Pausar' : 'Reproducir'}
          </button>
          <section className="flex items-center">
            <button
              type="button"
              onClick={() => {
                if (video.current) video.current.muted = !video.current.muted;
              }}
              aria-label={muted ? 'Activar sonido' : 'Silenciar'}
              title={muted ? 'Activar sonido' : 'Silenciar'}
              className={control}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M4 9v6h4l5 4V5L8 9H4z" />
                {muted ? <path d="m17 9 4 6m0-6-4 6" /> : <path d="M16 9c1.5 1.5 1.5 4.5 0 6m2-9c3 3 3 9 0 12" />}
              </svg>
            </button>
            {captionsUrl && (
              <button
                type="button"
                aria-label="Subtítulos en español"
                aria-pressed={captions}
                title="Subtítulos en español"
                onClick={toggleCaptions}
                className={`${control} text-xs font-semibold aria-pressed:bg-paper/15 aria-pressed:text-paper`}
              >
                CC
              </button>
            )}
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={fullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
              title={fullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
              className={control}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                {fullscreen
                  ? <path d="M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5" />
                  : <path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5" />}
              </svg>
            </button>
          </section>
        </section>

        <section className="flex items-center gap-3">
          <section className="relative flex min-w-0 flex-1 items-center">
            <progress
              aria-hidden="true"
              tabIndex={-1}
              max={total || 1}
              value={current}
              className="pointer-events-none absolute inset-x-0 h-1 w-full appearance-none overflow-hidden rounded-academy-full bg-paper/35 [&::-moz-progress-bar]:bg-red-500 [&::-webkit-progress-bar]:bg-transparent [&::-webkit-progress-value]:bg-red-500"
            />
            <input
              type="range"
              min={0}
              max={duration || 1}
              step="any"
              disabled={!duration}
              value={Math.min(current, duration)}
              onChange={(event) => {
                const element = video.current;
                if (!element) return;
                const position = Number(event.target.value);
                element.currentTime = position;
                setCurrent(position);
                if (position > 0) setStarted(true);
              }}
              aria-label="Posición del video"
              aria-valuetext={`${currentLabel} de ${durationLabel}`}
              className={`${slider} ${focus}`}
            />
          </section>
          <p className="shrink-0 whitespace-nowrap text-sm font-medium tabular-nums text-paper/85">{currentLabel} / {durationLabel}</p>
        </section>

        {error && (
          <p role="alert" className="pb-3 text-sm">
            No se pudo reproducir el video. <a className={`underline ${focus}`} href={src}>Abrir video</a>
          </p>
        )}
      </VStack>
    </VStack>
  );
}
