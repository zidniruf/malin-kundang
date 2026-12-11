# Upload GitHub dan deploy aaPanel — Malin Kundang

Panduan berdasarkan deployment yang berhasil pada 11 Desember 2026.
GitHub menyimpan source, aset, dan dokumentasi. aaPanel menyajikan **isi `dist/`**
sebagai situs statis; tidak memerlukan proses Node/Vite yang terus berjalan di server.
Upload GitHub dan deploy aaPanel dapat dilakukan terpisah.

## Tujuan yang dipakai

| Komponen | Tujuan |
| --- | --- |
| Pemilik GitHub | `zidniruf` |
| Repository / remote `origin` | `https://github.com/zidniruf/malin-kundang.git` |
| Branch pengembangan saat panduan dibuat | `chapter1-misi-ikan-dan-rintangan` |
| Alias SSH | `home-ts` |
| Akun server | `rupp` |
| Direktori situs aaPanel | `/www/wwwroot/malin-kundang.rupp.my.id` |
| Pemilik berkas web | `www:www` |
| Direktori backup server | `/www/backup` |
| URL publik | `https://malin-kundang.rupp.my.id/` |

Gunakan alias `home-ts` dari konfigurasi SSH lokal. Tidak perlu menuliskan IP
atau kunci privat dalam repository. Saat deployment sebelumnya, akun `rupp`
dapat menjalankan `sudo -n`, dan server memiliki `tar` tetapi **tidak memiliki
`rsync`**. Karena itu alur di bawah memakai `scp` dan `tar`.

## 1. Siapkan terminal lokal

Jalankan dari komputer pengembangan. Semua blok `bash` dalam langkah 1–7
memakai sesi Bash yang sama agar variabel tetap tersedia. Jika memakai Fish,
jalankan `bash` terlebih dahulu. Hentikan alur bila suatu perintah gagal.

```bash
bash
```

```bash
cd /home/makrupp123/Development/malin-kundang
git status --short
git remote -v
MK_BRANCH=$(git branch --show-current)
test -n "$MK_BRANCH"
printf 'Branch: %s\n' "$MK_BRANCH"
```

Pastikan `origin` dan branch sesuai tujuan di atas. Jangan mengubah remote atau
memindahkan perubahan ke `main` hanya untuk melakukan deployment.

Jika dependency belum terpasang, jalankan `npm ci`. Lalu periksa perubahan:

```bash
git diff --check
npm run lint
npm run build
```

Peringatan ukuran chunk Phaser lebih dari 500 kB sudah ada pada build sebelumnya.
Bedakan peringatan tersebut dari kegagalan build. Jalankan ulang build jika source
atau aset berubah setelah pemeriksaan ini.

## 2. Commit dan upload GitHub

Tinjau perubahan sebelum staging. Jangan sertakan `.env`, token, kunci SSH,
`node_modules/`, `dist/`, atau cache Python. `dist/` memang diabaikan Git dan
diunggah secara terpisah ke aaPanel.

```bash
git diff --stat
git add -- src public docs art-source ASSET_PROVENANCE.md README.md \
  package.json package-lock.json vite.config.js eslint.config.js .gitignore \
  ':(exclude)**/__pycache__/**' ':(exclude)**/*.pyc'
git diff --cached --check
git diff --cached --stat
git diff --cached
```

Jika ada berkas yang bukan bagian dari perubahan yang ingin diunggah,
keluarkan berkas itu dari staging dengan `git restore --staged -- <path>`.
Setelah isinya sesuai, buat commit dengan pesan yang menjelaskan perubahan:

```bash
git commit -m "Improve Chapter 1 gameplay and dialogue"
git fetch origin
```

Periksa bahwa push tidak akan menimpa pekerjaan remote. Jika branch remote
sudah ada, perintah berikut harus berhasil sebelum push:

```bash
if git show-ref --verify --quiet "refs/remotes/origin/$MK_BRANCH"; then
  git merge-base --is-ancestor "origin/$MK_BRANCH" HEAD
fi
```

Jika pemeriksaan gagal, berhenti dan tinjau perbedaan dengan
`git log --oneline --left-right "HEAD...origin/$MK_BRANCH"`. Selesaikan
perbedaan secara normal dan ulangi pemeriksaan; jangan memakai force push.

**Jalankan push hanya bila unggahan GitHub memang diminta untuk pekerjaan itu:**

```bash
git push -u origin "$MK_BRANCH"
git rev-parse HEAD
git ls-remote --heads origin "refs/heads/$MK_BRANCH"
```

Hash lokal dan remote harus sama. Bila autentikasi GitHub gagal, gunakan metode
login Git yang sudah dikonfigurasi di komputer; jangan menyimpan kredensial dalam
file proyek. Bila sistem persetujuan menolak push, jangan mencoba melewatinya
dengan remote/protokol lain. Jelaskan alasannya dan ikuti keputusan pengguna.

**Catatan sesi 11 Desember 2026:** pengguna menunda push GitHub. Commit
`2a98190` sudah dibuat lokal dan dideploy ke aaPanel. Penulisan panduan ini
bukan instruksi untuk menjalankan push yang ditunda tersebut.

