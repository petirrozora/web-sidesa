export interface SuratType {
  slug: string;
  title: string;
  shortTitle: string;
  shortDesc: string;
  deskripsi: string[];
  persyaratan: string[];
  prosedur: string[];
  waktuProses: string;
  biaya: string;
  dapinya: string;
  iconEmoji: string;
  accentFrom: string;
  accentTo: string;
  accentLight: string;
}

export const suratList: SuratType[] = [
  {
    slug: 'formulir-kk',
    title: 'Formulir Kartu Keluarga (KK)',
    shortTitle: 'Formulir KK',
    shortDesc: 'Permohonan pembuatan atau perubahan Kartu Keluarga baru.',
    deskripsi: [
      'Kartu Keluarga (KK) adalah dokumen resmi negara yang memuat data tentang susunan, hubungan, dan jumlah anggota keluarga dalam satu rumah tangga.',
      'KK wajib dimiliki oleh setiap keluarga di Indonesia dan menjadi syarat utama dalam berbagai urusan administrasi kependudukan seperti pembuatan KTP, akta kelahiran, pendaftaran sekolah, BPJS, hingga pencairan bantuan sosial.',
      'Pengajuan KK baru diperlukan ketika terjadi pernikahan baru, pemecahan KK, perpindahan domisili, atau perubahan data anggota keluarga.',
    ],
    persyaratan: [
      'Surat Pengantar dari RT/RW setempat',
      'Fotokopi KTP semua anggota keluarga',
      'Fotokopi Akta Nikah / Surat Nikah',
      'Fotokopi Akta Kelahiran seluruh anggota keluarga',
      'KK lama (jika perubahan/pemecahan)',
      'Surat keterangan pindah (jika pindah domisili)',
      'Pas foto kepala keluarga 3x4 (2 lembar)',
    ],
    prosedur: [
      'Datang ke kantor RT/RW untuk mendapatkan surat pengantar',
      'Isi formulir permohonan KK di kantor desa',
      'Serahkan berkas persyaratan ke petugas pelayanan desa',
      'Petugas desa memverifikasi data dan kelengkapan dokumen',
      'Desa menerbitkan surat pengantar ke Disdukcapil',
      'Pemohon datang ke Disdukcapil dengan surat pengantar desa',
      'KK baru dicetak dan diserahkan dalam 3-14 hari kerja',
    ],
    waktuProses: '3–14 hari kerja',
    biaya: 'Gratis (tidak dipungut biaya)',
    dapinya: 'Dinas Kependudukan dan Pencatatan Sipil (Disdukcapil)',
    iconEmoji: '👨‍👩‍👧‍👦',
    accentFrom: 'from-blue-500',
    accentTo: 'to-blue-700',
    accentLight: 'bg-blue-50 text-blue-700',
  },
  {
    slug: 'formulir-ktp',
    title: 'Formulir Kartu Tanda Penduduk (KTP)',
    shortTitle: 'Formulir KTP',
    shortDesc: 'Permohonan pembuatan KTP-el baru atau penggantian KTP rusak/hilang.',
    deskripsi: [
      'Kartu Tanda Penduduk Elektronik (KTP-el) adalah identitas resmi penduduk Indonesia yang wajib dimiliki oleh setiap warga negara yang sudah berusia 17 tahun atau sudah menikah.',
      'KTP-el berfungsi sebagai bukti identitas diri yang sah dalam berbagai keperluan hukum, administrasi, perbankan, perizinan, dan pelayanan publik lainnya.',
      'Pengajuan KTP-el baru dibutuhkan saat pertama kali membuat (usia 17 tahun), KTP hilang, KTP rusak, atau terjadi perubahan data (pindah domisili, ganti status perkawinan).',
    ],
    persyaratan: [
      'Surat Pengantar dari RT/RW',
      'Fotokopi Kartu Keluarga (KK) terbaru',
      'Fotokopi Akta Kelahiran',
      'KTP lama (jika perpanjangan/perubahan)',
      'Surat keterangan hilang dari kepolisian (jika KTP hilang)',
      'Pas foto digital akan diambil di Disdukcapil',
    ],
    prosedur: [
      'Minta surat pengantar dari RT/RW setempat',
      'Datang ke kantor desa dengan membawa persyaratan',
      'Petugas desa memverifikasi data kependudukan',
      'Desa menerbitkan surat pengantar ke Disdukcapil',
      'Datang ke Disdukcapil untuk perekaman data biometrik (sidik jari, foto, tanda tangan)',
      'KTP-el dicetak dan dapat diambil dalam 1-14 hari kerja',
    ],
    waktuProses: '1–14 hari kerja',
    biaya: 'Gratis (tidak dipungut biaya)',
    dapinya: 'Dinas Kependudukan dan Pencatatan Sipil (Disdukcapil)',
    iconEmoji: '🪪',
    accentFrom: 'from-emerald-500',
    accentTo: 'to-emerald-700',
    accentLight: 'bg-emerald-50 text-emerald-700',
  },
  {
    slug: 'akta-kelahiran',
    title: 'Pengantar Akta Kelahiran',
    shortTitle: 'Akta Kelahiran',
    shortDesc: 'Surat pengantar desa untuk pembuatan akta kelahiran di Disdukcapil.',
    deskripsi: [
      'Akta Kelahiran adalah dokumen negara yang memberikan pengakuan hukum atas kelahiran seseorang. Akta ini merupakan hak dasar setiap anak yang baru lahir.',
      'Dokumen ini diperlukan untuk berbagai keperluan seperti pendaftaran sekolah, pembuatan KTP saat dewasa, pengurusan paspor, klaim asuransi, dan pencatatan data kependudukan.',
      'Pencatatan kelahiran sebaiknya dilakukan paling lambat 60 hari sejak kelahiran. Keterlambatan pencatatan memerlukan penetapan pengadilan negeri.',
    ],
    persyaratan: [
      'Surat Keterangan Kelahiran dari bidan/rumah sakit',
      'Fotokopi KTP kedua orang tua',
      'Fotokopi Kartu Keluarga (KK)',
      'Fotokopi Akta Nikah / Surat Nikah orang tua',
      'Surat Pengantar dari RT/RW',
      'Fotokopi KTP 2 orang saksi kelahiran',
      'Mengisi formulir pelaporan kelahiran',
    ],
    prosedur: [
      'Dapatkan Surat Keterangan Kelahiran dari bidan/RS tempat persalinan',
      'Minta surat pengantar dari RT/RW setempat',
      'Bawa semua persyaratan ke kantor desa',
      'Isi formulir pelaporan kelahiran di kantor desa',
      'Petugas desa memverifikasi kelengkapan dokumen',
      'Desa menerbitkan surat pengantar ke Disdukcapil',
      'Ajukan akta kelahiran di kantor Disdukcapil',
    ],
    waktuProses: '3–7 hari kerja',
    biaya: 'Gratis (jika dilaporkan dalam 60 hari)',
    dapinya: 'Dinas Kependudukan dan Pencatatan Sipil (Disdukcapil)',
    iconEmoji: '👶',
    accentFrom: 'from-pink-500',
    accentTo: 'to-rose-600',
    accentLight: 'bg-pink-50 text-pink-700',
  },
  {
    slug: 'akta-kematian',
    title: 'Pengantar Akta Kematian',
    shortTitle: 'Akta Kematian',
    shortDesc: 'Surat pengantar untuk pengurusan akta kematian di Disdukcapil.',
    deskripsi: [
      'Akta Kematian adalah dokumen negara yang mencatat peristiwa kematian seseorang secara resmi. Dokumen ini diperlukan untuk keperluan hukum dan administrasi.',
      'Akta kematian dibutuhkan untuk pengurusan hak waris, pencairan tabungan/deposito, klaim asuransi jiwa, penghapusan data dari KK, pengurusan pensiun janda/duda, dan pencabutan hak pilih.',
      'Pelaporan kematian sebaiknya dilakukan paling lambat 30 hari setelah tanggal kematian.',
    ],
    persyaratan: [
      'Surat Keterangan Kematian dari dokter/RS/puskesmas',
      'Fotokopi KTP almarhum/almarhumah',
      'Fotokopi Kartu Keluarga (KK)',
      'Fotokopi KTP pelapor (ahli waris/keluarga terdekat)',
      'Surat Pengantar dari RT/RW',
      'Fotokopi KTP 2 orang saksi',
      'Fotokopi Akta Nikah (jika sudah menikah)',
    ],
    prosedur: [
      'Dapatkan Surat Keterangan Kematian dari dokter/RS',
      'Minta surat pengantar dari RT/RW setempat',
      'Bawa semua persyaratan ke kantor desa',
      'Isi formulir pelaporan kematian di kantor desa',
      'Petugas desa memverifikasi data almarhum/ah',
      'Desa menerbitkan surat pengantar ke Disdukcapil',
      'Ajukan akta kematian di kantor Disdukcapil',
    ],
    waktuProses: '3–7 hari kerja',
    biaya: 'Gratis (tidak dipungut biaya)',
    dapinya: 'Dinas Kependudukan dan Pencatatan Sipil (Disdukcapil)',
    iconEmoji: '🕯️',
    accentFrom: 'from-slate-500',
    accentTo: 'to-slate-700',
    accentLight: 'bg-slate-100 text-slate-700',
  },
  {
    slug: 'surat-ket-lahir',
    title: 'Surat Keterangan Kelahiran',
    shortTitle: 'SK Kelahiran',
    shortDesc: 'Surat keterangan dari desa yang menyatakan kelahiran penduduk.',
    deskripsi: [
      'Surat Keterangan Kelahiran dari desa adalah dokumen yang menerangkan bahwa telah terjadi peristiwa kelahiran di wilayah Desa Sukalaksana.',
      'Surat ini berbeda dengan Akta Kelahiran. SK Kelahiran diterbitkan oleh desa sebagai dokumen pendukung, sedangkan Akta Kelahiran diterbitkan oleh Disdukcapil sebagai dokumen hukum resmi.',
      'SK Kelahiran biasanya diperlukan jika surat dari bidan/RS belum tersedia, atau sebagai tambahan dokumen untuk pengurusan Akta Kelahiran.',
    ],
    persyaratan: [
      'Surat Pengantar dari RT/RW',
      'Fotokopi KTP kedua orang tua',
      'Fotokopi Kartu Keluarga (KK)',
      'Fotokopi Akta Nikah / Buku Nikah',
      'Keterangan dari bidan/dukun beranak (jika ada)',
      'Fotokopi KTP 2 orang saksi kelahiran',
    ],
    prosedur: [
      'Minta surat pengantar dari RT/RW',
      'Siapkan semua dokumen persyaratan',
      'Datang ke kantor desa dengan membawa berkas lengkap',
      'Isi formulir permohonan surat keterangan kelahiran',
      'Petugas memverifikasi data dan informasi kelahiran',
      'Surat keterangan kelahiran diterbitkan dan ditandatangani Kepala Desa',
    ],
    waktuProses: '1 hari kerja',
    biaya: 'Gratis',
    dapinya: 'Kantor Desa Sukalaksana',
    iconEmoji: '🍼',
    accentFrom: 'from-teal-500',
    accentTo: 'to-teal-700',
    accentLight: 'bg-teal-50 text-teal-700',
  },
  {
    slug: 'surat-ket-kematian',
    title: 'Surat Keterangan Kematian',
    shortTitle: 'SK Kematian',
    shortDesc: 'Surat keterangan resmi desa yang menyatakan kematian penduduk.',
    deskripsi: [
      'Surat Keterangan Kematian dari desa adalah dokumen resmi yang menerangkan bahwa seorang warga Desa Sukalaksana telah meninggal dunia.',
      'Surat ini diperlukan untuk berbagai keperluan administratif seperti pengurusan harta waris, pencairan asuransi atau tabungan, penghapusan data kependudukan (KTP/KK), klaim BPJS/jaminan sosial, serta sebagai dokumen pendukung pembuatan Akta Kematian di Disdukcapil.',
      'Surat ini diterbitkan oleh Kepala Desa berdasarkan laporan dari keluarga yang bersangkutan.',
    ],
    persyaratan: [
      'Surat Pengantar dari RT/RW',
      'Fotokopi KTP almarhum/almarhumah',
      'Fotokopi Kartu Keluarga (KK)',
      'Fotokopi KTP pelapor (ahli waris/keluarga)',
      'Surat keterangan dari dokter/RS/puskesmas (jika ada)',
      'Fotokopi KTP 2 orang saksi',
    ],
    prosedur: [
      'Laporkan peristiwa kematian ke RT/RW terdekat',
      'Minta surat pengantar dari RT/RW',
      'Bawa semua persyaratan ke kantor desa',
      'Isi formulir pelaporan kematian',
      'Petugas desa memverifikasi data almarhum/ah',
      'Surat keterangan kematian diterbitkan dan ditandatangani Kepala Desa',
    ],
    waktuProses: '1 hari kerja',
    biaya: 'Gratis',
    dapinya: 'Kantor Desa Sukalaksana',
    iconEmoji: '📜',
    accentFrom: 'from-gray-500',
    accentTo: 'to-gray-700',
    accentLight: 'bg-gray-100 text-gray-700',
  },
  {
    slug: 'surat-ket-usaha',
    title: 'Surat Keterangan Usaha (SKU)',
    shortTitle: 'SK Usaha',
    shortDesc: 'Surat keterangan bahwa seseorang menjalankan usaha di wilayah desa.',
    deskripsi: [
      'Surat Keterangan Usaha (SKU) adalah surat resmi yang diterbitkan oleh pemerintah desa untuk menerangkan bahwa seseorang benar-benar menjalankan usaha di wilayah Desa Sukalaksana.',
      'SKU digunakan sebagai salah satu persyaratan pengajuan Kredit Usaha Rakyat (KUR) di bank, perizinan usaha mikro kecil menengah (UMKM), pendaftaran BPJS Ketenagakerjaan, serta sebagai legalitas usaha di tingkat desa.',
      'Surat ini menjadi bukti tertulis yang memperkuat status legalitas usaha meskipun belum memiliki Surat Izin Usaha Perdagangan (SIUP) atau Nomor Induk Berusaha (NIB).',
    ],
    persyaratan: [
      'Surat Pengantar dari RT/RW',
      'Fotokopi KTP pemilik usaha',
      'Fotokopi Kartu Keluarga (KK)',
      'Pas foto 3x4 berwarna (2 lembar)',
      'Deskripsi singkat usaha (jenis, nama usaha, alamat usaha)',
      'Foto lokasi usaha (opsional, untuk verifikasi)',
      'Surat pernyataan menjalankan usaha bermaterai (jika diminta)',
    ],
    prosedur: [
      'Minta surat pengantar dari RT/RW',
      'Siapkan deskripsi usaha dan dokumen pendukung',
      'Datang ke kantor desa dan isi formulir permohonan SKU',
      'Lampirkan berkas persyaratan lengkap',
      'Petugas melakukan verifikasi lapangan (jika diperlukan)',
      'SKU diterbitkan dan ditandatangani Kepala Desa',
    ],
    waktuProses: '1–3 hari kerja',
    biaya: 'Gratis',
    dapinya: 'Kantor Desa Sukalaksana',
    iconEmoji: '🏪',
    accentFrom: 'from-orange-500',
    accentTo: 'to-amber-600',
    accentLight: 'bg-orange-50 text-orange-700',
  },
  {
    slug: 'surat-ket-tidak-mampu',
    title: 'Surat Keterangan Tidak Mampu (SKTM)',
    shortTitle: 'SKTM',
    shortDesc: 'Surat keterangan bahwa seseorang/keluarga termasuk golongan kurang mampu.',
    deskripsi: [
      'Surat Keterangan Tidak Mampu (SKTM) adalah surat resmi yang dikeluarkan oleh pemerintah desa sebagai bukti bahwa seseorang atau keluarga termasuk dalam golongan masyarakat kurang mampu secara ekonomi.',
      'SKTM umumnya digunakan untuk mengajukan keringanan biaya pendidikan, beasiswa (Bidikmisi/KIP Kuliah), bantuan kesehatan (BPJS PBI/Jamkesmas), keringanan biaya rumah sakit, program bantuan sosial pemerintah (PKH, BPNT, BST), serta bantuan hukum gratis.',
      'Pemerintah desa akan melakukan verifikasi kondisi ekonomi pemohon sebelum menerbitkan surat ini, untuk memastikan SKTM diberikan kepada yang benar-benar membutuhkan.',
    ],
    persyaratan: [
      'Surat Pengantar dari RT/RW setempat',
      'Fotokopi KTP pemohon',
      'Fotokopi Kartu Keluarga (KK)',
      'Pas foto 3x4 berwarna (2 lembar)',
      'Fotokopi rekening listrik / bukti tagihan utilitas',
      'Surat pernyataan tidak mampu bermaterai',
      'Foto kondisi rumah (opsional, untuk verifikasi)',
    ],
    prosedur: [
      'Datang ke kantor RT/RW untuk mendapatkan surat pengantar',
      'Siapkan surat pernyataan tidak mampu bermaterai',
      'Bawa semua persyaratan ke kantor desa',
      'Isi formulir permohonan SKTM',
      'Petugas desa memverifikasi data dan menilai kelayakan',
      'Jika disetujui, SKTM diterbitkan dan ditandatangani Kepala Desa',
    ],
    waktuProses: '1–2 hari kerja',
    biaya: 'Gratis',
    dapinya: 'Kantor Desa Sukalaksana',
    iconEmoji: '🤝',
    accentFrom: 'from-violet-500',
    accentTo: 'to-purple-700',
    accentLight: 'bg-violet-50 text-violet-700',
  },
];

