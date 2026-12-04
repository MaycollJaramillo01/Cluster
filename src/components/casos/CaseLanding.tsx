import { Link } from '@/i18n/navigation';
import { PageHero } from '@/components/blocks/PageHero';
import { CTASection } from '@/components/blocks/CTASection';
import { Section, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { Icon } from '@/components/ui/Icon';
import type { CaseStudy } from '@/lib/site';
import type { CaseLandingLabels, CaseLandingStory } from '@/lib/case-landings';

export function CaseLanding({
  study,
  story,
  labels,
  others,
}: {
  study: CaseStudy;
  story: CaseLandingStory;
  labels: CaseLandingLabels;
  others: CaseStudy[];
}) {
  return (
    <>
      <PageHero
        eyebrow={study.industry}
        title={study.client}
        subtitle={study.summary}
        whatsappMessage={story.whatsapp}
        visual={
          study.video ? (
            <video
              className="absolute inset-0 h-full w-full bg-ink-950 object-cover object-[center_18%]"
              controls
              playsInline
              preload="metadata"
              poster={story.heroPoster ?? study.image}
              aria-label={`Testimonio de ${study.client}`}
            >
              <source src={story.heroVideo ?? study.video} type="video/mp4" />
            </video>
          ) : undefined
        }
        image={
          study.video
            ? undefined
            : { src: study.image, alt: `${study.client}, ${study.industry}` }
        }
      >
        <p className="mt-8 flex items-center gap-4">
          <span className="font-display text-5xl leading-none text-accent">{study.metric.value}</span>
          <span className="max-w-[14rem] text-sm leading-snug text-muted">{study.metric.label}</span>
        </p>
      </PageHero>

      <Section tone="light">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <SectionHeading eyebrow={labels.beforeEyebrow} title={labels.beforeTitle} />
          <Reveal>
            <p className="text-xl leading-relaxed text-ink-900/80 sm:text-2xl">{story.before}</p>
          </Reveal>
        </div>
      </Section>

      <Section tone="soft">
        <SectionHeading
          eyebrow={labels.conclusionsEyebrow}
          title={labels.conclusionsTitle}
          titleClass="text-4xl text-fg sm:text-5xl lg:text-6xl"
        />
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {story.conclusions.map((item, index) => (
            <Reveal as="li" delay={index * 80} key={item.title}>
              <article className="flex h-full flex-col border border-ink-900/10 bg-paper p-6 sm:p-7">
                <span className="font-mono text-xs font-semibold tracking-[0.16em] text-accent">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 text-2xl leading-none text-ink-950">{item.title}</h3>
                <p className="mt-4 text-[16px] leading-relaxed text-ink-900/75">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="light">
        <SectionHeading eyebrow={labels.closeTitle} title={study.title} />
        <Reveal>
          <p className="mt-8 max-w-3xl text-xl leading-relaxed text-ink-900/80">{story.close}</p>
        </Reveal>
        <div className="mt-8 flex flex-wrap gap-2">
          {study.services.map((service) => (
            <span
              key={service}
              className="bg-ink-950/[0.06] px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink-900/65"
            >
              {service}
            </span>
          ))}
        </div>
        {study.instagram ? (
          <a
            href={study.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 border-b border-ink-950 pb-1 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-950"
          >
            {labels.instagram}
            <Icon name="arrow-right" size={16} />
          </a>
        ) : null}
      </Section>

      {others.length > 0 ? (
        <Section tone="soft">
          <SectionHeading
            eyebrow={labels.otherTitle}
            title={labels.otherTitle}
            titleClass="text-4xl text-fg sm:text-5xl"
          />
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {others.map((other) => (
              <li key={other.slug}>
                <Link
                  href={`/casos-de-exito/${other.slug}`}
                  className="flex items-center justify-between gap-4 border border-ink-900/10 bg-paper px-5 py-4 transition hover:border-ink-900/30"
                >
                  <span>
                    <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
                      {other.industry}
                    </span>
                    <span className="mt-1 block font-display text-2xl leading-none text-ink-950">
                      {other.client}
                    </span>
                  </span>
                  <Icon name="arrow-right" size={18} />
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <CTASection title={labels.ctaTitle} whatsappMessage={story.whatsapp} />
    </>
  );
}
