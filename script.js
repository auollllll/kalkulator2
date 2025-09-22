// Tunggu sampai seluruh konten HTML dimuat sebelum script dijalankan
// Supaya elemen-elemen (input, tombol, hasil) bisa diakses dengan aman
document.addEventListener('DOMContentLoaded', function() {

    // =========================
    // Ambil elemen input & hasil
    // =========================

    // document.getElementById('first-number')
    // → mengambil elemen input angka pertama dari HTML
    const firstNumberInput = document.getElementById('first-number');

    // document.getElementById('second-number')
    // → mengambil elemen input angka kedua dari HTML
    const secondNumberInput = document.getElementById('second-number');

    // document.getElementById('result-value')
    // → mengambil elemen tempat menampilkan hasil perhitungan
    const resultValue = document.getElementById('result-value');

    // =========================
    // Ambil elemen tombol operasi
    // =========================

    // Ambil tombol tambah (+)
    const addBtn = document.getElementById('add-btn');

    // Ambil tombol kurang (-)
    const subtractBtn = document.getElementById('subtract-btn');

    // Ambil tombol kali (×)
    const multiplyBtn = document.getElementById('multiply-btn');

    // Ambil tombol bagi (÷)
    const divideBtn = document.getElementById('divide-btn');

    // =========================
    // Event Listener untuk tombol
    // =========================

    // addEventListener('click', function() { ... })
    // → mendengarkan event klik pada tombol
    // → jika diklik, jalankan fungsi calculate() dengan operasi sesuai

    // Event ketika tombol tambah diklik
    addBtn.addEventListener('click', function() {
        calculate('add'); // Panggil fungsi hitung dengan operasi 'add'
    });

    // Event ketika tombol kurang diklik
    subtractBtn.addEventListener('click', function() {
        calculate('subtract'); // Jalankan fungsi hitung dengan operasi 'subtract'
    });

    // Event ketika tombol kali diklik
    multiplyBtn.addEventListener('click', function() {
        calculate('multiply'); // Jalankan fungsi hitung dengan operasi 'multiply'
    });

    // Event ketika tombol bagi diklik
    divideBtn.addEventListener('click', function() {
        calculate('divide'); // Jalankan fungsi hitung dengan operasi 'divide'
    });

    // =========================
    // Fungsi utama perhitungan
    // =========================

    // Fungsi calculate(operation)
    // → menerima parameter "operation" (add, subtract, multiply, divide)
    // → ambil angka dari input, validasi, hitung, lalu tampilkan hasil
    function calculate(operation) {
        // parseFloat()
        // → mengubah nilai input (string) menjadi angka desimal (float)
        const firstNumber = parseFloat(firstNumberInput.value);
        const secondNumber = parseFloat(secondNumberInput.value);

        // isNaN()
        // → mengecek apakah nilai bukan angka
        // Jika salah satu input bukan angka, tampilkan pesan error
        if (isNaN(firstNumber) || isNaN(secondNumber)) {
            resultValue.textContent = 'Input tidak valid. Harap masukkan angka yang benar';
            resultValue.className = 'error'; // tambahkan class error untuk styling CSS
            return; // Hentikan fungsi (tidak lanjut ke hitung)
        }

        // =========================
        // Perhitungan sesuai operasi
        // =========================
        let result;
        switch(operation) {
            case 'add': // Jika operasi tambah
                result = firstNumber + secondNumber;
                break;
            case 'subtract': // Jika operasi kurang
                result = firstNumber - secondNumber;
                break;
            case 'multiply': // Jika operasi kali
                result = firstNumber * secondNumber;
                break;
            case 'divide': // Jika operasi bagi
                // Cek pembagian dengan nol
                if (secondNumber === 0) {
                    resultValue.textContent = 'Tidak bisa membagi dengan nol.';
                    resultValue.className = 'error'; // tampilkan error
                    return;
                }
                result = firstNumber / secondNumber; // lakukan pembagian
                break;
            default: // Jika operasi tidak dikenali
                resultValue.textContent = 'Operasi tidak valid.';
                resultValue.className = 'error';
                return;
        }

        // =========================
        // Tampilkan hasil
        // =========================
        resultValue.textContent = result; // tampilkan hasil ke layar
        resultValue.className = 'success'; // tambahkan class success untuk styling (misalnya warna hijau)
    }
});
