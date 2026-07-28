'use client';

import { useState, useEffect } from 'react';
import { Save, AlertTriangle, CheckCircle2, Lock, Phone, Mail, ShieldAlert } from 'lucide-react';
import { getSettings, saveSettings, SiteSettings, getAdminPassword } from '@/lib/settings-store';
import { addActivity } from '@/lib/activity-store';

export default function SettingsPage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  
  const [saveStatus, setSaveStatus] = useState<string | null>(null); // 'info', 'password', 'reset'

  useEffect(() => {
    setSettings(getSettings());
  }, []);

  const handleSaveInfo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    
    saveSettings({
      admin_email: settings.admin_email,
      whatsapp: settings.whatsapp,
    });
    
    addActivity({
      type: 'surat_update', // Reusing an existing type for general updates
      title: 'Pengaturan Info Diperbarui',
      description: 'Admin memperbarui informasi email dan kontak WhatsApp.',
    });
    
    setSaveStatus('info');
    setTimeout(() => setSaveStatus(null), 3000);
  };

  const handleSavePassword = (e: React.FormEvent) => {
    e.preventDefault();
    
    const current = getAdminPassword();
    
    if (passwordForm.currentPassword !== current) {
      alert('Password saat ini salah!');
      return;
    }
    
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert('Password baru dan konfirmasi password tidak cocok!');
      return;
    }
    
    if (passwordForm.newPassword.length < 6) {
      alert('Password baru minimal 6 karakter!');
      return;
    }
    
    saveSettings({
      admin_password: passwordForm.newPassword,
    });
    
    addActivity({
      type: 'surat_update',
      title: 'Password Admin Diubah',
      description: 'Admin berhasil mengubah password untuk panel administrasi.',
    });
    
    setPasswordForm({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
    
    setSaveStatus('password');
    setTimeout(() => setSaveStatus(null), 3000);
  };

  const handleResetData = () => {
    const confirmMessage = "PERINGATAN BAHAYA!\n\nApakah Anda yakin ingin MENGHAPUS SEMUA DATA di aplikasi ini (Berita, Produk, Layanan Custom, dan Pengaturan)?\n\nKetik 'RESET' untuk melanjutkan.";
    const result = prompt(confirmMessage);
    
    if (result === 'RESET') {
      const isAdminLoggedIn = localStorage.getItem('isAdminLoggedIn');
      
      // Clear all local storage
      localStorage.clear();
      
      // Keep admin logged in
      if (isAdminLoggedIn) {
        localStorage.setItem('isAdminLoggedIn', isAdminLoggedIn);
      }
      
      addActivity({
        type: 'surat_delete',
        title: 'Reset Seluruh Data',
        description: 'Admin melakukan factory reset dan menghapus seluruh data aplikasi.',
      });
      
      setSaveStatus('reset');
      setTimeout(() => {
        setSaveStatus(null);
        window.location.reload(); // Reload to refresh everything to empty/defaults
      }, 2000);
    } else if (result !== null) {
      alert('Konfirmasi gagal. Data tidak dihapus.');
    }
  };

  if (!settings) return null;

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Pengaturan Situs</h1>
        <p className="text-slate-500">Kelola informasi kontak, keamanan akun, dan data aplikasi.</p>
      </div>

      {/* Identitas & Kontak */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-800 mb-1">Informasi & Kontak</h2>
            <p className="text-sm text-slate-500">Email untuk login dan nomor WhatsApp untuk layanan masyarakat.</p>
          </div>
          {saveStatus === 'info' && (
            <span className="flex items-center gap-1.5 text-sm font-bold text-green-600 bg-green-50 px-3 py-1.5 rounded-lg">
              <CheckCircle2 size={16} /> Disimpan
            </span>
          )}
        </div>
        <form onSubmit={handleSaveInfo} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Email Admin (Username Login)</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="email"
                  required
                  value={settings.admin_email}
                  onChange={(e) => setSettings({ ...settings, admin_email: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-green-500 focus:ring-1 focus:ring-green-500 outline-none transition"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Nomor WhatsApp Pelayanan</label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="text"
                  required
                  value={settings.whatsapp}
                  onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-green-500 focus:ring-1 focus:ring-green-500 outline-none transition"
                  placeholder="628123456789"
                />
              </div>
              <p className="text-xs text-slate-400 mt-1.5">Gunakan format 62xxx tanpa spasi atau karakter khusus.</p>
            </div>
          </div>
          <div className="flex justify-end pt-4 border-t border-slate-50">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-slate-800 text-white font-bold rounded-xl hover:bg-slate-900 transition shadow-lg shadow-slate-200"
            >
              <Save size={18} /> Simpan Kontak
            </button>
          </div>
        </form>
      </div>

      {/* Keamanan & Password */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-800 mb-1">Keamanan Akun</h2>
            <p className="text-sm text-slate-500">Ubah password untuk login ke panel admin.</p>
          </div>
          {saveStatus === 'password' && (
            <span className="flex items-center gap-1.5 text-sm font-bold text-green-600 bg-green-50 px-3 py-1.5 rounded-lg">
              <CheckCircle2 size={16} /> Password Diubah
            </span>
          )}
        </div>
        <form onSubmit={handleSavePassword} className="p-6 space-y-5">
          <div className="max-w-md space-y-5">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Password Saat Ini</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="password"
                  required
                  value={passwordForm.currentPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Password Baru</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="password"
                  required
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Konfirmasi Password Baru</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="password"
                  required
                  value={passwordForm.confirmPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition"
                />
              </div>
            </div>
          </div>
          <div className="flex justify-start pt-4 border-t border-slate-50">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-600/20"
            >
              <Lock size={18} /> Ubah Password
            </button>
          </div>
        </form>
      </div>

      {/* Danger Zone */}
      <div className="bg-red-50 rounded-2xl border border-red-200 overflow-hidden">
        <div className="p-6 border-b border-red-200 flex items-center justify-between bg-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center text-red-600">
              <ShieldAlert size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-red-700 mb-1">Zona Berbahaya</h2>
              <p className="text-sm text-red-600/70">Tindakan di area ini tidak dapat dibatalkan.</p>
            </div>
          </div>
          {saveStatus === 'reset' && (
            <span className="flex items-center gap-1.5 text-sm font-bold text-red-600 bg-white px-3 py-1.5 rounded-lg border border-red-100">
              <CheckCircle2 size={16} /> Data Direset
            </span>
          )}
        </div>
        <div className="p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-sm text-red-800">
            <strong className="block text-base mb-1">Reset Seluruh Data Website</strong>
            Menghapus semua berita, produk, jenis layanan surat custom, aktivitas, dan mengembalikan pengaturan ke bawaan awal. Data yang terhapus tidak bisa dikembalikan.
          </div>
          <button
            onClick={handleResetData}
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition shadow-lg shadow-red-600/20"
          >
            <AlertTriangle size={18} /> Reset Data
          </button>
        </div>
      </div>
    </div>
  );
}
