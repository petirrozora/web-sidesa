import { suratList, getSuratBySlug } from '@/lib/surat-data';
import SuratDetailClient from './SuratDetailClient';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return suratList.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const surat = getSuratBySlug(resolvedParams.slug);
  if (!surat) return { title: 'Tidak Ditemukan' };
  return {
    title: `${surat.title} — Layanan Desa Sukalaksana`,
    description: surat.shortDesc,
  };
}

export default async function SuratDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const surat = getSuratBySlug(resolvedParams.slug);
  if (!surat) notFound();
  return <SuratDetailClient surat={surat} />;
}