## 3. Siapkan arsip build dan checksum

Tetap gunakan commit lokal untuk mengenali release meski GitHub belum di-push.
Pastikan source/aset yang akan dirilis sudah direview dan dicommit; cache Python
lokal tidak memengaruhi build web.

```bash
MK_COMMIT=$(git rev-parse --short HEAD)
MK_DEPLOY_ID="$(TZ=Asia/Jakarta date +%Y%m%d-%H%M%S)-$MK_COMMIT"
MK_ARCHIVE="/tmp/malin-deploy-$MK_DEPLOY_ID.tar.gz"
MK_MANIFEST="/tmp/malin-deploy-$MK_DEPLOY_ID.sha256"
tar -czf "$MK_ARCHIVE" -C dist .
(
  cd dist
  find . -type f -print0 | sort -z | xargs -0 sha256sum
) > "$MK_MANIFEST"
MK_ARCHIVE_SHA=$(sha256sum "$MK_ARCHIVE" | cut -d ' ' -f 1)
printf 'Release: %s\nArsip: %s\nSHA256: %s\n' \
  "$MK_DEPLOY_ID" "$MK_ARCHIVE" "$MK_ARCHIVE_SHA"
```

Arsip berisi `./index.html` dan `./assets/...`, bukan folder `dist` tambahan.
Simpan ID release yang ditampilkan untuk verifikasi atau rollback nanti.

## 4. Periksa akses server dan unggah ke staging

```bash
ssh -o BatchMode=yes -o ConnectTimeout=12 home-ts \
  'id; ls -ld /www/wwwroot/malin-kundang.rupp.my.id; df -h /www/wwwroot; sudo -n true'
```

Jika SSH gagal, periksa koneksi Tailscale/SSH. Jika `sudo -n` gagal, jangan
meneruskan langkah otomatis. Login interaktif dengan `ssh home-ts`, gunakan
`sudo -i` atau `su` sesuai akses yang tersedia, lalu jalankan langkah server
secara manual. Jangan menuliskan password pada command line atau dokumentasi.

Jika akses berhasil, unggah arsip dan manifest:

```bash
scp -o BatchMode=yes -o ConnectTimeout=12 \
  "$MK_ARCHIVE" "$MK_MANIFEST" home-ts:/tmp/
```

## 5. Backup, pasang aset, ganti index terakhir

Blok berikut dijalankan dari **terminal lokal**. SSH meneruskan skrip ke Bash
di server. ID release dan checksum berasal dari langkah 3.

```bash
ssh -o BatchMode=yes -o ConnectTimeout=12 home-ts \
  bash -s -- "$MK_DEPLOY_ID" "$MK_ARCHIVE_SHA" <<'REMOTE'
set -euo pipefail
MK_RELEASE=$1
MK_EXPECTED_SHA=$2
MK_SITE=/www/wwwroot/malin-kundang.rupp.my.id
MK_PACKAGE="/tmp/malin-deploy-$MK_RELEASE.tar.gz"
MK_CHECKSUMS="/tmp/malin-deploy-$MK_RELEASE.sha256"
MK_BACKUP="/www/backup/malin-kundang-before-$MK_RELEASE.tar.gz"

printf '%s  %s\n' "$MK_EXPECTED_SHA" "$MK_PACKAGE" | sha256sum -c -
test -s "$MK_CHECKSUMS"
sudo -n test -d "$MK_SITE"
sudo -n test ! -e "$MK_BACKUP"
sudo -n tar -czf "$MK_BACKUP" -C "$MK_SITE" .
sudo -n test -s "$MK_BACKUP"

# Pertahankan aset lama untuk tab yang masih memakai bundle deployment sebelumnya.
sudo -n -u www tar --no-same-owner --exclude='./index.html' \
  -xzf "$MK_PACKAGE" -C "$MK_SITE"

# Index baru dipasang setelah aset tersedia, dengan penggantian file secara atomik.
tar -xOf "$MK_PACKAGE" ./index.html \
  | sudo -n -u www tee "$MK_SITE/.index.html-$MK_RELEASE" > /dev/null
sudo -n chmod 644 "$MK_SITE/.index.html-$MK_RELEASE"
sudo -n -u www mv "$MK_SITE/.index.html-$MK_RELEASE" "$MK_SITE/index.html"

cd "$MK_SITE"
sha256sum --quiet -c "$MK_CHECKSUMS"
printf 'Deployment cocok dengan build. Backup: %s\n' "$MK_BACKUP"
REMOTE
```

Jangan menghapus isi document root sebelum upload. Berkas aaPanel seperti
`.user.ini`, `.htaccess`, dan halaman error tetap dibiarkan. Tidak perlu restart
Nginx untuk mengganti berkas statis ini.

Jika pemasangan gagal sebelum penggantian index, jangan lanjut ke penggantian
index secara manual sampai masalah aset selesai. Backup tetap tersedia. Alur ini
bukan pergantian seluruh folder secara atomik: aset dengan nama tetap bisa berubah
sebelum index diganti; hentikan deployment bersamaan selama pemasangan berlangsung.

