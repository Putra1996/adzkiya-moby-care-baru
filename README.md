# Adzkiya Mom Baby Care

Aplikasi reservasi treatment, invoice PDF, dan rekapan omset **Adzkiya Mom Baby Care**. Siap di-deploy ke [Netlify](https://www.netlify.com) sebagai situs statis.

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/Putra1996/adzkiya-moby-care-baru)

## Deploy di Netlify (disarankan)

### Cara 1 — Import dari GitHub

1. Push / merge repo ini ke GitHub.
2. Buka [app.netlify.com](https://app.netlify.com) lalu login.
3. **Add new site → Import an existing project → GitHub**.
4. Pilih repo `Putra1996/adzkiya-moby-care-baru` (branch `main`).
5. Netlify akan membaca `netlify.toml`. Pastikan:
   - **Build command:** kosong / otomatis (`echo 'Static site — skip build'`)
   - **Publish directory:** `public`
   - **Functions directory:** `netlify/functions`
6. Klik **Deploy site**.
7. Setelah selesai, buka URL `https://nama-situs.netlify.app`.

### Cara 2 — Drag & drop (tanpa Git)

1. Zip folder `public/` (isi: `index.html`, `logo.png`, dll).
2. Di Netlify: **Add new site → Deploy manually**.
3. Drop zip / folder `public`.
4. Catatan: cara ini **tidak** mengaktifkan Netlify Function (proxy cloud). Sinkronisasi Google Sheet tetap jalan langsung ke Apps Script.

### Cara 3 — Netlify CLI

```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

## Pengaturan build

| Setting | Nilai |
|---|---|
| Build command | *(otomatis, tidak wajib)* |
| Publish directory | `public` |
| Functions directory | `netlify/functions` |
| Node | 20 |

Tidak ada `npm install` yang wajib. Situs ini HTML statis.

## Environment variables (opsional)

Di **Site configuration → Environment variables**:

| Nama | Keterangan |
|---|---|
| `GOOGLE_APPS_SCRIPT_URL` | URL Web App Google Apps Script (`.../exec`). Jika kosong, memakai URL default di kode. |

Setelah mengubah variabel, **Trigger deploy** ulang.

## Fitur

- Mode **Pasien**: kirim reservasi treatment
- Mode **Admin** (password): ACC / tolak, rekapan omset, invoice PDF, Excel
- Backup / restore offline (JSON) dan cloud (Google Drive lewat Apps Script)
- Sinkron realtime ke spreadsheet
- Tampil bagus di HP (bisa *Add to Home Screen*)

## Struktur

```
public/                 ← yang di-publish Netlify
  index.html
  logo.png
  404.html
  manifest.webmanifest
netlify/functions/
  sync.js               ← proxy Google Apps Script (hindari CORS)
netlify.toml
```

## Mode Admin

Tombol **Pasien** di pojok kanan atas → masukkan password admin.

Ganti password di `public/index.html` (konstanta `ADMIN_PASSWORD`) lalu deploy ulang.

## Google Apps Script

Web App harus di-deploy sebagai:

- **Execute as:** Me
- **Who has access:** Anyone

Jika URL deployment berubah, update `GOOGLE_APPS_SCRIPT_URL` di Netlify atau konstanta `GAS_DIRECT_URL` di `public/index.html`.
