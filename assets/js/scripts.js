// DOM Selection: Menemukan Elemen di Halaman

// 1. getElementById()
// Memilih elemen dengan ID 'title'
// Dan menyimpannya ke dalam variabel 'title'
const title = document.getElementById('title');

// 2. querySelector()
// Memilih elemen dengan class 'opening-paragraph'
const paragraph = document.querySelector('.opening-paragraph');

// ##DOM Event Listener: Merespon Aksi Pengguna
// Memilih elemen dengan ID 'first-button
// 1.Pilih dulu tombolnya
const messageButton = document.querySelector('#alert-button')

// 2. Tambahkan event listener untuk merespon 'click'
messageButton.addEventListener('click', function() {
    // 3. Perintah yang dijalankan saat tombol diklik
    alert('Button successfully clicked!');
});

// 5. DOM Manipulation ( Style ): Mengubah Tampilan Elemen
// 1. Pilih elemen yang dibutuhkan
const changeTitle = document.querySelector('#interactive-title');
const changeButton = document.querySelector('#change-text-button');

// 2. Tambahkan event listener pada tombol
changeButton.addEventListener('click', function() {
    // 3. Ubah konten HTML di dalam elemen h1
    changeTitle.innerHTML = 'The Title has been changed!';
});

// DOM Manipulation ( Style ): Mengubah Tampilan Elemen
// 1. Pilih elemen yang dibutuhkan
const colorParagraph = document.querySelector('#color-paragraph');
const colorButton = document.querySelector('#change-color-button');

// 2. Tambahkan event listener pada tombol
colorButton.addEventListener('click', function() {
    // 3. Ubah style dari elemen paragraf
    colorParagraph.style.backgroundColor = 'yellow';
    colorParagraph.style.color = 'darkblue';
    colorParagraph.style.padding = '10px';
    colorParagraph.style.fontWeight = 'bold';
})