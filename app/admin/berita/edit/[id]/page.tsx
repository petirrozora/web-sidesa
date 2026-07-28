'use client';

import { useState, useRef, useEffect, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Save, Upload, X, Loader2, Calendar, CheckCircle } from 'lucide-react';
import { getBeritaById, updateBerita } from '@/lib/berita-store';
import { addActivity } from '@/lib/activity-store';

export default function EditBeritaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    image: '',
    date: '',
  });

  useEffect(() => {
    const berita = getBeritaById(id);
    if (!berita) {
      setNotFound(true);
      return;
    }
    setFormData({
      title: berita.title,
      excerpt: berita.excerpt,
      content: berita.content,
      image: berita.image,
      date: berita.date,
    });
    // Show image preview if it's a data URL, idb ref, or path
    if (berita.image && berita.image !== '/images/placeholder.jpg') {
      if (berita.image.startsWith('idb:')) {
        // Load from IndexedDB for preview
        import('@/lib/image-store').then(({ getImage, getIndexedDBKey }) => {
          getImage(getIndexedDBKey(berita.image)).then((dataUrl) => {
            if (dataUrl) setImagePreview(dataUrl);
          });
        });
      } else {
        setImagePreview(berita.image);
      }
    }
  }, [id]);

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/') && file.type !== 'application/pdf') {
      alert('Hanya file gambar (JPG, PNG, WebP) atau PDF yang diperbolehkan');
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      alert('Ukuran file maksimal 3MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      setImagePreview(dataUrl);
      setFormData((prev) => ({ ...prev, image: dataUrl }));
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
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    await new Promise((r) => setTimeout(r, 800));

    await updateBerita(id, {
      title: formData.title,
      excerpt: formData.excerpt,
      content: formData.content,
      image: formData.image,
      date: formData.date,
    });

    addActivity({
      type: 'berita_update',
      title: `Berita "${formData.title}" diperbarui`,
      description: `Admin memperbarui artikel "${formData.title}".`,
    });

    setLoading(false);
    setSuccess(true);

    setTimeout(() => {
      router.push('/admin/berita');
    }, 1500);
  };

  if (notFound) {
    return (
      <div className="max-w-4xl mx-auto flex items-center justify-center py-24">
        <div className="text-center">
          <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <X size={48} className="text-red-400" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Berita Tidak Ditemukan</h2>
          <p className="text-slate-500 mb-6">Artikel yang ingin diedit tidak ditemukan atau sudah dihapus.</p>
          <Link
            href="/admin/berita"
            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition"
          >
            <ArrowLeft size={18} /> Kembali ke Daftar Berita
          </Link>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="max-w-4xl mx-auto flex items-center justify-center py-24">
        <div className="text-center">
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={48} className="text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Berita Berhasil Diperbarui!</h2>
          <p className="text-slate-500">Mengalihkan ke daftar berita...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/admin/berita"
          className="p-2 text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition"
        >
          <ArrowLeft size={24} />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-slate-800 mb-1">Edit Berita</h1>
          <p className="text-slate-500">Perbarui isi artikel berita. Perubahan langsung tampil di halaman publik.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-sm">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Judul Berita *</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition text-slate-800"
                placeholder="Contoh: Musyawarah Desa Tahun 2026"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Tanggal Publikasi</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="text"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition text-slate-800"
                  placeholder="Contoh: 18 Juli 2026"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Ringkasan (Excerpt) *</label>
              <textarea
                required
                rows={3}
                value={formData.excerpt}
                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition text-slate-800 resize-none"
                placeholder="Tulis ringkasan singkat berita yang akan ditampilkan di kartu berita..."
              />
              <p className="text-xs text-slate-400 mt-1">{formData.excerpt.length}/200 karakter</p>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Konten Lengkap *</label>
              <textarea
                required
                rows={12}
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition text-slate-800"
                placeholder={'Tulis isi berita secara lengkap di sini...\n\nGunakan baris baru untuk paragraf baru.\nAwali baris dengan "- " untuk membuat poin bullet.\nAwali baris dengan "1. " untuk daftar bernomor.'}
              />
              <p className="text-xs text-slate-400 mt-1">Tips: Gunakan baris baru untuk paragraf baru. Gunakan &quot;- &quot; atau &quot;1. &quot; untuk membuat daftar.</p>
            </div>

            {/* Image Upload Section */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Gambar Cover</label>
              
              {imagePreview ? (
                <div 
                  className={`relative rounded-xl overflow-hidden border-2 transition-all h-48 ${isDragging ? 'border-green-500 border-dashed' : 'border-slate-200'}`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  {imagePreview.includes('application/pdf') ? (
                    <div className="w-full h-full bg-slate-100 flex items-center justify-center">
                      <p className="text-slate-500 font-medium">PDF Terpilih</p>
                    </div>
                  ) : (
                    <img src={imagePreview} alt="Preview" className={`w-full h-full object-cover transition-opacity ${isDragging ? 'opacity-50' : ''}`} />
                  )}
                  {isDragging && (
                    <div className="absolute inset-0 flex items-center justify-center bg-green-50/80 backdrop-blur-sm pointer-events-none">
                      <p className="text-green-700 font-bold bg-white px-4 py-2 rounded-lg shadow-sm">Ganti File</p>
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
                    {isDragging ? 'Lepaskan file di sini' : 'Klik atau seret file ke sini'}
                  </p>
                  <p className="text-xs text-slate-400">JPG, PNG, WebP, PDF • Maks 3MB</p>
                </div>
              )}
              
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,.pdf"
                onChange={handleFileUpload}
                className="hidden"
              />

              {/* Manual path input fallback */}
              {!imagePreview && (
                <div className="mt-3">
                  <p className="text-xs text-slate-400 mb-1">Atau masukkan path gambar secara manual:</p>
                  <input
                    type="text"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-green-500 outline-none transition text-slate-800 text-sm"
                    placeholder="/images/nama-gambar.jpg"
                  />
                </div>
              )}
              <p className="text-xs text-slate-500 mt-2">Biarkan kosong untuk menggunakan gambar yang sudah ada.</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <Link
            href="/admin/berita"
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
