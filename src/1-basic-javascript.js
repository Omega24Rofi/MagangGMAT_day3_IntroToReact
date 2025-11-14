// ==========================================
// MODUL 1: DASAR-DASAR JAVASCRIPT
// ==========================================

// ==========================================
// 1. VARIABEL DAN TIPE DATA
// ==========================================

// Variabel adalah tempat untuk menyimpan data
// Ada 3 cara deklarasi variabel: var, let, dan const

// let - untuk variabel yang nilainya bisa berubah
let nama = "Budi";
console.log("Nama:", nama);

// const - untuk variabel yang nilainya tetap (konstanta)
const umur = 25;
console.log("Umur:", umur);

// Tipe data primitif di JavaScript:

// 1. String - teks
let namaLengkap = "Budi Santoso";
let alamat = "Jakarta";
let pesan = `Halo, nama saya ${namaLengkap}`; // Template literal dengan backtick
console.log(pesan);

// 2. Number - angka (integer dan float)
let angkaBulat = 100;
let angkaDesimal = 3.14;
let hasilPerhitungan = angkaBulat + angkaDesimal;
console.log("Hasil:", hasilPerhitungan);

// 3. Boolean - nilai true atau false
let sudahMenikah = false;
let punyaKTP = true;
console.log("Status menikah:", sudahMenikah);

// 4. Undefined - variabel yang belum diberi nilai
let variabelKosong;
console.log("Variabel kosong:", variabelKosong);

// 5. Null - nilai yang sengaja dikosongkan
let nilaiNull = null;
console.log("Nilai null:", nilaiNull);

// ==========================================
// 2. OPERATOR
// ==========================================

// Operator Aritmatika
let a = 10;
let b = 3;

console.log("Penjumlahan:", a + b); // 13
console.log("Pengurangan:", a - b); // 7
console.log("Perkalian:", a * b); // 30
console.log("Pembagian:", a / b); // 3.333...
console.log("Modulus (sisa bagi):", a % b); // 1
console.log("Pangkat:", a ** b); // 1000

// Operator Perbandingan
console.log("a == b:", a == b); // false (sama dengan)
console.log("a != b:", a != b); // true (tidak sama dengan)
console.log("a > b:", a > b); // true (lebih besar)
console.log("a < b:", a < b); // false (lebih kecil)
console.log("a >= b:", a >= b); // true (lebih besar atau sama dengan)
console.log("a <= b:", a <= b); // false (lebih kecil atau sama dengan)

// Operator Logika
let x = true;
let y = false;

console.log("x && y:", x && y); // false (AND - kedua harus true)
console.log("x || y:", x || y); // true (OR - salah satu true)
console.log("!x:", !x); // false (NOT - kebalikan)

// ==========================================
// 3. KONDISI (IF-ELSE)
// ==========================================

// If-else untuk membuat keputusan berdasarkan kondisi
let nilai = 85;

if (nilai >= 90) {
  // Blok ini dijalankan jika nilai >= 90
  console.log("Grade: A - Sangat Baik!");
} else if (nilai >= 80) {
  // Blok ini dijalankan jika nilai >= 80 tetapi < 90
  console.log("Grade: B - Baik!");
} else if (nilai >= 70) {
  // Blok ini dijalankan jika nilai >= 70 tetapi < 80
  console.log("Grade: C - Cukup");
} else {
  // Blok ini dijalankan jika semua kondisi di atas false
  console.log("Grade: D - Perlu Belajar Lebih Giat");
}

// Switch-case untuk kondisi dengan banyak pilihan
let hari = "Senin";

switch (hari) {
  case "Senin":
    console.log("Hari pertama bekerja");
    break; // break untuk keluar dari switch
  case "Jumat":
    console.log("Akhir pekan sudah dekat");
    break;
  case "Sabtu":
  case "Minggu":
    console.log("Akhir pekan - waktu istirahat!");
    break;
  default:
    console.log("Hari kerja biasa");
}

// ==========================================
// 4. PERULANGAN (LOOP)
// ==========================================

// For loop - perulangan dengan jumlah iterasi yang sudah ditentukan
console.log("\n--- For Loop ---");
for (let i = 1; i <= 5; i++) {
  // i adalah counter yang dimulai dari 1
  // Loop berjalan selama i <= 5
  // i++ artinya tambah 1 setiap iterasi
  console.log("Iterasi ke-" + i);
}

// While loop - perulangan selama kondisi true
console.log("\n--- While Loop ---");
let counter = 1;
while (counter <= 3) {
  // Loop berjalan selama counter <= 3
  console.log("Counter:", counter);
  counter++; // Jangan lupa increment agar tidak infinite loop
}

