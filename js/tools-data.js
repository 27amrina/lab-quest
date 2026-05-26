const allTools = [
    {
        id: 1,
        name: "Labu Ukur",
        category: "Alat Tampung",
        function: "Menampung dan mencampur larutan kimia.",
        specs: ["Berbahan kaca", "Memiliki tanda batas volume", "Digunakan untuk larutan tertentu"],
        image: "../assets/images/tools/labu-ukur.png"
    },
    {
        id: 2,
        name: "Tabung Reaksi",
        category: "Alat Tampung",
        function: "Menampung larutan dalam jumlah sedikit.",
        specs: ["Kaca tahan panas", "Bentuk silinder", "Volume kecil"],
        image: "../assets/images/tools/tabung-reaksi.png"
    },
    {
        id: 3,
        name: "Beker Gelas",
        category: "Alat Tampung",
        function: "Menampung bahan kimia atau larutan dalam jumlah banyak.",
        specs: ["Berbahan kaca", "Mulut lebar", "Memiliki skala perkiraan"],
        image: "../assets/images/tools/beker-gelas.png"
    },
    {
        id: 4,
        name: "Gelas Ukur",
        category: "Alat Ukur",
        function: "Mengukur volume larutan.",
        specs: ["Memiliki skala ukur", "Transparan", "Pembacaan meniskus"],
        usage: "Mata harus sejajar dengan meniskus bawah.",
        image: "../assets/images/tools/gelas-ukur.png"
    },
    {
        id: 5,
        name: "Pipet Ukur",
        category: "Alat Ukur",
        function: "Mengukur volume larutan.",
        specs: ["Memiliki skala", "Berbentuk tabung kecil", "Digunakan dengan bola hisap"],
        image: "../assets/images/tools/pipet-ukur.png"
    },
    {
        id: 6,
        name: "Penjepit Tabung Reaksi",
        category: "Alat Pendukung",
        function: "Menjepit tabung reaksi saat pemanasan.",
        specs: ["Pegangan panjang", "Menahan panas", "Menjepit tabung"],
        image: "../assets/images/tools/penjepit-tabung.png"
    },
    {
        id: 7,
        name: "Pipet Tetes",
        category: "Alat Pendukung",
        function: "Memindahkan beberapa tetes zat cair.",
        specs: ["Ujung kecil", "Memiliki karet penghisap", "Volume kecil"],
        image: "../assets/images/tools/pipet-tetes.png"
    },
    {
        id: 8,
        name: "Mortar dan Alu",
        category: "Alat Pendukung",
        function: "Menggerus dan menghaluskan suatu zat.",
        specs: ["Berbahan porselin", "Terdiri dari wadah dan penumbuk", "Kuat untuk menghaluskan zat"],
        image: "../assets/images/tools/mortar-alu.png"
    },
    {
        id: 9,
        name: "Botol Semprot",
        category: "Alat Pendukung",
        function: "Menyimpan aquadest dan membilas alat atau bahan.",
        specs: ["Berbahan plastik", "Memiliki nozzle", "Mudah ditekan"],
        image: "../assets/images/tools/botol-semprot.png"
    },
    {
        id: 10,
        name: "Cawan Porselin",
        category: "Alat Tampung",
        function: "Wadah untuk mereaksikan atau mengubah zat pada suhu tinggi.",
        specs: ["Berbahan porselin", "Tahan panas", "Bentuk mangkuk kecil"],
        image: "../assets/images/tools/cawan-porselin.png"
    },
    {
        id: 11,
        name: "Kawat Nikrom",
        category: "Alat Pendukung",
        function: "Mengidentifikasi zat dengan uji nyala.",
        specs: ["Berbahan kawat logam", "Tahan panas", "Digunakan pada api"],
        image: "../assets/images/tools/kawat-nikrom.png"
    },
    {
        id: 12,
        name: "Erlenmeyer",
        category: "Alat Tampung",
        function: "Menyimpan, memanaskan larutan, dan menampung filtrat hasil penyaringan.",
        specs: ["Berbahan kaca", "Bentuk kerucut", "Leher sempit"],
        image: "../assets/images/tools/erlenmeyer.png"
    },
    {
        id: 13,
        name: "Pembakar Spirtus",
        category: "Alat Pemanas",
        function: "Membakar zat atau memanaskan larutan.",
        specs: ["Menggunakan spirtus", "Memiliki sumbu", "Menghasilkan api kecil"],
        image: "../assets/images/tools/pembakar-spirtus.png"
    },
    {
        id: 14,
        name: "Batang Pengaduk",
        category: "Alat Pendukung",
        function: "Mengaduk larutan.",
        specs: ["Berbahan kaca", "Bentuk batang", "Tahan bahan kimia"],
        image: "../assets/images/tools/batang-pengaduk.png"
    },
    {
        id: 15,
        name: "Kaca Arloji",
        category: "Alat Pendukung",
        function: "Penutup gelas kimia dan tempat menimbang bahan.",
        specs: ["Berbahan kaca", "Bentuk cekung", "Ukuran kecil"],
        image: "../assets/images/tools/kaca-arloji.png"
    },
    {
        id: 16,
        name: "Klem Buret",
        category: "Alat Pendukung",
        function: "Memegang buret saat titrasi.",
        specs: ["Menjepit buret", "Dipasang pada statif", "Kuat menahan alat"],
        image: "../assets/images/tools/klem-buret.png"
    },
    {
        id: 17,
        name: "Statif",
        category: "Alat Pendukung",
        function: "Menegakkan corong atau buret.",
        specs: ["Memiliki tiang besi", "Memiliki alas", "Digunakan dengan klem"],
        image: "../assets/images/tools/statif.png"
    },
    {
        id: 18,
        name: "Kertas Saring",
        category: "Alat Pendukung",
        function: "Menyaring larutan.",
        specs: ["Berbahan kertas khusus", "Berpori", "Digunakan dengan corong"],
        image: "../assets/images/tools/kertas-saring.png"
    },
    {
        id: 19,
        name: "Rak Tabung Reaksi",
        category: "Alat Pendukung",
        function: "Tempat meletakkan tabung reaksi.",
        specs: ["Memiliki lubang tabung", "Menjaga tabung tetap berdiri", "Bisa berbahan kayu/plastik"],
        image: "../assets/images/tools/rak-tabung.png"
    },
    {
        id: 20,
        name: "Bola Hisap",
        category: "Alat Pendukung",
        function: "Menghisap larutan yang akan diukur.",
        specs: ["Berbahan karet", "Digunakan dengan pipet", "Membantu mengambil larutan"],
        image: "../assets/images/tools/bola-hisap.png"
    },
    {
        id: 21,
        name: "Corong",
        category: "Alat Pendukung",
        function: "Menyaring cairan kimia.",
        specs: ["Bentuk kerucut", "Memiliki batang kecil", "Digunakan dengan kertas saring"],
        image: "../assets/images/tools/corong.png"
    },
    {
        id: 22,
        name: "Kawat Kasa",
        category: "Alat Pendukung",
        function: "Sebagai alas penyebaran panas.",
        specs: ["Berbentuk jaring logam", "Tahan panas", "Diletakkan di atas kaki tiga"],
        image: "../assets/images/tools/kawat-kasa.png"
    },
    {
        id: 23,
        name: "Buret",
        category: "Alat Ukur",
        function: "Mengeluarkan larutan dengan volume tertentu.",
        specs: ["Memiliki skala volume", "Memiliki keran", "Digunakan untuk titrasi"],
        usage: "Dipasang pada statif dan digunakan bersama erlenmeyer.",
        image: "../assets/images/tools/buret.png"
    },
    {
        id: 24,
        name: "Pipet Gondok",
        category: "Alat Ukur",
        function: "Mengambil larutan dengan volume tertentu.",
        specs: ["Memiliki bagian menggembung", "Volume tetap", "Digunakan dengan bola hisap"],
        image: "../assets/images/tools/pipet-gondok.png"
    },
    {
        id: 25,
        name: "Plat Tetes",
        category: "Alat Pendukung",
        function: "Tempat mereaksikan zat dalam jumlah kecil.",
        specs: ["Memiliki cekungan kecil", "Berbahan porselin/plastik", "Untuk uji reaksi kecil"],
        image: "../assets/images/tools/plat-tetes.png"
    },
    {
        id: 26,
        name: "Lemari Asam",
        category: "Alat Keselamatan",
        function: "Menyimpan larutan yang bersifat asam.",
        specs: ["Memiliki ruang tertutup", "Dilengkapi ventilasi", "Digunakan untuk bahan berbahaya"],
        usage: "Gunakan masker dan sarung tangan, pintu dibuka setengah badan.",
        image: "../assets/images/tools/lemari-asam.png"
    },
    {
        id: 27,
        name: "Oven",
        category: "Alat Pemanas",
        function: "Mengeringkan peralatan yang akan digunakan.",
        specs: ["Menghasilkan panas", "Memiliki ruang pengering", "Untuk alat tahan panas"],
        image: "../assets/images/tools/oven.png"
    },
    {
        id: 28,
        name: "Neraca",
        category: "Alat Ukur",
        function: "Mengukur jumlah atau massa zat.",
        specs: ["Memiliki layar massa", "Harus stabil", "Memiliki batas minimum dan maksimum"],
        usage: "Gunakan alas seperti perkamen dan perhatikan kapasitas alat.",
        image: "../assets/images/tools/neraca.png"
    },
    {
        id: 29,
        name: "Bunsen",
        category: "Alat Pemanas",
        function: "Keperluan penggunaan api.",
        specs: ["Menghasilkan api", "Terhubung gas", "Besar api dapat diatur"],
        image: "../assets/images/tools/bunsen.png"
    },
    {
        id: 30,
        name: "Kertas Indikator",
        category: "Alat Ukur",
        function: "Menentukan pH larutan.",
        specs: ["Berubah warna", "Dicocokkan dengan tabel warna", "Untuk identifikasi asam-basa"],
        image: "../assets/images/tools/kertas-indikator.png"
    },
    {
        id: 31,
        name: "Centrifuge",
        category: "Alat Pendukung",
        function: "Memisahkan dan mengendapkan padatan dari larutan.",
        specs: ["Berputar cepat", "Menggunakan tabung khusus", "Jumlah tabung harus seimbang"],
        image: "../assets/images/tools/centrifuge.png"
    },
    {
        id: 32,
        name: "Eksikator",
        category: "Alat Pendukung",
        function: "Mendinginkan zat.",
        specs: ["Wadah tertutup", "Digunakan setelah pemanasan", "Menjaga zat tetap kering"],
        image: "../assets/images/tools/eksikator.png"
    },
    {
        id: 33,
        name: "Corong Pisah",
        category: "Alat Pendukung",
        function: "Memisahkan larutan dan gas.",
        specs: ["Memiliki keran", "Bentuk corong tertutup", "Digunakan untuk pemisahan cairan"],
        image: "../assets/images/tools/corong-pisah.png"
    },
    {
        id: 34,
        name: "Mikropipet",
        category: "Alat Ukur",
        function: "Memindahkan cairan dengan volume sangat kecil.",
        specs: ["Memiliki thumb knob", "Volume mikro", "Menggunakan tip pipet"],
        image: "../assets/images/tools/mikropipet.png"
    }
];

function getRandomTools(total) {
    return [...allTools]
        .sort(() => Math.random() - 0.5)
        .slice(0, total);
}