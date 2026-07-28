import { suratList, getSuratBySlug } from '@/lib/surat-data';
import SuratDetailClient from './SuratDetailClient';
import { notFound } from 'next/navigation';

export const dynamicParams = true;

export function generateStaticParams() {
  return suratList.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const surat = getSuratBySlug(resolvedParams.slug);
  if (!surat) return { title: 'Layanan Surat — Desa Sukalaksana' };
  return {
    title: `${surat.title} — Layanan Desa Sukalaksana`,
    description: surat.shortDesc,
  };
}

export default async function SuratDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const surat = getSuratBySlug(resolvedParams.slug);
  // For built-in surat, pass it directly. For custom surat (not found server-side),
  // pass the slug and let the client component look it up from localStorage.
  return <SuratDetailClient surat={surat || null} slug={resolvedParams.slug} />;
}
