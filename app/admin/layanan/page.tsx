'use client';

import { useState, useEffect } from 'react';
import { suratList, type SuratType, getCustomSurat, addCustomSurat, deleteSurat, isCustomSurat, getAllSurat } from '@/lib/surat-data';
import { addActivity } from '@/lib/activity-store';
import { Save, X, ChevronDown, ChevronUp, FileText, Plus, Trash2 } from 'lucide-react';

// localStorage key for surat overrides
const SURAT_OVERRIDES_KEY = 'desa_surat_overrides';

interface SuratOverride {
  slug: string;
  deskripsi?: string[];
  persyaratan?: string[];
  prosedur?: string[];
  waktuProses?: string;
  biaya?: string;
}

function getOverrides(): SuratOverride[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(SURAT_OVERRIDES_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function saveOverride(override: SuratOverride): void {
  const all = getOverrides().filter((o) => o.slug !== override.slug);
  all.push(override);
  localStorage.setItem(SURAT_OVERRIDES_KEY, JSON.stringify(all));
}

function getMergedSurat(surat: SuratType): SuratType {
  const overrides = getOverrides();
  const override = overrides.find((o) => o.slug === surat.slug);
  if (!override) return surat;
  return {
    ...surat,
    deskripsi: override.deskripsi || surat.deskripsi,
    persyaratan: override.persyaratan || surat.persyaratan,
    prosedur: override.prosedur || surat.prosedur,
    waktuProses: override.waktuProses || surat.waktuProses,
    biaya: override.biaya || surat.biaya,
  };
}

// Available color themes for new surat types
const colorThemes = [
  { label: 'Biru', accentFrom: 'from-blue-500', accentTo: 'to-blue-700', accentLight: 'bg-blue-50 text-blue-700' },
  { label: 'Hijau', accentFrom: 'from-emerald-500', accentTo: 'to-emerald-700', accentLight: 'bg-emerald-50 text-emerald-700' },
  { label: 'Merah Muda', accentFrom: 'from-pink-500', accentTo: 'to-rose-600', accentLight: 'bg-pink-50 text-pink-700' },
  { label: 'Oranye', accentFrom: 'from-orange-500', accentTo: 'to-amber-600', accentLight: 'bg-orange-50 text-orange-700' },
  { label: 'Ungu', accentFrom: 'from-violet-500', accentTo: 'to-purple-700', accentLight: 'bg-violet-50 text-violet-700' },
  { label: 'Teal', accentFrom: 'from-teal-500', accentTo: 'to-teal-700', accentLight: 'bg-teal-50 text-teal-700' },
  { label: 'Abu-abu', accentFrom: 'from-slate-500', accentTo: 'to-slate-700', accentLight: 'bg-slate-100 text-slate-700' },
  { label: 'Merah', accentFrom: 'from-red-500', accentTo: 'to-red-700', accentLight: 'bg-red-50 text-red-700' },
  { label: 'Kuning', accentFrom: 'from-yellow-500', accentTo: 'to-yellow-600', accentLight: 'bg-yellow-50 text-yellow-700' },
  { label: 'Cyan', accentFrom: 'from-cyan-500', accentTo: 'to-cyan-700', accentLight: 'bg-cyan-50 text-cyan-700' },
];

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
    .substring(0, 80);
}

export default function AdminLayananPage() {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);
  const [editSlug, setEditSlug] = useState<string | null>(null);
  const [editData, setEditData] = useState<{
    deskripsi: string[];
    persyaratan: string[];
    prosedur: string[];
    waktuProses: string;
    biaya: string;
  } | null>(null);
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [allSuratTypes, setAllSuratTypes] = useState<SuratType[]>([]);
  const [newSurat, setNewSurat] = useState({
    title: '',
    shortTitle: '',
    shortDesc: '',
    iconEmoji: '📄',
    colorThemeIndex: 0,
    deskripsi: [''],
    persyaratan: [''],
    prosedur: [''],
    waktuProses: '1–3 hari kerja',
    biaya: 'Gratis',
    dapinya: 'Kantor Desa Sukalaksana',
  });

  useEffect(() => {
    setAllSuratTypes(getAllSurat());
  }, []);

  const startEdit = (surat: SuratType) => {
    const merged = getMergedSurat(surat);
    setEditSlug(surat.slug);
    setEditData({
      deskripsi: [...merged.deskripsi],
      persyaratan: [...merged.persyaratan],
      prosedur: [...merged.prosedur],
      waktuProses: merged.waktuProses,
      biaya: merged.biaya,
    });
  };

  const cancelEdit = () => {
    setEditSlug(null);
    setEditData(null);
  };

  const handleSave = (slug: string, title: string) => {
    if (!editData) return;
    saveOverride({
      slug,
      deskripsi: editData.deskripsi.filter((d) => d.trim()),
      persyaratan: editData.persyaratan.filter((p) => p.trim()),
      prosedur: editData.prosedur.filter((p) => p.trim()),
      waktuProses: editData.waktuProses,
      biaya: editData.biaya,
    });
    addActivity({
      type: 'surat_update',
      title: `Layanan "${title}" diperbarui`,
      description: `Admin memperbarui deskripsi/persyaratan layanan surat "${title}".`,
    });
    setSaveSuccess(slug);
    setTimeout(() => setSaveSuccess(null), 2000);
    setEditSlug(null);
    setEditData(null);
  };

  const updateListItem = (
    field: 'deskripsi' | 'persyaratan' | 'prosedur',
    index: number,
    value: string
  ) => {
    if (!editData) return;
    const updated = [...editData[field]];
    updated[index] = value;
    setEditData({ ...editData, [field]: updated });
  };

  const addListItem = (field: 'deskripsi' | 'persyaratan' | 'prosedur') => {
    if (!editData) return;
    setEditData({ ...editData, [field]: [...editData[field], ''] });
  };

  const removeListItem = (field: 'deskripsi' | 'persyaratan' | 'prosedur', index: number) => {
    if (!editData) return;
    const updated = editData[field].filter((_, i) => i !== index);
    setEditData({ ...editData, [field]: updated });
  };

  // New surat form handlers
  const updateNewSuratList = (field: 'deskripsi' | 'persyaratan' | 'prosedur', index: number, value: string) => {
    const updated = [...newSurat[field]];
    updated[index] = value;
    setNewSurat({ ...newSurat, [field]: updated });
  };

  const addNewSuratListItem = (field: 'deskripsi' | 'persyaratan' | 'prosedur') => {
    setNewSurat({ ...newSurat, [field]: [...newSurat[field], ''] });
  };

  const removeNewSuratListItem = (field: 'deskripsi' | 'persyaratan' | 'prosedur', index: number) => {
    const updated = newSurat[field].filter((_, i) => i !== index);
    setNewSurat({ ...newSurat, [field]: updated });
  };

  const handleAddSurat = () => {
    if (!newSurat.title.trim() || !newSurat.shortTitle.trim()) {
      alert('Judul dan judul singkat wajib diisi');
      return;
    }

    const theme = colorThemes[newSurat.colorThemeIndex];
    const slug = generateSlug(newSurat.shortTitle);

    // Check for duplicate slug
    if (getAllSurat().some((s) => s.slug === slug)) {
      alert('Jenis surat dengan nama ini sudah ada. Gunakan judul singkat yang berbeda.');
      return;
    }

    const suratBaru: SuratType = {
      slug,
      title: newSurat.title,
      shortTitle: newSurat.shortTitle,
      shortDesc: newSurat.shortDesc,
      deskripsi: newSurat.deskripsi.filter((d) => d.trim()),
      persyaratan: newSurat.persyaratan.filter((p) => p.trim()),
      prosedur: newSurat.prosedur.filter((p) => p.trim()),
      waktuProses: newSurat.waktuProses,
      biaya: newSurat.biaya,
      dapinya: newSurat.dapinya,
      iconEmoji: newSurat.iconEmoji,
      accentFrom: theme.accentFrom,
      accentTo: theme.accentTo,
      accentLight: theme.accentLight,
    };

    addCustomSurat(suratBaru);
    setAllSuratTypes(getAllSurat());
    addActivity({
      type: 'surat_add',
      title: `Layanan surat "${newSurat.title}" ditambahkan`,
      description: `Admin menambahkan jenis layanan surat baru: "${newSurat.title}".`,
    });

    // Reset form
    setNewSurat({
      title: '',
      shortTitle: '',
      shortDesc: '',
      iconEmoji: '📄',
      colorThemeIndex: 0,
      deskripsi: [''],
      persyaratan: [''],
      prosedur: [''],
      waktuProses: '1–3 hari kerja',
      biaya: 'Gratis',
      dapinya: 'Kantor Desa Sukalaksana',
    });
    setShowAddForm(false);
    setSaveSuccess(slug);
    setTimeout(() => setSaveSuccess(null), 2000);
  };

  const handleDeleteSurat = (slug: string, title: string) => {
    if (confirm(`Hapus jenis surat "${title}"? Tindakan ini tidak dapat dibatalkan.`)) {
      deleteSurat(slug);
      setAllSuratTypes(getAllSurat()); // Trigger re-render
      addActivity({
        type: 'surat_delete',
        title: `Layanan surat "${title}" dihapus`,
        description: `Admin menghapus jenis layanan surat "${title}".`,
      });
    }
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 mb-1">Layanan Surat</h1>
          <p className="text-slate-500">Kelola deskripsi, persyaratan, dan prosedur layanan surat desa. Total: <span className="font-bold text-slate-700">{allSuratTypes.length}</span> jenis surat.</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition-colors shadow-lg shadow-green-600/20"
        >
          {showAddForm ? <X size={20} /> : <Plus size={20} />}
          {showAddForm ? 'Tutup Form' : 'Tambah Jenis Surat'}
        </button>
      </div>

      {/* Add New Surat Form */}
      {showAddForm && (
        <div className="bg-white rounded-2xl border-2 border-green-200 p-6 mb-8 shadow-sm">
          <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Plus size={20} className="text-green-600" />
            Tambah Jenis Surat Baru
          </h2>

          <div className="space-y-5">
            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Judul Lengkap *</label>
                <input
                  type="text"
                  value={newSurat.title}
                  onChange={(e) => setNewSurat({ ...newSurat, title: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition text-slate-800"
                  placeholder="Contoh: Surat Keterangan Domisili"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Judul Singkat *</label>
                <input
                  type="text"
                  value={newSurat.shortTitle}
                  onChange={(e) => setNewSurat({ ...newSurat, shortTitle: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition text-slate-800"
                  placeholder="Contoh: SK Domisili"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Deskripsi Singkat</label>
              <input
                type="text"
                value={newSurat.shortDesc}
                onChange={(e) => setNewSurat({ ...newSurat, shortDesc: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition text-slate-800"
                placeholder="Deskripsi singkat yang tampil di kartu..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Emoji Ikon</label>
                <input
                  type="text"
                  value={newSurat.iconEmoji}
                  onChange={(e) => setNewSurat({ ...newSurat, iconEmoji: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-green-500 outline-none transition text-slate-800 text-2xl text-center"
                  placeholder="📄"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Warna Tema</label>
                <select
                  value={newSurat.colorThemeIndex}
                  onChange={(e) => setNewSurat({ ...newSurat, colorThemeIndex: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-green-500 outline-none transition text-slate-800"
                >
                  {colorThemes.map((theme, idx) => (
                    <option key={idx} value={idx}>{theme.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Diterbitkan Oleh</label>
                <input
                  type="text"
                  value={newSurat.dapinya}
                  onChange={(e) => setNewSurat({ ...newSurat, dapinya: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-green-500 outline-none transition text-slate-800"
                  placeholder="Kantor Desa Sukalaksana"
                />
              </div>
            </div>

            {/* Deskripsi */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-bold text-slate-700">Deskripsi</label>
                <button
                  type="button"
                  onClick={() => addNewSuratListItem('deskripsi')}
                  className="text-xs text-green-600 font-bold flex items-center gap-1 hover:text-green-700"
                >
                  <Plus size={14} /> Tambah
                </button>
              </div>
              <div className="space-y-2">
                {newSurat.deskripsi.map((item, idx) => (
                  <div key={idx} className="flex gap-2">
                    <textarea
                      value={item}
                      onChange={(e) => updateNewSuratList('deskripsi', idx, e.target.value)}
                      rows={2}
                      className="flex-1 px-3 py-2 rounded-lg border border-slate-200 focus:border-green-500 outline-none text-sm text-slate-800 resize-none"
                      placeholder="Paragraf deskripsi..."
                    />
                    {newSurat.deskripsi.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeNewSuratListItem('deskripsi', idx)}
                        className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition shrink-0"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Persyaratan */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-bold text-slate-700">Persyaratan</label>
                <button
                  type="button"
                  onClick={() => addNewSuratListItem('persyaratan')}
                  className="text-xs text-green-600 font-bold flex items-center gap-1 hover:text-green-700"
                >
                  <Plus size={14} /> Tambah
                </button>
              </div>
              <div className="space-y-2">
                {newSurat.persyaratan.map((item, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => updateNewSuratList('persyaratan', idx, e.target.value)}
                      className="flex-1 px-3 py-2 rounded-lg border border-slate-200 focus:border-green-500 outline-none text-sm text-slate-800"
                      placeholder="Persyaratan..."
                    />
                    {newSurat.persyaratan.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeNewSuratListItem('persyaratan', idx)}
                        className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition shrink-0"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Prosedur */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-bold text-slate-700">Prosedur</label>
                <button
                  type="button"
                  onClick={() => addNewSuratListItem('prosedur')}
                  className="text-xs text-green-600 font-bold flex items-center gap-1 hover:text-green-700"
                >
                  <Plus size={14} /> Tambah
                </button>
              </div>
              <div className="space-y-2">
                {newSurat.prosedur.map((item, idx) => (
                  <div key={idx} className="flex gap-2 items-center">
                    <span className="text-xs font-bold text-slate-400 w-6 shrink-0">{idx + 1}.</span>
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => updateNewSuratList('prosedur', idx, e.target.value)}
                      className="flex-1 px-3 py-2 rounded-lg border border-slate-200 focus:border-green-500 outline-none text-sm text-slate-800"
                      placeholder="Langkah prosedur..."
                    />
                    {newSurat.prosedur.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeNewSuratListItem('prosedur', idx)}
                        className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition shrink-0"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Waktu & Biaya */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Waktu Proses</label>
                <input
                  type="text"
                  value={newSurat.waktuProses}
                  onChange={(e) => setNewSurat({ ...newSurat, waktuProses: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-green-500 outline-none text-sm text-slate-800"
                  placeholder="1–3 hari kerja"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Biaya</label>
                <input
                  type="text"
                  value={newSurat.biaya}
                  onChange={(e) => setNewSurat({ ...newSurat, biaya: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-green-500 outline-none text-sm text-slate-800"
                  placeholder="Gratis"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={handleAddSurat}
                className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition text-sm shadow-lg shadow-green-600/20"
              >
                <Save size={16} /> Simpan Surat Baru
              </button>
              <button
                onClick={() => setShowAddForm(false)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 transition text-sm"
              >
                <X size={16} /> Batal
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {allSuratTypes.map((surat) => {
          const merged = getMergedSurat(surat);
          const isExpanded = expandedSlug === surat.slug;
          const isEditing = editSlug === surat.slug;
          const isSaved = saveSuccess === surat.slug;
          const isCustom = isCustomSurat(surat.slug);

          return (
            <div
              key={surat.slug}
              className={`bg-white rounded-2xl border shadow-sm overflow-hidden transition-all ${
                isSaved ? 'border-green-300 ring-2 ring-green-100' : isCustom ? 'border-blue-200' : 'border-slate-100'
              }`}
            >
              {/* Header */}
              <button
                onClick={() => setExpandedSlug(isExpanded ? null : surat.slug)}
                className="w-full flex items-center gap-4 p-5 hover:bg-slate-50 transition text-left"
              >
                <span className="text-2xl">{surat.iconEmoji}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-slate-800">{surat.title}</h3>
                    {isCustom && (
                      <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-xs font-bold rounded-full">
                        Custom
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-500">{surat.shortDesc}</p>
                </div>
                <div className="flex items-center gap-2">
                  {isSaved && (
                    <span className="text-green-600 text-sm font-bold">✓ Tersimpan</span>
                  )}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteSurat(surat.slug, surat.title);
                    }}
                    className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                    title="Hapus jenis surat"
                  >
                    <Trash2 size={16} />
                  </button>
                  {isExpanded ? (
                    <ChevronUp size={20} className="text-slate-400" />
                  ) : (
                    <ChevronDown size={20} className="text-slate-400" />
                  )}
                </div>
              </button>

              {/* Expanded Content */}
              {isExpanded && (
                <div className="border-t border-slate-100 p-5">
                  {isEditing && editData ? (
                    /* EDIT MODE */
                    <div className="space-y-6">
                      {/* Deskripsi */}
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <label className="text-sm font-bold text-slate-700">Deskripsi</label>
                          <button
                            type="button"
                            onClick={() => addListItem('deskripsi')}
                            className="text-xs text-green-600 font-bold flex items-center gap-1 hover:text-green-700"
                          >
                            <Plus size={14} /> Tambah
                          </button>
                        </div>
                        <div className="space-y-2">
                          {editData.deskripsi.map((item, idx) => (
                            <div key={idx} className="flex gap-2">
                              <textarea
                                value={item}
                                onChange={(e) => updateListItem('deskripsi', idx, e.target.value)}
                                rows={2}
                                className="flex-1 px-3 py-2 rounded-lg border border-slate-200 focus:border-green-500 outline-none text-sm text-slate-800 resize-none"
                              />
                              <button
                                type="button"
                                onClick={() => removeListItem('deskripsi', idx)}
                                className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition shrink-0"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Persyaratan */}
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <label className="text-sm font-bold text-slate-700">Persyaratan</label>
                          <button
                            type="button"
                            onClick={() => addListItem('persyaratan')}
                            className="text-xs text-green-600 font-bold flex items-center gap-1 hover:text-green-700"
                          >
                            <Plus size={14} /> Tambah
                          </button>
                        </div>
                        <div className="space-y-2">
                          {editData.persyaratan.map((item, idx) => (
                            <div key={idx} className="flex gap-2">
                              <input
                                type="text"
                                value={item}
                                onChange={(e) => updateListItem('persyaratan', idx, e.target.value)}
                                className="flex-1 px-3 py-2 rounded-lg border border-slate-200 focus:border-green-500 outline-none text-sm text-slate-800"
                              />
                              <button
                                type="button"
                                onClick={() => removeListItem('persyaratan', idx)}
                                className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition shrink-0"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Prosedur */}
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <label className="text-sm font-bold text-slate-700">Prosedur</label>
                          <button
                            type="button"
                            onClick={() => addListItem('prosedur')}
                            className="text-xs text-green-600 font-bold flex items-center gap-1 hover:text-green-700"
                          >
                            <Plus size={14} /> Tambah
                          </button>
                        </div>
                        <div className="space-y-2">
                          {editData.prosedur.map((item, idx) => (
                            <div key={idx} className="flex gap-2 items-center">
                              <span className="text-xs font-bold text-slate-400 w-6 shrink-0">{idx + 1}.</span>
                              <input
                                type="text"
                                value={item}
                                onChange={(e) => updateListItem('prosedur', idx, e.target.value)}
                                className="flex-1 px-3 py-2 rounded-lg border border-slate-200 focus:border-green-500 outline-none text-sm text-slate-800"
                              />
                              <button
                                type="button"
                                onClick={() => removeListItem('prosedur', idx)}
                                className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition shrink-0"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Waktu & Biaya */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-bold text-slate-700 mb-2">Waktu Proses</label>
                          <input
                            type="text"
                            value={editData.waktuProses}
                            onChange={(e) => setEditData({ ...editData, waktuProses: e.target.value })}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-green-500 outline-none text-sm text-slate-800"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-slate-700 mb-2">Biaya</label>
                          <input
                            type="text"
                            value={editData.biaya}
                            onChange={(e) => setEditData({ ...editData, biaya: e.target.value })}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-green-500 outline-none text-sm text-slate-800"
                          />
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                        <button
                          onClick={() => handleSave(surat.slug, surat.title)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition text-sm"
                        >
                          <Save size={16} /> Simpan Perubahan
                        </button>
                        <button
                          onClick={cancelEdit}
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 transition text-sm"
                        >
                          <X size={16} /> Batal
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* VIEW MODE */
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-sm font-bold text-slate-700 mb-2">Deskripsi</h4>
                        <div className="space-y-2">
                          {merged.deskripsi.map((d, i) => (
                            <p key={i} className="text-sm text-slate-600 leading-relaxed">{d}</p>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-bold text-slate-700 mb-2">Persyaratan</h4>
                        <ul className="list-disc list-inside space-y-1">
                          {merged.persyaratan.map((p, i) => (
                            <li key={i} className="text-sm text-slate-600">{p}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-sm font-bold text-slate-700 mb-2">Prosedur</h4>
                        <ol className="list-decimal list-inside space-y-1">
                          {merged.prosedur.map((p, i) => (
                            <li key={i} className="text-sm text-slate-600">{p}</li>
                          ))}
                        </ol>
                      </div>

                      <div className="flex gap-6 text-sm">
                        <div>
                          <span className="font-bold text-slate-700">Waktu: </span>
                          <span className="text-slate-600">{merged.waktuProses}</span>
                        </div>
                        <div>
                          <span className="font-bold text-slate-700">Biaya: </span>
                          <span className="text-slate-600">{merged.biaya}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => startEdit(surat)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition text-sm"
                      >
                        <FileText size={16} /> Edit Deskripsi & Persyaratan
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