const CUSTOM_SURAT_KEY = 'desa_custom_surat';
const DELETED_SURAT_KEY = 'desa_deleted_surat';

// Get deleted built-in surat slugs
export function getDeletedSuratSlugs(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(DELETED_SURAT_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

// Get all custom surat types from localStorage
export function getCustomSurat(): SuratType[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(CUSTOM_SURAT_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as SuratType[];
  } catch {
    return [];
  }
}

// Get all surat types (built-in + custom, excluding deleted)
export function getAllSurat(): SuratType[] {
  const deletedSlugs = getDeletedSuratSlugs();
  const builtIn = suratList.filter(s => !deletedSlugs.includes(s.slug));
  return [...builtIn, ...getCustomSurat()];
}

// Add a new custom surat type
export function addCustomSurat(surat: SuratType): void {
  const all = getCustomSurat();
  all.push(surat);
  localStorage.setItem(CUSTOM_SURAT_KEY, JSON.stringify(all));
}

// Universal delete (works for custom and built-in)
export function deleteSurat(slug: string): void {
  if (isCustomSurat(slug)) {
    const all = getCustomSurat().filter((s) => s.slug !== slug);
    localStorage.setItem(CUSTOM_SURAT_KEY, JSON.stringify(all));
  } else {
    const deleted = getDeletedSuratSlugs();
    if (!deleted.includes(slug)) {
      deleted.push(slug);
      localStorage.setItem(DELETED_SURAT_KEY, JSON.stringify(deleted));
    }
  }
}

// Check if a surat slug is a custom (non-built-in) type
export function isCustomSurat(slug: string): boolean {
  return !suratList.some((s) => s.slug === slug) && getCustomSurat().some((s) => s.slug === slug);
}

export function getSuratBySlug(slug: string): SuratType | undefined {
  const deletedSlugs = getDeletedSuratSlugs();
  if (deletedSlugs.includes(slug)) return undefined;
  
  return suratList.find((s) => s.slug === slug) || getCustomSurat().find((s) => s.slug === slug);
}
