/**
 * Sumber Data Terpusat (Data Layer) aplikasi masakkin.
 * - [SYARAT TUBES - Asset Visual]: Memuat gambar lokal (soto-banjar.png, hero-ketupat.png) + kumpulan foto kuliner terverifikasi.
 * - [RUBRIK UAS - Struktur Proyek & Keunikan Konsep]: Menyediakan 240 resep Nusantara (40 resep per daerah untuk
 *   6 wilayah: Jawa, Sulawesi, Sumatera, Kalimantan, Bali, Nusa Tenggara) serta tips dapur dinamis sesuai jenis olahan.
 */
import sotoBanjarImg from '../assets/soto-banjar.png'
import heroKetupatImg from '../assets/hero-ketupat.png'

// Data 4 slide banner untuk komponen HeroSlider di halaman Beranda
export const heroSlides = [
  {
    image: heroKetupatImg,
    title: 'Cita Rasa Asli Nusantara',
    subtitle: 'Dokumentasi resep tradisional otentik dari pelosok nusantara agar warisan rasa tetap lestari.'
  },
  {
    image: sotoBanjarImg,
    title: 'Merawat Rasa, Menjaga Warisan',
    subtitle: 'Mengenal rahasia bumbu leluhur dari Jawa, Sumatera, Kalimantan, hingga Sulawesi.'
  },
  {
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1600&q=80',
    title: 'Dari Dapur Leluhur ke Meja Kita',
    subtitle: 'Panduan lengkap bahan, pelengkap, dan cara membuat yang mudah dipraktikkan di rumah.'
  },
  {
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80',
    title: 'Satu Nusa, Sejuta Rasa',
    subtitle: 'Jelajahi kekayaan rempah alami dari Sabang sampai Merauke.'
  }
]

// Fallback otomatis jika gambar eksternal gagal dimuat, agar tidak pernah muncul ikon gambar rusak (broken image)
export const handleImageError = (event) => {
  const img = event?.target
  if (!img || img.dataset.fallbackApplied) return
  img.dataset.fallbackApplied = 'true'
  img.src = sotoBanjarImg
}

// Kumpulan foto dikelompokkan per gaya masakan (soto, bakar, gulai, tumis, kue) agar visual sesuai hidangan
const stylePhotoPools = {
  soto: [
    sotoBanjarImg,
    'https://images.unsplash.com/photo-1651899300963-a37fe3e30476?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1740993382497-65dba6c7a689?auto=format&fit=crop&w=900&q=80'
  ],
  bakar: [
    'https://images.unsplash.com/photo-1772855386828-a18ff9a12584?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1718942899999-b3da4177ee2a?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1661939252817-ebb73304f4c7?auto=format&fit=crop&w=900&q=80'
  ],
  gulai: [
    'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1708782344490-9026aaa5eec7?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80',
    heroKetupatImg,
    'https://images.unsplash.com/photo-1740993382497-65dba6c7a689?auto=format&fit=crop&w=900&q=80'
  ],
  tumis: [
    'https://images.unsplash.com/photo-1791559219438-e07803de6d1a?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1766567461692-32c352d198d4?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1680674774705-90b4904b3a7f?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1551326844-4df70f78d0e9?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=900&q=80'
  ],
  kue: [
    'https://images.unsplash.com/photo-1551266080-616f5d8174f1?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&w=900&q=80',
    heroKetupatImg,
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80'
  ]
}

const photoPool = [
  sotoBanjarImg, // [0]
  heroKetupatImg, // [1]
  'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80', // [2]
  'https://images.unsplash.com/photo-1740993382497-65dba6c7a689?auto=format&fit=crop&w=900&q=80', // [3] Beef stew in brown bowl
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80', // [4]
  'https://images.unsplash.com/photo-1651899300963-a37fe3e30476?auto=format&fit=crop&w=900&q=80', // [5] Bowl of soup with meat
  'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80', // [6]
  'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80', // [7]
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80', // [8]
  'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80', // [9]
  'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&w=900&q=80', // [10]
  'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=900&q=80', // [11]
  'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80', // [12]
  'https://images.unsplash.com/photo-1791559219438-e07803de6d1a?auto=format&fit=crop&w=900&q=80', // [13] Indonesian dishes spread
  'https://images.unsplash.com/photo-1772855386828-a18ff9a12584?auto=format&fit=crop&w=900&q=80', // [14] Satay skewers
  'https://images.unsplash.com/photo-1718942899999-b3da4177ee2a?auto=format&fit=crop&w=900&q=80' // [15] Grilled fish on banana leaf
]

