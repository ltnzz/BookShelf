# 🎬 MovieDex - Project UTS Pemrograman Mobile Lanjut

**MovieDex** adalah aplikasi katalog film modern yang dibangun menggunakan React Native dan Expo. Aplikasi ini memungkinkan pengguna untuk menjelajahi berbagai serial TV dan film menggunakan integrasi API real-time, lengkap dengan fitur pencarian, favorit, dan manajemen tema (Dark/Light mode).

---

## 👤 Identitas Pengembang
* **Nama** : Latanza Akbar
* **NIM** : 2410501004
* **Kelas** : Pemrograman Mobile Lanjut - B
* **Tema** : MovieDex (TV Show Discovery App)

---

## 🚀 Tech Stack
Aplikasi ini dibangun menggunakan ekosistem JavaScript modern:
* **Framework**: [React Native](https://reactnative.dev/) (Expo SDK)
* **Navigation**: [React Navigation](https://reactnavigation.org/) (Native Stack & Bottom Tabs)
* **Animations**: [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/) & [Moti](https://moti.fyi/)
* **Icons**: Expo Vector Icons (Feather, Ionicons)
* **Styling**: StyleSheet API dengan sistem Dynamic Theme
* **API**: [TVMaze API](https://www.tvmaze.com/api)

---

## 🛠️ Cara Run Project

Pastikan Anda sudah menginstall Node.js dan aplikasi Expo Go di smartphone.

1.  **Clone Repository**
    ```bash
    git clone [https://github.com/username/moviedex.git](https://github.com/username/moviedex.git)
    cd moviedex
    ```
2.  **Install Dependencies**
    ```bash
    npm install
    ```
3.  **Run Metro Bundler**
    ```bash
    npx expo start -c
    ```
4.  **Scan QR Code**: Buka aplikasi **Expo Go** di Android/iOS dan scan QR Code yang muncul di terminal.

---

## 📸 Screenshots
| Home (Banner) | Detail Screen | Browse/Search | Favorites | About Us |
|---|---|---|---|---|
| ![Home](https://via.placeholder.com/150x300?text=Home) | ![Detail](https://via.placeholder.com/150x300?text=Detail) | ![Browse](https://via.placeholder.com/150x300?text=Browse) | ![Fav](https://via.placeholder.com/150x300?text=Favorites) | ![About](https://via.placeholder.com/150x300?text=About) |

---

## 🎥 Video Demo
[Klik di sini untuk menonton Video Demo Aplikasi](https://link-video-demo-lu.com)

---

## 🧠 Penjelasan State Management
Aplikasi ini menggunakan **React Context API** untuk manajemen state global karena efisiensinya dalam menangani data yang dibutuhkan oleh banyak komponen tanpa terjadi *prop-drilling*.

1.  **ThemeContext**: Mengelola *switching* antara Dark Mode dan Light Mode. State ini menyimpan objek warna (`colors`) yang digunakan secara konsisten di seluruh komponen dan navigator untuk mencegah glitch visual.
2.  **FavoriteContext**: Mengelola array data film yang disimpan oleh pengguna ke dalam daftar favorit. Data ini bersifat persisten (bisa dikembangkan ke Async Storage) sehingga pengguna tidak kehilangan daftar simpanannya saat berpindah layar.
3.  **SearchContext**: Mengelola query pencarian secara global untuk memudahkan sinkronisasi hasil pencarian di berbagai komponen.

---

## 📚 Referensi
* [React Navigation Docs](https://reactnavigation.org/docs/getting-started) untuk struktur navigasi.
* [TVMaze API Documentation](https://www.tvmaze.com/api) sebagai sumber data utama.
* [React Native Reanimated Layout Animations](https://docs.swmansion.com/react-native-reanimated/docs/layout-animations/entering-exiting-animations/) untuk referensi transisi screen.

---

## 📝 Refleksi
Dalam pengerjaan proyek MovieDex ini, saya belajar banyak mengenai kompleksitas membangun User Experience (UX) yang *fluid* di perangkat mobile. Tantangan terbesar yang saya hadapi adalah menangani transisi antar layar agar tidak terjadi "glitch" warna putih, terutama saat aplikasi menggunakan tema gelap. Hal ini menuntut pemahaman mendalam mengenai siklus hidup komponen di React Navigation dan bagaimana *native stack* merender *background* di balik layar.

Selain itu, implementasi fitur *auto-swipe banner* yang mulus mengajarkan saya pentingnya optimasi performa pada komponen `FlatList` dengan menggunakan `getItemLayout` dan penggunaan `useRef` untuk menghindari re-render yang tidak perlu. Saya menyadari bahwa hal-hal kecil seperti menyesuaikan urutan badge genre berdasarkan kategori yang diklik pengguna memberikan dampak besar pada perasaan "personal" di dalam aplikasi.

Proyek ini juga memperdalam pemahaman saya mengenai integrasi API real-time dan manajemen state global menggunakan Context API. Meskipun ada kendala teknis seperti konfigurasi Babel untuk library animasi, proses *debugging* tersebut memberikan pelajaran berharga tentang bagaimana *tooling* JavaScript bekerja di lingkungan *native*. Kedepannya, saya berencana untuk menambahkan fitur persistensi data yang lebih kuat dan integrasi pemutar video untuk trailer film.