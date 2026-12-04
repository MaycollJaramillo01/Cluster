'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import Image from 'next/image';
import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import type { CaseStudy } from '@/lib/site';

export function CaseCard({
  study,
  index = 0,
}: {
  study: CaseStudy;
  index?: number;
}) {
  const tc = useTranslations('Common');
  const linkClass =
    'inline-flex items-center gap-2 self-start border-b border-ink-950 pb-1 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-950 transition-all group-hover:gap-3';

  return (
    <Reveal
      as="article"
      delay={index * 80}
      className="group flex h-full flex-col overflow-hidden border border-ink-900/10 bg-paper shadow-glow-sm transition duration-300 hover:-translate-y-1 hover:border-ink-900/25 hover:bg-white"
    >
      <div className="relative h-64 overflow-hidden bg-ink-950">
        {study.video ? (
          <video
            className="h-full w-full object-cover"
            src={study.video}
            poster={study.image}
            controls
            playsInline
            preload="metadata"
            aria-label={`Testimonio de ${study.client}`}
          />
        ) : (
          <Image
            src={study.image}
            alt={`${study.client} - ${study.industry}`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover opacity-70 grayscale transition duration-700 group-hover:scale-105 group-hover:opacity-85 group-hover:grayscale-0"
          />
        )}
        {!study.video && (
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,15,19,0.82)_0%,rgba(6,15,19,0.24)_42%,rgba(6,15,19,0.92)_100%)]" />
        )}

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4 sm:p-5">
          <span className="mono-label bg-white px-2.5 py-1 text-ink-950">{study.industry}</span>
          <span className="relative max-w-[58%] rounded-2xl rounded-br-md bg-accent px-2.5 py-1.5 text-right font-mono text-[10px] font-semibold uppercase leading-tight tracking-[0.12em] text-ink-950 shadow-[0_8px_18px_-10px_rgba(0,0,0,0.7)]">
            {study.client}
            <span
              aria-hidden
              className="absolute -bottom-1 right-3.5 h-2.5 w-2.5 rotate-45 bg-accent"
            />
          </span>
        </div>

        {!study.video && (
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 p-5">
            <div>
              <div className="font-display text-5xl font-bold uppercase leading-none text-white">
                {study.metric.value}
              </div>
              <div className="mono-label mt-1.5 max-w-40 text-white/70">{study.metric.label}</div>
            </div>
            <span className="h-px min-w-12 flex-1 bg-white/35" aria-hidden="true" />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        {study.video && (
          <p className="mb-3 font-display text-4xl font-bold uppercase leading-none text-ink-950">
            {study.metric.value}
            <span className="mt-1.5 block font-mono text-[10px] font-semibold normal-case tracking-[0.14em] text-ink-900/60">
              {study.metric.label}
            </span>
          </p>
        )}
        <h3 className="border-l-[3px] border-accent pl-3 font-display text-[1.65rem] leading-[1.02] text-ink-950">
          {study.title}
        </h3>
        <p className="mt-3 flex-1 text-[16px] leading-relaxed text-ink-900/75">{study.text}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {study.services.map((service) => (
            <span
              key={service}
              className="bg-ink-950/[0.06] px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink-900/65"
            >
              {service}
            </span>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link href={`/casos-de-exito/${study.slug}`} className={linkClass}>
            {tc('seeCase')}
            <Icon name="arrow-right" size={16} />
          </Link>
          {study.instagram ? (
            <a href={study.instagram} target="_blank" rel="noopener noreferrer" className={linkClass}>
              Instagram
              <Icon name="arrow-right" size={16} />
            </a>
          ) : null}
        </div>
      </div>
    </Reveal>
  );
}