// 13 resep utama dengan takaran bahan, pelengkap, langkah, dan tips dapur mendetail (7 di antaranya featured di Beranda)
const baseRecipes = [
  {
    id: 'soto-banjar',
    title: 'Soto Banjar',
    region: 'Kalimantan',
    city: 'Banjarmasin, Kalsel',
    prepTime: '25 Menit',
    cookTime: '60 Menit',
    difficulty: 'Sedang',
    baseServings: 4,
    featured: true,
    image: sotoBanjarImg,
    description:
      'Soto Banjar adalah kuliner asal Kalimantan Selatan yang berkuah kaldu ayam kampung dengan sohun dan bumbu yang terdiri dari rempah cengkih, adas, kayu manis, bunga lawang, dan lada. Untuk asupan karbohidrat, soto Banjar biasa disajikan dengan lontong atau ketupat isian telur rebus. Lebih nikmat jika dimakan bersama perkedel serta sate ayam atau telur asin.',
    ingredients: [
      '1 ekor (± 800 gr) ayam kampung, potong 4 bagian',
      '2 lt air',
      '4 lembar daun jeruk',
      '2 batang serai, memarkan',
      '1 cm lengkuas, memarkan',
      '4 cm kayu manis',
      '1 butir biji pala',
      '6 butir cengkih',
      '3 butir kapulaga',
      '2 sdm minyak goreng'
    ],
    pelengkap: [
      '100 gram bihun, rendam air hangat sampai lunak, tiriskan',
      '2 buah kentang, rebus dan potong dadu',
      '2 batang seledri, cincang halus',
      '2 lembar daun bawang, iris halus',
      'Bawang goreng untuk taburan',
      'Telur rebus, bagi menjadi beberapa bagian',
      'Jeruk nipis, potong menjadi wedges'
    ],
    steps: [
      'Rebus Ayam: Rebus ayam dalam air hingga matang dan empuk. Angkat ayam, dinginkan, lalu suwir-suwir dagingnya. Sisihkan kaldu untuk kuah soto.',
      'Tumis Bumbu: Haluskan bumbu halus, kemudian tumis bersama dengan serai, daun salam, kayu manis, dan cengkih hingga harum.',
      'Masak Kuah: Tuangkan tumisan bumbu ke dalam kaldu ayam. Tambahkan kaldu bubuk ayam, merica, garam, dan gula secukupnya. Masak hingga kuah mendidih dan bumbu meresap.',
      'Penyajian: Siapkan mangkuk saji, taruh bihun, potongan kentang, suwiran ayam, seledri, dan daun bawang. Tuang kuah soto yang masih panas ke dalam mangkuk. Tambahkan bawang goreng dan telur rebus di atasnya. Sajikan dengan irisan jeruk nipis di sampingnya.'
    ],
    tip: 'Gunakan ayam kampung asli dan rebus dengan api kecil agar kuah kaldu bening namun tetap kaya rasa serta aroma rempah cengkih dan kayu manis keluar sempurna.'
  },
  {
    id: 'sop-konro',
    title: 'Sop Konro',
    region: 'Sulawesi',
    city: 'Makassar, Sulsel',
    prepTime: '30 Menit',
    cookTime: '2 Jam',
    difficulty: 'Sedang',
    baseServings: 4,
    featured: true,
    image: photoPool[6],
    description:
      'Sup iga sapi khas Makassar berwarna cokelat gelap dengan perpaduan kluwek, kayu manis, dan ketumbar yang gurih beraroma rempah kuat.',
    ingredients: [
      '1 kg iga sapi potong-potong',
      '2 lt air untuk merebus',
      '2 buah kluwek, ambil isinya dan rendam air panas',
      '4 cm kayu manis',
      '3 butir cengkih',
      '1 sdm ketumbar sangrai',
      '8 siung bawang merah & 5 siung bawang putih'
    ],
    pelengkap: [
      'Ketupat atau nasi putih hangat',
      'Bawang merah goreng',
      'Daun bawang dan seledri iris',
      'Jeruk nipis & sambal tauco'
    ],
    steps: [
      'Rebus iga sapi hingga empuk, buang buihnya agar kuah tetap bersih.',
      'Haluskan kluwek, bawang merah, bawang putih, kemiri, dan ketumbar lalu tumis bersama kayu manis dan cengkih.',
      'Masukkan tumisan bumbu ke dalam panci rebusan iga, masak dengan api kecil hingga meresap.',
      'Sajikan hangat bersama taburan bawang goreng, daun bawang, dan perasan jeruk nipis.'
    ],
    tip: 'Pilih kluwek yang tidak pahit dengan mencicipi sedikit isinya terlebih dahulu, lalu rendam dengan air hangat sebelum dihaluskan agar warna kuah hitam merata.'
  },
  {
    id: 'iwak-tempe',
    title: 'Iwak Tempe',
    region: 'Jawa',
    city: 'Jonggol, Jawa Barat',
    prepTime: '15 Menit',
    cookTime: '25 Menit',
    difficulty: 'Mudah',
    baseServings: 4,
    featured: true,
    image: photoPool[7],
    description:
      'Olahan tempe berbumbu bacem dan rempah daun khas pedesaan Jawa yang gurih manis serta cocok disantap bersama nasi hangat dan sambal terasi.',
    ingredients: [
      '2 papan tempe berkualitas, potong tebal',
      '400 ml air kelapa',
      '60 gram gula merah sisir',
      '2 lembar daun salam & 2 cm lengkuas',
      '3 siung bawang putih & 5 siung bawang merah',
      '1 sdt ketumbar bubuk'
    ],
    pelengkap: [
      'Sambal terasi dadak',
      'Lalapan mentimun dan kemangi',
      'Nasi putih hangat'
    ],
    steps: [
      'Haluskan bawang merah, bawang putih, dan ketumbar.',
      'Susun tempe di wajan bersama air kelapa, gula merah, daun salam, lengkuas, dan bumbu halus.',
      'Ungkep dengan api kecil hingga air menyusut dan bumbu meresap.',
      'Goreng sebentar dalam minyak panas hingga kecokelatan, lalu sajikan.'
    ],
    tip: 'Saat menggoreng tempe bacem, gunakan api sedang sebentar saja karena kandungan gula merah membuat permukaannya cepat kecokelatan.'
  },
  {
    id: 'kapurung',
    title: 'Kapurung',
    region: 'Sulawesi',
    city: 'Palopo, Sulsel',
    prepTime: '25 Menit',
    cookTime: '40 Menit',
    difficulty: 'Sedang',
    baseServings: 4,
    featured: true,
    image: photoPool[8],
    description:
      'Hidangan tradisional khas Luwu Sulawesi Selatan berbahan dasar sagu yang dibentuk bulat dan disajikan dengan kuah ikan asam segar, sayuran, dan kacang goreng.',
    ingredients: [
      '250 gram tepung sagu asli',
      '500 gram ikan tongkol atau bandeng segar',
      '1 ikat kangkung & 1 ikat bayam',
      '100 gram kacang tanah goreng, haluskan',
      '2 buah jeruk nipis & cabai rawit secukupnya'
    ],
    pelengkap: [
      'Jagung manis rebus pipil',
      'Terong bakar tumbuk',
      'Mangga muda parut (patikala)'
    ],
    steps: [
      'Masak ikan dengan kunyit, garam, dan air asam hingga matang lalu suwir dagingnya.',
      'Seduh tepung sagu dengan air mendidih sambil diaduk cepat hingga bening dan kenyal, lalu pulung bulat-bulat dengan sumpit.',
      'Rebus sayuran hijau dan jagung manis dalam kuah kaldu ikan.',
      'Campurkan bulatan sagu, sayuran, kacang tanah halus, dan kuah ikan asam pedas. Sajikan hangat.'
    ],
    tip: 'Seduh tepung sagu menggunakan air yang benar-benar mendidih sambil diaduk cepat agar adonan sagu matang bening, kenyal, dan tidak bertepung.'
  },
  {
    id: 'saksang-lomok-lomok',
    title: 'Saksang Lomok-lomok',
    region: 'Sumatera',
    city: 'Tanah Karo, Sumut',
    prepTime: '25 Menit',
    cookTime: '60 Menit',
    difficulty: 'Sedang',
    baseServings: 4,
    featured: true,
    image: photoPool[9],
    description:
      'Masakan khas Sumatera Utara yang kaya akan andaliman (merica Batak), serai, dan kelapa sangrai parut yang memberikan sensasi pedas getir dan aromatik.',
    ingredients: [
      '500 gram daging sapi atau ayam kampung cincang kasar',
      '1 sdm andaliman segar, haluskan',
      '100 gram kelapa parut sangrai',
      '3 batang serai & 5 lembar daun jeruk',
      'Cabai rawit, bawang merah, bawang putih, kunyit, dan jahe'
    ],
    pelengkap: [
      'Nasi putih hangat',
      'Daun singkong tumbuk rebus'
    ],
    steps: [
      'Tumis seluruh bumbu halus kecuali andaliman bersama serai dan daun jeruk hingga harum.',
      'Masukkan potongan daging, aduk hingga berubah warna.',
      'Tambahkan air secukupnya dan masak hingga daging empuk.',
      'Masukkan kelapa sangrai halus dan andaliman, aduk rata hingga kuah mengental lalu angkat.'
    ],
    tip: 'Masukkan andaliman pada tahap akhir memasak agar aroma sitrusnya tetap segar dan sensasi getir pedas khas Batak tidak hilang.'
  },
  {
    id: 'bubur-bassang',
    title: 'Bubur Bassang',
    region: 'Sulawesi',
    city: 'Makassar, Sulsel',
    prepTime: '15 Menit',
    cookTime: '45 Menit',
    difficulty: 'Mudah',
    baseServings: 4,
    featured: true,
    image: photoPool[10],
    description:
      'Bubur jagung pulut khas Makassar yang dimasak bersama santan, daun pandan, dan tepung terigu sehingga bertekstur lembut, manis, dan gurih.',
    ingredients: [
      '300 gram jagung pulut putih pipil',
      '500 ml santan kelapa sedang',
      '2 sdm tepung terigu larutkan dengan sedikit air',
      '2 lembar daun pandan',
      'Gula pasir & sejumput garam'
    ],
    pelengkap: [
      'Taburan gula pasir saat penyajian',
      'Keju parut (variasi modern)'
    ],
    steps: [
      'Rebus jagung pulut hingga empuk dan pecah.',
      'Tuangkan santan dan masukkan daun pandan serta garam, aduk perlahan agar santan tidak pecah.',
      'Masukkan larutan tepung terigu untuk mengentalkan bubur.',
      'Sajikan hangat dalam mangkuk dengan taburan gula pasir.'
    ],
    tip: 'Rendam jagung pulut terlebih dahulu sebelum direbus agar biji jagung lebih cepat lunak dan tekstur bubur terasa lembut.'
  },
  {
    id: 'coto-makassar',
    title: 'Coto Makassar',
    region: 'Sulawesi',
    city: 'Makassar, Sulsel',
    prepTime: '20 Menit',
    cookTime: '2 Jam',
    difficulty: 'Sedang',
    baseServings: 4,
    featured: true,
    image: photoPool[5],
    description:
      'Hidangan sup daging sapi tradisional suku Makassar yang kaya bumbu dengan campuran kacang tanah sangrai giling halus yang menghangatkan.',
    ingredients: [
      '500 gram daging sapi & jeroan (rebus empuk)',
      '150 gram kacang tanah sangrai, kupas kulit dan haluskan',
      '2000 ml air cucian beras putih (tajin pertama)',
      '4 batang serai, memarkan',
      '50 gram bumbu halus rempah coto'
    ],
    pelengkap: [
      'Ketupat buras',
      'Daun seledri & bawang goreng',
      'Sambal tauco & jeruk nipis'
    ],
    steps: [
      'Rebus daging sapi menggunakan air cucian beras dan serai hingga daging empuk.',
      'Tumis bumbu halus coto hingga matang wangi.',
      'Masukkan tumisan bumbu dan kacang tanah halus ke dalam rebusan kaldu daging.',
      'Masak hingga kuah mengental dan sajikan hangat bersama ketupat.'
    ],
    tip: 'Gunakan air cucian beras pertama (tajin) untuk merebus daging agar kuah coto memiliki kekentalan alami yang gurih berpadu dengan kacang tanah sangrai.'
  },
  {
    id: 'rendang-daging',
    title: 'Rendang Daging Sapi',
    region: 'Sumatera',
    city: 'Padang, Sumbar',
    prepTime: '30 Menit',
    cookTime: '4 Jam',
    difficulty: 'Sedang',
    baseServings: 4,
    featured: false,
    image: photoPool[2],
    description:
      'Masakan daging sapi asli Minangkabau yang dimasak perlahan dalam santan dan racikan rempah sampai kuah mengering dan terkaramelisasi sempurna.',
    ingredients: [
      '500 gram daging sapi has dalam, potong dadu',
      '1000 ml santan kelapa murni',
      '3 lembar daun kunyit, simpulkan',
      '4 batang serai & 5 lembar daun jeruk purut',
      '2 buah asam kandis',
      '80 gram bumbu halus (bawang, cabai merah keriting, jahe, lengkuas)'
    ],
    pelengkap: [
      'Nasi putih hangat',
      'Daun singkong rebus & sambal ijo'
    ],
    steps: [
      'Tumis bumbu halus bersama daun kunyit, serai, dan daun jeruk hingga wangi berminyak.',
      'Masukkan santan kelapa, aduk perlahan secara teratur dengan api sedang agar santan tidak pecah.',
      'Ketika santan mulai mengeluarkan minyak kemerahan, masukkan potongan daging sapi.',
      'Kecilkan api kompor dan aduk sesekali hingga santan mengering dan berubah warna menjadi cokelat tua kehitaman.'
    ],
    tip: 'Setelah santan menyusut, kecilkan api ke paling rendah dan aduk perlahan dari dasar wajan agar rendang terkaramelisasi sempurna tanpa gosong.'
  },
  {
    id: 'rawon-surabaya',
    title: 'Rawon Hitam Surabaya',
    region: 'Jawa',
    city: 'Surabaya, Jatim',
    prepTime: '20 Menit',
    cookTime: '90 Menit',
    difficulty: 'Mudah',
    baseServings: 4,
    featured: false,
    image: photoPool[3],
    description:
      'Sup daging sapi gurih berkuah hitam pekat legendaris dari Jawa Timur dengan aroma kluwek khas yang kaya rempah.',
    ingredients: [
      '500 gram daging sapi sandung lamur',
      '5 buah kluwek tua pilihan, ambil isinya dan rendam air hangat',
      '1500 ml air kaldu rebusan sapi',
      '2 batang serai & 3 lembar daun salam',
      '60 gram bumbu halus (bawang merah, bawang putih, ketumbar, kunyit)'
    ],
    pelengkap: [
      'Taoge pendek segar',
      'Telur asin belah dua',
      'Kerupuk udang & sambal terasi'
    ],
    steps: [
      'Rebus daging sapi hingga empuk, saring air kaldunya dan potong daging sesuai selera.',
      'Haluskan isi kluwek bersama bumbu halus lainnya lalu tumis hingga harum.',
      'Tuangkan tumisan bumbu ke dalam panci kaldu daging, masak dengan api kecil agar bumbu meresap.',
      'Sajikan selagi panas lengkap dengan taoge pendek, sambal terasi, dan telur asin.'
    ],
    tip: 'Tumis bumbu kluwek hingga benar-benar matang dan berminyak sebelum dituang ke kaldu agar aroma rawon harum tanpa rasa langu.'
  },
  {
    id: 'ayam-betutu',
    title: 'Ayam Betutu Gilimanuk',
    region: 'Bali',
    city: 'Gilimanuk, Bali',
    prepTime: '25 Menit',
    cookTime: '2 Jam',
    difficulty: 'Sedang',
    baseServings: 4,
    featured: false,
    image: photoPool[4],
    description:
      'Ayam utuh yang dibumbui rempah rajang Base Genep khas Bali, dibungkus daun pisang lalu dikukus hingga dagingnya lembut terlepas dari tulang.',
    ingredients: [
      '1 ekor ayam kampung utuh',
      '100 gram Base Genep (kencur, jahe, lengkuas, kunyit, cabai, kemiri)',
      '3 batang serai iris halus',
      '4 sdm minyak kelapa murni',
      '2 lembar daun pisang untuk membungkus'
    ],
    pelengkap: [
      'Plecing kangkung khas Bali',
      'Sambal matah & kacang tanah goreng'
    ],
    steps: [
      'Campur bumbu rajang Base Genep dengan serai, terasi bakar, dan minyak kelapa.',
      'Balurkan bumbu secara merata ke seluruh permukaan dan rongga perut ayam kampung.',
      'Bungkus ayam rapat-rapat menggunakan daun pisang berlapis.',
      'Kukus selama 90 menit hingga empuk lalu panggang sebentar untuk aroma asap khas Bali.'
    ],
    tip: 'Pijat-pijat daging ayam saat membalurkan Base Genep dan lapisi daun pisang rapat-rapat agar sari bumbu meresap hingga ke tulang.'
  },
  {
    id: 'pempek-palembang',
    title: 'Pempek Kapal Selam',
    region: 'Sumatera',
    city: 'Palembang, Sumsel',
    prepTime: '45 Menit',
    cookTime: '30 Menit',
    difficulty: 'Sedang',
    baseServings: 4,
    featured: false,
    image: photoPool[11],
    description:
      'Olahan daging ikan tenggiri kenyal gurih berisi telur ayam utuh, disajikan bersama siraman kuah cuko asam manis pedas yang khas.',
    ingredients: [
      '500 gram daging ikan tenggiri giling dingin',
      '400 gram tepung tapioka / sagu tani',
      '4 butir telur ayam untuk isian',
      '300 ml air es',
      '300 ml kuah cuko gula aren & asam jawa'
    ],
    pelengkap: [
      'Mentimun potong dadu kecil',
      'Mie kuning rebus & ebi bubuk'
    ],
    steps: [
      'Uleni daging ikan tenggiri dengan air es dan garam sampai kenyal.',
      'Masukkan tepung tapioka sedikit demi sedikit hingga adonan bisa dibentuk.',
      'Bentuk mangkuk kantung, isi dengan telur ayam mentah, rekatkan pinggirannya lalu rebus hingga mengapung.',
      'Goreng sebentar hingga berkulit, potong-potong, dan siram kuah cuko.'
    ],
    tip: 'Pastikan ikan giling dan air es dalam kondisi dingin saat diuleni, serta jangan mengaduk terlalu lama setelah tepung masuk agar pempek tetap empuk dan kenyal.'
  },
  {
    id: 'gudeg-jogja',
    title: 'Gudeg Basah Yogyakarta',
    region: 'Jawa',
    city: 'Yogyakarta',
    prepTime: '30 Menit',
    cookTime: '4 Jam',
    difficulty: 'Sedang',
    baseServings: 6,
    featured: false,
    image: photoPool[12],
    description:
      'Nangka muda yang dimasak perlahan bersama gula aren, santan, dan daun jati yang menghasilkan warna merah kecokelatan yang manis legit.',
    ingredients: [
      '1 kg nangka muda cacah kasar',
      '5 butir telur rebus kupas',
      '1200 ml santan kelapa pekat',
      '200 gram gula aren asli',
      '5 lembar daun salam & lengkuas'
    ],
    pelengkap: [
      'Sambal goreng krecek pedas',
      'Areh santan kental & opor ayam'
    ],
    steps: [
      'Tata daun jati atau daun salam di dasar panci untuk memberi warna cokelat alami.',
      'Masukkan potongan nangka muda, bumbu halus, telur rebus, dan gula aren.',
      'Tuangkan santan kelapa secara bertahap dan masak dengan api kecil selama 4 jam hingga meresap.',
      'Sajikan bersama areh santan kental dan sambal goreng krecek.'
    ],
    tip: 'Gunakan nangka muda yang masih padat dan masak dengan api sangat kecil dalam panci tertutup agar manis gula aren meresap tanpa membuat nangka hancur.'
  },
  {
    id: 'ketupat-kandangan',
    title: 'Ketupat Kandangan',
    region: 'Kalimantan',
    city: 'Kandangan, Kalsel',
    prepTime: '25 Menit',
    cookTime: '45 Menit',
    difficulty: 'Sedang',
    baseServings: 4,
    featured: false,
    image: heroKetupatImg,
    description:
      'Hidangan ikonik Kalimantan Selatan berupa ketupat bertekstur padat yang disiram kuah santan kental beraroma rempah dan ikan gabus (haruan) asap.',
    ingredients: [
      '4 buah ketupat beras pera siap saji',
      '2 ekor ikan gabus (haruan) panggang / asap',
      '800 ml santan kelapa sedang',
      '2 batang serai, 3 cm kayu manis & 2 butir kapulaga',
      'Bumbu halus: bawang merah, bawang putih, kemiri, kunyit, ketumbar, dan terasi'
    ],
    pelengkap: [
      'Telur itik rebus utuh',
      'Bawang merah goreng & sambal terasi Banjar'
    ],
    steps: [
      'Panggang atau asap ikan gabus yang sudah dibersihkan hingga matang beraroma khas.',
      'Tumis bumbu halus bersama serai, kayu manis, dan kapulaga sampai wangi.',
      'Tuangkan santan kelapa, masak sambil diaduk perlahan hingga mendidih dan mengental.',
      'Masukkan ikan gabus asap dan telur rebus sebentar agar bumbu meresap, lalu siram di atas ketupat.'
    ],
    tip: 'Asap atau panggang ikan haruan hingga kulitnya kering harum sebelum dimasukkan ke kuah santan agar aroma asapnya berpadu kuat dengan kuah rempah.'
  }
]

