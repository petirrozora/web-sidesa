import { saveImage, deleteImage, compressDataUrl } from './image-store';
import { supabase } from './supabase';

export interface ProdukItem {
  id: string;
  name: string;
  category: string;
  image: string; 
  price: string;
  seller: string;
  description: string;
  createdAt?: number;
  created_at?: string;
}

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 8);
}

export async function getAllProduk(): Promise<ProdukItem[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('produk')
    .select('*')
    .order('created_at', { ascending: false });
    
  if (error) {
    console.error('Error fetching produk:', error);
    return [];
  }
  return data as ProdukItem[];
}

export async function getProdukById(id: string): Promise<ProdukItem | undefined> {
  if (!supabase) return undefined;
  const { data, error } = await supabase
    .from('produk')
    .select('*')
    .eq('id', id)
    .single();
    
  if (error || !data) return undefined;
  return data as ProdukItem;
}

/** Save image to Supabase Storage and return the URL */
async function storeImageIfNeeded(imageData: string, itemId: string): Promise<string> {
  // If it's already a URL or path, return as-is
  if (!imageData || imageData.startsWith('/') || imageData.startsWith('http')) {
    return imageData || '/images/placeholder.jpg';
  }
  
  // It's a base64 data URL — save to Supabase Storage
  const imageKey = `produk_${itemId}`;
  const url = await saveImage(imageKey, imageData);
  return url;
}

export async function addProduk(data: Omit<ProdukItem, 'id' | 'createdAt' | 'created_at'>): Promise<ProdukItem> {
  if (!supabase) throw new Error('Supabase not configured');
  
  const id = generateId();
  const imageRef = await storeImageIfNeeded(data.image, id);
  
  const newProduk = {
    ...data,
    id,
    image: imageRef,
  };
  
  const { error } = await supabase.from('produk').insert([newProduk]);
  if (error) {
    console.error('Failed to add produk:', error);
    throw error;
  }
  
  return newProduk as ProdukItem;
}

export async function updateProduk(id: string, data: Partial<Omit<ProdukItem, 'id' | 'createdAt' | 'created_at'>>): Promise<void> {
  if (!supabase) throw new Error('Supabase not configured');
  
  let imageRef = data.image;
  if (imageRef) {
    imageRef = await storeImageIfNeeded(imageRef, id);
  }
  
  const updateData = { ...data };
  if (imageRef) updateData.image = imageRef;
  
  const { error } = await supabase.from('produk').update(updateData).eq('id', id);
  if (error) {
    console.error('Failed to update produk:', error);
    throw error;
  }
}

export async function deleteProduk(id: string): Promise<void> {
  if (!supabase) throw new Error('Supabase not configured');
  
  const produk = await getProdukById(id);
  // Delete image from storage if it's stored in Supabase
  if (produk?.image?.includes('public_images')) {
    const filename = produk.image.split('/').pop();
    if (filename) await deleteImage(filename);
  }
  
  const { error } = await supabase.from('produk').delete().eq('id', id);
  if (error) {
    console.error('Failed to delete produk:', error);
    throw error;
  }
}

export async function seedProdukIfEmpty(): Promise<void> {
  if (!supabase) return;
  const all = await getAllProduk();
  if (all.length > 0) return;

  const seeds = [
    {
      id: 'seed-p1',
      name: 'Amel Chicken',
      category: 'Makanan',
      image: '/images/placeholder.jpg',
      price: 'Hubungi Penjual',
      seller: 'Ibu Amel',
      description: 'Ayam goreng crispy dengan bumbu rahasia khas desa yang lezat.',
    },
    {
      id: 'seed-p2',
      name: 'Warung Ibu Sofiah',
      category: 'Makanan',
      image: '/images/placeholder.jpg',
      price: 'Hubungi Penjual',
      seller: 'Ibu Sofiah',
      description: 'Aneka masakan rumahan dengan cita rasa tradisional.',
    },
    {
      id: 'seed-p3',
      name: 'Kopi Madura Ridho',
      category: 'Minuman',
      image: '/images/placeholder.jpg',
      price: 'Hubungi Penjual',
      seller: 'Pak Ridho',
      description: 'Kopi tubruk khas Madura dengan rasa yang kuat dan harum.',
    },
    {
      id: 'seed-p4',
      name: 'Warung Bu Tasih',
      category: 'Makanan',
      image: '/images/placeholder.jpg',
      price: 'Hubungi Penjual',
      seller: 'Ibu Tasih',
      description: 'Aneka jajanan tradisional dan makanan ringan.',
    },
    {
      id: 'seed-p5',
      name: 'Keripik Singkong Bu Ani',
      category: 'Makanan Ringan',
      image: '/images/placeholder.jpg',
      price: 'Rp 15.000',
      seller: 'Ibu Ani',
      description: 'Keripik singkong renyah dengan berbagai rasa.',
    },
    {
      id: 'seed-p6',
      name: 'Jamu Tradisional',
      category: 'Minuman',
      image: '/images/placeholder.jpg',
      price: 'Rp 10.000',
      seller: 'Ibu Rina',
      description: 'Jamu segar tradisional berkhasiat untuk kesehatan.',
    },
    {
      id: 'seed-p7',
      name: 'Telur Ayam Kampung',
      category: 'Peternakan',
      image: '/images/placeholder.jpg',
      price: 'Rp 35.000/kg',
      seller: 'Pak Dedi',
      description: 'Telur ayam kampung segar langsung dari peternak.',
    },
    {
      id: 'seed-p8',
      name: 'Sayuran Organik',
      category: 'Pertanian',
      image: '/images/placeholder.jpg',
      price: 'Rp 5.000/ikat',
      seller: 'Pak Slamet',
      description: 'Sayuran organik segar dari kebun warga desa.',
    },
  ];

  for (const seed of seeds) {
    await supabase.from('produk').insert([seed]);
  }
}
