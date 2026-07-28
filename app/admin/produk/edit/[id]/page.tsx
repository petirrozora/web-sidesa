'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, Save, Upload, X, Loader2, CheckCircle } from 'lucide-react';
import { getProdukById, updateProduk, seedProdukIfEmpty } from '@/lib/produk-store';
import { addActivity } from '@/lib/activity-store';

export default function EditProdukPage() {
  const params = useParams();
  const id = params.id as string;
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    image: '',
    price: '',
    seller: '',
    description: '',
  });

  const router = useRouter();
  const categories = ['Makanan', 'Minuman', 'Makanan Ringan', 'Pertanian', 'Peternakan', 'Kerajinan', 'Jasa', 'Lainnya'];

  useEffect(() => {
    seedProdukIfEmpty();
    const produk = getProdukById(id);
    if (produk) {
      setFormData({
        name: produk.name,
        category: produk.category,
        image: produk.image,
        price: produk.price,
        seller: produk.seller,
        description: produk.description,
      });
      if (produk.image && produk.image !== '/images/placeholder.jpg') {
        if (produk.image.startsWith('idb:')) {
          import('@/lib/image-store').then(({ getImage, getIndexedDBKey }) => {
            getImage(getIndexedDBKey(produk.image)).then((dataUrl) => {
              if (dataUrl) setImagePreview(dataUrl);
            });
          });
        } else {
          setImagePreview(produk.image);
        }
      }
    } else {
      router.replace('/admin/produk');
    }
  }, [id, router]);

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Pilih file gambar yang valid (JPG/PNG/WebP)');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      alert('Ukuran file maksimal 2MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setImagePreview(result);
      setFormData((prev) => ({ ...prev, image: result }));
    };
    reader.readAsDataURL(file);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    processFile(file);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const removeImage = () => {
    setImagePreview('');
    setFormData({ ...formData, image: '' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    await updateProduk(id, {
      name: formData.name,
      category: formData.category,
      price: formData.price,
      seller: formData.seller,
      description: formData.description,
      ...(formData.image && { image: formData.image }),
    });

    addActivity({
      type: 'produk_add',
      title: `Produk "${formData.name}" diperbarui`,
      description: `Admin memperbarui informasi produk "${formData.name}".`,
    });

    setLoading(false);
    setSuccess(true);

    setTimeout(() => {
      router.push('/admin/produk');
    }, 1500);
  };

  if (success) {
    return (
      <div className="max-w-4xl mx-auto flex items-center justify-center py-24">
        <div className="text-center">
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={48} className="text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Produk Berhasil Diperbarui!</h2>
          <p className="text-slate-500">Mengalihkan ke daftar produk...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/admin/produk"
          className="p-2 text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition"
        >
          <ArrowLeft size={24} />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-slate-800 mb-1">Edit Produk</h1>
          <p className="text-slate-500">Perbarui informasi produk UMKM di katalog belanja desa.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-sm">
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Nama Produk *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition text-slate-800"
                  placeholder="Contoh: Keripik Singkong Renyah"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Kategori *</label>
                <select
                  required
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition text-slate-800"
                >
                  <option value="">Pilih Kategori</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Harga *</label>
                <input
                  type="text"
                  required
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition text-slate-800"
                  placeholder="Contoh: Rp 15.000 atau Hubungi Penjual"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Nama Penjual *</label>
                <input
                  type="text"
                  required
                  value={formData.seller}
                  onChange={(e) => setFormData({ ...formData, seller: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition text-slate-800"
                  placeholder="Contoh: Ibu Ani"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Deskripsi Produk *</label>
              <textarea
                required
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition text-slate-800 resize-none"
                placeholder="Jelaskan produk secara singkat..."
              />
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Gambar Produk</label>
              
              {imagePreview ? (
                <div 
                  className={`relative rounded-xl overflow-hidden border-2 transition-all h-48 ${isDragging ? 'border-green-500 border-dashed' : 'border-slate-200'}`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  <img src={imagePreview} alt="Preview" className={`w-full h-full object-cover transition-opacity ${isDragging ? 'opacity-50' : ''}`} />
                  {isDragging && (
                    <div className="absolute inset-0 flex items-center justify-center bg-green-50/80 backdrop-blur-sm pointer-events-none">
                      <p className="text-green-700 font-bold bg-white px-4 py-2 rounded-lg shadow-sm">Ganti Gambar</p>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute top-3 right-3 w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center hover:bg-red-700 transition shadow-lg z-10"
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
                    isDragging
                      ? 'border-green-500 bg-green-50'
                      : 'border-slate-200 hover:border-green-400 hover:bg-green-50/50'
                  }`}
                >
                  <Upload size={32} className={`mx-auto mb-3 ${isDragging ? 'text-green-500' : 'text-slate-400'}`} />
                  <p className="text-slate-600 font-medium mb-1">
                    {isDragging ? 'Lepaskan gambar di sini' : 'Klik atau seret gambar ke sini'}
                  </p>
                  <p className="text-xs text-slate-400">JPG, PNG, WebP • Maks 2MB</p>
                </div>
              )}
              
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
              <p className="text-xs text-slate-500 mt-2">Biarkan kosong untuk menggunakan gambar saat ini.</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <Link
            href="/admin/produk"
            className="px-6 py-3 text-slate-500 hover:text-slate-800 font-medium transition"
          >
            Batal
          </Link>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-8 py-4 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition shadow-lg shadow-green-600/20 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <Loader2 size={20} className="animate-spin" />
            ) : (
              <Save size={20} />
            )}
            {loading ? 'Menyimpan...' : 'Simpan Perubahan'}
          </button>
        </div>
      </form>
    </div>
  );
}