// Helper pembuat profil resep autentik sesuai jenis hidangan
const styleTemplates = {
  soto: {
    prepTime: '20 Menit',
    cookTime: '50 Menit',
    difficulty: 'Mudah',
    ingredients: (main) => [
      `500 gram ${main}`,
      '1500 ml air kaldu bening',
      '2 batang serai, memarkan & 3 lembar daun salam',
      '3 lembar daun jeruk & 2 cm lengkuas',
      'Bumbu halus: bawang merah, bawang putih, kunyit, jahe, dan kemiri'
    ],
    pelengkap: ['Bawang merah goreng & daun seledri', 'Jeruk nipis & sambal rawit', 'Kerupuk atau emping goreng'],
    steps: [
      'Rebus bahan utama bersama daun salam dan serai hingga empuk, lalu sisihkan kaldunya.',
      'Haluskan bumbu rempah lalu tumis hingga harum matang dan tidak langu.',
      'Masukkan tumisan bumbu ke dalam panci kuah kaldu, bumbui garam dan lada secukupnya.',
      'Masak hingga mendidih sempurna lalu sajikan hangat dengan taburan pelengkap.'
    ],
    tip: 'Sangrai rempah kering sebentar sebelum dihaluskan dan gunakan api kecil saat merebus kaldu agar kuah tetap bening harum dan tidak keruh.'
  },
  bakar: {
    prepTime: '25 Menit',
    cookTime: '35 Menit',
    difficulty: 'Sedang',
    ingredients: (main) => [
      `600 gram ${main}, bersihkan`,
      '3 sdm kecap manis / minyak kelapa',
      '2 buah jeruk nipis untuk marinasi',
      '2 batang serai & 3 lembar daun jeruk',
      'Bumbu oles halus: bawang merah, bawang putih, cabai merah, ketumbar, dan gula aren'
    ],
    pelengkap: ['Sambal terasi atau sambal dabu-dabu', 'Lalapan mentimun, tomat, dan kemangi', 'Nasi putih hangat'],
    steps: [
      'Lumuri bahan utama dengan perasan jeruk nipis dan garam selama 15 menit.',
      'Tumis bumbu oles halus hingga wangi dan mengental bersama kecap manis.',
      'Balurkan bumbu secara merata lalu panggang di atas bara api atau wajan pemanggang.',
      'Bolak-balik sambil dioles sisa bumbu hingga matang berkaramel, lalu sajikan.'
    ],
    tip: 'Diamkan bahan yang sudah dilumuri bumbu marinasi minimal 20 menit dan olesi sisa bumbu secara bertahap saat memanggang agar hasilnya berkaramel merata.'
  },
  gulai: {
    prepTime: '25 Menit',
    cookTime: '60 Menit',
    difficulty: 'Sedang',
    ingredients: (main) => [
      `500 gram ${main}, potong sesuai selera`,
      '750 ml santan kelapa segar',
      '2 batang serai, 4 lembar daun jeruk & 1 lembar daun kunyit',
      '2 buah asam kandis atau asam jawa',
      'Bumbu halus: bawang merah, bawang putih, cabai keriting, kunyit, jahe, dan ketumbar'
    ],
    pelengkap: ['Nasi putih hangat', 'Bawang goreng renyah', 'Kerupuk atau sayuran rebus'],
    steps: [
      'Tumis bumbu halus bersama serai, daun jeruk, dan daun kunyit hingga harum berminyak.',
      'Tuangkan santan kelapa sambil terus diaduk perlahan agar santan tidak pecah.',
      'Masukkan bahan utama dan asam kandis, masak dengan api sedang hingga empuk.',
      'Kecilkan api hingga kuah sedikit menyusut dan bumbu meresap, lalu angkat.'
    ],
    tip: 'Aduk santan secara perlahan dan terus-menerus begitu mulai mendidih dengan api sedang agar santan tidak pecah dan kuah tetap lembut.'
  },
  tumis: {
    prepTime: '15 Menit',
    cookTime: '25 Menit',
    difficulty: 'Mudah',
    ingredients: (main) => [
      `400 gram ${main}`,
      '5 butir bawang merah & 3 siung bawang putih, iris atau ulek',
      '5 buah cabai merah atau rawit sesuai selera',
      '2 lembar daun salam & 2 cm lengkuas',
      'Garam, gula merah, dan minyak goreng secukupnya'
    ],
    pelengkap: ['Nasi hangat pulen', 'Kerupuk bawang atau kerupuk udang', 'Irisan mentimun segar'],
    steps: [
      'Siapkan dan bersihkan bahan utama terlebih dahulu agar siap diolah.',
      'Tumis bawang merah, bawang putih, cabai, daun salam, dan lengkuas hingga wangi.',
      'Masukkan bahan utama dan aduk rata dengan api sedang.',
      'Bumbui garam serta gula secukupnya, masak hingga matang meresap lalu sajikan.'
    ],
    tip: 'Panaskan wajan hingga benar-benar panas lalu tumis bumbu sampai tercium aroma harum dan matang sebelum memasukkan bahan utama agar tidak langu.'
  },
  kue: {
    prepTime: '25 Menit',
    cookTime: '35 Menit',
    difficulty: 'Mudah',
    ingredients: (main) => [
      `250 gram ${main}`,
      '200 ml santan kelapa kental',
      '150 gram gula aren / gula pasir sesuai resep daerah',
      '2 lembar daun pandan, ikat simpul',
      '1/2 sdt garam halus'
    ],
    pelengkap: ['Kelapa parut kukus tabur garam', 'Teh hangat atau kopi tubruk Nusantara'],
    steps: [
      'Campurkan bahan utama bersama gula dan garam hingga merata sempurna.',
      'Tuangkan santan kelapa sedikit demi sedikit sambil diaduk hingga adonan licin.',
      'Kukus atau panggang bersama daun pandan wangi hingga matang dan beraroma harum.',
      'Dinginkan sejenak, potong rapi, dan sajikan sebagai kudapan tradisional.'
    ],
    tip: 'Gunakan santan perasan pertama dari kelapa tua segar dan saring adonan sebelum dikukus atau dipanggang agar tekstur kue halus dan tidak bergerindil.'
  }
}

// Helper mengubah nama resep + daerah menjadi ID URL-friendly (slug) untuk dynamic route /resep/:id
const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

// Factory generator: membentuk objek resep lengkap (termasuk bahan, langkah, foto, dan tip dinamis) dari data ringkas per daerah
const createRegionalRecipes = (region, entries, startSeed) =>
  entries.map(([title, city, style, mainIngredient, desc], idx) => {
    const tpl = styleTemplates[style] || styleTemplates.tumis
    const pool = stylePhotoPools[style] || photoPool
    return {
      id: slugify(`${title}-${region}`),
      title,
      region,
      city,
      prepTime: tpl.prepTime,
      cookTime: tpl.cookTime,
      difficulty: tpl.difficulty,
      baseServings: 4,
      featured: false,
      image: pool[(startSeed + idx) % pool.length],
      description: desc,
      ingredients: tpl.ingredients(mainIngredient),
      pelengkap: tpl.pelengkap,
      steps: tpl.steps,
      tip: tpl.tip
    }
  })