// Do-While loop - minimal dijalankan 1 kali
console.log("\n--- Do-While Loop ---");
let angka = 1;
do {
  // Blok ini dijalankan minimal 1 kali sebelum cek kondisi
  console.log("Angka:", angka);
  angka++;
} while (angka <= 3);

// ==========================================
// 5. ARRAY (KUMPULAN DATA)
// ==========================================

// Array adalah kumpulan data yang terurut dengan index
let buah = ["Apel", "Jeruk", "Mangga", "Pisang"];

// Mengakses elemen array dengan index (dimulai dari 0)
console.log("\n--- Array ---");
console.log("Buah pertama:", buah[0]); // Apel
console.log("Buah kedua:", buah[1]); // Jeruk
console.log("Jumlah buah:", buah.length); // 4

// Menambah elemen ke array
buah.push("Anggur"); // Tambah di akhir
console.log("Setelah push:", buah);

buah.unshift("Semangka"); // Tambah di awal
console.log("Setelah unshift:", buah);

// Menghapus elemen dari array
buah.pop(); // Hapus elemen terakhir
console.log("Setelah pop:", buah);

buah.shift(); // Hapus elemen pertama
console.log("Setelah shift:", buah);

// Looping array
console.log("\n--- Looping Array ---");
for (let i = 0; i < buah.length; i++) {
  console.log(`Buah ke-${i + 1}: ${buah[i]}`);
}

// ForEach - cara modern untuk loop array
buah.forEach(function (item, index) {
  // Function ini dipanggil untuk setiap elemen
  // item adalah elemen array, index adalah posisinya
  console.log(`${index + 1}. ${item}`);
});

// Map - membuat array baru dengan transformasi
let angkaArray = [1, 2, 3, 4, 5];
let angkaKaliDua = angkaArray.map(function (num) {
  // Return nilai baru untuk setiap elemen
  return num * 2;
});
console.log("Array asli:", angkaArray);
console.log("Array x2:", angkaKaliDua);

// Filter - menyaring array berdasarkan kondisi
let angkaGenap = angkaArray.filter(function (num) {
  // Return true jika elemen memenuhi kondisi
  return num % 2 === 0;
});
console.log("Angka genap:", angkaGenap);

// ==========================================
// 6. OBJECT (KUMPULAN PASANGAN KEY-VALUE)
// ==========================================

// Object adalah struktur data dengan pasangan key-value
let mahasiswa = {
  // key: value
  nama: "Andi Wijaya",
  nim: "123456789",
  jurusan: "Informatika",
  semester: 5,
  aktif: true,
  // Method adalah function di dalam object
  perkenalan: function () {
    return `Halo, nama saya ${this.nama} dari jurusan ${this.jurusan}`;
  },
};

// Mengakses property object dengan dot notation
console.log("\n--- Object ---");
console.log("Nama:", mahasiswa.nama);
console.log("NIM:", mahasiswa.nim);

// Mengakses property dengan bracket notation
console.log("Jurusan:", mahasiswa["jurusan"]);

// Memanggil method object
console.log(mahasiswa.perkenalan());

// Menambah property baru
mahasiswa.email = "andi@email.com";
console.log("Email:", mahasiswa.email);

// Mengubah nilai property
mahasiswa.semester = 6;
console.log("Semester baru:", mahasiswa.semester);

// Array of objects - sering digunakan untuk data
let daftarMahasiswa = [
  { nama: "Budi", nilai: 85 },
  { nama: "Siti", nilai: 90 },
  { nama: "Andi", nilai: 78 },
];

console.log("\n--- Daftar Mahasiswa ---");
daftarMahasiswa.forEach(function (mhs, index) {
  console.log(`${index + 1}. ${mhs.nama} - Nilai: ${mhs.nilai}`);
});

// ==========================================
// 7. FUNCTION (FUNGSI)
// ==========================================

// Function adalah blok kode yang dapat digunakan ulang

// Function tanpa parameter dan tanpa return
function sapaPagi() {
  console.log("Selamat pagi!");
}
sapaPagi(); // Memanggil function

// Function dengan parameter
function sapa(nama) {
  // nama adalah parameter yang diterima
  console.log(`Halo, ${nama}!`);
}
sapa("Budi"); // "Budi" adalah argument
sapa("Siti");

// Function dengan return value
function tambah(a, b) {
  // Return mengembalikan nilai
  return a + b;
}
let hasil = tambah(5, 3);
console.log("5 + 3 =", hasil);

// Function dengan multiple parameters
function hitungLuasSegitiga(alas, tinggi) {
  let luas = 0.5 * alas * tinggi;
  return luas;
}
console.log("Luas segitiga:", hitungLuasSegitiga(10, 5));

// Arrow Function - cara modern menulis function
const kali = (a, b) => {
  return a * b;
};
console.log("3 x 4 =", kali(3, 4));

