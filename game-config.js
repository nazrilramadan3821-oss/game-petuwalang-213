// Pengaturan game. Ubah file ini untuk mengganti cerita, musuh, tema, dan misi. Jangan ubah niko-rpg.js.
window.GAME_CONFIG = {
  judul: 'Petuwalang',
  deskripsi: 'Jelajahi hutan rimba yang penuh misteri, basmi semua musuh yang menghadang, dan buktikan kemampuanmu sebagai pahlawan sejati!',
  peta: 'hutan',
  tema: { langit: '#8ecae6', kabut: '#b7e0f2', tanah: '#38a3a5', tanah2: '#22577a', pohon: '#132a13', batang: '#582f0e', batu: '#6c757d' },
  pemain: { nama: 'Petuwalang', warna: '#4361ee', kulit: '#f7ede2', senjata: '#ced4da', jenisSenjata: 'pedang' },
  musuh: [
    { nama: 'Slime Hutan', warna: '#52b788', hp: 40, serangan: 8, kecepatan: 3.2, ukuran: 1, bentuk: 'slime', serang: 'dekat', biom: ['hutan'] },
    { nama: 'Serigala Rimba', warna: '#adb5bd', hp: 50, serangan: 11, kecepatan: 4.2, ukuran: 1.1, bentuk: 'serigala', serang: 'dekat', biom: ['hutan'] },
    { nama: 'Kelelawar Malam', warna: '#7209b7', hp: 35, serangan: 9, kecepatan: 4.5, ukuran: 0.9, bentuk: 'kelelawar', serang: 'dekat', biom: ['hutan'] },
    { nama: 'Laba-laba Hutan', warna: '#212529', hp: 55, serangan: 13, kecepatan: 3.8, ukuran: 1.2, bentuk: 'laba', serang: 'dekat', biom: ['hutan'] },
    { nama: 'Jamur Beracun', warna: '#e63946', hp: 45, serangan: 10, kecepatan: 3, ukuran: 1, bentuk: 'jamur', serang: 'dekat', biom: ['hutan'] },
    { nama: 'Penyihir Hutan', warna: '#b5179e', hp: 50, serangan: 15, kecepatan: 3.5, ukuran: 1, bentuk: 'manusia', serang: 'jauh', biom: ['hutan'] }
  ],
  skin: [
    { nama: 'Pedang Kayu Kuno', untuk: 'pedang', warna: '#dda15e', kilau: '#bc6c25', harga: 100, langka: 'biasa', atribut: { dmg: 3 } },
    { nama: 'Pedang Daun Rimbun', untuk: 'pedang', warna: '#52b788', kilau: '#95d5b2', harga: 200, langka: 'langka', atribut: { dmg: 6, krit: 5 } },
    { nama: 'Pedang Rimba Sakti', untuk: 'pedang', warna: '#e0a96d', kilau: '#f4a261', harga: 0, dropBos: true, langka: 'epik', atribut: { dmg: 10, hisap: 4 } }
  ],
  perlengkapan: [
    { nama: 'Jubah Daun', jenis: 'baju', model: 'jubah', warna: '#2d6a4f', harga: 150, langka: 'langka', atribut: { hp: 40, kec: 5 } },
    { nama: 'Topi Penjelajah', jenis: 'topi', model: 'topi', warna: '#99582a', harga: 120, langka: 'biasa', atribut: { hp: 25 } }
  ],
  bos: { nama: 'Raja Serigala Hutan', warna: '#343a40', hp: 450, serangan: 25, kecepatan: 3.8, ukuran: 2.5, bentuk: 'serigala', serang: 'dekat', pola: 'terjang' },
  bosLain: [
    { nama: 'Raksasa Kayu Golem', warna: '#603813', hp: 600, serangan: 30, kecepatan: 3.0, ukuran: 2.8, bentuk: 'golem', serang: 'dekat', pola: 'banting' },
    { nama: 'Ratu Laba-laba', warna: '#4a4e69', hp: 500, serangan: 28, kecepatan: 3.6, ukuran: 2.4, bentuk: 'laba', serang: 'dekat', pola: 'panggil' },
    { nama: 'Penyihir Kegelapan', warna: '#3a0ca3', hp: 400, serangan: 32, kecepatan: 3.4, ukuran: 2.0, bentuk: 'manusia', serang: 'jauh', pola: 'tembak' }
  ],
  tahap: 0,
  kota: { nama: 'Kerajaan Rimba' },
  npc: { nama: 'Penjaga Hutan', warna: '#588157', dialog: ['Salam, petuwalang muda!', 'Hutan ini dikuasai oleh makhluk buas.', 'Kalahkan mereka dan bawa kedamaian kembali.', 'Waspadalah terhadap raja mereka!'], selesai: 'Luar biasa! Kau telah menyelamatkan hutan ini.' },
  misi: { target: 12, teks: 'Basmi monster di dalam hutan' },
  jumlahMusuh: 6
};