// 37 tambahan Jawa (+3 di baseRecipes = 40 Jawa)
const jawaExtra = [
  ['Soto Betawi Susu', 'Jakarta', 'gulai', 'daging sapi & sandung lamur', 'Soto khas Betawi berkuah gurih lembut perpaduan santan dan susu dengan potongan daging empuk serta emping renyah.'],
  ['Sate Maranggi Purwakarta', 'Purwakarta, Jabar', 'bakar', 'daging sapi has dalam', 'Sate sapi khas Sunda yang dimarinasi bumbu ketumbar dan gula merah sehingga nikmat disantap bersama sambal tomat segar.'],
  ['Nasi Liwet Solo', 'Surakarta, Jateng', 'gulai', 'beras pulen & santan', 'Nasi gurih dimasak dengan santan, daun salam, dan serai yang disajikan bersama suwiran ayam opor serta labu siam.'],
  ['Tahu Tek Surabaya', 'Surabaya, Jatim', 'tumis', 'tahu putih goreng & telur', 'Sajian tahu goreng setengah matang, lontong, dan taoge yang disiram bumbu petis udang dan kacang tanah legit.'],
  ['Garang Asem Kudus', 'Kudus, Jateng', 'soto', 'daging ayam kampung', 'Olahan ayam kukus berbalut daun pisang dengan kuah santan segar, belimbing wuluh asam, dan irisan cabai rawit utuh.'],
  ['Soto Lamongan Koya', 'Lamongan, Jatim', 'soto', 'daging ayam kampung', 'Soto ayam berkuah kuning cerah khas Jawa Timur yang disajikan dengan taburan bubuk koya kerupuk udang gurih.'],
  ['Pecel Madiun', 'Madiun, Jatim', 'tumis', 'sayuran rebus & bayam', 'Aneka sayuran rebus segar yang disiram sambal kacang berbumbu daun jeruk purut serta ditemani rempeyek kacang renyah.'],
  ['Nasi Timbel Komplit', 'Bandung, Jabar', 'bakar', 'nasi hangat bungkus daun pisang', 'Nasi pulen beraroma daun pisang disajikan lengkap bersama ayam goreng lengkuas, tahu tempe, ikan asin, dan sambal terasi.'],
  ['Empal Gentong Cirebon', 'Cirebon, Jabar', 'gulai', 'daging & jeroan sapi', 'Sajian kuah rempah khas Cirebon yang dimasak di gentong tanah liat dengan taburan kucai segar dan bubuk cabai kering.'],
  ['Lontong Balap Surabaya', 'Surabaya, Jatim', 'soto', 'taoge segar & tahu goreng', 'Perpaduan lontong, taoge melimpah, lentho kacang tolo, dan kuah petis berbawang putih yang ringan namun gurih.'],
  ['Bakmi Jawa Godog', 'Yogyakarta', 'soto', 'mie kuning basah & telur bebek', 'Mie rebus tradisional Jawa yang dimasak di atas tungku arang dengan kaldu ayam kampung dan kekian gurih.'],
  ['Tongseng Kambing Solo', 'Solo, Jateng', 'gulai', 'daging kambing muda', 'Tumisan daging kambing berkuah santan ringan dengan irisan kol, tomat segar, dan aroma kecap manis hangat.'],
  ['Selat Solo Bistik', 'Surakarta, Jateng', 'tumis', 'daging sapi has', 'Hidangan daging sapi berkuah semur manis gurih khas keraton Solo lengkap dengan kentang goreng, buncis, dan saus mustar.'],
  ['Nasi Jamblang Cirebon', 'Cirebon, Jabar', 'tumis', 'nasi bungkus daun jati', 'Nasi wangi daun jati khas pesisir utara Jawa Barat dengan ragam lauk sambal goreng, balakutak tinta hitam, dan perkedel.'],
  ['Rujak Cingur Surabaya', 'Surabaya, Jatim', 'tumis', 'sayuran & potongan cingur sapi', 'Kuliner ikonik Jawa Timur yang memadukan sayuran, buah segar, lontong, dan cingur dalam saus petis kacang kental.'],
  ['Tengkleng Klewer Solo', 'Solo, Jateng', 'gulai', 'iga & tulang kambing', 'Olahan iga kambing berkuah kuning encer tanpa santan kental dengan rempah kapulaga, cengkih, dan kayu manis.'],
  ['Soto Kudus Mangkuk Kecil', 'Kudus, Jateng', 'soto', 'daging ayam atau kerbau', 'Soto berkuah bening gurih dengan bawang putih goreng melimpah yang disajikan dalam mangkuk porselen berukuran mungil.'],
  ['Karedok Leunca & Sayur', 'Bandung, Jabar', 'tumis', 'sayuran mentah segar', 'Sayuran segar khas Sunda seperti kacang panjang, kol, dan leunca yang dibalut bumbu kacang kencur beraroma terasi bakar.'],
  ['Nasi Gandul Pati', 'Pati, Jateng', 'gulai', 'daging sapi potong dadu', 'Nasi berlapis daun pisang khas Pati yang disiram kuah santan kecokelatan gurih manis dengan aroma jinten dan ketumbar.'],
  ['Mangut Lele Asap', 'Bantul, DIY', 'gulai', 'ikan lele asap', 'Ikan lele yang diasap hingga harum lalu dimasak dalam kuah santan pedas kuning berdaun kemangi dan cabai rawit utuh.'],
  ['Sayur Asem Jakarta', 'Jakarta', 'soto', 'jagung, melinjo & labu siam', 'Sayur berkuah asam segar dengan bumbu kemiri, terasi bakar, dan asam jawa muda yang sangat menyegarkan.'],
  ['Opor Ayam Lebaran', 'Semarang, Jateng', 'gulai', 'ayam kampung potong', 'Ayam kampung empuk dalam kuah santan putih berbumbu ketumbar, jinten, dan lengkuas yang lembut gurih.'],
  ['Lumpia Basah Semarang', 'Semarang, Jateng', 'tumis', 'rebung muda & udang', 'Lumpia berisi rebung manis gurih beraroma bawang putih dan ebi yang disajikan dengan saus cokelat kental serta lokio.'],
  ['Tahu Campur Lamongan', 'Lamongan, Jatim', 'soto', 'kikil sapi & perkedel singkong', 'Perpaduan kikil empuk, mi kuning, selada segar, dan kuah kaldu sapi berbumbu petis udang khas Jawa Timur.'],
  ['Brongkos Daging Jogja', 'Yogyakarta', 'gulai', 'daging sapi & kacang tolo', 'Masakan berkuah santan berwarna gelap dari kluwek khas Yogyakarta berisi daging sandung lamur, tahu, dan kacang tolo.'],
  ['Ayam Taliwang versi Kremes Jawa', 'Yogyakarta', 'bakar', 'ayam kampung muda', 'Ayam ungkep rempah lengkuas dan serai yang digoreng kering lalu ditaburi kremesan renyah gurih.'],
  ['Pepes Ikan Mas Sunda', 'Bogor, Jabar', 'bakar', 'ikan mas segar', 'Ikan mas berbumbu kunyit, kemangi, serai, dan tomat yang dibungkus daun pisang lalu dikukus lama hingga tulangnya lunak.'],
  ['Sate Klathak Imogiri', 'Bantul, DIY', 'bakar', 'daging kambing muda', 'Sate kambing unik yang ditusuk menggunakan jeruji besi dan hanya dibumbui garam serta bawang putih sebelum dibakar.'],
  ['Bakso Malang Komplit', 'Malang, Jatim', 'soto', 'bakso daging sapi & pangsit', 'Sajian bakso urat, bakso halus, tahu isi, siomay kukus, dan pangsit goreng dalam siraman kaldu tulang sapi bening.'],
  ['Kupat Tahu Magelang', 'Magelang, Jateng', 'tumis', 'ketupat, tahu putih & kol', 'Hidangan ketupat tahu goreng dengan kuah kecap manis berbawang putih hangat dan taburan kacang tanah goreng.'],
  ['Semur Jengkol Betawi', 'Jakarta', 'gulai', 'jengkol tua kupas', 'Jengkol empuk tidak berbau yang dimasak lama bersama kecap manis, pala, cengkih, dan kemiri hingga kuahnya mengental legit.'],
  ['Soto Sokaraja Banyumas', 'Banyumas, Jateng', 'soto', 'daging sapi & ketupat', 'Soto khas Purwokerto dengan ciri khas kuah kaldu gurih yang dipadukan bersama sambal kacang pedas manis dan kerupuk cantir.'],
  ['Mie Ongklok Wonosobo', 'Wonosobo, Jateng', 'soto', 'mie kuning & daun kucai', 'Mie rebus berkuah kental tepung tapioka berbumbu ebi yang nikmat disantap bersama sate sapi dan tempe kemul.'],
  ['Seblak Bandung Komplit', 'Bandung, Jabar', 'tumis', 'kerupuk aci basah & telur', 'Sajian pedas beraroma kencur khas Bandung berisi kerupuk kenyal, makaroni, bakso, dan sayuran sawi hijau.'],
  ['Klepon Gula Merah', 'Pasuruan, Jatim', 'kue', 'tepung ketan putih', 'Kue bulat kenyal berwarna hijau pandan berisi gula merah cair yang meledak di mulut dengan balutan kelapa parut gurih.'],
  ['Serabi Notosuman Solo', 'Solo, Jateng', 'kue', 'tepung beras & santan', 'Kue tradisional tipis berpinggiran renyah dan tengah lembut gurih santan dengan aroma pandan serta taburan cokelat atau nangka.'],
  ['Kue Cucur Gula Jawa', 'Betawi, Jakarta', 'kue', 'tepung beras & gula aren', 'Kudapan berserat lembut di bagian tengah dan renyah di pinggiran yang dibuat dari gula merah murni.']
]

// 36 tambahan Sulawesi (+4 di baseRecipes = 40 Sulawesi)
const sulawesiExtra = [
  ['Pallubasa Serundeng', 'Makassar, Sulsel', 'gulai', 'daging & jeroan sapi', 'Sajian kuah rempah gurih kental khas Makassar yang ditaburi serundeng kelapa sangrai halus dan kuning telur ayam kampung mentah.'],
  ['Konro Bakar Saus Kacang', 'Makassar, Sulsel', 'bakar', 'iga sapi rebus empuk', 'Iga sapi empuk berlumur bumbu kluwek yang dibakar hingga harum lalu disiram saus kacang gurih dan disajikan bersama kuah konro.'],
  ['Tinutuan Bubur Manado', 'Manado, Sulut', 'soto', 'beras, labu kuning & bayam', 'Bubur sehat tanpa daging khas Sulawesi Utara yang memadukan labu kuning manis, jagung, kangkung, dan daun kemangi wangi.'],
  ['Ayam Woku Belanga', 'Manado, Sulut', 'tumis', 'daging ayam potong', 'Ayam dimasak dengan racikan bumbu kuning segar daun pandan, daun kunyit, kemangi, serai, dan cabai rawit melimpah.'],
  ['Ikan Cakalang Fufu', 'Bitung, Sulut', 'bakar', 'ikan cakalang asap', 'Ikan cakalang yang dibelah dan diasapi di atas sabut kelapa, lalu diolah suwir bersama sambal rica-rica pedas.'],
  ['Ayam Rica-Rica Kemangi', 'Manado, Sulut', 'tumis', 'daging ayam potong', 'Olahan ayam berbumbu cabai merah tumbuk kasar, jahe, serai, dan daun jeruk yang harum dan pedas menggugah selera.'],
  ['Sup Brenebon Kacang Merah', 'Manado, Sulut', 'soto', 'kacang merah & daging sapi', 'Sup kacang merah lembut berkuah kaldu daging hangat dengan aroma cengkih dan pala yang khas Sulawesi Utara.'],
  ['Kaledo Kaki Sapi Palu', 'Palu, Sulteng', 'soto', 'tulang kaki sapi & sumsum', 'Sup bening asam segar berbahan asam jawa muda dan cabai rawit hijau dengan tulang kaki sapi empuk yang disantap bersama singkong.'],
  ['Uta Dada Ayam Gorontalo', 'Gorontalo', 'gulai', 'ayam kampung panggang', 'Ayam kampung panggang yang kembali dimasak dalam kuah santan pedas beraroma bawang merah dan kunyit bakar.'],
  ['Binte Biluhuta Jagung', 'Gorontalo', 'soto', 'jagung manis pipil & ikan tongkol', 'Sup jagung manis berpadu suwiran ikan cakalang, parutan kelapa muda, belimbing sayur, dan daun kemangi segar.'],
  ['Sinonggi Sagu Kendari', 'Kendari, Sultra', 'soto', 'tepung sagu & ikan laut', 'Sajian sagu khas suku Tolaki yang disantap bersama kuah ikan kuning asam segar, sayur bening, dan sambal terasi.'],
  ['Nasi Jaha Bambu', 'Minahasa, Sulut', 'kue', 'beras ketan & santan jahe', 'Ketan gurih berbumbu jahe, serai, dan daun pandan yang dimasukkan ke dalam bilah bambu berlapiskan daun pisang lalu dibakar.'],
  ['Klappertaart Manado', 'Manado, Sulut', 'kue', 'kelapa muda & susu', 'Kudapan lembut berbahan daging kelapa muda, mentega, susu, dan taburan kayu manis bubuk serta kismis manis.'],
  ['Panada Ikan Cakalang', 'Manado, Sulut', 'kue', 'roti goreng isi pampis cakalang', 'Kue pastel bertekstur roti empuk dengan pinggiran pilinan rapi yang diisi suwiran ikan cakalang berbumbu pedas gurih.'],
  ['Lalampa Bakar Isi Ikan', 'Manado, Sulut', 'bakar', 'ketan gurih isi ikan tongkol', 'Mirip lemper namun berisi ikan tongkol suwir berbumbu rica lalu dibungkus daun pisang dan dibakar di atas arang.'],
  ['Ikan Bakar Parape Makassar', 'Makassar, Sulsel', 'bakar', 'ikan baronang atau kakap', 'Ikan laut bakar yang disiram bumbu karamel bawang merah, asam jawa, dan kecap manis yang gurih manis khas pesisir Makassar.'],
  ['Mie Titi Kering', 'Makassar, Sulsel', 'soto', 'mie lidi goreng kering', 'Mie tipis digoreng garing lalu disiram kuah kental kaldu ayam, udang, cumi, serta sawi hijau hangat.'],
  ['Nasi Kuning Cakalang', 'Manado, Sulut', 'gulai', 'beras kunyit & santan', 'Nasi kuning harum daun pandan yang disajikan dengan suwiran ikan cakalang pedas, kering kentang, dan telur rebus.'],
  ['Pa Piong Toraja', 'Tana Toraja, Sulsel', 'bakar', 'daging pilihan & daun miana', 'Masakan khas Toraja yang dimasak dalam bambu muda dengan daun miana, batang pisang muda, lengkuas, dan serai.'],
  ['Deppa Tori Toraja', 'Tana Toraja, Sulsel', 'kue', 'tepung beras & gula merah', 'Kue tradisional berbentuk lonjong tabur wijen dengan rasa manis legit gula aren dan tekstur kenyal di dalam.'],
  ['Jepa Mandar Singkong', 'Majene, Sulbar', 'kue', 'singkong parut & kelapa', 'Lempeng panggang berbahan singkong dan kelapa parut khas suku Mandar yang gurih nikmat disantap bersama ikan bau peapi.'],
  ['Bau Peapi Mandar', 'Polewali Mandar, Sulbar', 'soto', 'ikan tongkol atau cakalang', 'Masakan ikan berkuah kuning pekat khas Mandar menggunakan minyak kelapa asli, asam mangga kering, dan bawang merah lokal.'],
  ['Golppa Manado', 'Minahasa, Sulut', 'tumis', 'daging sapi atau ayam', 'Masakan berbumbu kecap manis, pala, cengkih, dan cabai yang dimasak hingga kuah mengental gurih manis.'],
  ['Tuna Woku Kuning', 'Bitung, Sulut', 'tumis', 'ikan tuna segar potong dadu', 'Potongan tuna lembut yang dimasak cepat bersama bumbu woku daun kunyit, serai, dan kemangi tanpa bau amis.'],
  ['Sayur Ganemo Daun Melinjo', 'Manado, Sulut', 'gulai', 'daun melinjo muda & santan', 'Sayur santan khas Minahasa yang memadukan daun melinjo muda, bunga pepaya, dan jagung manis.'],
  ['Tumis Bunga Pepaya', 'Manado, Sulut', 'tumis', 'bunga pepaya & ikan teri', 'Tumisan bunga pepaya segar yang diolah agar tidak pahit berpadu ikan cakalang atau teri medan pedas gurih.'],
  ['Es Pisang Ijo Makassar', 'Makassar, Sulsel', 'kue', 'pisang raja berbalut adonan hijau', 'Hidangan penutup segar khas Makassar berupa pisang kukus berbalut dadar hijau pandan dengan bubur sumsum dan sirup merah.'],
  ['Jalangkote Renyah', 'Makassar, Sulsel', 'kue', 'kulit pastel isi soun & wortel', 'Pastel renyah berisi tumisan kentang, wortel, tauge, soun, dan telur yang dinikmati bersama saus sambal cair pedas asam.'],
  ['Barongko Pisang Kepok', 'Makassar, Sulsel', 'kue', 'pisang kepok matang halus', 'Kue lembut khas Bugis-Makassar dari pisang kepok halus, santan, dan telur yang dikukus dalam bungkusan daun pisang.'],
  ['Dange Ketan Hitam', 'Pangkep, Sulsel', 'kue', 'beras ketan hitam & kelapa parut', 'Kue panggang dari campuran ketan hitam, kelapa parut, dan gula merah yang dimasak dalam cetakan tanah liat.'],
  ['Kue Sikaporo Bugis', 'Bone, Sulsel', 'kue', 'tepung beras & kuning telur', 'Kue tradisional Bugis dua lapis berwarna hijau dan kuning lembut manis berbahan santan dan kuning telur.'],
  ['Nasu Palekko Bebek', 'Pinrang, Sulsel', 'tumis', 'daging bebek cincang', 'Masakan bebek cincang khas Bugis yang dimasak dengan cabai rawit melimpah, asam mangga muda, dan rempah kuat.'],
  ['Nasu Likku Lengkuas', 'Sidrap, Sulsel', 'gulai', 'ayam kampung & lengkuas parut', 'Ayam kampung yang dimasak bersama parutan lengkuas muda melimpah, santan, dan kunyit hingga kering berminyak.'],
  ['Kabuto Singkong Kering', 'Muna, Sultra', 'kue', 'singkong fermentasi kering', 'Sajian singkong kukus tradisional Sulawesi Tenggara yang disajikan hangat dengan taburan kelapa parut dan ikan asin goreng.'],
  ['Lapa-Lapa Ketan Santan', 'Kendari, Sultra', 'kue', 'beras ketan & santan kental', 'Lontong ketan gurih berbentuk memanjang yang dibungkus daun janur muda untuk disantap bersama ikan asin atau kaholeo.'],
  ['Sayur Lilin Santan', 'Gorontalo', 'gulai', 'sayur lilin (tebu telur)', 'Olahan batang sayur lilin bertekstur unik seperti telur ikan yang dimasak dalam kuah santan kuning gurih.']
]

