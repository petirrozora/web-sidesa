import { supabase } from './supabase';

export interface ActivityItem {
  id: string;
  type: 'berita_add' | 'berita_delete' | 'berita_update' | 'produk_add' | 'produk_delete' | 'produk_update' | 'surat_update' | 'surat_add' | 'surat_delete' | 'login' | 'logout';
  title: string;
  description: string;
  timestamp: number;
}

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 8);
}

export async function getAllActivity(): Promise<ActivityItem[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('aktivitas')
    .select('*')
    .order('timestamp', { ascending: false })
    .limit(50);
    
  if (error) {
    console.error('Error fetching aktivitas:', error);
    return [];
  }
  return data as ActivityItem[];
}

export async function addActivity(data: Omit<ActivityItem, 'id' | 'timestamp'>): Promise<void> {
  if (!supabase) return;
  const newActivity = {
    ...data,
    id: generateId(),
    timestamp: Date.now(),
  };
  
  const { error } = await supabase.from('aktivitas').insert([newActivity]);
  if (error) {
    console.error('Failed to add aktivitas:', error);
  }
}

export async function clearActivity(): Promise<void> {
  if (!supabase) return;
  const { error } = await supabase.from('aktivitas').delete().neq('id', '0');
  if (error) {
    console.error('Failed to clear aktivitas:', error);
  }
}

export function formatTimeAgo(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) return `${days} hari yang lalu`;
  if (hours > 0) return `${hours} jam yang lalu`;
  if (minutes > 0) return `${minutes} menit yang lalu`;
  return 'Baru saja';
}

export function getActivityIcon(type: ActivityItem['type']): string {
  switch (type) {
    case 'berita_add': return '📝';
    case 'berita_delete': return '🗑️';
    case 'produk_add': return '🛍️';
    case 'produk_delete': return '❌';
    case 'produk_update': return '✏️';
    case 'surat_update': return '📋';
    case 'login': return '🔐';
    case 'logout': return '🚪';
    default: return '📌';
  }
}

export function getActivityColor(type: ActivityItem['type']): string {
  switch (type) {
    case 'berita_add': return 'bg-green-50 text-green-600';
    case 'berita_delete': return 'bg-red-50 text-red-600';
    case 'produk_add': return 'bg-blue-50 text-blue-600';
    case 'produk_delete': return 'bg-red-50 text-red-600';
    case 'produk_update': return 'bg-orange-50 text-orange-600';
    case 'surat_update': return 'bg-purple-50 text-purple-600';
    case 'login': return 'bg-emerald-50 text-emerald-600';
    case 'logout': return 'bg-slate-100 text-slate-600';
    default: return 'bg-slate-50 text-slate-600';
  }
}
