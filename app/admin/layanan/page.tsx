'use client';

import { useState } from 'react';
import { suratList, type SuratType } from '@/lib/surat-data';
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

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-1">Layanan Surat</h1>
        <p className="text-slate-500">Kelola deskripsi, persyaratan, dan prosedur layanan surat desa.</p>
      </div>

      <div className="space-y-4">
        {suratList.map((surat) => {
          const merged = getMergedSurat(surat);
          const isExpanded = expandedSlug === surat.slug;
          const isEditing = editSlug === surat.slug;
          const isSaved = saveSuccess === surat.slug;

          return (
            <div
              key={surat.slug}
              className={`bg-white rounded-2xl border shadow-sm overflow-hidden transition-all ${
                isSaved ? 'border-green-300 ring-2 ring-green-100' : 'border-slate-100'
              }`}
            >
              {/* Header */}
              <button
                onClick={() => setExpandedSlug(isExpanded ? null : surat.slug)}
                className="w-full flex items-center gap-4 p-5 hover:bg-slate-50 transition text-left"
              >
                <span className="text-2xl">{surat.iconEmoji}</span>
                <div className="flex-1">
                  <h3 className="font-bold text-slate-800">{surat.title}</h3>
                  <p className="text-sm text-slate-500">{surat.shortDesc}</p>
                </div>
                <div className="flex items-center gap-2">
                  {isSaved && (
                    <span className="text-green-600 text-sm font-bold">✓ Tersimpan</span>
                  )}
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