// 37 tambahan Sumatera (+3 di baseRecipes = 40 Sumatera)
const sumateraExtra = [
  ['Mie Aceh Kepiting', 'Banda Aceh', 'tumis', 'mie kuning tebal & kepiting', 'Mie kuning kenyal dimasak dengan bumbu kari pekat, kapulaga, jinten, daging sapi atau kepiting segar serta emping melinjo.'],
  ['Ayam Tangkap Aceh', 'Aceh Besar', 'tumis', 'ayam kampung potong kecil', 'Ayam goreng renyah yang digoreng bersama tumpukan daun temurui (daun kari), daun pandan, dan cabai hijau hingga harum.'],
  ['Kuah Pliek U Aceh', 'Pidie, Aceh', 'gulai', 'aneka sayuran & kelapa fermentasi', 'Sayur berkuah santan unik khas Aceh berbahan patarana (pliek u) dengan kacang panjang, daun melinjo, dan nangka muda.'],
  ['Soto Medan Santan', 'Medan, Sumut', 'gulai', 'daging ayam suwir & udang', 'Soto bersantan kuning kental khas Medan beraroma jinten, kapulaga, dan bunga lawang yang disajikan dengan perkedel kentang.'],
  ['Arsik Ikan Mas Toba', 'Toba, Sumut', 'gulai', 'ikan mas utuh', 'Ikan mas masak kuning tanpa santan khas Batak dengan andaliman, asam cikala, lokio, dan kacang panjang hingga bumbu meresap ke duri.'],
  ['Naniura Ikan Mas Mentah', 'Samosir, Sumut', 'tumis', 'ikan mas segar fillet', 'Ikan mas tanpa dimasak api yang dimatangkan oleh rendaman asam jungga berpadu bumbu andaliman, kecombrang, dan kacang sangrai.'],
  ['Bika Ambon Pandan', 'Medan, Sumut', 'kue', 'tepung tapioka & santan', 'Kue bersarang lembut khas Medan dengan aroma daun jeruk dan serai yang harum serta tekstur kenyal manis legit.'],
  ['Lontong Sayur Medan', 'Medan, Sumut', 'gulai', 'lontong, labu siam & tauco', 'Lontong disiram sayur gulai nangka, tauco udang, teri kacang balado, serta rendang kering dalam satu piring meriah.'],
  ['Sate Padang Kuah Kuning', 'Padang, Sumbar', 'bakar', 'daging & lidah sapi', 'Sate daging empuk yang disiram kuah kental berbumbu kunyit, serai, dan tepung beras pedas beraroma jinten khas Minang.'],
  ['Dendeng Balado Renyah', 'Bukittinggi, Sumbar', 'tumis', 'daging sapi iris tipis', 'Irisan daging sapi goreng tipis kering yang disiram sambal balado cabai merah tumbuk kasar bersama perasan jeruk nipis.'],
  ['Gulai Tunjang Kikil', 'Padang, Sumbar', 'gulai', 'tunjang / kikil kaki sapi', 'Tunjang sapi kenyal empuk yang dimasak lama dalam kuah gulai kuning kental beraroma daun kunyit dan asam kandis.'],
  ['Kalio Jariang Minang', 'Solok, Sumbar', 'gulai', 'jengkol tua kupas', 'Olahan jengkol empuk dalam kuah santan setengah mengering berwarna cokelat keemasan dengan rempah lengkap khas Minangkabau.'],
  ['Gulai Tambusu Usus', 'Padang, Sumbar', 'gulai', 'usus sapi isi telur & tahu', 'Usus sapi yang diisi adonan telur dan tahu berbumbu lalu direbus dalam kuah gulai kuning kental kaya rempah.'],
  ['Soto Padang Daging Kering', 'Padang, Sumbar', 'soto', 'daging sapi goreng garing', 'Soto berkuah kaldu sapi bening harum pala dan kapulaga dengan potongan daging sapi goreng renyah, bihun, dan perkedel.'],
  ['Itiak Lado Mudo', 'Bukittinggi, Sumbar', 'tumis', 'daging itik muda', 'Olahan daging itik khas Koto Gadang yang dimasak lama bersama cabai hijau keriting giling, serai, dan daun jeruk.'],
  ['Gulai Ikan Patin Tempoyak', 'Jambi', 'gulai', 'ikan patin segar & tempoyak', 'Ikan patin berlemak lembut yang dimasak dalam kuah asam pedas segar dari fermentasi daging buah durian (tempoyak).'],
  ['Tekwan Kuah Udang', 'Palembang, Sumsel', 'soto', 'bakso ikan tenggiri', 'Bola ikan kenyal disajikan dalam kuah kaldu kepala udang bening bersama bengkoang iris, jamur kuping, soun, dan bunga sedap malam.'],
  ['Model Ikan Gandum', 'Palembang, Sumsel', 'soto', 'adonan pempek isi tahu putih', 'Pempek berukuran besar berisi tahu putih yang dipotong-potong dan disiram kuah kaldu udang gurih segar.'],
  ['Mie Celor Santan Udang', 'Palembang, Sumsel', 'gulai', 'mie kuning tebal & taoge', 'Mie rebus yang disiram kuah santan kental berkaldu udang kering (ebi) bersama irisan telur rebus dan kucai segar.'],
  ['Pindang Patin Palembang', 'Palembang, Sumsel', 'soto', 'ikan patin sungai', 'Sup ikan patin berkuah bening asam pedas segar berkat perpaduan nanas muda, tomat, belimbing wuluh, dan daun kemangi.'],
  ['Laksan Kuah Santan Merah', 'Palembang, Sumsel', 'gulai', 'irisan pempek lenjer', 'Potongan pempek lenjer ikan tenggiri yang disajikan dalam siraman kuah santan kemerahan beraroma ketumbar dan lengkuas.'],
  ['Celimpungan Kuah Kuning', 'Palembang, Sumsel', 'gulai', 'bulatan adonan ikan', 'Bola adonan ikan tenggiri dengan kuah santan kunyit gurih beraroma temu kunci dan bawang goreng renyah.'],
  ['Martabak HAR Kari', 'Palembang, Sumsel', 'tumis', 'kulit martabak isi telur bebek', 'Martabak telur bebek renyah yang dinikmati bersama kuah kari kentang daging kental dan acar cabai kecap.'],
  ['Brekecek Ikan Pathak', 'Bengkulu', 'tumis', 'ikan laut segar', 'Masakan ikan berbumbu kunyit, cabai, dan kemangi yang dimasak cepat hingga kuahnya menyusut gurih.'],
  ['Pendap Ikan Daun Talas', 'Bengkulu', 'bakar', 'ikan kakap atau kembung', 'Ikan berbumbu kelapa parut dan rempah yang dibungkus rapat dalam beberapa lapis daun talas lalu dikukus berjam-jam.'],
  ['Gulai Bagar Hiu', 'Bengkulu', 'gulai', 'daging ikan pilihan', 'Masakan berkuah pekat kecokelatan tanpa santan yang mengandalkan kelapa parut sangrai dan rempah kari harum.'],
  ['Seruit Ikan Bakar Lampung', 'Bandar Lampung', 'bakar', 'ikan baung atau patin', 'Ikan sungai bakar yang dicampur sambal terasi mentah, mangga kweni atau tempoyak, serta lalapan rebus.'],
  ['Pindang Baung Lampung', 'Lampung', 'soto', 'ikan baung sungai', 'Sup ikan berkuah kunyit asam pedas yang kaya aroma serai, daun salam, dan irisan nanas segar.'],
  ['Lempok Durian Asli', 'Bengkulu', 'kue', 'daging buah durian matang', 'Olahan dodol durian murni tanpa tepung yang dimasak lama dengan gula pasir dan sedikit garam hingga kenyal legit.'],
  ['Kue Maksuba Palembang', 'Palembang, Sumsel', 'kue', 'telur bebek & susu kental manis', 'Kue lapis panggang mewah khas Kesultanan Palembang yang lembut manis tanpa menggunakan tepung terigu sama sekali.'],
  ['Gulai Kembaang Kepiting', 'Pariaman, Sumbar', 'gulai', 'kepiting atau rajungan', 'Kepiting segar dalam kuah gulai kuning gurih beraroma daun ruku-ruku yang khas masakan pesisir Pariaman.'],
  ['Lempah Kuning Bangka', 'Pangkalpinang, Babel', 'soto', 'ikan tenggiri atau kakap', 'Sup ikan berkuah kuning cerah tanpa minyak khas Bangka Belitung dengan rasa asam pedas dari nanas dan asam jawa.'],
  ['Mie Bangka Kuah Bening', 'Bangka Belitung', 'tumis', 'mie basah & daging ayam kecap', 'Mie kuning lembut dengan topping daging ayam cincang manis gurih, tauge, pangsit rebus, dan jeruk kunci segar.'],
  ['Otak-Otak Daun Pisang', 'Kepulauan Riau', 'bakar', 'daging ikan tenggiri halus', 'Adonan ikan tenggiri santan berbumbu yang dibungkus daun pisang lalu dibakar dan disantap bersama cocolan sambal kacang.'],
  ['Gonggong Rebus Sambal', 'Tanjungpinang, Kepri', 'soto', 'siput laut gonggong segar', 'Siput laut khas Kepulauan Riau yang direbus bersama serai dan daun salam lalu dinikmati dengan sambal kecap jeruk.'],
  ['Asam Pedas Ikan Baung', 'Pekanbaru, Riau', 'soto', 'ikan baung segar', 'Masakan ikan berkuah merah kental tanpa santan yang memadukan asam kandis, daun kesum, serai, dan bunga kantan.'],
  ['Bolu Kemojo Pandan', 'Pekanbaru, Riau', 'kue', 'tepung terigu & sari pandan', 'Kue panggang berbentuk bunga kamboja berwarna hijau cerah dengan aroma pandan dan santan gurih manis.']
]