// Arrow function bentuk singkat (jika hanya 1 expression)
const kuadrat = (x) => x * x;
console.log("5 kuadrat =", kuadrat(5));

// Function sebagai parameter (callback)
function prosesAngka(angka, callback) {
  // callback adalah function yang diterima sebagai parameter
  return callback(angka);
}

let hasilKuadrat = prosesAngka(4, kuadrat);
console.log("Hasil kuadrat:", hasilKuadrat);

// ==========================================
// 8. STRING METHODS (METODE STRING)
// ==========================================

let kalimat = "Belajar JavaScript Itu Menyenangkan";

console.log("\n--- String Methods ---");
console.log("Panjang string:", kalimat.length);
console.log("Huruf besar:", kalimat.toUpperCase());
console.log("Huruf kecil:", kalimat.toLowerCase());
console.log("Cari 'JavaScript':", kalimat.indexOf("JavaScript")); // posisi index
console.log("Potong string:", kalimat.slice(0, 7)); // "Belajar"
console.log("Ganti kata:", kalimat.replace("Menyenangkan", "Mudah"));

// Split - memecah string menjadi array
let kata = kalimat.split(" ");
console.log("Array kata:", kata);

// ==========================================
// 9. DOM MANIPULATION (untuk HTML)
// ==========================================
// Catatan: Kode di bawah ini hanya berfungsi di browser dengan HTML

/*
// Mengambil elemen HTML berdasarkan ID
let judul = document.getElementById("judul");
judul.textContent = "Judul Baru"; // Mengubah teks
judul.style.color = "blue";       // Mengubah style CSS

// Mengambil elemen berdasarkan class
let items = document.getElementsByClassName("item");

// Mengambil elemen dengan querySelector (lebih modern)
let tombol = document.querySelector("#tombol");
tombol.addEventListener("click", function() {
    // Function ini dijalankan ketika tombol diklik
    alert("Tombol diklik!");
});

// Membuat elemen baru
let paragraf = document.createElement("p");
paragraf.textContent = "Paragraf baru";
document.body.appendChild(paragraf); // Menambahkan ke body
*/

// ==========================================
// 10. ES6 FEATURES (Fitur Modern JavaScript)
// ==========================================

// Destructuring - mengekstrak nilai dari array/object
let warna = ["merah", "hijau", "biru"];
let [warna1, warna2, warna3] = warna;
console.log("\n--- Destructuring ---");
console.log(warna1); // merah

let person = { namaOrang: "John", umurOrang: 30 };
let { namaOrang, umurOrang } = person;
console.log(namaOrang, umurOrang);

// Spread operator (...) - menyebarkan elemen array/object
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let gabung = [...arr1, ...arr2]; // [1,2,3,4,5,6]
console.log("Gabung array:", gabung);

// Rest parameter - mengumpulkan argumen menjadi array
function jumlahkan(...numbers) {
  // numbers adalah array dari semua argument
  return numbers.reduce((total, num) => total + num, 0);
}
console.log("Total:", jumlahkan(1, 2, 3, 4, 5));

// Template literals - sudah dicontohkan di atas dengan backtick
let namaSiswa = "Dewi";
let nilaiSiswa = 95;
let laporan = `Siswa ${namaSiswa} mendapat nilai ${nilaiSiswa}`;
console.log(laporan);

// ==========================================
// 11. ASYNC/PROMISE (untuk operasi asynchronous)
// ==========================================

// setTimeout - menjalankan function setelah delay
console.log("\n--- Async ---");
console.log("Mulai");
setTimeout(function () {
  console.log("Ini muncul setelah 2 detik");
}, 2000);
console.log("Selesai");

// Promise - untuk handle operasi async
let janji = new Promise(function (resolve, reject) {
  // Simulasi operasi async (misalnya ambil data dari server)
  let berhasil = true;

  setTimeout(function () {
    if (berhasil) {
      resolve("Data berhasil diambil!"); // jika sukses
    } else {
      reject("Gagal mengambil data"); // jika gagal
    }
  }, 1000);
});

// Menggunakan promise dengan then/catch
janji
  .then(function (hasil) {
    // Dijalankan jika promise resolve
    console.log("Sukses:", hasil);
  })
  .catch(function (error) {
    // Dijalankan jika promise reject
    console.log("Error:", error);
  });

// Async/Await - cara modern untuk handle promise
async function ambilData() {
  try {
    // await menunggu promise selesai
    let hasil = await janji;
    console.log("Async/Await:", hasil);
  } catch (error) {
    console.log("Error:", error);
  }
}
ambilData();

// ==========================================
// AKHIR MODUL DASAR JAVASCRIPT
// ==========================================

console.log(
  "\n=== Selamat! Anda telah menyelesaikan modul dasar JavaScript ==="
);
