// berita-store.ts — Client-side localStorage CRUD for articles
// Images are stored separately in IndexedDB (via image-store.ts)

import { saveImage, deleteImage, compressDataUrl } from './image-store';

export interface BeritaItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string; // Path like '/images/placeholder.jpg' or 'idb:img_xxx' for IndexedDB
  date: string;
  createdAt: number; // timestamp for sorting
}

const STORAGE_KEY = 'desa_berita';
const SEEDED_KEY = 'desa_berita_seeded';

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
    .substring(0, 80);
}

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 8);
}

export function getAllBerita(): BeritaItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as BeritaItem[];
  } catch {
    return [];
  }
}

export function getBeritaBySlug(slug: string): BeritaItem | undefined {
  return getAllBerita().find((b) => b.slug === slug);
}

/** Save image to IndexedDB and return the reference key */
async function storeImageIfNeeded(imageData: string, itemId: string): Promise<string> {
  if (!imageData || imageData.startsWith('/') || imageData.startsWith('idb:') || imageData.startsWith('http')) {
    return imageData || '/images/placeholder.jpg';
  }
  
  // It's a base64 data URL — compress and save to IndexedDB
  const imageKey = `berita_${itemId}`;
  const compressed = await compressDataUrl(imageData, 800, 0.7);
  await saveImage(imageKey, compressed);
  return `idb:${imageKey}`;
}

export async function addBerita(data: { title: string; excerpt: string; content: string; image: string; date: string }): Promise<BeritaItem> {
  const all = getAllBerita();
  const id = generateId();
  
  // Generate unique slug
  let slug = generateSlug(data.title);
  const existingSlugs = all.map((b) => b.slug);
  if (existingSlugs.includes(slug)) {
    slug = slug + '-' + id.substring(0, 4);
  }

  const imageRef = await storeImageIfNeeded(data.image, id);

  const newBerita: BeritaItem = {
    id,
    slug,
    title: data.title,
    excerpt: data.excerpt,
    content: data.content,
    image: imageRef,
    date: data.date,
    createdAt: Date.now(),
  };

  all.unshift(newBerita); // add to beginning
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  return newBerita;
}