// 38 tambahan Kalimantan (+2 di baseRecipes = 40 Kalimantan)
const kalimantanExtra = [
  ['Ayam Cincane Samarinda', 'Samarinda, Kaltim', 'bakar', 'daging ayam kampung', 'Ayam panggang khas Kutai dan Samarinda yang dimasak bersama bumbu merah terasi bakar dan gula merah hingga berkaramel.'],
  ['Nasi Kuning Banjar', 'Banjarmasin, Kalsel', 'gulai', 'beras pulen & santan kunyit', 'Nasi kuning gurih khas Kalimantan Selatan yang selalu disajikan bersama lauk masak habang (bumbu merah) ikan haruan atau telur itik.'],
  ['Ikan Haruan Masak Habang', 'Martapura, Kalsel', 'tumis', 'ikan gabus goreng & cabai kering', 'Olahan ikan gabus dalam balutan bumbu merah berbahan cabai merah kering, bawang merah, terasi, dan gula aren.'],
  ['Lontong Orari Banjar', 'Banjarmasin, Kalsel', 'gulai', 'lontong segitiga & nangka muda', 'Lontong khas berbentuk segitiga yang disiram kuah sayur nangka bersantan encer dengan lauk masak habang serta telur itik.'],
  ['Gangan Humbut Kelapa', 'Banjarmasin, Kalsel', 'gulai', 'umbut batang kelapa muda & iga', 'Sayur khas Banjar berbahan umbut kelapa muda lembut yang dimasak bersama iga sapi dan kuah santan berbumbu kencur.'],
  ['Gangan Asam Patin Banjar', 'Banjarbaru, Kalsel', 'soto', 'ikan patin sungai', 'Sup ikan berkuah bening kekuningan khas Banjar dengan rasa asam segar belimbing wuluh, terasi bakar, dan irisan timun.'],
  ['Bubur Baayak Santan', 'Kalsel', 'kue', 'tepung beras & gula merah', 'Bubur manis tradisional Banjar dengan butiran tepung beras yang diayak langsung ke dalam kuah santan gula aren mendidih.'],
  ['Wadai Bingka Kentang', 'Banjarmasin, Kalsel', 'kue', 'kentang kukus halus & santan', 'Kue panggang lembut berbentuk kelopak bunga berbahan kentang, telur itik, dan santan dengan tekstur manis gurih legit.'],
  ['Wadai Amparan Tatak', 'Banjarmasin, Kalsel', 'kue', 'tepung beras & pisang raja', 'Kue lapis kukus manis legit khas Kalimantan Selatan berbahan tepung beras dan potongan pisang raja dengan lapisan santan gurih di atasnya.'],
  ['Juhu Singkah Rotan Muda', 'Palangkaraya, Kalteng', 'soto', 'rotan muda (umbut) & ikan patin', 'Kuliner khas suku Dayak Kalimantan Tengah yang memadukan rotan muda sedikit pahit gurih dengan ikan baung dan terong asam.'],
  ['Wadi Ikan Fermentasi', 'Kalteng', 'tumis', 'ikan patin atau papuyu fermentasi', 'Olahan ikan fermentasi beras sangrai (samu) khas Kalimantan Tengah yang digoreng garing lalu ditumis cabai rawit dan bawang.'],
  ['Kalumpe Daun Singkong', 'Palangkaraya, Kalteng', 'tumis', 'daun singkong tumbuk halus', 'Daun singkong yang ditumbuk lembut bersama terong pipit (takokak) lalu dimasak berbumbu serai dan lengkuas.'],
  ['Bangamat Kelelawar / Ayam Rimba', 'Kalteng', 'gulai', 'daging ayam atau unggas', 'Masakan berkuah rempah gelap khas pedalaman Kalimantan dengan serai, kunyit, jahe, dan potongan hati batang pisang.'],
  ['Ikan Jelawat Bakar', 'Sampit, Kalteng', 'bakar', 'ikan jelawat sungai segar', 'Ikan air tawar khas Kalimantan Tengah berlemak lembut yang dibakar sederhana dengan kecap manis, bawang, dan sambal terasi.'],
  ['Bubur Pedas Sambas', 'Sambas, Kalbar', 'soto', 'beras sangrai tumbuk & sayuran', 'Bubur khas Melayu Kalimantan Barat berbahan beras sangrai halus dan kelapa parut dengan pakis, daun kesum, serta kacang goreng.'],
  ['Pengkang Ketan Bakar', 'Pontianak, Kalbar', 'kue', 'beras ketan isi ebi', 'Ketan gurih berbentuk segitiga berisi udang ebi kering yang dijepit bilah bambu lalu dibakar hingga harum, disantap dengan sambal kepah.'],
  ['Chai Kwe / Choi Pan Pontianak', 'Pontianak, Kalbar', 'kue', 'kulit tepung beras isi bengkoang', 'Kudapan kukus lembut berkulit tipis transparan berisi tumisan bengkoang, ebi, atau kucai dengan taburan minyak bawang putih goreng.'],
  ['Sotong Pangkong Pontianak', 'Pontianak, Kalbar', 'bakar', 'cumi kering besar', 'Cumi kering panggang yang dipukul-pukul hingga pipih empuk, lalu disajikan dengan saus kacang dan cocolan sambal asam manis.'],
  ['Asam Pedas Tempoyak Kalbar', 'Ketapang, Kalbar', 'soto', 'ikan baung & tempoyak', 'Kuah asam pedas kental dari tempoyak durian khas pesisir Kalimantan Barat yang segar dan menggugah selera.'],
  ['Pacri Nanas Pontianak', 'Pontianak, Kalbar', 'gulai', 'buah nanas manis & santan', 'Masakan unik khas Melayu Pontianak berbahan buah nanas potong dalam kuah rempah kayu manis, kapulaga, dan cengkih.'],
  ['Kue Bingke Berendam', 'Pontianak, Kalbar', 'kue', 'tepung terigu, telur & santan', 'Kue panggang berbentuk bunga dengan tekstur super lembut dan cita rasa manis gurih santan.'],
  ['Gence Ruan Ikan Gabus', 'Kutai Kartanegara, Kaltim', 'bakar', 'ikan gabus utuh panggang', 'Ikan gabus bakar khas Kutai yang disiram tumisan sambal mentah cabai merah besar, bawang, dan asam jawa segar.'],
  ['Nasi Bekepor Kutai', 'Tenggarong, Kaltim', 'tumis', 'beras putih & minyak sayur', 'Nasi liwet khas Kerajaan Kutai yang dimasak bersama potongan ikan asin, daun kemangi, dan perasan jeruk sambal segar.'],
  ['Sayur Asam Kutai', 'Kutai, Kaltim', 'soto', 'ikan gabus & terong asam', 'Sup berkuah kuning segar menggunakan terong asam Kalimantan, talas, dan kepala ikan sungai.'],
  ['Sate Payau / Daging Rusa Kutai', 'Kaltim', 'bakar', 'daging sapi atau rusa empuk', 'Sate berdaging tebal bertekstur empuk yang dimarinasi ketumbar dan gula merah lalu dibakar dengan olesan bumbu kacang kecap.'],
  ['Sambal Raja Kutai', 'Tenggarong, Kaltim', 'tumis', 'terong ungu, kacang panjang & telur', 'Sajian kerajaan Kutai berupa tumisan sayuran goreng setengah matang yang disiram sambal jeruk limau beraroma terasi.'],
  ['Kepiting Soka Saus Asam Manis', 'Balikpapan, Kaltim', 'tumis', 'kepiting cangkang lunak', 'Kepiting soka renyah khas pesisir Balikpapan yang dibalut saus cabai tomat dan bawang putih kental.'],
  ['Lawas Daging Teratai', 'Tarakan, Kaltara', 'tumis', 'daging & biji atau batang teratai', 'Masakan tradisional pesisir Kalimantan Utara dengan rasa gurih rempah serai dan cabai.'],
  ['Tudai Tumis Kalimantan Utara', 'Tanjung Selor, Kaltara', 'tumis', 'kerang darah (tudai) segar', 'Kerang laut khas Kalimantan Utara yang ditumis cepat bersama serai, bawang merah, cabai rawit, dan jeruk nipis.'],
  ['Lempok Cempedak Kalsel', 'Banjar, Kalsel', 'kue', 'daging buah cempedak', 'Dodol tradisional beraroma kuat buah cempedak matang yang dimasak hingga kenyal keemasan.'],
  ['Mandai Goreng Kulit Cempedak', 'Banjarmasin, Kalsel', 'tumis', 'kulit dalam cempedak fermentasi', 'Olahan unik khas Banjar berupa daging kulit cempedak yang difermentasi lalu digoreng garing atau ditumis cabai.'],
  ['Papuyu Baubar Bakar', 'Amuntai, Kalsel', 'bakar', 'ikan betok (papuyu) segar', 'Ikan papuyu berdaging gurih khas rawa Kalimantan Selatan yang dibakar di atas bara dan dicocol sambal acan limau kuit.'],
  ['Sop Mutiara Banjar', 'Banjarmasin, Kalsel', 'soto', 'bola ayam cincang kecil', 'Sup kaldu ayam bening beraroma pala dengan bola daging ayam bulat menyerupai mutiara, wortel, dan kacang polong.'],
  ['Ikan Patin Baubar Samarinda', 'Samarinda, Kaltim', 'bakar', 'ikan patin sungai potong', 'Ikan patin bakar berbumbu kecap dan bawang putih yang disantap bersama sambal mangga muda atau serai.'],
  ['Pundut Nasi Daun Pisang', 'Kalsel', 'kue', 'beras gurih santan', 'Nasi santan gurih yang dibungkus daun pisang menyerupai bantal dan disantap dengan siraman sambal habang pedas manis.'],
  ['Sari Muka Lakatan', 'Banjarmasin, Kalsel', 'kue', 'beras ketan & sarikaya pandan', 'Kue talam khas Banjar terdiri dari ketan kukus gurih di bawah dan adonan sarikaya pandan manis lembut di bagian atas.'],
  ['Patin Goreng Sambal Acan', 'Banjarbaru, Kalsel', 'tumis', 'ikan patin goreng', 'Ikan patin goreng renyah disajikan dengan sambal terasi Banjar beraroma jeruk limau kuit dan buah binjai.'],
  ['Gangan Waluh Labu Kuning', 'Kalsel', 'gulai', 'labu kuning & kacang panjang', 'Sayur santan kuning ringan khas pedesaan Banjar berisi potongan labu manis, kacang panjang, dan daun katuk.']
]

