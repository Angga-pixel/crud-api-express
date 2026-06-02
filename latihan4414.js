// -- Cara 1: Promise .then() ------
function ambilDataPengguna() {
    return fetch('https://jsonplaceholder.typicode.com/users/1')
        .then(response => response.json())
        .then(user => {
            console.log('Nama:', user.name);
        })
        .catch(error => {
            console.log('Gagal:', error.message);
        });
}

// -- Cara 2: async/await (lebih mudah dibaca) ------
async function ambilDataPengguna() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
        const user     = await response.json();
        console.log('Nama:', user.name);
    } catch (error) {
        console.log('Gagal:', error.message);
    }
}

ambilDataPengguna(); // panggil fungsi async seperti biasa