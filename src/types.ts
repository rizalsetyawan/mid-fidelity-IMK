export type ScreenId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export type SidebarActiveItem = 'pengajuan' | 'tracker';

export interface LetterOption {
  id: string;
  label: string;
  documentTitle: string;
  requirements: string[];
}

export interface AutoFillData {
  nama: string;
  ttl: string;
  domisili: string;
  nim: string;
  tambahan: string;
}

export const LETTER_OPTIONS: LetterOption[] = [
  {
    id: 'surat-aktif',
    label: 'Surat aktif',
    documentTitle: 'Surat Aktif Mahasiswa',
    requirements: ['KTM', 'Pas foto'],
  },
  {
    id: 'surat-keterangan-lulus',
    label: 'Surat keterangan lulus',
    documentTitle: 'Surat Keterangan Lulus',
    requirements: ['KTM', 'Transkrip sementara'],
  },
  {
    id: 'surat-izin-penelitian',
    label: 'Surat izin penelitian',
    documentTitle: 'Surat Izin Penelitian',
    requirements: ['KTM', 'Proposal penelitian'],
  },
];

export const SCREEN_META: { id: ScreenId; shortLabel: string; title: string }[] = [
  { id: 1, shortLabel: '1. Login', title: 'Menu Login' },
  { id: 2, shortLabel: '2. Sidebar', title: 'Dashboard + Sidebar' },
  { id: 3, shortLabel: '3. Pengajuan', title: 'Pengajuan Surat & Upload' },
  { id: 4, shortLabel: '4. Auto-Fill', title: 'Konfirmasi Auto-Fill Data' },
  { id: 5, shortLabel: '5. Pop-up', title: 'Pop-up Selesai' },
  { id: 6, shortLabel: '6. Diproses', title: 'Live Tracker (Diproses)' },
  { id: 7, shortLabel: '7. Notifikasi', title: 'Notifikasi Lock Screen' },
  { id: 8, shortLabel: '8. Selesai', title: 'Live Tracker (Selesai)' },
  { id: 9, shortLabel: '9. Surat QR', title: 'Surat ber-QR' },
];