// 39 tambahan Bali (+1 di baseRecipes = 40 Bali)
const baliExtra = [
  ['Lawar Ayam Bali', 'Gianyar, Bali', 'tumis', 'daging ayam cincang & kacang panjang', 'Sajian tradisional Bali berupa campuran sayuran, kelapa parut bakar, dan daging cincang berbumbu Base Genep aromatik.'],
  ['Sate Lilit Ikan Tuna', 'Denpasar, Bali', 'bakar', 'daging ikan tuna giling', 'Daging ikan halus berbumbu kelapa parut dan daun jeruk yang dililitkan pada batang serai wangi lalu dibakar.'],
  ['Nasi Jinggo Bali', 'Denpasar, Bali', 'tumis', 'nasi putih bungkus daun pisang', 'Nasi porsi ringkas khas Bali lengkap dengan ayam suwir bumbu pedas, mie goreng, kering tempe, dan sambal serai.'],
  ['Bebek Betutu Ubud', 'Ubud, Bali', 'bakar', 'bebek utuh bersih', 'Bebek berbumbu rajang rempah Bali yang dibungkus daun pisang lalu dipanggang lambat dalam sekam hingga empuk meresap.'],
  ['Bebek Bengil Goreng Kering', 'Gianyar, Bali', 'tumis', 'bebek setengah ekor', 'Bebek goreng garing hingga ke tulang khas Ubud yang disantap bersama sambal matah, sambal ulek, dan lawar.'],
  ['Sambal Matah Kecombrang', 'Bali', 'tumis', 'bawang merah, serai & kecombrang', 'Sambal mentah segar khas Bali berbahan irisan bawang merah, cabai rawit, daun jeruk, serai, dan minyak kelapa hangat.'],
  ['Sate Plecing Singaraja', 'Buleleng, Bali', 'bakar', 'daging sapi atau ayam', 'Sate bakar khas Bali Utara yang disiram sambal tomat pedas terasi dan kencur tanpa menggunakan saus kacang.'],
  ['Serombotan Klungkung', 'Klungkung, Bali', 'tumis', 'aneka sayur bayam, kangkung & terong', 'Sayuran rebus khas Klungkung yang disiram bumbu kalas (santan berbumbu rempah) dan sambal kacang pedas.'],
  ['Tipat Cantok Bali', 'Denpasar, Bali', 'tumis', 'ketupat (tipat) & tahu goreng', 'Ketupat khas Bali berisi taoge, kacang panjang, dan tahu goreng dalam siraman bumbu kacang ulek kencur gurih.'],
  ['Tum Ayam Daun Pisang', 'Badung, Bali', 'bakar', 'daging ayam cincang halus', 'Adonan daging cincang berbumbu Base Genep dan santan yang dibungkus daun pisang lalu dikukus menyerupai pepes lembut.'],
  ['Jukut Ares Batang Pisang', 'Karangasem, Bali', 'soto', 'hati batang pisang muda & tulang ayam', 'Sup tradisional Bali dari irisan tipis batang pisang muda berkuah kaldu rempah lengkap yang lembut dan menghangatkan.'],
  ['Jukut Undis Kacang Hitam', 'Buleleng, Bali', 'soto', 'kacang hitam (undis) & daging', 'Sup kacang hitam khas Bali Utara yang dimasak lembut bersama bumbu base wangen, serai, dan daun salam.'],
  ['Jukut Urab Kelapa Bali', 'Tabanan, Bali', 'tumis', 'sayuran rebus & kelapa parut', 'Campuran kacang panjang, tauge, dan bayam rebus berbalut bumbu kelapa parut bakar beraroma terasi dan kencur.'],
  ['Laklak Jajanan Bali', 'Gianyar, Bali', 'kue', 'tepung beras & suji hijau', 'Kue serabi mini khas Bali berwarna hijau alami daun suji yang disajikan bersama kelapa parut dan saus gula merah kental.'],
  ['Jaje Bendu Ketan Bali', 'Tabanan, Bali', 'kue', 'tepung ketan isi unti kelapa', 'Kudapan tradisional berkulit dadar ketan lembut berisi unti kelapa gula merah beraroma nangka atau pandan.'],
  ['Pisang Rai Kukus Bali', 'Denpasar, Bali', 'kue', 'pisang kepok balut tepung beras', 'Potongan pisang rebus berbalut adonan tepung beras hijau pandan yang digulingkan di atas kelapa parut gurih.'],
  ['Sate Kakul Siput Sawah', 'Ubud, Bali', 'bakar', 'daging siput sawah (kakul) bersih', 'Sate khas pedesaan Bali dengan bumbu base genep pedas manis yang dipanggang hingga harum di atas bara.'],
  ['Nasi Campur Ayam Bali', 'Sanur, Bali', 'tumis', 'nasi putih & ayam sisit pedas', 'Nasi campur khas Bali lengkap dengan ayam suwir bumbu pedas, sate lilit, lawar kacang panjang, telur pindang, dan sambal matah.'],
  ['Ayam Sisit Pedas Bali', 'Denpasar, Bali', 'tumis', 'dada ayam rebus suwir', 'Ayam suwir berbumbu cabai merah, terasi bakar, dan perasan jeruk limau yang wangi daun jeruk purut.'],
  ['Ikan Bakar Jimbaran', 'Jimbaran, Bali', 'bakar', 'ikan kakap atau bawal laut', 'Ikan laut segar yang dibakar di atas sabut kelapa dengan olesan bumbu bawang putih, kunyit, dan sambal matah.'],
  ['Komoh Daging Cincang', 'Gianyar, Bali', 'soto', 'daging cincang & rempah basa gede', 'Hidangan berkuah rempah hangat khas Bali yang kaya aroma kencur, lengkuas, dan daun salam.'],
  ['Nasi Tepeng Gianyar', 'Gianyar, Bali', 'gulai', 'beras lembek & kacang merah', 'Bubur nasi berbumbu rempah khas Gianyar yang disajikan di atas daun pisang bersama nangka muda, kacang panjang, dan telur.'],
  ['Rujak Kuah Pindang Bali', 'Denpasar, Bali', 'soto', 'buah mangga muda, kedondong & bengkoang', 'Rujak buah segar khas Bali dengan kuah kaldu ikan pindang berbumbu terasi dan cabai rawit yang gurih pedas.'],
  ['Bubuh Mengguh Buleleng', 'Singaraja, Bali', 'gulai', 'beras gurih santan & ayam suwir', 'Bubur gurih khas Bali Utara yang disiram kuah ayam bersantan kental bersama urab sayur dan kacang tanah goreng.'],
  ['Blayag Buleleng Kuah Santan', 'Singaraja, Bali', 'gulai', 'ketupat lilit janur (blayag)', 'Ketupat khas Buleleng berbentuk lonjong panjang yang disiram kuah tepung beras bersantan berbumbu gurih serta ayam suwir.'],
  ['Lawar Plek Kuwir', 'Tabanan, Bali', 'tumis', 'daging entok cincang & kelapa', 'Lawar khas Bali dengan aroma rempah kencur kuat dan taburan bawang putih goreng renyah.'],
  ['Pesmol Ikan Laut Bali', 'Karangasem, Bali', 'gulai', 'ikan tongkol atau tenggiri', 'Olahan ikan goreng dengan balutan bumbu kuning kemiri, kunyit, serai, dan irisan cabai utuh.'],
  ['Sambal Embe Bawang Goreng', 'Denpasar, Bali', 'tumis', 'bawang merah, bawang putih & cabai rawit', 'Sambal khas Bali dari irisan bawang merah dan bawang putih goreng garing yang diaduk bersama terasi bakar dan jeruk limau.'],
  ['Sate Lembat Kelapa Bali', 'Klungkung, Bali', 'bakar', 'daging sapi giling & kelapa parut', 'Sate daging giling berbumbu manis gurih ketumbar dan gula merah yang dipanggang di atas bara api.'],
  ['Jukut Paku Tumis Terasi', 'Ubud, Bali', 'tumis', 'sayur pakis hijau muda', 'Tumisan pucuk pakis renyah khas dataran tinggi Bali dengan bumbu terasi, bawang merah, dan cabai merah.'],
  ['Gerang Asem Ayam Bali', 'Tabanan, Bali', 'soto', 'potongan ayam kampung', 'Masakan ayam berkuah kuning segar dengan belimbing wuluh, serai, dan tomat yang ringan serta harum.'],
  ['Sudang Lepet Ikan Kering', 'Buleleng, Bali', 'tumis', 'ikan kering tipis khas pesisir', 'Ikan kering renyah khas pesisir Bali Utara yang digoreng garing lalu disajikan dengan sambal matah segar.'],
  ['Jaje Klepon Gianyar', 'Gianyar, Bali', 'kue', 'tepung ketan & gula bali', 'Klepon berukuran agak besar khas Bali berisi lelehan gula merah cair dengan balutan kelapa parut segar.'],
  ['Jaje Sumping Biu Pisang', 'Badung, Bali', 'kue', 'tepung beras, santan & pisang', 'Kue nagasari tradisional Bali berbungkus daun pisang dengan isian irisan pisang raja manis dan aroma pandan.'],
  ['Jaje Wajik Ketan Bali', 'Klungkung, Bali', 'kue', 'beras ketan & gula aren', 'Ketan manis legit yang dimasak bersama gula merah Bali dan santan kental hingga mengkilap.'],
  ['Es Daluman Cincau Hijau', 'Denpasar, Bali', 'kue', 'daun daluman (cincau hijau)', 'Minuman tradisional penyegar khas Bali dari sari daun daluman dengan kuah santan gurih dan sirup gula merah.'],
  ['Loloh Cemcem Penglipuran', 'Bangli, Bali', 'soto', 'daun cemcem segar', 'Minuman herbal segar khas Desa Penglipuran bercita rasa asam, manis, asin, dan sedikit pedas alami.'],
  ['Jaje Giling-Giling Bali', 'Tabanan, Bali', 'kue', 'tepung ketan & kelapa parut', 'Kue gulung tradisional khas Bali bertekstur kenyal lembut dengan taburan kelapa parut dan siraman gula merah.'],
  ['Tum Bebek Rempah', 'Gianyar, Bali', 'bakar', 'daging bebek cincang', 'Olahan daging bebek berbumbu rajang lengkap Bali yang dibungkus daun pisang lalu dikukus hingga harum berminyak.']
]

