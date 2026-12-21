import { DOCUMENT_CONTENT } from '../content/documents';
import { INTERACTION_CONTENT } from '../content/interactions';
import { ITEM_CONTENT } from '../content/items';
import { OBJECTIVE_CONTENT } from '../content/objectives';
import { PUZZLE_CONTENT } from '../content/puzzles';
import { ROOM_CONTENT } from '../content/rooms';
import { STORY_CONTENT } from '../content/story';
import { projectEntries } from './helpers';

export const ID = {
  ...projectEntries(OBJECTIVE_CONTENT, 'id'),
  ...projectEntries(ITEM_CONTENT, 'id'),
  ...projectEntries(DOCUMENT_CONTENT, 'id'),
  ...projectEntries(ROOM_CONTENT, 'id'),
  ...projectEntries(PUZZLE_CONTENT, 'id'),
  ...projectEntries(INTERACTION_CONTENT, 'id'),
  ...projectEntries(STORY_CONTENT, 'id'),

  // Language selector
  'language.title': 'LANGUAGE / BAHASA',
  'language.id': 'Bahasa Indonesia',
  'language.en': 'English',

  // Main menu & credits
  'menu.subtitle': 'Hollin Ridge, Desember 1987',
  'menu.titleTop': 'The Silent',
  'menu.titleBottom': 'Annex',
  'menu.continue': 'Lanjutkan',
  'menu.load': 'Muat Permainan',
  'menu.new': 'Permainan Baru',
  'menu.settings': 'Pengaturan',
  'menu.credits': 'Kredit',
  'menu.quit': 'Keluar',
  'menu.back': 'Kembali',
  'menu.footer': 'Paling baik dimainkan di tempat gelap, menggunakan headphone',
  'menu.storageWarning': 'Penyimpanan peramban tidak tersedia, sehingga kemajuan tidak akan tersimpan setelah halaman ini ditutup.',

  'credits.title': 'Kredit',
  'credits.intro': 'The Silent Annex adalah karya orisinal. Setiap tekstur, model, suara, dan baris musik dibuat oleh permainan itu sendiri saat dimuat. Tidak ada berkas gambar atau audio eksternal yang digunakan.',
  'credits.builtWithLabel': 'Dibangun dengan',
  'credits.builtWithBody': 'Three.js, Rapier, TypeScript, dan Vite, tanpa mesin gim.',
  'credits.fontsLabel': 'Tipografi (SIL Open Font License)',
  'credits.fontsBody': 'Cormorant Garamond, Barlow Condensed, Courier Prime, VT323.',

  // Pause menu
  'menu.paused': 'Dijeda',
  'menu.resume': 'Lanjutkan',
  'menu.inventory': 'Inventaris',
  'menu.journal': 'Jurnal',
  'menu.quitTitle': 'Keluar ke Judul',

  // Settings
  'settings.title': 'Pengaturan',
  'settings.restore': 'Pulihkan Default',
  'settings.back': 'Kembali',
  'settings.cameraView': 'Sudut pandang',
  'settings.firstPerson': 'Orang pertama',
  'settings.thirdPerson': 'Orang ketiga',
  'settings.display': 'Tampilan',
  'settings.quality': 'Kualitas grafis',
  'settings.quality.low': 'Rendah',
  'settings.quality.medium': 'Sedang',
  'settings.quality.high': 'Tinggi',
  'settings.fullscreen': 'Layar penuh',
  'settings.brightness': 'Kecerahan',
  'settings.scale': 'Skala resolusi',
  'settings.fov': 'Bidang pandang',
  'settings.cinematic': 'Kamera sinematik',
  'settings.sound': 'Suara',
  'settings.master': 'Volume utama',
  'settings.music': 'Volume musik',
  'settings.effects': 'Volume efek',
  'settings.ambient': 'Volume ambience',
  'settings.controls': 'Kontrol',
  'settings.sensitivity': 'Sensitivitas mouse',
  'settings.invert': 'Balik arah pandang vertikal',
  'settings.off': 'Mati',
  'settings.on': 'Nyala',
  'settings.pressKey': 'Tekan tombol',

  // Actions
  'action.forward': 'Maju',
  'action.back': 'Mundur',
  'action.left': 'Kiri',
  'action.right': 'Kanan',
  'action.run': 'Lari',
  'action.crouch': 'Merunduk',
  'action.interact': 'Interaksi',
  'action.flashlight': 'Senter',
  'action.inventory': 'Inventaris',
  'action.journal': 'Jurnal',
  'action.pause': 'Jeda',

  // HUD
  'hud.objective': 'Tujuan',
  'hud.torch': 'Senter',
  'hud.noise': 'Kebisingan',
  'hud.saving': 'Menyimpan',
  'hud.look': 'Klik untuk melihat sekitar. Atau seret untuk melihat.',
  'hud.move': 'Gerak (WASD)',
  'hud.use': 'Gunakan',
  'hud.bag': 'Tas',

  // Common
  'common.close': 'Tutup',
  'common.cancel': 'Batal',
  'common.ok': 'OK',
  'common.read': 'Baca',
  'common.use': 'Gunakan',

  // Inventory & Pneumatic Post
  'inventory.title': 'Inventaris',
  'inventory.slots': '{count} slot',
  'inventory.empty': 'Slot kosong',
  'inventory.key': 'Kunci',
  'inventory.part': 'Komponen',
  'inventory.supply': 'Perlengkapan',
  'inventory.paper': 'Dokumen',
  'inventory.torchReadout': 'Senter {percent}%',
  'inventory.autoUseHint': 'Digunakan otomatis di tempat yang tepat. Seret untuk memutarnya.',

  'post.title': 'Pos Pneumatik',
  'post.subtitle': 'Internal. Semua stasiun.',
  'post.description': 'Apa pun yang masuk ke sini akan keluar di stasiun lain di gedung ini. Alatnya masih berfungsi, dan aku lebih memilih tidak memikirkan siapa yang selama ini mengosongkannya.',
  'post.send': 'Kirim',
  'post.take': 'Ambil',
  'post.emptyCarried': 'Tidak ada yang dibawa.',
  'post.emptyStation': 'Stasiun kosong.',
  'post.carriedCount': 'Dibawa {count}/{max}',
  'post.inPost': 'Di dalam pos',

  // Journal
  'journal.title': 'Jurnal',
  'journal.tab.objectives': 'Tujuan',
  'journal.tab.documents': 'Dokumen',
  'journal.tab.map': 'Peta',
  'journal.currentObjective': 'Tujuan saat ini',
  'journal.done': 'Selesai',
  'journal.nothingYet': 'Belum ada.',
  'journal.floor.ground': 'Lantai Dasar',
  'journal.floor.levelC': 'Level C',
  'journal.map.hasPlan': 'Denah lantai dari ruang berkas',
  'journal.map.noPlan': 'Hanya menampilkan tempat yang sudah dikunjungi. Denah lantai mungkin membantu.',

  // Save & Load
  'save.slot.auto': 'Simpan Otomatis',
  'save.slot.slot1': 'Log 1',
  'save.slot.slot2': 'Log 2',
  'save.slot.slot3': 'Log 3',
  'save.empty': 'Kosong',
  'save.title.save': 'Rekam Log',
  'save.title.load': 'Muat Permainan',
  'save.subtitle.save': 'Perekam dikte',
  'save.recorded': 'Log tercatat',
  'save.recordedSession': 'Log tercatat untuk sesi ini saja',
  'save.failed': 'Penyimpanan gagal. Penyimpanan peramban mungkin penuh.',
  'save.backupLoaded': 'Simpanan utama rusak, sehingga cadangan dimuat.',
  'save.loadFailed': 'Simpanan tersebut tidak dapat dimuat. {error}.',
  'save.err.unavailable': 'Penyimpanan tidak tersedia',
  'save.err.empty': 'Tidak ada simpanan di slot ini',
  'save.err.corrupted': 'Data simpanan rusak',
  'save.err.notObject': 'Simpanan bukan objek yang valid',
  'save.err.noVersion': 'Simpanan tidak memiliki versi',
  'save.err.newerVersion': 'Simpanan berasal dari versi permainan yang lebih baru',
  'save.err.noUpgrade': 'Tidak ada jalur pembaruan dari versi simpanan {version}',
  'save.err.noCheckpoint': 'Simpanan tidak memiliki titik simpan',
  'save.err.unknownRoom': 'Titik simpan berada di ruangan yang tidak dikenal',
  'save.err.invalidPos': 'Posisi titik simpan tidak valid',

  // Confirmations
  'confirm.newGame.message': 'Mulai ulang dari awal? Log tersimpanmu tetap aman, tetapi simpanan otomatis akan ditimpa begitu kau mencapai titik simpan.',
  'confirm.newGame.confirm': 'Mulai',
  'confirm.quality.message': 'Mengubah kualitas grafis akan membangun ulang semua tekstur, sehingga halaman harus dimuat ulang. Kemajuan yang belum tersimpan sejak titik simpan terakhir akan hilang.',
  'confirm.quality.confirm': 'Muat Ulang Sekarang',
  'confirm.quitTitle.message': 'Kembali ke layar judul? Apa pun sejak titik simpan terakhir akan hilang.',
  'confirm.quitTitle.confirm': 'Keluar ke Judul',

  // Loading screen
  'loading.fonts': 'Memuat tipografi',
  'loading.renderer': 'Memulai perender',
  'loading.physics': 'Memulai fisika',
  'loading.surfaces': 'Melukis permukaan',
  'loading.building': 'Membangun {room}',
  'loading.lighting': 'Menerangi gedung',
  'loading.protagonist': 'Menyiapkan protagonis',
  'loading.cameras': 'Menghubungkan kamera',
  'loading.inventory': 'Mendata inventaris',
  'loading.warming': 'Pemanasan sistem',
  'loading.errorWebgl': 'Permainan ini membutuhkan WebGL 2, yang tidak dapat disediakan oleh peramban atau penggerak grafis Anda. Coba perbarui peramban atau aktifkan akselerasi perangkat keras.',
  'loading.errorGeneric': 'Terjadi kesalahan saat membangun fasilitas. Memuat ulang halaman mungkin membantu. Detail tersedia di konsol peramban.',

  // Desktop window controls
  'window.minimize': 'Perkecil jendela',
  'window.maximize': 'Perbesar atau pulihkan jendela',
  'window.close': 'Tutup permainan',

  // Key names
  'key.Space': 'Spasi',
  'key.Up': 'Atas',
  'key.Down': 'Bawah',
  'key.Left': 'Kiri',
  'key.Right': 'Kanan',
} as const;
