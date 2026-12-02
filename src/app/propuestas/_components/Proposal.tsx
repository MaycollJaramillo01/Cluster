'use client';

import { useEffect } from 'react';
import { Heading } from '@astryxdesign/core/Heading';
import { Layout, LayoutContent, VStack } from '@astryxdesign/core/Layout';
import { trackEvent } from '@/lib/analytics';
import { site } from '@/lib/site';
import { interviews } from './interviews';
import { ProposalVideo, type ProposalVideoData } from './ProposalVideo';

export type ProposalData = {
  slug: string;
  brand: string;
  client: string;
  recipient: { name: string; greeting: string };
  vehicle: { name: string; withArticle: string };
  year: number;
  photos: {
    hero: { src: string; alt: string };
    conversation: string;
    journey: string;
    destination: string;
    vehicle: string;
  };
  video: ProposalVideoData;
  contactUrl?: string;
};

const platforms = [
  { name: 'TikTok', stats: [['130,169', 'seguidores'], ['4.4 millones', 'visualizaciones en 28 días'], ['10.9 millones', 'visualizaciones en 60 días'], ['2.2 millones', 'espectadores en 28 días']] },
  { name: 'Instagram', stats: [['39,631', 'seguidores'], ['860,145', 'reproducciones en 30 días'], ['2,173,290', 'reproducciones en 90 días'], ['229,767', 'espectadores en 30 días']] },
  { name: 'Facebook', stats: [['1.2 millones', 'visualizaciones en 28 días'], ['4.7 millones', 'visualizaciones en 90 días'], ['604,000', 'espectadores en 28 días'], ['60 mil', 'interacciones en 28 días']] },
  { name: 'YouTube', stats: [['10,849', 'suscriptores'], ['46,300', 'visualizaciones en 28 días']] },
];
const benefits = [
  ['Una historia que se elige ver', 'La marca aparece junto a invitados, conversaciones y paisajes, integrada al formato.'],
  ['Distribución propia', 'El contenido llega a la audiencia de Cluster a través de sus canales digitales.'],
  ['Medición acordada', 'Alcance, reproducciones, retención e interacciones; y, si se acuerda, consultas o pruebas de manejo.'],
];
const container = 'mx-auto w-full max-w-container px-6 md:px-12';
const eyebrow = 'font-mono text-xs font-medium uppercase tracking-widest';
const title = 'font-brand text-4xl font-semibold leading-tight tracking-tight md:text-6xl';

