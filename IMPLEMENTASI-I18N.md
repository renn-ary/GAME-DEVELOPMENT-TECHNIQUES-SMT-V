# The Silent Annex — Implementasi awal i18n

Perubahan pada paket `src` ini menambahkan fondasi i18n dua bahasa:

- Bahasa default: Bahasa Indonesia (`id`).
- Bahasa kedua: English (`en`).
- Preferensi bahasa disimpan di `silent-annex.settings` bersama pengaturan yang sudah ada.
- Data pengaturan lama tanpa properti `language` otomatis dimigrasikan ke `id`.
- Reset pengaturan mempertahankan pilihan bahasa.
- Bagian LANGUAGE/BAHASA ditempatkan sebelum Display di Settings.
- String statis yang dibuat melalui helper DOM `el()`/`button()` dapat diperbarui saat bahasa berubah.
- UIManager menyediakan hook `refreshLanguage()` untuk layar yang perlu dirender ulang.

## Batasan paket

Arsip yang diberikan hanya berisi `src/`; tidak menyertakan `package.json`, `package-lock.json`, `tsconfig.json`, `vite.config.ts`, atau `tests/`. Karena itu build dan seluruh test proyek tidak dapat dijalankan di sini. Pemeriksaan TypeScript terisolasi untuk modul `src/i18n` berhasil.

Paket ini merupakan fondasi implementasi dan penerjemahan UI umum/Settings, bukan klaim bahwa seluruh narasi, isi dokumen, subtitle, tulisan tekstur prosedural, dan seluruh pesan interaksi telah selesai diterjemahkan. Bagian-bagian konten tersebut masih memerlukan migrasi terarah berdasarkan ID konten agar perubahan bahasa saat runtime tidak merusak urutan cerita, puzzle, maupun save.
