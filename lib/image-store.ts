import { supabase } from './supabase';

/** Compress a base64 data URL string */
export async function compressDataUrl(dataUrl: string, maxWidth = 800, quality = 0.7): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      let width = img.width;
      let height = img.height;

      if (width > maxWidth) {
        height = (height * maxWidth) / width;
        width = maxWidth;
      }

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d')!;
      ctx.drawImage(img, 0, 0, width, height);

      const compressed = canvas.toDataURL('image/jpeg', quality);
      resolve(compressed);
    };
    img.onerror = reject;
    img.src = dataUrl;
  });
}

/** Utility to convert dataUrl to Blob */
async function dataUrlToBlob(dataUrl: string): Promise<Blob> {
  const res = await fetch(dataUrl);
  return await res.blob();
}

/** Upload an image to Supabase Storage and return its public URL */
export async function saveImage(id: string, dataUrl: string): Promise<string> {
  if (!supabase) throw new Error('Supabase is not configured');
  
  // Compress first
  const compressed = await compressDataUrl(dataUrl);
  const blob = await dataUrlToBlob(compressed);
  
  // Ensure ID has correct extension
  const filename = id.endsWith('.jpg') ? id : `${id}.jpg`;
  
  const { data, error } = await supabase
    .storage
    .from('public_images')
    .upload(filename, blob, { upsert: true, contentType: 'image/jpeg' });
    
  if (error) {
    console.error('Failed to upload image to Supabase:', error);
    throw error;
  }
  
  const { data: publicUrlData } = supabase
    .storage
    .from('public_images')
    .getPublicUrl(filename);
    
  return publicUrlData.publicUrl;
}

/** Kept for backward compatibility with ImageWithFallback */
export async function getImage(id: string): Promise<string | null> {
  // Now images are just standard URLs, so if this is called with an old IDB key, it won't find it on Supabase unless migrated.
  return null; 
}

/** Delete an image from Supabase Storage */
export async function deleteImage(id: string): Promise<void> {
  if (!supabase) return;
  try {
    const filename = id.endsWith('.jpg') ? id : `${id}.jpg`;
    await supabase.storage.from('public_images').remove([filename]);
  } catch (err) {
    console.error('Failed to delete image from Supabase:', err);
  }
}

/** Process a File for upload and save to Supabase */
export async function processAndSaveImage(file: File, imageId?: string): Promise<{ id: string; dataUrl: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const id = imageId || `img_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 6)}`;
        const dataUrl = e.target?.result as string;
        const publicUrl = await saveImage(id, dataUrl);
        resolve({ id, dataUrl: publicUrl }); // Return the public URL as the new dataUrl
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/** Check if a string is an IndexedDB image reference (starts with 'idb:') */
export function isIndexedDBRef(src: any): boolean {
  return typeof src === 'string' && src.startsWith('idb:');
}

/** Get the IndexedDB key from a reference string */
export function getIndexedDBKey(src: any): string {
  if (typeof src !== 'string') return '';
  return src.replace('idb:', '');
}
