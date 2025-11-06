// Inisialisasi peta
var map = L.map('map').setView([-6.9025, 107.6186], 13);

// Tambahkan tile layer dari OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

// Tambahkan marker contoh
L.marker([-6.9025, 107.6186]).addTo(map)
    .bindPopup('Gedung Sate, Bandung.<br> Landmark ikonik di Jawa Barat.')
    .openPopup();