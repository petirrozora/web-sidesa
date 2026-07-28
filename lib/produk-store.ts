// produk-store.ts — Client-side localStorage CRUD for UMKM products
// Images are stored separately in IndexedDB (via image-store.ts)

import { saveImage, deleteImage, compressDataUrl } from './image-store';

export interface ProdukItem {
  id: string;
  name: string;
  category: string;
  image: string; // Can be a path like '/images/placeholder.jpg' or 'idb:img_xxx' for IndexedDB
  price: string;
  seller: string;
  description: string;
  createdAt: number;
}

const STORAGE_KEY = 'desa_produk';

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 8);
}

export function getAllProduk(): ProdukItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as ProdukItem[];
  } catch {
    return [];
  }
}

export function getProdukById(id: string): ProdukItem | undefined {
  return getAllProduk().find((p) => p.id === id);
}

/** Save image to IndexedDB and return the reference key */
async function storeImageIfNeeded(imageData: string, itemId: string): Promise<string> {
  // If it's already a path or idb ref, return as-is
  if (!imageData || imageData.startsWith('/') || imageData.startsWith('idb:') || imageData.startsWith('http')) {
    return imageData || '/images/placeholder.jpg';
  }
  
  // It's a base64 data URL — compress and save to IndexedDB
  const imageKey = `produk_${itemId}`;
  const compressed = await compressDataUrl(imageData, 800, 0.7);
  await saveImage(imageKey, compressed);
  return `idb:${imageKey}`;
}

export async function addProduk(data: Omit<ProdukItem, 'id' | 'createdAt'>): Promise<ProdukItem> {
  const id = generateId();
  const imageRef = await storeImageIfNeeded(data.image, id);
  
  const all = getAllProduk();
  const newProduk: ProdukItem = {
    ...data,
    id,
    image: imageRef,
    createdAt: Date.now(),
  };
  all.unshift(newProduk);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  return newProduk;
}

export async function updateProduk(id: string, data: Partial<Omit<ProdukItem, 'id' | 'createdAt'>>): Promise<void> {
  let imageRef = data.image;
  if (imageRef) {
    imageRef = await storeImageIfNeeded(imageRef, id);
  }
  
  const all = getAllProduk().map((p) => (p.id === id ? { ...p, ...data, ...(imageRef ? { image: imageRef } : {}) } : p));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

export async function deleteProduk(id: string): Promise<void> {
  const produk = getProdukById(id);
  if (produk?.image?.startsWith('idb:')) {
    const key = produk.image.replace('idb:', '');
    await deleteImage(key);
  }
  const all = getAllProduk().filter((p) => p.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

export function seedProdukIfEmpty(): void {
  if (typeof window === 'undefined') return;
  const all = getAllProduk();
  if (all.length > 0) return;

  const seeds: ProdukItem[] = [
    {
      id: 'seed-p1',
      name: 'Amel Chicken',
      category: 'Makanan',
      image: '/images/placeholder.jpg',
      price: 'Hubungi Penjual',
      seller: 'Ibu Amel',
      description: 'Ayam goreng crispy dengan bumbu rahasia khas desa yang lezat.',
      createdAt: Date.now() - 7 * 86400000,
    },
    {
      id: 'seed-p2',
      name: 'Warung Ibu Sofiah',
      category: 'Makanan',
      image: '/images/placeholder.jpg',
      price: 'Hubungi Penjual',
      seller: 'Ibu Sofiah',
      description: 'Aneka masakan rumahan dengan cita rasa tradisional.',
      createdAt: Date.now() - 6 * 86400000,
    },
    {
      id: 'seed-p3',
      name: 'Kopi Madura Ridho',
      category: 'Minuman',
      image: '/images/placeholder.jpg',
      price: 'Hubungi Penjual',
      seller: 'Pak Ridho',
      description: 'Kopi tubruk khas Madura dengan rasa yang kuat dan harum.',
      createdAt: Date.now() - 5 * 86400000,
    },
    {
      id: 'seed-p4',
      name: 'Warung Bu Tasih',
      category: 'Makanan',
      image: '/images/placeholder.jpg',
      price: 'Hubungi Penjual',
      seller: 'Ibu Tasih',
      description: 'Aneka jajanan tradisional dan makanan ringan.',
      createdAt: Date.now() - 4 * 86400000,
    },
    {
      id: 'seed-p5',
      name: 'Keripik Singkong Bu Ani',
      category: 'Makanan Ringan',
      image: '/images/placeholder.jpg',
      price: 'Rp 15.000',
      seller: 'Ibu Ani',
      description: 'Keripik singkong renyah dengan berbagai rasa.',
      createdAt: Date.now() - 3 * 86400000,
    },
    {
      id: 'seed-p6',
      name: 'Jamu Tradisional',
      category: 'Minuman',
      image: '/images/placeholder.jpg',
      price: 'Rp 10.000',
      seller: 'Ibu Rina',
      description: 'Jamu segar tradisional berkhasiat untuk kesehatan.',
      createdAt: Date.now() - 2 * 86400000,
    },
    {
      id: 'seed-p7',
      name: 'Telur Ayam Kampung',
      category: 'Peternakan',
      image: '/images/placeholder.jpg',
      price: 'Rp 35.000/kg',
      seller: 'Pak Dedi',
      description: 'Telur ayam kampung segar langsung dari peternak.',
      createdAt: Date.now() - 1 * 86400000,
    },
    {
      id: 'seed-p8',
      name: 'Sayuran Organik',
      category: 'Pertanian',
      image: '/images/placeholder.jpg',
      price: 'Rp 5.000/ikat',
      seller: 'Pak Slamet',
      description: 'Sayuran organik segar dari kebun warga desa.',
      createdAt: Date.now(),
    },
  ];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(seeds));
}
