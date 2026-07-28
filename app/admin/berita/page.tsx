'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, Edit, Trash2, Search, ExternalLink } from 'lucide-react';
import { getAllBerita, deleteBerita, seedBeritaIfEmpty, type BeritaItem } from '@/lib/berita-store';
import { addActivity } from '@/lib/activity-store';
import ImageWithFallback from '@/app/components/ImageWithFallback';

export default function AdminBeritaPage() {
  const [beritaList, setBeritaList] = useState<BeritaItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    seedBeritaIfEmpty().then(() => {
      getAllBerita().then(data => {
        setBeritaList(data);
        setLoaded(true);
      });
    });
  }, []);

  const handleDelete = async (id: string, title: string) => {
    if (confirm(`Hapus berita "${title}"?`)) {
      await deleteBerita(id);
      addActivity({
        type: 'berita_delete',
        title: `Berita "${title}" dihapus`,
        description: `Admin menghapus artikel "${title}" dari daftar berita.`,
      });
      setBeritaList(await getAllBerita());
    }
  };

  const filtered = beritaList.filter((b) =>
    b.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Berita & Artikel</h1>
          <p className="text-slate-500">Kelola semua konten berita kegiatan desa. Total: <span className="font-bold text-slate-700">{beritaList.length}</span> artikel.</p>
        </div>
        <Link
          href="/admin/berita/create"
          className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition-colors shadow-lg shadow-green-600/20"
        >
          <Plus size={20} />
          Tulis Berita
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Cari berita..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:border-green-500 focus:ring-1 focus:ring-green-500 outline-none transition"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-sm border-b border-slate-100">
                <th className="p-4 font-semibold w-12">No</th>
                <th className="p-4 font-semibold">Judul Berita</th>
                <th className="p-4 font-semibold">Tanggal</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {!loaded ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">
                    Memuat data...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">
                    {searchQuery ? 'Tidak ada berita yang cocok dengan pencarian.' : 'Belum ada berita yang ditambahkan.'}
                  </td>
                </tr>
              ) : (
                filtered.map((berita, idx) => (
                  <tr key={berita.id} className="hover:bg-slate-50/50 transition">
                    <td className="p-4 text-slate-500">{idx + 1}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                          <ImageWithFallback src={berita.image} fallbackSrc="/images/placeholder.jpg" alt="" className="w-full h-full object-cover" />
                        </div>
                        <p className="font-bold text-slate-800 line-clamp-1">{berita.title}</p>
                      </div>
                    </td>
                    <td className="p-4 text-slate-500 text-sm">{berita.date}</td>
                    <td className="p-4">
                      <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-semibold">
                        Published
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/berita/${berita.slug}`}
                          target="_blank"
                          className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition"
                          title="Lihat di halaman publik"
                        >
                          <ExternalLink size={18} />
                        </Link>
                        <Link
                          href={`/admin/berita/edit/${berita.id}`}
                          className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
                          title="Edit berita"
                        >
                          <Edit size={18} />
                        </Link>
                        <button
                          onClick={() => handleDelete(berita.id, berita.title)}
                          className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                          title="Hapus"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
