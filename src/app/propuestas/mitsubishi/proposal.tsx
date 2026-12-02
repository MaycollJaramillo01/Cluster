'use client';

import { useEffect } from 'react';
import { Layout, LayoutContent, VStack } from '@astryxdesign/core/Layout';
import { trackEvent } from '@/lib/analytics';
import { interviews } from './interviews';
import { ProposalVideo } from './ProposalVideo';

const experience = [
  ['01', 'Una conversación que arranca en el camino.', 'Dos personas, una L200 y el tiempo suficiente para ir más allá de las preguntas de siempre.', '/assets/mitsubishi/l200-drive-2-2x.webp'],
  ['02', 'La ruta pone el escenario.', 'La montaña, el camino de tierra y la L200 no son un fondo: son parte de lo que está pasando.', '/assets/mitsubishi/l200-drive-3-2x.webp'],
  ['03', 'La mejor parte viene después.', 'Al llegar, bajamos el ritmo. Una bebida, un paisaje y una conversación que sigue sin prisa.', '/assets/mitsubishi/l200-drive-6-2x.webp'],
];
const platforms = [
  { name: 'TikTok', stats: [['130,169', 'seguidores'], ['4.4 millones', 'visualizaciones · 28 días'], ['10.9 millones', 'visualizaciones · 60 días'], ['2.2 millones', 'espectadores · 28 días']] },
  { name: 'Instagram', stats: [['39,631', 'seguidores'], ['860,145', 'reproducciones · 30 días'], ['2,173,290', 'reproducciones · 90 días'], ['229,767', 'espectadores · 30 días']] },
  { name: 'Facebook', stats: [['1.2 millones', 'visualizaciones · 28 días'], ['4.7 millones', 'visualizaciones · 90 días'], ['604,000', 'espectadores · 28 días'], ['60 mil', 'interacciones · 28 días']] },
  { name: 'YouTube', stats: [['10,849', 'suscriptores'], ['46,300', 'visualizaciones · 28 días']] },
];
const benefits = [
  ['01', 'La L200 tiene un papel.', 'El vehículo lleva la historia hacia adelante y aparece en acción durante el recorrido.'],
  ['02', 'La marca vive la experiencia.', 'Mitsubishi acompaña conversaciones, paisajes y momentos que la audiencia elige ver.'],
  ['03', 'Una audiencia que ya está ahí.', 'Cada episodio se distribuye desde los canales digitales de Cluster.'],
  ['04', 'Podemos medir lo que pasa.', 'Alcance, reproducciones, retención e interacciones; y, si lo acordamos, consultas o pruebas de manejo.'],
];
const wrap = 'mx-auto max-w-container px-6 md:px-12';
const label = 'font-mono text-xs uppercase tracking-widest text-red-500';
const heading = 'font-brand text-4xl font-semibold leading-tight tracking-tight md:text-6xl';