## 6. Verifikasi hasil publik

```bash
curl -fIsS --max-time 30 https://malin-kundang.rupp.my.id/
curl -fsS --max-time 30 https://malin-kundang.rupp.my.id/ \
  -o "/tmp/malin-live-$MK_DEPLOY_ID.html"
cmp dist/index.html "/tmp/malin-live-$MK_DEPLOY_ID.html"
```

`cmp` tanpa output dan exit code 0 berarti index publik sama dengan build lokal.
Periksa juga URL aset baru, misalnya:

```bash
curl -fIsS --max-time 30 \
  https://malin-kundang.rupp.my.id/assets/ui/chapter1/merchant-portrait.png
curl -fIsS --max-time 30 \
  https://malin-kundang.rupp.my.id/assets/ui/chapter1/fisherman-portrait.png
curl -fIsS --max-time 30 \
  https://malin-kundang.rupp.my.id/assets/ui/chapter1/captain-portrait.png
```

Lalu buka URL publik di browser dan tunggu preload selesai. Periksa menu,
gameplay, potret dialog, HP, dan transisi panjat. Lihat Console/Network jika ada
error atau aset 404. HTTP 200 saja belum membuktikan gameplay berhasil dimuat.

Pada pengujian deployment 11 Desember 2026, checksum 266 berkas di server serta
index/bundle/potret publik cocok, tetapi preload lewat koneksi uji browser lambat
dan pemeriksaan sampai menu belum selesai. Jangan mencatat uji browser sebagai
lulus hanya karena respons HTTP dan checksum lulus.

Jika browser menampilkan versi lama, lakukan hard refresh dan bandingkan index
publik terlebih dahulu. Situs melewati Cloudflare; periksa cache bila respons
publik tetap berbeda dari berkas server. Jangan mengubah DNS atau konfigurasi
Nginx untuk masalah cache tanpa memeriksa penyebabnya.

## 7. Bersihkan staging setelah verifikasi berhasil

```bash
ssh home-ts "rm -- /tmp/malin-deploy-$MK_DEPLOY_ID.tar.gz /tmp/malin-deploy-$MK_DEPLOY_ID.sha256"
```

Backup di `/www/backup` tetap disimpan. Jangan menghapus backup atau bundle lama
sebagai bagian dari pembersihan staging ini.

## 8. Rollback jika diperlukan

Rollback dijalankan **hanya saat ingin mengembalikan versi sebelum suatu release**.
Login ke server dan masuk Bash:

```bash
ssh home-ts
bash
```

Isi `MK_RESTORE_ID` dengan ID release yang hendak dibatalkan. Contoh backup yang
benar-benar tersedia dari deployment 11 Desember adalah
`/www/backup/malin-kundang-before-20261211-2a98190.tar.gz`.

```bash
MK_RESTORE_ID=20261211-2a98190
MK_SITE=/www/wwwroot/malin-kundang.rupp.my.id
MK_BACKUP="/www/backup/malin-kundang-before-$MK_RESTORE_ID.tar.gz"
```

Lalu jalankan dalam subshell agar kegagalan menghentikan rollback:

```bash
(
  set -euo pipefail
  sudo -n test -s "$MK_BACKUP"
  sudo -n tar -tzf "$MK_BACKUP" > /dev/null
  sudo -n tar --exclude='./index.html' --exclude='./.user.ini' --exclude='./.htaccess' \
    -xzf "$MK_BACKUP" -C "$MK_SITE"
  sudo -n tar -xOf "$MK_BACKUP" ./index.html \
    | sudo -n -u www tee "$MK_SITE/.index.html-rollback" > /dev/null
  sudo -n chmod 644 "$MK_SITE/.index.html-rollback"
  sudo -n -u www mv "$MK_SITE/.index.html-rollback" "$MK_SITE/index.html"
)
```

Ini mengembalikan aset dan index versi backup tanpa menghapus bundle tambahan
atau mengganti pengaturan `.user.ini`/`.htaccess`. Ulangi pemeriksaan URL publik
dan browser setelah rollback. Backup menyimpan versi **sebelum** ID release pada
namanya, bukan build release tersebut.

## Petunjuk untuk agent berikutnya

- Baca panduan ini dan instruksi terbaru pengguna sebelum bertindak.
- Jika hanya diminta dokumentasi, buat/perbaiki dokumentasi tanpa push atau deploy.
- Jika diminta aaPanel saja atau GitHub saja, kerjakan hanya tujuan tersebut.
- Gunakan akses dan izin yang sudah tersedia; tidak perlu meminta password
  atau persetujuan ulang untuk tindakan yang sudah diizinkan dalam sesi.
- Jika akses atau persetujuan otomatis menolak tindakan, jelaskan tindakan dan
  alasan penolakannya. Jangan mengakali penolakan atau menganggap dokumentasi ini
  sebagai persetujuan baru.
- Laporkan commit, branch bila di-push, URL deployment, lokasi backup, hasil
  verifikasi, serta pemeriksaan yang belum selesai secara terpisah.