export async function deleteBerita(id: string): Promise<void> {
  const berita = getBeritaById(id);
  if (berita?.image?.startsWith('idb:')) {
    const key = berita.image.replace('idb:', '');
    await deleteImage(key);
  }
  const all = getAllBerita().filter((b) => b.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

export function getBeritaById(id: string): BeritaItem | undefined {
  return getAllBerita().find((b) => b.id === id);
}

export async function updateBerita(id: string, data: { title: string; excerpt: string; content: string; image: string; date: string }): Promise<BeritaItem | null> {
  const all = getAllBerita();
  const index = all.findIndex((b) => b.id === id);
  if (index === -1) return null;

  let imageRef = data.image;
  if (imageRef) {
    imageRef = await storeImageIfNeeded(imageRef, id);
  }

  all[index] = {
    ...all[index],
    title: data.title,
    excerpt: data.excerpt,
    content: data.content,
    image: imageRef || all[index].image,
    date: data.date,
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  return all[index];
}

// Seed with fallback data if never seeded before (only run once ever)
export function seedBeritaIfEmpty(): void {
  if (typeof window === 'undefined') return;
  // If we've already seeded before, don't do it again — even if list is empty
  if (localStorage.getItem(SEEDED_KEY)) return;
  const all = getAllBerita();
  if (all.length > 0) {
    // Data already exists (e.g. from previous version), mark as seeded
    localStorage.setItem(SEEDED_KEY, '1');
    return;
  }

  const seeds: BeritaItem[] = [
    {
      id: 'seed-1',
      title: 'Program Pembinaan Bank Sampah',
      slug: 'program-pembinaan',
      excerpt: 'Pemerintah Kabupaten Bekasi melalui Dinas Lingkungan Hidup menyelenggarakan Program Pembinaan Pembentukan Bank Sampah Baru Tingkat RW.',
      content: 'Dalam rangka mendorong pengelolaan sampah berbasis masyarakat, Pemerintah Kabupaten Bekasi melalui Dinas Lingkungan Hidup menyelenggarakan Program Pembinaan Pembentukan Bank Sampah Baru Tingkat RW Se-Kabupaten Bekasi.\n\nProgram ini bertujuan untuk meningkatkan kesadaran masyarakat dalam pengelolaan sampah secara mandiri, mengurangi volume sampah yang masuk ke TPA, serta memberdayakan ekonomi warga melalui daur ulang sampah.\n\nKegiatan dilaksanakan di Balai Desa Sukalaksana dan dihadiri oleh perwakilan seluruh RW di wilayah desa. Para peserta mendapatkan pelatihan tentang teknik pemilahan sampah, pengelolaan bank sampah, dan cara menghitung nilai ekonomis dari sampah yang terkumpul.\n\nKepala Desa Sukalaksana, H. Tamin Komarudin, menyambut baik program ini dan berharap seluruh RW dapat segera membentuk bank sampah di wilayahnya masing-masing.',
      image: '/images/placeholder.jpg',
      date: '19 Januari 2026',
      createdAt: Date.now() - 3 * 86400000,
    },
    {
      id: 'seed-2',
      title: 'Musyawarah Perencanaan Pembangunan Desa',
      slug: 'musrenbang-desa',
      excerpt: 'Musrenbangdes tahun 2026 dihadiri seluruh elemen masyarakat untuk merumuskan prioritas pembangunan desa.',
      content: 'Musyawarah Perencanaan Pembangunan Desa (Musrenbangdes) tahun 2026 telah dilaksanakan dengan sukses di Balai Desa Sukalaksana.\n\nKegiatan yang dihadiri oleh seluruh elemen masyarakat ini membahas berbagai aspek pembangunan desa, mulai dari infrastruktur jalan, fasilitas pendidikan, kesehatan, hingga program pemberdayaan ekonomi masyarakat.\n\nBeberapa program prioritas yang disepakati dalam Musrenbangdes kali ini antara lain:\n1. Perbaikan jalan desa sepanjang 2 km di wilayah RW 05 dan RW 07\n2. Pembangunan pos pelayanan terpadu (Posyandu) di RW 03\n3. Program pelatihan keterampilan digital untuk pemuda desa\n4. Pengembangan pasar desa untuk mendukung UMKM lokal\n\nSeluruh peserta musyawarah menyampaikan aspirasi dan harapan mereka untuk pembangunan desa yang lebih baik di tahun mendatang.',
      image: '/images/placeholder.jpg',
      date: '15 Februari 2026',
      createdAt: Date.now() - 2 * 86400000,
    },
    {
      id: 'seed-3',
      title: 'Pelatihan Digital Marketing untuk UMKM',
      slug: 'pelatihan-umkm',
      excerpt: 'Pelatihan digital marketing bagi pelaku UMKM desa untuk meningkatkan penjualan melalui platform online.',
      content: 'Pemerintah Desa Sukalaksana bekerja sama dengan Tim KKN Universitas mengadakan pelatihan digital marketing bagi pelaku UMKM desa.\n\nPelatihan ini bertujuan untuk meningkatkan kemampuan para pelaku UMKM dalam memasarkan produk mereka melalui platform digital seperti media sosial, marketplace, dan website.\n\nMateri yang diberikan dalam pelatihan meliputi:\n- Teknik fotografi produk menggunakan smartphone\n- Cara membuat konten menarik untuk media sosial\n- Strategi pemasaran di marketplace (Shopee, Tokopedia)\n- Pengelolaan keuangan usaha sederhana\n\nSebanyak 30 pelaku UMKM dari berbagai bidang usaha mengikuti pelatihan yang berlangsung selama 2 hari ini. Para peserta sangat antusias dan berharap pelatihan serupa dapat dilaksanakan secara berkala.',
      image: '/images/placeholder.jpg',
      date: '3 Maret 2026',
      createdAt: Date.now() - 1 * 86400000,
    },
  ];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(seeds));
  localStorage.setItem(SEEDED_KEY, '1');
}
