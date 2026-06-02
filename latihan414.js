// SYNCHRONOUS - kode berjalan urut dari atas ke bawah
console.log('1. Mulai');
console.log('2. Tengah');
console.log('3. Selesai');
// Output: 1, 2, 3 (selalu berurutan)


// ASYNCHRONOUS - setTimeout tidak memblokir baris berikutnya
console.log('1. Mulai');

setTimeout(() => {
    console.log('2. Ini baru muncul setelah 2 detik');
}, 2000);  // tunda 2000 ms = 2 detik

console.log('3. Ini langsung muncul!');

// Output: 1, 3, 2 (bukan 1, 2, 3 !)
// Kenapa? Karena JavaScript tidak menunggu setTimeout,
// ia langsung lanjut ke baris berikutnya.