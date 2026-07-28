import { supabase } from './supabase';

// ============ TYPES ============
export interface Berita {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
}

export interface Produk {
  id: string;
  name: string;
  category: string;
  image: string;
  price: string;
  seller: string;
  whatsapp: string;
  description: string;
}

export interface PerangkatDesa {
  id: string;
  name: string;
  position: string;
  period?: string;
  image: string;
}

export interface Statistik {
  id: string;
  category: string;
  label: string;
  value: number;
  year: number;
}

export interface LayananSurat {
  id: string;
  jenis: string;
  nama: string;
  nik: string;
  alamat: string;
  keperluan: string;
  status: string;
  created_at: string;
}

// ============ FALLBACK DATA ============
export const fallbackBerita: Berita[] = [
  {
    id: '1',
    title: 'Program Pembinaan Bank Sampah',
    slug: 'program-pembinaan',
    excerpt: 'Pemerintah Kabupaten Bekasi melalui Dinas Lingkungan Hidup menyelenggarakan Program Pembinaan Pembentukan Bank Sampah Baru Tingkat RW.',
    content: 'Dalam rangka mendorong pengelolaan sampah berbasis masyarakat, Pemerintah Kabupaten Bekasi melalui Dinas Lingkungan Hidup menyelenggarakan Program Pembinaan Pembentukan Bank Sampah Baru Tingkat RW Se-Kabupaten Bekasi.',
    image: '/images/placeholder.jpg',
    date: '19 Januari 2026',
  },
  {
    id: '2',
    title: 'Musyawarah Perencanaan Pembangunan Desa',
    slug: 'musrenbang-desa',
    excerpt: 'Musrenbangdes tahun 2026 dihadiri seluruh elemen masyarakat untuk merumuskan prioritas pembangunan desa.',
    content: 'Musyawarah Perencanaan Pembangunan Desa (Musrenbangdes) tahun 2026 telah dilaksanakan dengan sukses.',
    image: '/images/placeholder.jpg',
    date: '15 Februari 2026',
  },
  {
    id: '3',
    title: 'Pelatihan Digital Marketing untuk UMKM',
    slug: 'pelatihan-umkm',
    excerpt: 'Pelatihan digital marketing bagi pelaku UMKM desa untuk meningkatkan penjualan melalui platform online.',
    content: 'Pemerintah Desa mengadakan pelatihan digital marketing bagi pelaku UMKM desa.',
    image: '/images/placeholder.jpg',
    date: '3 Maret 2026',
  },
];

export const fallbackProduk: Produk[] = [
  {
    id: '1',
    name: 'Amel Chicken',
    category: 'Makanan',
    image: '/images/placeholder.jpg',
    price: 'Hubungi Penjual',
    seller: 'Ibu Amel',
    whatsapp: '628123456789',
    description: 'Ayam goreng crispy dengan bumbu rahasia khas desa yang lezat.',
  },
  {
    id: '2',
    name: 'Warung Ibu Sofiah',
    category: 'Makanan',
    image: '/images/placeholder.jpg',
    price: 'Hubungi Penjual',
    seller: 'Ibu Sofiah',
    whatsapp: '628123456790',
    description: 'Aneka masakan rumahan dengan cita rasa tradisional.',
  },
  {
    id: '3',
    name: 'Kopi Madura Ridho',
    category: 'Minuman',
    image: '/images/placeholder.jpg',
    price: 'Hubungi Penjual',
    seller: 'Pak Ridho',
    whatsapp: '628123456791',
    description: 'Kopi tubruk khas Madura dengan rasa yang kuat dan harum.',
  },
  {
    id: '4',
    name: 'Warung Bu Tasih',
    category: 'Makanan',
    image: '/images/placeholder.jpg',
    price: 'Hubungi Penjual',
    seller: 'Ibu Tasih',
    whatsapp: '628123456792',
    description: 'Aneka jajanan tradisional dan makanan ringan.',
  },
  {
    id: '5',
    name: 'Keripik Singkong Bu Ani',
    category: 'Makanan Ringan',
    image: '/images/placeholder.jpg',
    price: 'Rp 15.000',
    seller: 'Ibu Ani',
    whatsapp: '628123456793',
    description: 'Keripik singkong renyah dengan berbagai rasa.',
  },
  {
    id: '6',
    name: 'Jamu Tradisional',
    category: 'Minuman',
    image: '/images/placeholder.jpg',
    price: 'Rp 10.000',
    seller: 'Ibu Rina',
    whatsapp: '628123456794',
    description: 'Jamu segar tradisional berkhasiat untuk kesehatan.',
  },
  {
    id: '7',
    name: 'Telur Ayam Kampung',
    category: 'Peternakan',
    image: '/images/placeholder.jpg',
    price: 'Rp 35.000/kg',
    seller: 'Pak Dedi',
    whatsapp: '628123456795',
    description: 'Telur ayam kampung segar langsung dari peternak.',
  },
  {
    id: '8',
    name: 'Sayuran Organik',
    category: 'Pertanian',
    image: '/images/placeholder.jpg',
    price: 'Rp 5.000/ikat',
    seller: 'Pak Slamet',
    whatsapp: '628123456796',
    description: 'Sayuran organik segar dari kebun warga desa.',
  },
];

