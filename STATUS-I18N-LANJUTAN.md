# Status implementasi i18n lanjutan

Perubahan pada paket ini melanjutkan fondasi i18n sebelumnya.

## Yang sudah diintegrasikan
- Semua 20 teks objective memiliki terjemahan Bahasa Indonesia dan tetap memakai ID objective asli.
- Nama dan deskripsi 10 item inventaris diterjemahkan berdasarkan ID item; jenis item, model 3D, dan docId tidak berubah.
- Judul dan sumber/lokasi 23 dokumen memiliki terjemahan Bahasa Indonesia; ID dokumen dan isi mentah dokumen tetap dipertahankan.
- `ObjectiveManager.text` mengambil bahasa aktif sehingga HUD dan jurnal dapat menampilkan objective sesuai bahasa.
- `DOCUMENTS` menyediakan judul dan sumber dokumen sesuai bahasa aktif tanpa mengubah data save/journal.
- Inventory, Journal, dan Document screen menyediakan `refreshLanguage()` agar tampilan aktif dapat dibangun ulang saat bahasa berubah.
- Perubahan bahasa memperbarui objective aktif di HUD.
- Fungsi `t(key, fallback)` mendukung fallback ke teks asli agar key yang belum diterjemahkan tidak tampil sebagai kode key.

## Batasan yang belum boleh dianggap selesai
- Isi/body dokumen, transkrip rekaman, email terminal, dan catatan cerita masih berbahasa Inggris.
- Teks intro, dialog/subtitle, ending, prompt interaksi objek, teks puzzle, nama/deskripsi ruangan, papan petunjuk, serta teks prosedural dunia belum seluruhnya diterjemahkan.
- Teks dinamis yang dibuat langsung lewat `textContent` atau Canvas/SVG tidak otomatis diterjemahkan oleh helper DOM.
- Paket sumber yang tersedia tidak menyertakan `package.json`, `tsconfig.json`, `vite.config.ts`, dan folder `tests`, jadi validasi penuh proyek belum bisa dijalankan di sini.

## Verifikasi lokal
Jalankan di root proyek:

```powershell
npm run typecheck
npm test
npm run build
```

Jangan menganggap lokalisasi lengkap sebelum seluruh item batasan di atas diterjemahkan dan diuji di game.
