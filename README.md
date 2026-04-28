# MovieDex - Project UTS Pemrograman Mobile Lanjut

**MovieDex** adalah aplikasi katalog film modern yang dibangun menggunakan React Native dan Expo. Aplikasi ini memungkinkan pengguna untuk menjelajahi berbagai serial TV dan film menggunakan integrasi API real-time, lengkap dengan fitur pencarian, favorit, dan manajemen tema (Dark/Light mode).

---

## Identitas Pengembang

- **Nama**  : Latanza Akbar Fadilah
- **NIM**   : 2410501004
- **Kelas** : Pemrograman Mobile Lanjut - B
- **Tema**  : MovieDex (TV Show Discovery App)

---

## Tech Stack

Aplikasi ini dibangun menggunakan ekosistem JavaScript modern:

- **Framework**: [React Native 0.81](https://reactnative.dev/) ([Expo SDK 54](https://docs.expo.dev/))
- **Core Library**: [React 19](https://react.dev/)
- **Navigation**: [React Navigation 7](https://reactnavigation.org/) (Native Stack & Bottom Tabs)
- **Animations**: [React Native Reanimated 4](https://docs.swmansion.com/react-native-reanimated/)
- **UI Components**: Expo Linear Gradient (Visual Effects), Expo Blur (Glassmorphism)
- **Icons**: Expo Vector Icons 15 (Feather, Ionicons)
- **Styling**: StyleSheet API dengan sistem Dynamic Theme (Dark/Light Mode)
- **Storage**: AsyncStorage 2.2.0 (Local Persistence)
- **API**: [TVMaze API](https://www.tvmaze.com/api) (RESTful API)

---

## Cara Run Project

Pastikan Anda sudah menginstall Node.js dan aplikasi Expo Go di smartphone.

1.  **Clone Repository**
    ```bash
    git clone [https://github.com/ltnzz/uts-mobile-lanjut-2410501004-LatanzaAkbarFadilah](https://github.com/ltnzz/uts-mobile-lanjut-2410501004-LatanzaAkbarFadilah)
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

## Screenshots

| Home                             | Detail Screen                        | Browse                               | Favorites                           | About Us                             |
| -------------------------------- | ------------------------------------ | ------------------------------------ | ----------------------------------- | ------------------------------------ |
| ![Home](./screenshots/home.jpeg) | ![Detail](./screenshots/detail.jpeg) | ![Browse](./screenshots/browse.jpeg) | ![Fav](./screenshots/favorite.jpeg) | ![About](./screenshots/profile.jpeg) |

---

## Video Demo

[Klik di sini untuk menonton Video Demo Aplikasi (Youtube)](https://youtu.be/AiyzMh4bPiQ)
[Klik di sini untuk menonton Video Demo Aplikasi (Google Drive)](https://drive.google.com/drive/folders/1LE-3sa9ew70U5U8_Vsv3QHvMtCAHBjvT?usp=sharing)

---

## Penjelasan State Management

Pada project ini saya memilih menggunakan Context API sebagai solusi state management. Alasan utamanya karena kebutuhan aplikasi MovieDex yang saya buat masih tergolong tidak terlalu kompleks, sehingga belum memerlukan library tambahan seperti Redux atau sejenisnya. Dengan Context API, saya bisa mengelola state secara global dan membagikannya ke berbagai komponen tanpa perlu melakukan prop drilling, jadi struktur kode terasa lebih sederhana dan mudah dipahami.

Selain itu, penggunaan Context API juga membantu saya untuk lebih memahami konsep dasar state management di React Native, terutama dalam mengatur alur data agar tetap terstruktur. Walaupun sempat mengalami kendala seperti state yang tidak terorganisir dengan baik dan berdampak ke performa (misalnya transisi yang tidak smooth), hal itu justru menjadi pembelajaran penting bagi saya.

Menurut saya, Context API sudah cukup memenuhi kebutuhan project ini karena ringan, built-in, dan mudah diimplementasikan. Namun, saya juga menyadari bahwa untuk aplikasi yang lebih besar dan kompleks, mungkin akan lebih efektif jika menggunakan state management library yang lebih advanced.

1.  **ThemeContext**: Mengelola _switching_ antara Dark Mode dan Light Mode. State ini menyimpan objek warna (`colors`) yang digunakan secara konsisten di seluruh komponen dan navigator untuk mencegah glitch visual.
2.  **FavoriteContext**: Mengelola array data film yang disimpan oleh pengguna ke dalam daftar favorit. Data ini bersifat persisten (bisa dikembangkan ke Async Storage) sehingga pengguna tidak kehilangan daftar simpanannya saat berpindah layar.
3.  **SearchContext**: Mengelola query pencarian secara global untuk memudahkan sinkronisasi hasil pencarian di berbagai komponen.

---

## Referensi

- [React Navigation Docs](https://reactnavigation.org/docs/getting-started) untuk struktur navigasi.
- [TVMaze API Documentation](https://www.tvmaze.com/api) sebagai sumber data utama.
- [React Native Reanimated Layout Animations](https://docs.swmansion.com/react-native-reanimated/docs/layout-animations/entering-exiting-animations/) untuk referensi transisi screen.

---

## Refleksi

Refleksi saya pada pengerjaan project ini cukup membuka insight baru, terutama soal pentingnya struktur dan perencanaan dari awal. Salah satu kesulitan utama yang saya hadapi ada di bagian state management dan pengaturan alur data antar komponen. Awalnya terasa sepele, tapi makin ke tengah pengembangan, mulai terasa efeknya state jadi sulit dikontrol dan beberapa komponen tidak sinkron.

Bug yang sempat muncul juga cukup mengganggu, terutama di bagian transisi screen yang terasa “ngejegrag” atau tidak smooth. Setelah ditelusuri, ternyata penyebabnya bukan di animasinya, tapi di state yang berubah tidak terstruktur, sehingga render ulang jadi tidak optimal. Selain itu, saya juga sempat mengalami issue pada fetching data yang kadang tidak konsisten, yang ternyata karena handling asynchronous yang kurang rapi.

Dari project ini, saya belajar bahwa state management itu bukan cuma soal menyimpan data, tapi bagaimana mengatur alurnya supaya tetap terstruktur dan mudah dipahami. Saya juga jadi lebih paham kapan sebaiknya menggunakan Context API, dan kapan mungkin butuh solusi yang lebih scalable. Ke depannya, saya ingin lebih memperhatikan arsitektur sejak awal dan mencoba eksplorasi library tambahan untuk meningkatkan performa dan maintainability aplikasi.
