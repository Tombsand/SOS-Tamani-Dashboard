# 🍽️ SOS Admin — Menu Management Frontend

## 📖 Deskripsi Aplikasi
**SOS Admin** adalah aplikasi frontend yang digunakan untuk mengelola data gamber menu.  
Aplikasi ini memungkinkan admin untuk melakukan pembaruan gambar menu dan penghapusan data menu dengan antarmuka yang responsif dan mudah digunakan.  

Dibangun menggunakan framework **Vite + Vue 3 (Composition API)** serta terintegrasi dengan API backend untuk penyimpanan data.

---

## ⚙️ Fitur Utama
- ✨ Menampilkan daftar menu dalam bentuk tabel interaktif  
- ➕ Menambahkan menu baru dengan form input dinamis  
- 📝 Mengedit dan memperbarui data menu yang sudah ada  
- 🗑️ Menghapus menu yang tidak diperlukan  
- 🔍 Fitur pencarian menu  
- 📦 Upload gambar menu dan menampilkannya di tabel  

---

## 🧰 Teknologi yang Digunakan
- **Vite** — Build tool cepat untuk proyek frontend modern  
- **Vue 3** — Framework JavaScript progresif  
- **Tailwind CSS / Shadcn** — Styling modern berbasis utility class  

---

## 🚀 Cara Menjalankan Aplikasi di Lokal

### 1️⃣ Clone Repositori
```bash
git clone https://github.com/yourusername/sos-admin-steven.git
cd sos-admin-steven
npm install
npm run build
```

### Konfigurasi Enginx
```
server {
    listen 80;
    server_name your-domain.com;

    root /var/www/sos-admin;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api/ {
        proxy_pass http://localhost:8080/; 
    }
}
```
---

### Mengaktifkan dan Restart Nginx
```
sudo ln -s /etc/nginx/sites-available/sos-admin /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```