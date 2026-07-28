'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Plus, Trash2, ShoppingBag, Search, Package, Edit } from 'lucide-react';
import { getAllProduk, deleteProduk, seedProdukIfEmpty, type ProdukItem } from '@/lib/produk-store';
import { addActivity } from '@/lib/activity-store';
import ImageWithFallback from '@/app/components/ImageWithFallback';

export default function AdminProdukPage() {
  const [produkList, setProdukList] = useState<ProdukItem[]>([]);
  const [search, setSearch] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      await seedProdukIfEmpty();
      setProdukList(await getAllProduk());
    };
    load();
  }, []);

  const handleDelete = async (id: string, name: string) => {
    await deleteProduk(id);
    addActivity({
      type: 'produk_delete',
      title: `Produk "${name}" dihapus`,
      description: `Admin menghapus produk UMKM "${name}" dari katalog.`,
    });
    setProdukList(await getAllProduk());
    setDeleteConfirm(null);
  };

  const filtered = produkList.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase()) ||
      p.seller.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 mb-1">Produk UMKM</h1>
          <p className="text-slate-500">Kelola produk UMKM yang tampil di halaman Belanja.</p>
        </div>
        <Link
          href="/admin/produk/create"
          className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition shadow-lg shadow-green-600/20"
        >
          <Plus size={20} /> Tambah Produk
        </Link>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition text-slate-800"
          placeholder="Cari produk berdasarkan nama, kategori, atau penjual..."
        />
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 p-16 text-center shadow-sm">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Package size={40} className="text-slate-300" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">
            {search ? 'Tidak ada produk ditemukan' : 'Belum ada produk'}
          </h3>
          <p className="text-slate-500 mb-6">
            {search ? 'Coba ubah kata kunci pencarian.' : 'Mulai tambahkan produk UMKM pertama Anda.'}
          </p>
          {!search && (
            <Link
              href="/admin/produk/create"
              className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition"
            >
              <Plus size={20} /> Tambah Produk
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((produk) => (
            <div
              key={produk.id}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden group hover:shadow-md transition-shadow"
            >
              {/* Image */}
              <div className="h-48 bg-slate-100 relative overflow-hidden">
                <ImageWithFallback
                  src={produk.image}
                  fallbackSrc="/images/placeholder.jpg"
                  alt={produk.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-bold text-slate-700 rounded-full">
                  {produk.category}
                </span>
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className="font-bold text-lg text-slate-800 mb-1">{produk.name}</h3>
                <p className="text-sm text-slate-500 mb-2">{produk.seller}</p>
                <p className="text-sm text-slate-600 line-clamp-2 mb-3">{produk.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-green-700 font-bold text-sm">{produk.price}</span>
                  {deleteConfirm === produk.id ? (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleDelete(produk.id, produk.name)}
                        className="px-3 py-1.5 bg-red-600 text-white text-xs font-bold rounded-lg hover:bg-red-700 transition"
                      >
                        Hapus
                      </button>
                      <button
                        onClick={() => setDeleteConfirm(null)}
                        className="px-3 py-1.5 bg-slate-100 text-slate-600 text-xs font-bold rounded-lg hover:bg-slate-200 transition"
                      >
                        Batal
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1">
                      <Link
                        href={`/admin/produk/edit/${produk.id}`}
                        className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition"
                        title="Edit Produk"
                      >
                        <Edit size={16} />
                      </Link>
                      <button
                        onClick={() => setDeleteConfirm(produk.id)}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                        title="Hapus Produk"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="text-sm text-slate-400 mt-6 text-center">
        Total: {filtered.length} produk {search && `(dari ${produkList.length})`}
      </p>
    </div>
  );
}
