// Fetch GET paling sederhana - ambil 1 pengguna
async function ambilSatuPengguna() {
    try {

        // Langkah 1: kirim permintaan ke server
        const response = await fetch('https://jsonplaceholder.typicode.com/users/1');

        // Langkah 2: buka dan baca isinya (ubah dari JSON text jadi object JS)
        const pengguna = await response.json();

        // Langkah 3: gunakan datanya
        console.log('Nama    :', pengguna.name);
        console.log('Email   :', pengguna.email);
        console.log('Website :', pengguna.website);

    } catch (error) {
        console.log('Gagal mengambil data:', error.message);
    }
}

ambilSatuPengguna();
