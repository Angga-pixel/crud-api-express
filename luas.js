// const alas = 10;
// const tinggi = 5;
// const luas = 0.5*alas*tinggi;

// console.log(`luas segitiga adalah: ${luas}`);

// const hargabarang = 200000;
// const jumlahbarang = 45;
// const diskon = 15000;

// const total = (hargabarang*jumlahbarang)-diskon;

// console.log(`Total Bekanja adalah Rp${total}`);

// function hitungnilai(uts, uas) {
//     return (uts * 0.4 + uas * 0.6);
// }
// console.log(hitungnilai(60, 80));

// function generateUcapan(){
//     return "halo dunia!"
//     console.log("saya ingin terlihat")
// }

// const pesan = generateUcapan();
// console.log(pesan)

const hitungnilaiakhir = (uts, uas) => {
    return (uts*0.4) + (uas*0.6);
};

const ceklulus = (nilai) => {
    return nilai >= 75 ? 'lulus' : 'tidal lulus';
};

const nilai = hitungnilaiakhir(80, 90);
console.log(nilai);
console.log(ceklulus(nilai));