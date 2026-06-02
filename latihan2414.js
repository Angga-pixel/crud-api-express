// Contoh callback sederhana
// Parameter 'selesai' adalah callback - fungsi yang dikirim sebagai argumen
function masakMie(selesai) {
    console.log('Mulai memasak mie...');

    setTimeout(() => {
        console.log('Mie sudah matang!');
        selesai('Mie Goreng Spesial');  // panggil callback saat selesai
    }, 2000);
}


// Kita kirim fungsi sebagai argument
masakMie(function(namaMenu) {
    console.log('Siap dimakan:', namaMenu);
    // Output setelah 2 detik: 'Siap dimakan: Mie Goreng Spesial'
});

console.log('Sambil menunggu, kita bisa buat minuman dulu...');