export function Proposal({ data }: { data: ProposalData }) {
  const { slug, brand, client, recipient, vehicle, year, photos, video, contactUrl } = data;
  const chapters = [
    { number: '01', title: 'La conversación', text: `Un invitado, una historia y una conversación que comienza a bordo de ${vehicle.withArticle}.`, image: photos.conversation },
    { number: '02', title: 'El recorrido', text: `La historia sigue en el camino mientras el invitado recorre el paisaje en ${vehicle.withArticle}.`, image: photos.journey },
    { number: '03', title: 'El destino', text: 'Al llegar, la conversación continúa en un entorno natural, lejos del estudio.', image: photos.destination },
  ];
  const brandBenefits = [
    [`${vehicle.name} en acción`, 'El vehículo hace posible el recorrido y acompaña la historia durante el episodio.'],
    ...benefits,
  ];
  useEffect(() => {
    trackEvent(`${slug}_proposal_view`);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const hero = document.querySelector('[data-hero-image]');
    const animation = hero?.animate([{ transform: 'scale(1.04)' }, { transform: 'scale(1)' }], { duration: 1800, easing: 'cubic-bezier(.23,1,.32,1)' });
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.animate([{ opacity: 0.4, transform: 'translateY(16px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 600, easing: 'cubic-bezier(.23,1,.32,1)' });
      observer.unobserve(entry.target);
    }), { threshold: 0.12 });
    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));
    return () => { animation?.cancel(); observer.disconnect(); };
  }, [slug]);

  return <Layout content={<LayoutContent padding={0}><VStack gap={0}><main className="overflow-hidden bg-ink-950 text-paper">
    <header className="flex min-h-screen flex-col bg-ink-950">
      <section className={`${container} flex items-center justify-between border-b border-white/20 py-6`} aria-label={`Cluster y ${brand}`}>
        <section className="flex items-center gap-3"><img src="/assets/logo-white.webp" alt="Cluster" className="h-6 w-auto object-contain" /><p className="font-brand text-sm font-semibold tracking-wide">CLUSTER</p></section>
        <p className="font-brand text-xs font-semibold uppercase tracking-widest">× &nbsp; {brand}</p>
      </section>
      <section className="grid flex-1 md:grid-cols-2">
        <section className="relative order-1 min-h-64 overflow-hidden md:order-2 md:min-h-full"><img data-hero-image src={photos.hero.src} alt={photos.hero.alt} className="absolute inset-0 h-full w-full object-cover object-center" /></section>
        <section className="order-2 flex flex-col justify-center px-6 py-12 md:order-1 md:px-12 md:py-20 lg:pl-24">
          <p className={`${eyebrow} text-paper/70`}>Una propuesta para {client}</p>
          <h1 className="mt-5 font-display text-7xl leading-none sm:text-8xl md:text-9xl">FUERA DE RUTA</h1>
          <p className="mt-6 max-w-xl font-brand text-2xl font-medium leading-tight md:text-4xl">Las mejores conversaciones también necesitan camino.</p>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-paper/75 md:text-lg">Una personalidad hondureña, un recorrido en {vehicle.withArticle} y una historia que empieza antes de llegar.</p>
          <a href="#propuesta" className="mt-8 inline-flex min-h-12 w-fit items-center gap-8 bg-red-700 px-6 py-4 font-brand text-sm font-semibold text-white transition-colors hover:bg-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">Conozca la propuesta <b aria-hidden="true">↓</b></a>
        </section>
      </section>
      <section className={`${container} flex items-center justify-between gap-4 border-t border-white/20 py-5 text-xs text-white/75`}><p>Cluster × {brand}</p><p>Propuesta conceptual · {year}</p></section>
    </header>

    <section id="propuesta" aria-labelledby="propuesta-titulo" className="border-y border-paper/15 bg-ink-900 text-paper">
      <section className="mx-auto grid w-full max-w-screen-2xl items-center gap-y-4 py-5 md:grid-cols-12 md:grid-rows-2 md:gap-x-5 md:px-8 md:py-4 lg:gap-x-8 lg:px-12">
        <Heading id="propuesta-titulo" level={2} weight="semibold" color="inherit" className="mx-5 font-brand text-3xl leading-none tracking-tight normal-case sm:mx-auto sm:w-full sm:max-w-md sm:text-4xl md:col-span-7 md:col-start-6 md:row-start-1 md:mx-0 md:max-w-xl md:self-end lg:max-w-2xl lg:text-6xl 2xl:text-7xl">
          {recipient.name}:
        </Heading>
        <section className="w-full min-w-0 sm:mx-auto sm:max-w-md md:col-span-5 md:col-start-1 md:row-span-2 md:row-start-1 md:mx-0 md:justify-self-end">
          <ProposalVideo media={video} client={client} playEvent={`${slug}_video_play`} />
        </section>
        <p className="mx-5 text-pretty text-base leading-relaxed text-paper/80 sm:mx-auto sm:w-full sm:max-w-md md:col-span-7 md:col-start-6 md:row-start-2 md:mx-0 md:self-start lg:max-w-xl lg:text-xl">
          En cada episodio, un invitado hondureño recorre el país en {vehicle.withArticle} mientras conversamos sobre su historia.
        </p>
      </section>
    </section>

    <section className="bg-paper py-20 text-ink md:py-32"><section className={container}>
      <section data-reveal className="grid gap-6 md:grid-cols-2 md:gap-16"><p className={`${eyebrow} text-red-700`}>La experiencia</p><section><h2 className={title}>Una historia en tres momentos.</h2><p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">Del primer saludo al destino: el recorrido es parte de la conversación.</p></section></section>
      <section className="mt-14 grid gap-12 lg:grid-cols-3 lg:gap-6">{chapters.map(chapter => <article key={chapter.number} data-reveal><img src={chapter.image} alt="" loading="lazy" className="aspect-video w-full object-cover" /><section className="mt-6 flex gap-5 border-t border-ink/25 pt-5"><p className={`${eyebrow} text-red-700`}>{chapter.number}</p><section><h3 className="font-brand text-2xl font-semibold">{chapter.title}</h3><p className="mt-3 max-w-sm leading-relaxed text-ink/70">{chapter.text}</p></section></section></article>)}</section>
    </section></section>

    <section className="relative overflow-hidden bg-ink-900">
      <img src={photos.destination} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-30" />
      <section className={`${container} relative py-24 md:py-40`} data-reveal>
        <p className={`${eyebrow} text-white/80`}>El papel de {brand}</p>
        <h2 className="mt-6 max-w-4xl font-brand text-4xl font-semibold leading-tight md:text-7xl">La marca forma parte del viaje.</h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">El recorrido en {vehicle.withArticle} une los tres momentos, desde que sube el invitado hasta que llega al destino.</p>
      </section>
    </section>

    <section className={`${container} py-20 md:py-32`}><section className="grid gap-8 md:grid-cols-2 md:gap-16"><section><p className={`${eyebrow} text-red-400`}>Valor para {brand}</p><h2 className={`${title} mt-6 max-w-xl`}>Una presencia que tiene sentido en pantalla.</h2><img src={photos.vehicle} alt={vehicle.name} loading="lazy" className="mt-10 w-full object-contain" /></section><section>{brandBenefits.map(([name, description], index) => <article key={name} className="grid grid-cols-12 gap-4 border-t border-paper/25 py-6"><p className="col-span-2 font-mono text-xs text-red-400">0{index + 1}</p><section className="col-span-10"><h3 className="font-brand text-xl font-semibold md:text-2xl">{name}</h3><p className="mt-3 max-w-lg leading-relaxed text-paper/75">{description}</p></section></article>)}</section></section></section>

    <section className="bg-paper py-20 text-ink md:py-32"><section className={container}><section className="grid gap-6 md:grid-cols-2 md:gap-16"><p className={`${eyebrow} text-red-700`}>Nuestra audiencia</p><section><h2 className={title}>Hay una audiencia para esta historia.</h2><p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">Una comunidad construida desde los canales de Cluster. Cada plataforma se presenta por separado.</p></section></section>
      <section className="mt-16 grid gap-x-12 gap-y-12 md:grid-cols-2">{platforms.map(platform => <article key={platform.name} className="border-t border-ink/40 pt-5"><h3 className="font-brand text-2xl font-semibold">{platform.name}</h3><ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8">{platform.stats.map(([value, description]) => <li key={description}><p className="font-brand text-2xl font-semibold tabular-nums md:text-3xl">{value}</p><p className="mt-2 text-sm leading-relaxed text-ink/70">{description}</p></li>)}</ul></article>)}</section>
      <section className="mt-16 grid gap-6 border-t border-ink/40 pt-8 md:grid-cols-2"><h3 className="font-brand text-2xl font-semibold">Audiencia en Instagram</h3><section><p className="font-brand text-5xl font-semibold tabular-nums md:text-6xl">23%</p><p className="mt-2 text-ink/70">de la audiencia está en Honduras</p><p className="mt-6 text-sm leading-loose text-ink/70">Estados Unidos 22.3% · México 7.7%<br />Hombres 57.3% · Mujeres 42.7%</p></section></section>
      <p className="mt-10 max-w-3xl text-xs leading-relaxed text-ink/70">Fuente: estadísticas de Cluster al 21 de noviembre de 2026. Las visualizaciones son globales y las audiencias pueden coincidir entre plataformas.</p>
    </section></section>

    <section id="entrevistas" aria-labelledby="entrevistas-titulo" className={`${container} py-12 md:py-20`}>
      <VStack as="header" gap={3}>
        <p className={`${eyebrow} text-red-400`}>Nuestra experiencia</p>
        <h2 id="entrevistas-titulo" className={title}>Así conversamos en Cluster.</h2>
        <p className="max-w-2xl text-base leading-relaxed text-paper/75 md:text-lg">Del negocio de Eduardo Cáceres a las maratones de Mario Valladares. Cinco historias para conocer el formato de Cluster.</p>
      </VStack>
      <section className="mt-8 border-t border-paper/25">
        {interviews.map((interview) => (
          <details
            key={interview.id}
            className="group border-b border-paper/25"
            onToggle={(event) => {
              if (event.currentTarget.open) trackEvent(`${slug}_interview_open`, { interview: interview.id });
            }}
          >
            <summary className="flex min-h-20 cursor-pointer list-none items-center justify-between gap-5 py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white [&::-webkit-details-marker]:hidden">
              <strong className="min-w-0 font-brand text-lg font-semibold md:text-xl">
                {interview.title}
                <small className="mt-1 block font-sans text-sm font-normal leading-relaxed text-paper/75 md:text-base">{interview.description}</small>
              </strong>
              <b aria-hidden="true" className="flex shrink-0 items-center gap-3">
                <small className="hidden text-sm font-medium text-paper/80 sm:block group-open:invisible">Ver entrevista</small>
                <b className="grid size-10 place-items-center border border-paper/30 text-xl font-normal">
                  <b className="font-normal transition-transform group-open:rotate-45 motion-reduce:transition-none">+</b>
                </b>
              </b>
            </summary>
            <iframe className="mb-4 aspect-video w-full max-w-4xl" src={`https://www.youtube-nocookie.com/embed/${interview.id}`} title={interview.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
            <a className="mb-6 inline-block text-sm underline" href={`https://www.youtube.com/watch?v=${interview.id}`} target="_blank" rel="noreferrer">Abrir en YouTube</a>
          </details>
        ))}
      </section>
      <a
        href={`${site.social.instagram}/reels/`}
        target="_blank"
        rel="noreferrer"
        onClick={() => trackEvent(`${slug}_instagram_clip_click`, { destination: 'profile' })}
        className="mt-8 inline-flex min-h-12 items-center gap-3 border border-paper/40 px-4 py-3 text-sm font-semibold transition-colors hover:bg-paper hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
      >
        Ver clips de Cluster en Instagram <b aria-hidden="true">↗</b>
      </a>
    </section>

    <footer className="relative overflow-hidden bg-ink-900">
      <img src={photos.journey} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-25" />
      <section className={`${container} relative py-24 md:py-40`}>
        <p className={`${eyebrow} text-white/80`}>El siguiente paso</p>
        <h2 className="mt-6 max-w-4xl font-brand text-4xl font-semibold leading-tight md:text-7xl">Hablemos de lo que podemos crear juntos.</h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">{recipient.greeting}, nos gustaría explorar cómo Fuera de Ruta puede formar parte de la estrategia de {vehicle.name} para {year}.</p>
        {contactUrl && <a href={contactUrl} onClick={() => trackEvent(`${slug}_contact_click`)} className="mt-8 inline-flex min-h-12 items-center bg-red-700 px-6 py-4 font-brand text-sm font-semibold text-white transition-colors hover:bg-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">Coordinemos una conversación →</a>}
        <section className="mt-24 flex flex-wrap items-center justify-between gap-5 border-t border-white/25 pt-6">
          <p className="font-brand text-sm font-semibold uppercase tracking-widest">Cluster &nbsp; × &nbsp; {brand}</p>
          <p className="text-xs text-white/75">Propuesta conceptual de colaboración comercial</p>
        </section>
      </section>
    </footer>
  </main></VStack></LayoutContent>} />;
}
