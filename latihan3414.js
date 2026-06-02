// Membuat Promise - simulasi cek nilai ujian
const cekKelulusan = new Promise((resolve, reject) => {

    const nilaiUjian = 77;  // coba ganti ke 40 untuk lihat reject

    if (nilaiUjian >= 75) {
        resolve('Selamat, kamu LULUS! 🎉'); // kirim ke .then()
    } else {
        reject('Maaf, kamu belum lulus. Semangat belajar!'); // kirim ke .catch()
    }
});

// Menggunakan Promise
cekKelulusan
    .then((pesan) => {
        // Dijalankan kalau resolve
        console.log(pesan);  // 'Selamat, kamu LULUS!'
    })
    .catch((pesan) => {
        // Dijalankan kalau reject
        console.log(pesan);  // 'Maaf, kamu belum lulus.'
    })
    .finally(() => {
        // Selalu dijalankan, apapun hasilnya
        console.log('Pemeriksaan nilai selesai.');
    });