export function Proposal({ videoUrl, captionsUrl, contactUrl }: { videoUrl: string; captionsUrl: string; contactUrl: string }) {
  useEffect(() => {
    trackEvent('mitsubishi_proposal_view');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.querySelector('[data-hero-image]')?.animate([{ transform: 'scale(1.08)' }, { transform: 'scale(1)' }], { duration: 2600, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' });
    document.querySelector('[data-marquee]')?.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-50%)' }], { duration: 22000, iterations: Infinity, easing: 'linear' });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.animate([{ opacity: 0, transform: 'translateY(32px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 850, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' });
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return <Layout content={<LayoutContent padding={0}><VStack gap={0}><main className="overflow-hidden bg-ink-950">
    <header className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-ink-900">
      <img data-hero-image src="/assets/mitsubishi/l200-drive-1-2x.webp" alt="Mitsubishi L200 recorriendo un camino de tierra" className="absolute inset-0 h-full w-full object-cover object-center opacity-40" />
      <section className={`${wrap} relative flex w-full items-center justify-between py-8`} aria-label="Propuesta de Cluster para Mitsubishi">
        <img src="/assets/logo-white.webp" alt="Cluster" className="h-6 w-auto object-contain" />
        <p className="font-brand text-xs font-semibold uppercase tracking-widest">× &nbsp; Mitsubishi</p>
      </section>
      <section data-reveal className={`${wrap} relative w-full py-20 md:py-28`}>
        <p className={label}>Una idea para Mitsubishi Honduras</p>
        <h1 className="mt-6 max-w-5xl font-display text-7xl leading-none tracking-normal sm:text-8xl md:text-9xl">FUERA DE RUTA</h1>
        <p className="mt-6 max-w-3xl font-brand text-2xl font-medium leading-tight md:text-4xl">Las buenas historias no toman la ruta de siempre.</p>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/80 md:text-lg">Una personalidad hondureña, una Mitsubishi L200 y una conversación que empieza en el camino.</p>
        <a href="#propuesta" className="mt-8 inline-flex min-h-12 items-center gap-6 bg-red-700 px-6 py-4 font-brand text-sm font-semibold text-white hover:bg-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">Vea la idea <b aria-hidden="true">↓</b></a>
      </section>
      <p className={`${wrap} relative w-full pb-6 text-xs text-paper/70`}>Una propuesta conceptual de Cluster para Mitsubishi.</p>
    </header>
    <section aria-hidden="true" className="overflow-hidden bg-red-700 py-5 text-white"><p data-marquee className="w-max whitespace-nowrap font-display text-5xl leading-none tracking-wide md:text-7xl">UNA L200 &nbsp; / &nbsp; UNA HISTORIA &nbsp; / &nbsp; UN CAMINO &nbsp; / &nbsp; UNA L200 &nbsp; / &nbsp; UNA HISTORIA &nbsp; / &nbsp; UN CAMINO &nbsp; / &nbsp;</p></section>
    <section id="propuesta" data-reveal className={`${wrap} scroll-mt-8 py-20 md:py-32`}>
      <p className={label}>01 / La propuesta</p>
      <h2 className={`${heading} mt-5 max-w-4xl`}>Alejandra, tenemos una idea para la L200.</h2>
      {videoUrl && <ProposalVideo videoUrl={videoUrl} captionsUrl={captionsUrl} />}
      <p className="mt-8 max-w-3xl font-brand text-xl leading-relaxed md:text-2xl">No vamos a detener la historia para hablar del vehículo. <strong>La L200 será parte de la historia.</strong></p>
    </section>
    <section data-reveal className="bg-paper py-20 text-ink md:py-32">
      <section className={wrap}>
        <p className={label}>02 / La experiencia</p><h2 className={`${heading} mt-5 max-w-4xl`}>El camino cambia la conversación.</h2>
        <section className="mt-16 grid gap-16">
          {experience.map(([number, title, description, image]) => <article data-reveal key={number} className="grid items-center gap-8 border-t border-ink/20 pt-6 md:grid-cols-2 md:gap-16"><img src={image} alt="" className="aspect-video w-full object-cover" loading="lazy" /><section><p className="font-mono text-xs text-red-700">CAPÍTULO {number} / 03</p><h3 className="mt-5 max-w-lg font-brand text-3xl font-semibold leading-tight md:text-5xl">{title}</h3><p className="mt-5 max-w-md text-lg leading-relaxed text-ink/70">{description}</p></section></article>)}
        </section>
        <p className="mt-6 text-xs text-ink/60">Imágenes de la L200 facilitadas por el equipo para esta propuesta conceptual.</p><p className="mt-16 max-w-3xl border-t border-ink/20 pt-8 font-brand text-xl leading-relaxed md:text-2xl">Un invitado. Un camino. Honduras al otro lado de la ventana.</p>
      </section>
    </section>
    <section className={`${wrap} py-20 md:py-32`}><p className={label}>03 / El valor para Mitsubishi</p><h2 className={`${heading} mt-5 max-w-4xl`}>La L200 no sería un anuncio. Sería parte del viaje.</h2><p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/70">Una forma de acercarla a la audiencia a través de algo que quiere ver: una buena conversación en un lugar al que vale la pena llegar.</p>
      <section className="mt-14 grid gap-x-12 md:grid-cols-2">{benefits.map(([number, title, description]) => <article key={number} className="border-t border-paper/20 py-8"><p className="font-mono text-xs text-red-500">{number}</p><h3 className="mt-4 font-brand text-2xl font-semibold">{title}</h3><p className="mt-4 max-w-lg leading-relaxed text-paper/70">{description}</p></article>)}</section>
    </section>
    <section data-reveal className={`${wrap} py-20 md:py-32`}>
      <p className={label}>04 / Nuestra experiencia</p><h2 className={`${heading} mt-5 max-w-4xl`}>Ya sabemos salir del estudio.</h2>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/70">Estas son algunas de las conversaciones de Cluster que el equipo seleccionó para esta propuesta.</p>
      <section className="mt-12 grid gap-8 md:grid-cols-2">{interviews.map(interview => <article key={interview.id} className="border-t border-paper/20 pt-5"><details><summary className="cursor-pointer list-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-white" onClick={() => trackEvent('mitsubishi_interview_open', { interview: interview.id })}><p className="font-mono text-xs uppercase tracking-widest text-red-500">Entrevista / Cluster</p><h3 className="mt-6 font-brand text-2xl font-semibold">{interview.title} <b aria-hidden="true">↗</b></h3><p className="mt-2 text-sm text-paper/60">Ver entrevista</p></summary><iframe className="mt-4 aspect-video w-full" src={`https://www.youtube-nocookie.com/embed/${interview.id}`} title={interview.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /><a className="mt-3 inline-block text-sm underline" href={`https://www.youtube.com/watch?v=${interview.id}`} target="_blank" rel="noreferrer">Abrir en YouTube</a></details></article>)}</section>
      <section className="mt-14 border-t border-paper/20 pt-8"><h3 className="font-brand text-xl font-semibold">Más momentos en Instagram</h3><p className="mt-2 text-sm text-paper/60">Cinco clips seleccionados por el equipo de Cluster.</p><ul className="mt-5 flex flex-wrap gap-3">{['DgbVLfAhZoW', 'DgYyK0jBuzh', 'DgYlIhVRPj1', 'Df7h7SsPyPY', 'DcRwTY6lC7d'].map((id, index) => <li key={id}><a href={`https://www.instagram.com/reel/${id}/`} target="_blank" rel="noreferrer" className="inline-flex border border-paper/30 px-4 py-3 text-sm hover:border-paper" onClick={() => trackEvent('mitsubishi_instagram_clip_click', { clip: id })}>Ver clip {index + 1} ↗</a></li>)}</ul></section>
    </section>
    <section className="bg-paper py-20 text-ink md:py-32"><section className={wrap}>
      <p className={label}>05 / Nuestra audiencia</p><h2 className={`${heading} mt-5 max-w-4xl`}>Una audiencia que ya nos ve.</h2>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">Estas son las personas y reproducciones que Cluster registra en sus canales. Cada plataforma cuenta por separado.</p>
      <section className="mt-16 grid gap-x-12 gap-y-12 md:grid-cols-2">{platforms.map(platform => <article key={platform.name} className="border-t border-ink/30 pt-5"><h3 className="font-brand text-xl font-semibold">{platform.name}</h3><dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8">{platform.stats.map(([value, description]) => <section key={description}><dt className="font-brand text-2xl font-semibold md:text-3xl">{value}</dt><dd className="mt-1 text-sm text-ink/70">{description}</dd></section>)}</dl></article>)}</section>
      <section className="mt-16 border-t border-ink/30 pt-8"><h3 className="font-brand text-xl font-semibold">Perfil de audiencia en Instagram</h3><p className="mt-4 leading-loose text-ink/70">Honduras <strong className="text-ink">23%</strong> · Estados Unidos <strong className="text-ink">22.3%</strong> · México <strong className="text-ink">7.7%</strong><br />Hombres <strong className="text-ink">57.3%</strong> · Mujeres <strong className="text-ink">42.7%</strong></p></section>
      <p className="mt-10 text-xs text-ink/60">Estadísticas proporcionadas por Cluster al 21 de noviembre de 2026. Las visualizaciones son globales y las audiencias pueden coincidir entre plataformas.</p>
    </section></section>
    <footer data-reveal className="relative bg-ink-900 py-24 md:py-40"><img src="/assets/mitsubishi/l200-drive-6-2x.webp" alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" /><section className={`${wrap} relative`}><p className={label}>El próximo capítulo</p><h2 className={`${heading} mt-5 max-w-4xl`}>¿Y si hacemos este viaje juntos?</h2><p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/80">Alejandra, nos encantaría sentarnos con usted y explorar cómo darle vida a Fuera de Ruta junto a Mitsubishi en 2027.</p>{contactUrl ? <a href={contactUrl} onClick={() => trackEvent('mitsubishi_contact_click')} className="mt-8 inline-flex min-h-12 items-center bg-red-700 px-6 py-4 font-brand text-sm font-semibold text-white hover:bg-red-600">Hablemos de la idea →</a> : null}<p className="mt-24 font-brand text-sm font-semibold uppercase tracking-widest">Cluster &nbsp; × &nbsp; Mitsubishi</p><p className="mt-5 text-xs text-paper/60">Propuesta conceptual de colaboración comercial.</p></section></footer>
  </main></VStack></LayoutContent>} />;
}