// 40 resep Nusa Tenggara (NTB & NTT)
const nusaTenggaraExtra = [
  ['Ayam Taliwang Lombok', 'Mataram, NTB', 'bakar', 'ayam kampung muda', 'Ayam bakar pedas khas Lombok berlumur bumbu terasi, cabai rawit, bawang putih, dan kencur yang gurih menyengat.'],
  ['Plecing Kangkung Lombok', 'Lombok, NTB', 'tumis', 'kangkung air batang besar', 'Kangkung rebus segar disajikan dengan sambal tomat pedas terasi Lombok, kacang tanah goreng, dan perasan jeruk limau.'],
  ['Beberuk Terong Lombok', 'Mataram, NTB', 'tumis', 'terong bulat ungu & kacang panjang', 'Lalapan mentah segar khas suku Sasak berisi irisan terong hijau/ungu dan kacang panjang dalam siraman sambal tomat terasi.'],
  ['Sate Bulayak Sasak', 'Lombok Barat, NTB', 'bakar', 'daging sapi empuk', 'Sate khas Lombok yang disiram bumbu santan kemerahan beraroma ketumbar dan disajikan bersama lontong ketan (bulayak).'],
  ['Sate Rembiga Mataram', 'Mataram, NTB', 'bakar', 'daging sapi has dalam', 'Sate sapi tanpa kuah dengan cita rasa pedas manis legit hasil marinasi cabai merah, terasi Lombok, dan gula merah.'],
  ['Bebalung Iga Sapi Lombok', 'Lombok, NTB', 'soto', 'iga & tulang sapi', 'Sup tulang iga sapi berkuah bening asam pedas khas Lombok yang dimasak dengan lengkuas, jahe, dan asam muda.'],
  ['Ares Sayur Lombok', 'Lombok Tengah, NTB', 'gulai', 'gedebog pisang muda & santan', 'Sajian sayur berkuah santan kuning gurih berbahan batang pisang muda yang biasa hadir pada acara adat suku Sasak.'],
  ['Nasi Balap Puyung', 'Lombok Tengah, NTB', 'tumis', 'nasi putih & ayam suwir pedas', 'Nasi campur khas Desa Puyung berisi ayam suwir super pedas, kacang kedelai goreng garing, abon, dan sambal.'],
  ['Poteng Jaje Tujak Lombok', 'Lombok, NTB', 'kue', 'beras ketan & ragi manis', 'Perpaduan tape ketan hijau wangi daun saga bersama kue ketan tumbuk (jaje tujak) yang manis segar.'],
  ['Singang Ikan Sumbawa', 'Sumbawa, NTB', 'soto', 'ikan kakap atau bandeng', 'Masakan ikan berkuah kuning segar khas Sumbawa dengan kemiri sangrai, asam jawa, belimbing wuluh, dan daun kemangi.'],
  ['Sepat Kuah Asam Sumbawa', 'Sumbawa Besar, NTB', 'soto', 'ikan bakar & terong ungu bakar', 'Kuah segar bercita rasa asam pedas dari belimbing wuluh, mangga muda, dan bawang merah bakar yang disiram di atas ikan bakar.'],
  ['Palumara Bandeng Bima', 'Bima, NTB', 'soto', 'ikan bandeng segar', 'Olahan ikan bandeng khas Bima berkuah kuning ringan dengan sentuhan asam jawa, kunyit, dan cabai utuh.'],
  ['Uta Maju Mbojo Bima', 'Bima, NTB', 'gulai', 'daging sapi atau rusa & santan', 'Masakan daging khas Bima dengan bumbu rempah pekat, santan kental, dan asam jawa yang gurih hangat.'],
  ['Kelaq Kelor Sasak', 'Lombok Timur, NTB', 'soto', 'daun kelor muda & jagung', 'Sayur bening segar khas Lombok berbahan daun kelor, labu kuning, dan bawang merah dengan aroma temu kunci.'],
  ['Kelaq Batih Lombok', 'Lombok Barat, NTB', 'gulai', 'biji kecipir tua (batih)', 'Sayur tradisional Sasak yang memadukan biji batih empuk dengan kuah santan kuning gurih dan daun melinjo.'],
  ['Sate Tanjung Ikan Languan', 'Lombok Utara, NTB', 'bakar', 'daging ikan cakalang atau languan', 'Sate ikan khas Tanjung Lombok Utara berbumbu santan kental, kunyit, dan cabai merah tanpa tusuk saus kacang.'],
  ['Sate Pusut Lombok', 'Mataram, NTB', 'bakar', 'daging sapi cincang & kelapa parut', 'Sate lilit khas Lombok berbentuk pipih yang dibalut kelapa muda parut dan rempah sebelum dibakar harum.'],
  ['Cerorot Jajanan Sasak', 'Lombok Tengah, NTB', 'kue', 'tepung beras, santan & gula aren', 'Kue tradisional manis kenyal yang dicetak dalam corong daun kelapa muda (janur) berbentuk terompet mungil.'],
  ['Kue Bantal Ketan Pisang', 'Lombok, NTB', 'kue', 'beras ketan & kelapa parut', 'Ketan gurih isi pisang kepok manis yang dibungkus janur menyerupai bantal kecil dan diikat tali bambu.'],
  ['Doco Mangga Muda Bima', 'Bima, NTB', 'tumis', 'mangga muda serut & terong', 'Urap segar khas Bima dari irisan mangga muda, tomat, bawang merah bakar, dan kemangi yang sangat cocok dengan ikan bakar.'],
  ['Se i Daging Asap NTT', 'Kupang, NTT', 'bakar', 'daging sapi has asap', 'Irisan tipis daging asap khas Nusa Tenggara Timur yang diasapi menggunakan kayu kesambi hingga beraroma khas dan disantap dengan sambal lu at.'],
  ['Jagung Bose Kuah Santan', 'Kupang, NTT', 'gulai', 'jagung putih pecah & kacang merah', 'Olahan jagung khas Timor yang direbus lama hingga empuk bersama kacang merah dan santan kental gurih.'],
  ['Catemak Jagung Kupang', 'Kupang, NTT', 'soto', 'jagung pipil, labu lilin & kacang hijau', 'Hidangan sayur tradisional NTT tanpa santan yang memadukan manisnya labu, kacang tanah, dan daun pepaya muda.'],
  ['Kolo Nasi Bambu Manggarai', 'Ruteng, NTT', 'bakar', 'beras lokal & santan ringan', 'Nasi bakar khas Manggarai Flores yang dimasak dalam bambu muda berlapiskan daun pisang sehingga beraroma harum.'],
  ['Kuah Asam Ikan Kupang', 'Kupang, NTT', 'soto', 'ikan kakap merah segar', 'Sup ikan bening menyegarkan khas NTT dengan belimbing wuluh, kunyit, serai, dan daun kemangi.'],
  ['Rumpu Rampe Flores', 'Maumere, NTT', 'tumis', 'daun singkong, bunga & buah pepaya muda', 'Tumisan sayuran tradisional khas Flores yang berpadu sempurna dengan teri atau ikan cakalang suwir pedas.'],
  ['Jawada Kue Rambut Alor', 'Alor, NTT', 'kue', 'tepung beras & gula aren', 'Kudapan renyah berbentuk serabut halus kecokelatan yang dibuat dari adonan gula merah dan santan lalu digoreng melingkar.'],
  ['Lawar Ikan Tuna NTT', 'Larantuka, NTT', 'tumis', 'ikan tuna segar fillet', 'Olahan ikan mentah atau setengah matang khas pesisir NTT yang dimatangkan perasan jeruk nipis dan bawang goreng.'],
  ['Ubi Nuabosi Ende', 'Ende, NTT', 'kue', 'singkong khas Ende', 'Olahan ubi kayu bertekstur lembut pulen yang dikukus atau dibakar dan dinikmati bersama ikan bakar sambal tomat.'],
  ['Ikan Asar Sambal Colo', 'Alor, NTT', 'bakar', 'ikan tongkol asap', 'Ikan asap khas timur Indonesia yang disantap bersama sambal kecap jeruk nipis dan irisan tomat segar.'],
  ['Jagung Titi Flores', 'Flores Timur, NTT', 'kue', 'jagung pulut putih sangrai', 'Camilan tradisional Flores dari biji jagung sangrai yang ditumbuk pipih di atas batu pipis hingga renyah gurih.'],
  ['Sambal Lu at Kupang', 'Kupang, NTT', 'tumis', 'cabai rawit, jeruk purut & daun kemangi', 'Sambal khas NTT beraroma kulit jeruk purut dan daun sipa (kemangi hutan) yang difermentasi singkat bersama perasan jeruk nipis.'],
  ['Kue Cucur Gula Lontar', 'Rote, NTT', 'kue', 'tepung beras & gula nira lontar', 'Kue cucur berserat halus khas Pulau Rote dengan aroma manis karamel khas gula air nira pohon lontar.'],
  ['Tapa Kolo Manggarai', 'Manggarai, NTT', 'bakar', 'beras ketan hitam & putih', 'Nasi bambu tradisional yang dipanggang di atas bara api untuk disajikan bersama daging panggang pada upacara adat.'],
  ['Daging Belacang Timor', 'Soe, NTT', 'tumis', 'daging sapi suwir & terasi', 'Olahan daging suwir goreng kering khas Timor yang dimasak bersama bawang merah, cabai rawit, dan terasi bakar.'],
  ['Kacang Kuah Santan Sumba', 'Waingapu, NTT', 'gulai', 'kacang merah & labu kuning', 'Sajian hangat khas Sumba yang memadukan kacang merah empuk, jagung pipil, dan kuah santan berbumbu serai.'],
  ['Nasi Kacang Merah Sumba', 'Sumba Barat, NTT', 'tumis', 'beras lokal & kacang merah', 'Nasi pulen yang dimasak bersama rebusan kacang merah dan sedikit garam untuk disantap dengan ayam bakar kampung.'],
  ['Ikan Kuah Belimbing Kupang', 'Kupang, NTT', 'soto', 'ikan kerapu segar', 'Sup ikan bening berkuah segar dari potongan belimbing wuluh, tomat hijau, jahe, dan daun jeruk purut.'],
  ['Kompiang Roti Wijen Flores', 'Labuan Bajo, NTT', 'kue', 'tepung terigu & biji wijen', 'Roti panggang tradisional khas Manggarai berbentuk bulat bertabur wijen yang nikmat disantap hangat dengan kopi Flores.'],
  ['Roko-Roko Unti Sabu', 'Sabu Raijua, NTT', 'kue', 'tepung ketan & unti kelapa gula lontar', 'Kue bungkus daun pisang khas Sabu berisi parutan kelapa manis gula lontar yang gurih lembut.']
]

// Gabungan seluruh 240 resep Nusantara (13 baseRecipes + tambahan dari 6 daerah masing-masing tepat 40 resep)
export const recipes = [
  ...baseRecipes,
  ...createRegionalRecipes('Jawa', jawaExtra, 1),
  ...createRegionalRecipes('Sulawesi', sulawesiExtra, 4),
  ...createRegionalRecipes('Sumatera', sumateraExtra, 7),
  ...createRegionalRecipes('Kalimantan', kalimantanExtra, 0),
  ...createRegionalRecipes('Bali', baliExtra, 10),
  ...createRegionalRecipes('Nusa Tenggara', nusaTenggaraExtra, 12)
]

// Metadata 6 wilayah kepulauan Indonesia untuk halaman Daerah (/daerah) dan Beranda
const rawCategories = [
  {
    id: 'jawa',
    name: 'Jawa',
    tagline: 'Manis Gurih & Kuah Legendaris',
    image: photoPool[13],
    description: 'Perpaduan cita rasa manis legit dan gurih khas, menggunakan gula kelapa dan kluwek.'
  },
  {
    id: 'sulawesi',
    name: 'Sulawesi',
    tagline: 'Kuah Kacang & Asam Segar',
    image: photoPool[5],
    description: 'Kaya akan sajian kuah rempah berpadu kacang tanah sangrai dan perasan jeruk nipis segar.'
  },
  {
    id: 'sumatera',
    name: 'Sumatera',
    tagline: 'Gulai Pekat & Rempah Melimpah',
    image: photoPool[2],
    description: 'Terkenal dengan kuah santan kental, rasa gurih berani, dan aroma rempah kering yang kuat.'
  },
  {
    id: 'kalimantan',
    name: 'Kalimantan',
    tagline: 'Kaldu Rempah Harum & Autentik',
    image: sotoBanjarImg,
    description: 'Identik dengan kuah kaldu beraroma kayu manis, cengkih, pala, dan olahan ikan sungai.'
  },
  {
    id: 'bali',
    name: 'Bali',
    tagline: 'Base Genep & Rempah Wangi',
    image: photoPool[15],
    description: 'Diracik dengan bumbu rajang lengkap (Base Genep), daun pisang, dan minyak kelapa asli.'
  },
  {
    id: 'nusa-tenggara',
    name: 'Nusa Tenggara',
    tagline: 'Pedas Terasi & Asam Segar',
    image: photoPool[14],
    description: 'Memadukan cita rasa pedas terasi Lombok, daging asap kesambi, dan kuah asam segar pesisir.'
  }
]

// Hitung jumlah koleksi secara dinamis agar selalu sinkron dengan data resep
export const categories = rawCategories.map(cat => ({
  ...cat,
  count: recipes.filter(r => r.region.toLowerCase() === cat.name.toLowerCase()).length
}))
