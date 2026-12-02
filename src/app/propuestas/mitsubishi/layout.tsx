import type { Metadata } from 'next';
import { body, display } from '@/lib/fonts';
import { AnalyticsTags } from '@/components/clinicas-esteticas/AnalyticsTags';

export const metadata: Metadata = {
  title: 'Fuera de Ruta — Cluster × Mitsubishi',
  robots: { index: false, follow: false },
};

export default function ProposalLayout({ children }: { children: React.ReactNode }) {
  return <html lang="es" className={`${body.variable} ${display.variable}`}><body className="bg-ink-950 font-sans text-paper antialiased"><AnalyticsTags />{children}</body></html>;
}