export const fallbackPerangkatDesa: PerangkatDesa[] = [
  {
    id: '1',
    name: 'H. Tamin Komarudin',
    position: 'Kepala Desa',
    period: 'Periode 2018-2024',
    image: '/images/perangkat/kades.jpg',
  },
  {
    id: '2',
    name: 'Dian Indriani',
    position: 'Sekretaris Desa',
    image: '/images/perangkat/sekdes.jpg',
  },
  {
    id: '3',
    name: 'Pratiwi Fajriah Jahroh',
    position: 'Kaur Keuangan',
    image: '/images/perangkat/kaur-keuangan.jpg',
  },
  {
    id: '4',
    name: 'Edi Supriyadi',
    position: 'Kaur Perencanaan',
    image: '/images/perangkat/kaur-perencanaan.jpg',
  },
  {
    id: '5',
    name: 'Asmat',
    position: 'Kaur Umum',
    image: '/images/perangkat/kaur-umum.jpg',
  },
  {
    id: '6',
    name: 'Acep Sutopo',
    position: 'Kasi Pemerintahan',
    image: '/images/perangkat/kasi-pemerintahan.jpg',
  },
  {
    id: '7',
    name: 'Unang',
    position: 'Kasi Pelayanan',
    image: '/images/perangkat/kasi-pelayanan.jpg',
  },
  {
    id: '8',
    name: 'Roan Bahrudin',
    position: 'Kasi Kesra',
    image: '/images/perangkat/kasi-kesra.jpg',
  },
];

export const fallbackStatistik: Statistik[] = [
  { id: '1', category: 'gender', label: 'Laki-laki', value: 3641, year: 2026 },
  { id: '2', category: 'gender', label: 'Perempuan', value: 3831, year: 2026 },
  { id: 'kk', category: 'penduduk', label: 'Kepala Keluarga', value: 2312, year: 2026 },
  { id: '3', category: 'ekonomi', label: 'Keluarga Pengguna PLN', value: 2645, year: 2025 },
  { id: '4', category: 'sarana', label: 'Mushola', value: 18, year: 2025 },
  { id: '5', category: 'sarana', label: 'Masjid', value: 8, year: 2025 },
  { id: '6', category: 'wilayah', label: 'Rukun Tetangga (RT)', value: 16, year: 2025 },
  { id: '7', category: 'wilayah', label: 'Rukun Warga (RW)', value: 7, year: 2025 },
  { id: '8', category: 'wilayah', label: 'Luas Wilayah (km²)', value: 7.01, year: 2026 },
];

// ============ DATA FETCHERS ============
export async function getBerita(): Promise<Berita[]> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('berita')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(3);
      if (!error && data && data.length > 0) return data;
    } catch { /* fallback */ }
  }
  return fallbackBerita;
}

export async function getProduk(): Promise<Produk[]> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('produk')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && data && data.length > 0) return data;
    } catch { /* fallback */ }
  }
  return fallbackProduk;
}

export async function getPerangkatDesa(): Promise<PerangkatDesa[]> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('perangkat_desa')
        .select('*')
        .order('id', { ascending: true });
      if (!error && data && data.length > 0) return data;
    } catch { /* fallback */ }
  }
  return fallbackPerangkatDesa;
}

export async function getStatistik(): Promise<Statistik[]> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('statistik')
        .select('*')
        .order('value', { ascending: false });
      if (!error && data && data.length > 0) return data;
    } catch { /* fallback */ }
  }
  return fallbackStatistik;
}

export async function submitLayananSurat(formData: Omit<LayananSurat, 'id' | 'status' | 'created_at'>): Promise<{ success: boolean; message: string }> {
  if (supabase) {
    try {
      const { error } = await supabase
        .from('layanan_surat')
        .insert([{ ...formData, status: 'pending' }]);
      if (!error) return { success: true, message: 'Pengajuan surat berhasil dikirim! Silakan tunggu konfirmasi dari perangkat desa.' };
      return { success: false, message: 'Gagal mengirim pengajuan. Silakan coba lagi.' };
    } catch {
      return { success: false, message: 'Terjadi kesalahan. Silakan coba lagi nanti.' };
    }
  }
  // Demo mode - simulate success
  return { success: true, message: 'Pengajuan surat berhasil dikirim! (Mode demo - Supabase belum dikonfigurasi)' };
}
