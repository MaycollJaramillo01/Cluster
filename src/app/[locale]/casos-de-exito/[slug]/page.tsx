import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { CaseLanding } from '@/components/casos/CaseLanding';
import { JsonLd, breadcrumbSchema } from '@/components/seo/JsonLd';
import { routing } from '@/i18n/routing';
import { caseLandingLabels, getCaseLanding } from '@/lib/case-landings';
import { getLocalizedCaseStudies } from '@/lib/localized-content';
import { caseStudies, site } from '@/lib/site';

type PageParams = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    caseStudies.map((study) => ({ locale, slug: study.slug })),
  );
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { locale, slug } = await params;
  const messages = await getMessages({ locale });
  const study = getLocalizedCaseStudies(messages).find((item) => item.slug === slug);
  const story = getCaseLanding(slug, locale);
  const tc = await getTranslations({ locale, namespace: 'Common' });

  if (!study || !story) return { title: tc('planNotFound') };

  return {
    title: `${study.client} | ${study.title}`,
    description: story.close,
    alternates: { canonical: `/casos-de-exito/${study.slug}` },
    openGraph: {
      title: `${study.client} | Cluster Media`,
      description: story.close,
      images: [study.image],
    },
  };
}

export default async function CaseLandingPage({ params }: PageParams) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const tc = await getTranslations('Common');
  const tn = await getTranslations('Nav');
  const messages = await getMessages();
  const studies = getLocalizedCaseStudies(messages);
  const study = studies.find((item) => item.slug === slug);
  const story = getCaseLanding(slug, locale);

  if (!study || !story) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: tc('home'), url: site.url },
          { name: tn('cases'), url: `${site.url}/casos-de-exito` },
          { name: study.client, url: `${site.url}/casos-de-exito/${study.slug}` },
        ])}
      />
      <CaseLanding
        study={study}
        story={story}
        labels={caseLandingLabels(locale)}
        others={studies.filter((item) => item.slug !== study.slug)}
      />
    </>
  );
}
