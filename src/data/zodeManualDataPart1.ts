import { ManualChapter } from './zodeManualTypes';

export const ZODE_MANUAL_CHAPTERS_PART1: ManualChapter[] = [
  {
    id: 'bagian-awal',
    numberLabel: 'BAGIAN AWAL',
    title: 'Kata Pengantar, Pengenalan Simbol & Definisi Istilah',
    subtitle: 'Pedoman penyimpanan dokumen, standar K3 pengguna, arti seluruh simbol keselamatan, dan batasan istilah teknis (Hal. 1–7)',
    sourcePages: 'Halaman Asli 1–7 (PDF Hal. 4–10)',
    sections: [
      {
        id: 'preface',
        code: '0.1',
        title: 'Kata Pengantar (Preface)',
        sourcePages: 'Hal. 1–2',
        summary: 'Aturan penyimpanan wajib buku panduan, prosedur pembaruan jika ada modifikasi mesin, syarat dasar pembaca, dan pihak yang berwenang menggunakannya.',
        bullets: [
          'Kewajiban Penyimpanan: Buku panduan ini beserta seluruh lampirannya merupakan bagian tak terpisahkan dari mesin. Dokumen wajib disimpan di lokasi yang mudah dijangkau agar seluruh operator serta teknisi perawatan harian maupun darurat dapat membacanya kapan saja. Jika mesin dipindahtangankan/dijual, buku panduan ini wajib diserahkan kepada pemilik baru.',
          'Pembaruan Dokumen (Updates): Apabila dilakukan perubahan besar pada mesin atau alur pengoperasiannya, pabrikan akan menerbitkan halaman/bagian panduan terbaru untuk menginformasikan revisi terkait kepada pengguna.',
          'Persyaratan Dasar Pengguna: Pembaca minimal harus mampu membaca dan memahami isi panduan ini beserta penafsiran gambar teknisnya; memiliki pengetahuan dasar higiene, pencegahan kecelakaan, dan aturan teknis; memahami area kerja mesin; serta memiliki pengalaman kerja terkait mesin.',
          'Tanggung Jawab Manajemen K3 Tempat Kerja: Manajer keselamatan pabrik wajib memastikan operator memenuhi kualifikasi di atas serta memberikan pelatihan teori dan praktik agar seluruh staf mampu mengoperasikan mesin dengan benar baik dalam kondisi normal maupun darurat.',
          'Cara Membaca Manual: Informasi disusun rapi dalam bab, sub-bab, dan poin bernomor yang mudah dilacak dari Daftar Isi. Instruksi teknis penting dicetak tebal.',
          'Sasaran Pembaca (General): Dokumen ini ditujukan bagi (1) Operator Mesin, (2) Teknisi Perawatan/Maintenance, (3) Staf Manajemen Keselamatan (K3), dan (4) Teknisi Pabrikan ZODE. Kelalaian membaca atau mematuhi panduan ini dapat mengakibatkan cedera berat.'
        ]
      },
      {
        id: 'to-users',
        code: '0.2',
        title: 'Pesan Kepada Pengguna (To Users)',
        sourcePages: 'Hal. 3–4',
        summary: 'Pemeriksaan saat serah terima mesin, kewajiban pelatihan, batasan tanggung jawab pabrikan, dan peruntukan resmi mesin.',
        paragraphs: [
          'Pelanggan yang terhormat, kami mengucapkan terima kasih atas kepercayaan Anda memilih mesin lipat tisu wajah otomatis penuh produksi Liuzhou Zode Machinery Sci-Tech Co., Ltd.',
          'Segera setelah mesin tiba, periksa merek dagang, pelat nama (nameplate), model unit, dan tanggal produksi guna memastikan kesesuaian dengan kontrak pemesanan. Periksa kondisi fisik mesin terhadap kemungkinan kerusakan selama pengiriman serta kelengkapan suku cadang dan aksesori bawaan.'
        ],
        bullets: [
          'Pelatihan Wajib: Karena mesin ini merupakan peralatan produksi spesialis, seluruh personel yang bertugas wajib membaca dan menguasai buku panduan ini sebelum bekerja agar memahami konfigurasi, fungsi dasar, parameter teknis, pengoperasian, dan perawatannya.',
          'Pendampingan Teknisi ZODE: Apabila ZODE mengirimkan teknisi untuk komisioning dan pelatihan di pabrik Anda, perusahaan wajib menugaskan karyawan terkait agar mengikuti pelatihan secara serius hingga terampil mengoperasikan mesin secara mandiri.',
          'Batasan Tanggung Jawab: Ikuti petunjuk buku panduan ini dan arahan teknisi ZODE dengan saksama. ZODE tidak bertanggung jawab atas kerusakan mesin, cedera personel, atau kerugian lain akibat pengoperasian yang menyimpang (seperti kesalahan pengangkatan/instalasi, pengoperasian awal yang keliru, perbaikan ilegal, atau perawatan yang salah).',
          'Peruntukan Khusus Mesin: Mesin ini HANYA dirancang untuk melipat tisu wajah/kertas tarik (facial tissue V-fold). Dilarang keras menggunakannya untuk tujuan atau bahan lain tanpa izin tertulis ZODE.',
          'Penyimpanan & Hak Cipta: Simpan buku panduan ini di dekat mesin agar mudah diakses saat dibutuhkan. Dilarang menggandakan atau menyebarluaskan dokumen ini tanpa izin resmi ZODE. Isi dapat diperbarui sewaktu-waktu tanpa pemberitahuan sebelumnya.'
        ]
      },
      {
        id: 'use-symbols',
        code: '0.3',
        title: 'Simbol Keselamatan & Pengoperasian (Use Symbols)',
        sourcePages: 'Hal. 5',
        summary: 'Arti dari 5 simbol peringatan resmi yang digunakan di seluruh buku panduan dan bodi mesin agar setiap operator mengenali tingkat risikonya.',
        tables: [
          {
            title: 'Daftar Simbol Peringatan & Instruksi Resmi',
            headers: ['Simbol / Kategori', 'Tingkat Risiko', 'Makna Lengkap Bagi Operator & Teknisi'],
            rows: [
              ['BAHAYA! (Danger!)', 'Sangat Kritis (Fatal)', 'Jika tindakan pencegahan yang tepat tidak diambil, situasi yang akan terjadi DAPAT MENYEBABKAN KEMATIAN, cedera berat, dan kerusakan properti besar.'],
              ['PERINGATAN! (Warning!)', 'Tinggi', 'Jika langkah pengamanan diabaikan, berpotensi menimbulkan situasi yang dapat menyebabkan kematian, cedera serius, dan kerusakan properti besar.'],
              ['PERHATIAN / PENTING! (Note / Important!)', 'Sedang', 'Jika tindakan pencegahan yang tepat tidak dilakukan, dapat menyebabkan cedera ringan hingga sedang serta kerusakan komponen mesin.'],
              ['TIP / PETUNJUK (Tip)', 'Informasi Penting', 'Menyoroti informasi teknis, penyesuaian optimal, atau bagian penting pada produk yang perlu diperhatikan operator.'],
              ['WAJIB BACA MANUAL! (Mandatory Warning)', 'Kewajiban Mutlak', 'Operator dan teknisi berkualifikasi WAJIB membaca buku panduan ini dengan teliti sebelum menyentuh kemasan, memasang, atau menjalankan mesin.']
            ]
          }
        ]
      },
      {
        id: 'definitions',
        code: '0.4',
        title: 'Definisi Istilah & Ketentuan Penggunaan',
        sourcePages: 'Hal. 6–7',
        summary: 'Penjelasan resmi mengenai pembagian peran personel, area kerja aman, penggunaan yang tidak semestinya, dan pelat identitas mesin.',
        tables: [
          {
            title: 'Definisi Resmi Istilah Kerja',
            headers: ['Istilah', 'Definisi & Tanggung Jawab'],
            rows: [
              ['Operator', 'Personel yang kompeten mengoperasikan dan menyetel parameter mesin, serta bertanggung jawab penuh atas pembersihan dan perawatan ringan harian.'],
              ['Staf Perawatan (Maintenance)', 'Teknisi terlatih dan berkualifikasi yang mampu melakukan perbaikan serta perawatan luar biasa/berat dengan prosedur kerja aman dan pengetahuan teknis mendalam.'],
              ['Teknisi Pabrikan (ZODE)', 'Tenaga ahli resmi dari pabrikan yang berwenang melakukan segala penyesuaian teknis atas persetujuan pemilik mesin.'],
              ['Ruang Lingkup Mesin', 'Mesin lipat tisu wajah otomatis penuh ZODE dengan sistem transfer dalam otomatis dirancang khusus untuk memproduksi kertas tisu lipat V (facial tissue).'],
              ['Posisi Kerja Aman', 'Selama mesin beroperasi normal, operator WAJIB selalu berada pada posisi kerja yang aman dan menjaga jarak dari seluruh bagian yang bergerak/berputar.'],
              ['Penggunaan Tidak Semestinya', 'Mengoperasikan mesin di luar kecepatan, spesifikasi bahan kertas baku, atau tujuan yang tercantum dalam kontrak pembelian dianggap penyalahgunaan dan membatalkan garansi.'],
              ['Pelat Identifikasi (Nameplate)', 'Selalu cantumkan tipe mesin dan nomor seri pada pelat identitas saat menghubungi layanan purna jual ZODE. Pelat ini DILARANG KERAS dilepas dalam kondisi apa pun.']
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'bab-1',
    numberLabel: 'BAB 1',
    title: 'Standar Keselamatan Kerja (Safety Standard)',
    subtitle: 'Aturan keselamatan umum, bahaya mekanik tiap unit, 10 rambu bahaya mesin, peringatan kabel/listrik, dan 28 panduan keselamatan rinci (Hal. 8–24)',
    sourcePages: 'Halaman Asli 8–24 (PDF Hal. 11–27)',
    sections: [
      {
        id: 'bab-1-pelatihan-umum',
        code: '1.0',
        title: 'Pelatihan, APD Wajib, Perangkat Pengaman & Area Berbahaya',
        sourcePages: 'Hal. 8–14',
        summary: 'Kewajiban pelatihan K3, perlengkapan pelindung diri (APD), bahaya titik jepit rol, aturan pelindung tetap, dan titik bahaya per stasiun kerja.',
        callouts: [
          {
            level: 'mandatory',
            title: 'Kewajiban Perusahaan & Manajer Keselamatan (Hal. 8)',
            items: [
              'Melatih pekerja sesuai standar internasional dan peraturan K3 setempat mengenai bahaya operasi mesin, fungsi alat pengaman, bahaya kebisingan, dan aturan pencegahan kecelakaan.',
              'Membagikan tugas sesuai kemampuan dan kompetensi individu; menyediakan APD yang memadai; serta mengarahkan kepatuhan aturan keselamatan.',
              'Memastikan perawatan normal maupun darurat berjalan aman, pekerja memahami fungsi pakaian/alat pelindung, mengerti prosedur darurat, dan tahu letak kotak P3K.'
            ]
          },
          {
            level: 'danger',
            title: 'Waktu Berhenti Darurat & Pelindung Tetap (Hal. 9–10)',
            items: [
              'Tombol Emergency Stop TIDAK menghentikan mesin secara seketika—rol berputar membutuhkan beberapa detik untuk berhenti total (coasting). Dilarang mendekati atau menyentuh bagian bergerak sebelum mesin benar-benar berhenti.',
              'Bahaya jepitan fatal: Bagian tubuh dapat terjepit di antara dua rol berputar atau antara rol dan rangka tetap mesin.',
              'Pelindung keselamatan tetap (tanpa sakelar interlock) hanya boleh dibuka memakai kunci/alat khusus saat mesin mati total untuk perbaikan. DILARANG menghidupkan mesin saat pelindung terbuka!'
            ]
          }
        ],
        bullets: [
          'APD Wajib Sebelum Bekerja: Kenakan sarung tangan keselamatan, sepatu safety berujung baja, penutup telinga (earmuff/earplug), serta kacamata pelindung dengan pelindung samping (tanpa kacamata, mata berisiko cedera permanen).',
          'Larangan Pakaian & Perhiasan: Dilarang mengenakan pakaian longgar/kedodoran, anting, gelang, kalung, atau aksesori menggantung yang dapat tersangkut komponen berputar. Wajib mengenakan seragam kerja pas badan.',
          'Integritas Pelindung Mesin: Pelindung tetap maupun bergerak serta sakelar interlock DILARANG dilepas atau dirusak. Jika rusak, segera laporkan ke pengawas/foreman; produksi hanya boleh lanjut setelah diperbaiki.',
          'Dudukan Kertas Dasar (Base Paper Holder): Dilarang keras memasukkan tangan ke celah bukaan saat memuat gulungan jumbo roll ke poros.',
          'Pemandu & Platform Kertas: Terdapat risiko tangan/lengan atas remuk antara pemandu kertas dan platform. Jangan pernah memasukkan kedua tangan ke celah bukaan kapan pun.',
          'Unit Embossing Tepi & Penggulung: Penyetelan roda emboss dan penjajaran kertas dasar HANYA boleh dilakukan saat mesin berhenti total. Saat memasukkan ujung kertas (threading), waspadai risiko baju atau jari tertarik ke celah dua rol.',
          'Unit Pelubang / Pisau Atas & Pisau Bawah: Sangat tajam—hanya boleh disetel saat mesin berhenti penuh sambil memakai APD lengkap.',
          'Unit Pemotong / Penjatuh / Pemangkas Tepi & Penyemprot Lem: Hindari mendekati pisau pemangkas saat beroperasi; seluruh penyetelan dan pemeliharaan hanya dilakukan saat mesin mati.',
          'Kebisingan Mesin: Karena suara mesin cukup tinggi di ruang tertutup, sediakan earplug/earmuff sesuai regulasi K3 pabrik.',
          'Penyetelan Pelindung Tangan (Hand Guard): Pelindung tangan mencegah pakaian, kain lap, perkakas, atau jari tertarik ke celah dua rol. Setelah dibuka untuk perawatan, pasang kembali ke posisi semula dengan JARAK CELAH MAKSIMUM 6 mm.'
        ]
      },
      {
        id: 'bab-1-rambu',
        code: '1.0B',
        title: 'Rambu Keselamatan Resmi pada Bodi Mesin (Safety Signs)',
        sourcePages: 'Hal. 15–16',
        summary: 'Seluruh 10 simbol rambu peringatan, larangan, dan kewajiban yang tertempel pada mesin beserta artinya dalam bahasa Indonesia.',
        tables: [
          {
            title: 'Daftar Rambu Keselamatan pada Mesin ZODE',
            headers: ['No.', 'Kategori Rambu', 'Teks Asli (CN / EN)', 'Arti & Tindakan Wajib (Bahasa Indonesia)'],
            rows: [
              ['1', 'BAHAYA', '旋转辊 / Rotating roller', 'BAHAYA! Rol Berputar — Jauhkan tangan dan pakaian dari rol yang berputar.'],
              ['2', 'BAHAYA', '带锯或切刀 / Band saw or cutter', 'BAHAYA! Pisau Pita / Pisau Potong Tajam — Risiko jari terpotong fatal.'],
              ['3', 'BAHAYA', '电压 / Voltage', 'BAHAYA! Tegangan Listrik Tinggi (380V) — Risiko sengatan listrik mematikan.'],
              ['4', 'BAHAYA', '高温 / High temperature', 'BAHAYA! Suhu Tinggi — Jangan menyentuh komponen atau motor panas.'],
              ['5', 'LARANGAN', '不要移除安全设备和防护设备', 'DILARANG melepas peralatan pengaman dan penutup pelindung mesin.'],
              ['6', 'LARANGAN', '不要对运动部件进行工作', 'DILARANG menyetel, membersihkan, atau memperbaiki bagian yang sedang bergerak.'],
              ['7', 'LARANGAN', '不要穿着敞开的或宽松的衣物', 'DILARANG mengenakan pakaian terbuka, kancing lepas, atau baju longgar.'],
              ['8', 'PERINGATAN', '当靠近运动部件时，请一定要小心谨慎', 'WASPADA penuh setiap kali berada di dekat komponen mesin yang bergerak.'],
              ['9', 'WAJIB', '强制要求！请总是戴上防护手套', 'WAJIB selalu memakai sarung tangan pelindung sesuai pekerjaan.'],
              ['10', 'WAJIB', '强制要求！请总是参考阅读本说明书', 'WAJIB selalu merujuk dan membaca buku panduan ini sebelum bertindak.']
            ]
          }
        ]
      },
      {
        id: 'bab-1-1',
        code: '1.1',
        title: 'Peringatan Keselamatan Kerja (Security Warning)',
        sourcePages: 'Hal. 16–19',
        summary: 'Peringatan bertingkat (Bahaya vs Perhatian) untuk pencegahan cedera, pengkabelan listrik, pengangkutan/instalasi, uji coba operasi, dan pemakaian.',
        paragraphs: [
          'Klasifikasi Tingkat Keselamatan: (1) BAHAYA — kondisi berbahaya akibat kesalahan operasi yang berakibat kematian atau cedera berat; (2) PERHATIAN — kondisi berbahaya yang mengakibatkan cedera ringan/sedang atau kerusakan perangkat keras mesin.'
        ],
        bullets: [
          '1.1.1 Pencegahan Cedera (BAHAYA): (a) Dilarang memasukkan bagian tubuh ke dalam pagar pengaman saat mesin jalan; (b) Dilarang menyentuh sakelar dengan tangan basah; (c) Semua pekerjaan wajib dilakukan teknisi terlatih.',
          '1.1.2 Pengkabelan Listrik (BAHAYA): (a) Kabel daya utama wajib masuk ke sisi INPUT sakelar proteksi arus bocor (ELCB), dilarang menyambung di sisi output; (b) Putuskan daya utama dan ukur ketiadaan tegangan sebelum memeriksa panel; (c) Pengkabelan hanya boleh dimulai setelah instalasi mekanis selesai; (d) Dilarang menekan, menjepit, menyambung paksa, atau merusak isolasi kabel; (e) Mesin wajib digrounding (pentanahan) secara andal.',
          '1.1.3 Pengangkutan & Pemasangan (PERHATIAN): (a) Gunakan alat angkat dan derek yang sesuai kapasitas; (b) Ketahui posisi dan arah pemasangan tiap unit sebelum memindahkannya; (c) Hindari benturan keras saat transportasi; (d) JANGAN pernah mengangkat atau menggantung mesin dari bodi motor listrik karena akan merusaknya; (e) Ikuti seluruh tahapan instalasi di panduan.',
          '1.1.4 Uji Coba Operasi / Trial Run (PERHATIAN): (a) Periksa seluruh mesin sebelum uji coba dan ganti/perbaiki jika ada komponen mekanis/elektrik yang rusak atau kurang; (b) Pastikan pemasangan sudah presisi sehingga penyalaan tidak memicu kerusakan mekanis; (c) Periksa urutan 3 fasa output kabinet ke motor agar arah putaran motor benar sebelum uji coba penuh.',
          '1.1.5 Pengoperasian (PERHATIAN): (a) Jangan pernah menyentuh komponen bergerak dengan bagian tubuh apa pun; (b) Dilarang memodifikasi mesin tanpa kerja sama teknisi ZODE.',
          '1.1.6 Hal Lain yang Harus Diperhatikan (PERHATIAN): (a) Jika mesin lama menganggur, periksa menyeluruh dan uji coba sebelum dipakai lagi; (b) Pekerja yang mabuk, lelah berat, atau tidak sehat DILARANG bekerja pada mesin; (c) Gunakan suku cadang asli dari ZODE agar garansi tetap berlaku.'
        ]
      },
      {
        id: 'bab-1-2',
        code: '1.2',
        title: 'Panduan Keselamatan Lengkap (28 Butir Aturan & Perlindungan Tambahan)',
        sourcePages: 'Hal. 20–24',
        summary: 'Seluruh 28 peraturan keselamatan rinci di lantai produksi, prosedur LOTO, listrik 380V 50Hz, waktu tunggu kapasitor 10 menit, dan perlindungan gabungan.',
        steps: [
          '1) Pasang gulungan kertas dasar (jumbo roll) HANYA saat mesin berhenti agar tidak terlilit sabuk penggerak.',
          '2) Saat mesin berjalan, dilarang keras mendekati bagian mesin mana pun termasuk gulungan kertas.',
          '3) Masukkan ujung kertas (threading) pada kecepatan rendah menggunakan mode INCHING/JOG agar tangan tidak terjepit di celah rol.',
          '4) Pisau pemotong (slitting knife) hanya boleh dipakai dengan penutup pelindung terpasang penuh.',
          '5) Sebelum start, pastikan tidak ada benda asing pada pisau, roda gigi, maupun bagian transmisi.',
          '6) Personel yang tidak bertugas menyalakan mesin dilarang mendekat selama operasi maupun saat penyetelan/debugging.',
          '7) Sebelum menyalakan mesin, operator wajib memastikan tidak ada teknisi yang sedang merawat/memperbaiki mesin dan area bebas dari orang tidak berkepentingan.',
          '8) Dilarang menyentuh tombol, sakelar, atau komponen listrik dengan tangan basah.',
          '9) Gunakan kertas baku sesuai spesifikasi kontrak; dilarang memakai kertas melebihi berat atau lebar maksimum.',
          '10) Dilarang keras menyentuh bagian mesin yang sedang bergerak.',
          '11) Saat mesin berlistrik atau beroperasi, jangan membuka pintu kabinet listrik maupun pelindung mesin.',
          '12) Sebelum perawatan/perbaikan, pasang papan tanda peringatan bahaya yang jelas terlihat semua orang.',
          '13) Prosedur LOTO Wajib: Putuskan sakelar daya utama lini produksi, gembok sakelar tersebut, dan gantung papan bertuliskan: "DILARANG MENUTUP SAKELAR — ADA PEKERJAAN PERBAIKAN".',
          '14) Setelah daya diputus, wajib uji tegangan (test pen / electroscope berstandar) pada bagian yang akan diperbaiki hingga dipastikan nol volt. DILARANG bekerja dalam kondisi bertegangan!',
          '15) Sebelum troubleshooting, hentikan mesin dan putuskan sakelar utama bagian terkait jika tidak memerlukan daya uji.',
          '16) Sebelum membersihkan mesin, matikan sakelar daya utama, TUNGGU MINIMAL 10 MENIT, dan ukur dengan multimeter hingga tegangan sisa benar-benar hilang.',
          '17) Semua pintu kabinet listrik wajib dalam kondisi terkunci kecuali saat sedang diperiksa/diperbaiki teknisi berwenang.',
          '18) Jika sekring putus, temukan penyebabnya dahulu, pastikan daya mati & nol tegangan sisa, lalu ganti dengan sekring BERKAPASITAS SAMA. Dilarang memperbesar ampere sekring!',
          '19) Sistem pentanahan (grounding) mesin wajib tersambung kokoh setiap saat.',
          '20) Hubungkan sumber daya listrik dan pasokan udara terkompresi yang sesuai ke terminal utama mesin.',
          '21) Spesifikasi Listrik: Sambungkan sakelar utama ke sumber AC 3-Fasa 380V, 50 Hz. Tegangan di luar spesifikasi dapat menyebabkan mesin gagal fungsi, komponen terbakar, atau kecelakaan.',
          '22) Dilarang mengoperasikan mesin melebihi beban kapasitasnya (overload).',
          '23) Sebelum memeriksa bagian dalam Inverter (VFD), matikan daya utama, TUNGGU MINIMAL 10 MENIT hingga lampu indikator pengisian (charge LED) padam total agar terhindar dari sengatan listrik kapasitor.',
          '24) Teknisi listrik wajib rutin memeriksa kekencangan baut terminal kabel, kinerja motor, serta kenaikan suhu motor.',
          '25) Periksa fungsi seluruh sakelar pengaman secara berkala; segera perbaiki bila ada kelainan.',
          '26) Jika mesin tidak dipakai dalam jangka lama, lepas kabel daya utama secara aman dan aktifkan semua pengunci pelindung.',
          '27) Seluruh pekerja dilarang keras memakai pakaian longgar atau perhiasan menggantung.',
          '28) Selama produksi, selain operator berwenang yang menyentuh layar sentuh (HMI), dilarang siapa pun menyentuh bagian mesin maupun kertas dengan anggota tubuh atau alat apa pun.'
        ],
        bullets: [
          '1.2.3 (1) Perlindungan Gabungan Mekanik & Elektrik: Pintu pelindung dilengkapi sakelar pengaman (interlock), bagian bergerak ditutup pelindung tetap, dan area embossing dipasangi pagar pembatas. Semua fitur ini dilarang dilepas/dinonaktifkan.',
          '1.2.3 (2) Perlindungan Kebisingan: Pekerja yang berada lama di ruang produksi mesin wajib memakai pelindung pendengaran (earplug/earmuff).'
        ]
      }
    ]
  },
  {
    id: 'bab-2',
    numberLabel: 'BAB 2',
    title: 'Lingkungan Pabrik, Penyimpanan, Pengangkatan & Pemasangan',
    subtitle: 'Syarat ruang produksi, pencegahan kebakaran debu kertas, dimensi pembongkaran 14.512 mm, diagram rigging Φ30, dan 6 langkah instalasi (Hal. 25–37)',
    sourcePages: 'Halaman Asli 25–37 (PDF Hal. 28–40)',
    sections: [
      {
        id: 'bab-2-lingkungan-simpan',
        code: '2.1–2.2',
        title: 'Pencegahan Kebakaran, Lingkungan Pabrik & Penyimpanan',
        sourcePages: 'Hal. 25–26',
        summary: 'Bahaya mudah terbakar dari debu kertas & tinta, syarat tekanan angin 0.6–0.8 MPa, standar lantai, serta tata cara penyimpanan sebelum pemasangan.',
        callouts: [
          {
            level: 'danger',
            title: 'Bahaya Kebakaran Debu Kertas & Tinta (Hal. 25–26)',
            items: [
              'Kertas dasar, debu serat kertas yang mengendap di mesin, dan jenis tinta tertentu bersifat MUDAH TERBAKAR.',
              'DILARANG MEROKOK atau membawa api terbuka serta benda panas ke dekat mesin.',
              'Bersihkan potongan kertas dan debu kertas dari mesin SETIAP HARI.'
            ]
          }
        ],
        bullets: [
          '2.1 Lingkungan Pabrik: Lokasi wajib memiliki pasokan udara terkompresi (kompresor) dengan tekanan dapat diatur pada 0.6–0.8 MPa.',
          'Kekuatan & Kerataan Lantai: Lantai pemasangan harus rata dan keras memadai (disarankan lantai beton cor kokoh atau lantai keramik industri).',
          'Sirkulasi & Kebersihan Kabinet: Ruang pabrik didesain berventilasi baik untuk meredam panas & bising. Posisi kabinet listrik dan kabinet pneumatik harus sebebas mungkin dari debu dan air.',
          '2.2 Penyimpanan Mesin: Jika mesin lama tidak digunakan atau sebelum dirakit, simpan di ruang kering, berventilasi, bebas sinar matahari langsung, hujan, dan zat korosif, serta tutup rapat dengan lembaran plastik atau terpal tahan air.'
        ]
      },
      {
        id: 'bab-2-pengangkatan',
        code: '2.3.1',
        title: 'Pengangkatan Aman & Diagram Rigging Mesin (Gbr. 2-1 s/d 2-3)',
        sourcePages: 'Hal. 26–35',
        summary: 'Prosedur penerimaan barang rusak pengiriman, pembagian 5 modul utama sepanjang 14.512 mm, pemasangan shackle Φ30 pada rak kertas & mesin utama.',
        bullets: [
          'Pemeriksaan Penerimaan: Saat mesin tiba, periksa apakah ada komponen atau struktur yang rusak selama pengiriman. Jika rusak, buat laporan klaim asuransi dan kirimkan salinannya ke pihak ZODE.',
          'Pemasangan Oleh Teknisi ZODE: Instalasi di pabrik dilakukan bersama staf/assembler resmi ZODE, dilanjutkan penyalaan awal oleh teknisi purna jual.',
          'Aturan Rigging & Crane: Gunakan sling, rantai, dan crane berkapasitas memadai; selimuti tepi tajam mesin; pastikan kait crane memiliki pengunci pengaman (safety latch); periksa keseimbangan beban agar tidak miring atau menghantam motor, solenoid valve, konektor, dan pipa.',
          'Zona Terlarang Saat Mengangkat: Dilarang keras ada orang berdiri, berjalan, atau melintas di bawah maupun di sekitar beban yang sedang diangkat.',
          'Pemberi Aba-Aba Crane (Rigger): Harus memastikan titik tujuan aman & bersih, berdiri di posisi yang terlihat jelas oleh operator crane, dan segera menghentikan angkatan bila muncul potensi bahaya.',
          'Lokasi Terlarang Penempatan Mesin: Jangan menaruh komponen mesin di depan pintu keluar darurat, lorong lalu lintas kerja, atau tepat di atas jalur kabel daya utama.'
        ],
        diagrams: [
          {
            id: 'fig-2-1',
            figureNumber: 'Gambar 2-1',
            title: 'Diagram Pembongkaran Parsial & Dimensi Keseluruhan Mesin (mm)',
            imageUrl: '/assets/zode-manual/fig_02_disassembly.png',
            caption: 'Urutan susunan unit dari kiri ke kanan dengan panjang total terpasang 14.512 mm (skala milimeter).',
            annotations: [
              { label: 'Rak Belakang Derek Listrik', meaning: 'Panjang 3.820 mm, lebar 2.587 mm, bentang atas 4.300 mm, tinggi total 3.074 mm (jarak antar unit 800 mm).' },
              { label: 'Unit Embossing', meaning: 'Panjang 950 mm, lebar 2.200 mm, tinggi 2.050 mm (jarak 550 mm ke modul berikutnya).' },
              { label: 'Lem & Laminasi Belakang', meaning: 'Panjang 1.960 mm, lebar 2.285 mm, tinggi 2.160 mm (jarak antar unit 500 mm).' },
              { label: 'Lem & Laminasi Depan', meaning: 'Panjang 1.960 mm, tinggi 2.000–2.070 mm (jarak 500 mm ke mesin utama).' },
              { label: 'Mesin Utama Lipat V Otomatis', meaning: 'Panjang 3.249 mm, lebar 3.080 mm — unit inti pemotongan, pelipatan, penumpukan & keluaran.' }
            ]
          },
          {
            id: 'fig-2-2',
            figureNumber: 'Gambar 2-2',
            title: 'Diagram Pengangkatan (Hoisting) Rak Kertas Dasar',
            imageUrl: '/assets/zode-manual/fig_03_rack_hoist.png',
            caption: 'Pasang shackle pengikat Φ30 tepat pada titik kait rangka rak kertas dasar dan angkat sejajar menggunakan sling tali baja.'
          },
          {
            id: 'fig-2-3',
            figureNumber: 'Gambar 2-3',
            title: 'Diagram Pengangkatan (Hoisting) Unit Mesin Utama',
            imageUrl: '/assets/zode-manual/fig_04_main_hoist.png',
            caption: 'Pasang shackle pengikat Φ30 pada dua sisi titik angkat atas bodi mesin utama agar beban seimbang vertikal saat diangkat crane.'
          }
        ]
      },
      {
        id: 'bab-2-instalasi',
        code: '2.3.2–2.3.3',
        title: 'Persiapan Pabrik, Pemilihan Lokasi & 6 Langkah Pemasangan Mesin',
        sourcePages: 'Hal. 33–37',
        summary: 'Kebutuhan yang harus disiapkan pembeli, syarat lokasi, tata cara sambungan listrik/udara, dan 6 langkah perakitan mesin di lantai pabrik.',
        bullets: [
          'Persiapan Pelanggan: (1) Area lantai, pondasi sesuai beban statis-dinamis mesin, dan jalur pipa; (2) Pasokan listrik lengkap dengan kabel grounding; (3) Perkakas & bahan instalasi; (4) Penerangan memadai tanpa silau; (5) Sistem pendukung seperti penghisap debu/vakum; (6) Jalur evakuasi darurat & ventilasi bersih.',
          '2.3.2 Pemilihan Lokasi: Pilih area dengan sirkulasi pembuangan panas baik (mengurangi panas berlebih motor), ruang cukup luas untuk meredam bising, lantai beton/keramik rata dan keras, serta posisi kabinet listrik & pneumatik bebas air dan debu.'
        ],
        steps: [
          'Langkah (1): Angkat dan tempatkan setiap bagian mesin secara berurutan ke titik posisi yang telah ditentukan di lantai.',
          'Langkah (2): Setel baut perata (leveling screw) hingga seluruh bodi mesin rata sempurna menggunakan waterpass, lalu kencangkan baut angkur (anchor bolt) ke lantai.',
          'Langkah (3): Pasang kembali V-belt transmisi dan flat belt transmisi yang dilepas saat pengiriman pabrik, serta hubungkan ulang seluruh selang udara pneumatik yang terputus.',
          'Langkah (4): Pasang seluruh pintu pengaman, penutup pelindung (guard cover), dan pagar pengaman yang sempat dilepas untuk pengemasan.',
          'Langkah (5): Pasang kembali jalur kabel (cable trough), susun kabel di dalamnya dengan rapi, pasang tutupnya, lalu sambungkan ulang kabel listrik yang dilepas. Periksa ulang seluruh sambungan kabel untuk memastikan bebas kesalahan.',
          'Langkah (6): Hubungkan sumber udara terkompresi (0.6–0.8 MPa) ke katup utama kontrol pneumatik mesin (Unit FRL / Pneumatic Triplet).'
        ]
      }
    ]
  },
  {
    id: 'bab-3',
    numberLabel: 'BAB 3',
    title: 'Pengoperasian Mesin & Penyetelan Mekanik (Bagian 1–9)',
    subtitle: 'Alur kerja 100–130 m/mnt, 10 cek pra-start, struktur rak belakang, mesin utama, keluaran, pengeleman & laminasi (A–F), emboss 4 sisi, & troubleshooting mekanik (Hal. 38–86)',
    sourcePages: 'Halaman Asli 38–86 (PDF Hal. 41–89)',
    sections: [
      {
        id: 'bab-3-1',
        code: '3.1',
        title: 'Gambaran Umum Mesin & Alur Kerja 7 Tahap',
        sourcePages: 'Hal. 38–39',
        summary: 'Kecepatan produksi 100–130 meter/menit dengan akurasi pemisahan tumpukan 100%, terdiri atas 3 zona utama dan 7 tahapan proses berurutan.',
        paragraphs: [
          'Mesin lipat tisu tarik otomatis penuh ZODE ini dirancang secara mandiri untuk mencapai kecepatan kerja terdepan di kelasnya sebesar 100–130 meter/menit dengan presisi pemisahan tumpukan (auto inner transfer stacking) hingga 100%.',
          'Struktur keseluruhan (panjang area kerja inti 8.942 mm) terbagi menjadi tiga kelompok besar: Bagian Rak Belakang (Paper Holder), Bagian Mesin Utama (Main Unit), dan Bagian Pasca-Proses / Keluaran Kertas (Post-Processing Unit).'
        ],
        diagrams: [
          {
            id: 'fig-3-1',
            figureNumber: 'Gambar 3.1',
            title: 'Tata Letak Keseluruhan & Diagram Alir 7 Tahap Proses',
            imageUrl: '/assets/zode-manual/fig_05_overview_flow.png',
            caption: 'Urutan proses lengkap: 1. Muat Kertas → 2. Penguraian (Unwinding) → 3. Embossing → 4. Penumpukan (Stacking) → 5. Pengepresan → 6. Pembalikan → 7. Keluaran Kertas.',
            annotations: [
              { label: '1. Rak Belakang (Rear Frame)', meaning: 'Dilengkapi lengan pengangkat kertas atas untuk gulungan Ø1500 mm (jarak 1.170 mm & 1.425 mm).' },
              { label: '2. Mesin Utama (Main Unit)', meaning: 'Mencakup unit emboss depan & belakang, unit pelipatan V-fold, dan unit penumpukan servo (2.000 mm + 1.200 mm).' },
              { label: '3. Keluaran Kertas (Output)', meaning: 'Mencakup unit pengepresan (1.027 mm), unit pembalik (586 mm), dan unit pendorong keluar (521 mm). Total panjang: 8.942 mm.' }
            ]
          }
        ]
      },
      {
        id: 'bab-3-2',
        code: '3.2',
        title: 'Petunjuk Keselamatan & 10 Ceklis Inspeksi Sebelum Start (Pre-Startup)',
        sourcePages: 'Hal. 40–47',
        summary: 'Sepuluh titik pemeriksaan fisik & visual wajib sebelum menekan tombol start beserta tabel ceklis harian dan panduan pembacaan gelas ukur oli pneumatik.',
        steps: [
          '1. Periksa manometer tekanan blower vakum apakah sudah berada pada nilai tekanan normal.',
          '2. Periksa kondisi pelumasan pada kain flanel/felt pelumas roda emboss (pastikan cukup basah oleh minyak mineral putih).',
          '3. Periksa kondisi pelumasan kain flanel/felt pelumas pada rol pelipat (folding roller).',
          '4. Periksa lubang hisap udara (air intake) pada rol pelipat dan pisau bawah agar bebas dari sumbatan debu kertas.',
          '5. Periksa kebersihan filter sumber udara utama pada mesin induk (pastikan bebas air & kotoran; regulator utama 0.5–0.6 MPa).',
          '6. Periksa kebersihan filter udara mekanisme pembalik (flip mechanism) serta pastikan isi oli di dalam gelas lubrikator berada tepat antara Batas Atas dan Batas Bawah.',
          '7. Periksa jari kedua (cakar belakang), jari penyangga, meja pengambil kertas, dan sabuk konveyor untuk memastikan tidak ada sisa kertas jatuh yang tersangkut.',
          '8. Periksa sensor fotoelektrik (electric eye), sakelar proksimiti, dan sakelar optik pintu pengaman dari kotoran, penutup benda asing, maupun kerusakan fisik.',
          '9. Periksa pemasangan serta ketajaman bilah pisau spiral pada poros pisau pemotong.',
          '10. Periksa kondisi pelumasan roda gigi pada mesin utama dan mekanisme pembalik.'
        ],
        diagrams: [
          {
            id: 'fig-3-2-a',
            figureNumber: 'Foto Cek 1–2',
            title: 'Manometer Blower & Kain Flanel Pelumas Roda Emboss',
            imageUrl: '/assets/zode-manual/fig_06_insp_blower_felt.png',
            caption: 'Pastikan jarum penunjuk tekanan blower berada di rentang normal dan kain flanel pelumas roda emboss terlumasi merata.'
          },
          {
            id: 'fig-3-2-b',
            figureNumber: 'Foto Cek 3–4',
            title: 'Kain Flanel Rol Lipat & Lubang Hisap Udara Rol/Pisau Bawah',
            imageUrl: '/assets/zode-manual/fig_07_insp_fold_air.png',
            caption: 'Periksa pelumasan kain flanel rol lipat dan pastikan seluruh pori-pori lubang hisap vakum pada rol lipat & pisau bawah tidak tersumbat.'
          },
          {
            id: 'fig-3-2-c',
            figureNumber: 'Foto Cek 5–6',
            title: 'Regulator Udara Utama (0.5–0.6 MPa) & Indikator Tinggi Oli Gelas Ukur',
            imageUrl: '/assets/zode-manual/fig_08_insp_air_oil.png',
            caption: 'Regulator tekanan udara utama (0.5–0.6 MPa) beserta panduan tinggi oli pelumas pneumatik: Oli Tepat ✓ vs Terlalu Penuh ✗ vs Terlalu Sedikit ✗.'
          },
          {
            id: 'fig-3-2-d',
            figureNumber: 'Foto Cek 7–8',
            title: 'Pengecekan Sisa Kertas pada Cakar/Meja & Kebersihan Sensor Optik',
            imageUrl: '/assets/zode-manual/fig_09_insp_sensors.png',
            caption: 'Pastikan meja transfer, cakar, dan konveyor bebas kertas jatuh, serta seluruh sensor mata optik dan sakelar proksimiti bersih tanpa halangan.'
          },
          {
            id: 'fig-3-2-e',
            figureNumber: 'Foto Cek 9–10',
            title: 'Inspeksi Poros Pisau Spiral & Pelumasan Roda Gigi Pembalik',
            imageUrl: '/assets/zode-manual/fig_10_insp_knives_gears.png',
            caption: 'Cek kerapatan baut bilah pisau spiral atas serta kondisi pelumasan (grease/oli) pada roda gigi mesin induk dan mekanisme pembalik.'
          }
        ],
        tables: [
          {
            title: 'Formulir Ceklis Pemeriksaan Sebelum Start (Pre-Startup Checklist)',
            headers: ['No.', 'Item Pemeriksaan Wajib', 'Lulus (✓)', 'Ada Kelainan', 'Keterangan Kelainan'],
            rows: [
              ['1', 'Tekanan pada manometer blower berada di angka normal', '[  ]', '[  ]', ''],
              ['2', 'Kondisi pelumasan kain flanel (felt) roda emboss', '[  ]', '[  ]', ''],
              ['3', 'Kondisi pelumasan kain flanel (felt) rol pelipat', '[  ]', '[  ]', ''],
              ['4', 'Lubang hisap udara rol pelipat & pisau bawah tidak tersumbat', '[  ]', '[  ]', ''],
              ['5', 'Kebersihan saringan udara utama mesin induk', '[  ]', '[  ]', ''],
              ['6', 'Kebersihan saringan udara mekanisme pembalik & kecukupan oli lubrikator', '[  ]', '[  ]', ''],
              ['7', 'Bebas kertas jatuh pada jari ke-2, jari penyangga, platform, & konveyor', '[  ]', '[  ]', ''],
              ['8', 'Sensor optik (electric eye) & sakelar proksimiti bebas kotoran/rusak', '[  ]', '[  ]', ''],
              ['9', 'Pemasangan & kekencangan bilah pisau poros spiral', '[  ]', '[  ]', ''],
              ['10', 'Pelumasan roda gigi mesin utama dan mekanisme pembalik', '[  ]', '[  ]', '']
            ]
          }
        ]
      },
      {
        id: 'bab-3-3-1',
        code: '3.3 & 3.3.1',
        title: 'Pohon Struktur Mesin & Bagian Rak Belakang (Rear Frame)',
        sourcePages: 'Hal. 48–54',
        summary: 'Struktur cabang 3 bagian mesin, cara pengoperasian derek kertas atas, penyetelan konveyor pengurai agar tidak meleset, katup throttle, penyetelan tengah ±50 mm, dan sprayer anti-statik.',
        diagrams: [
          {
            id: 'fig-3-3-tree',
            figureNumber: 'Bagan 3.3',
            title: 'Diagram Hierarki Struktur Bagian Mesin ZODE',
            imageUrl: '/assets/zode-manual/fig_11_structure_tree.png',
            caption: 'Pembagian seluruh sub-unit kerja pada Rak Belakang, Mesin Utama, dan Unit Keluaran Kertas.'
          },
          {
            id: 'fig-3-3-1a',
            figureNumber: 'Gbr. 3.3.1a',
            title: 'Derek Pengisian Kertas & Skema Lengan Pengangkat Atas',
            imageUrl: '/assets/zode-manual/fig_12_crane_upper_arm.png',
            caption: 'Derek pengangkat bekerja sinkron kiri-kanan untuk mengangkat jumbo roll secara halus ke dudukan rak belakang.'
          },
          {
            id: 'fig-3-3-1b',
            figureNumber: 'Gbr. 3.3.1b',
            title: 'Sabuk Konveyor Pengurai (Unwinding) & Prinsip Penyetelan Kelurusan',
            imageUrl: '/assets/zode-manual/fig_13_unwinding_belt.png',
            caption: 'Penguraian bekerja dengan gesekan sabuk terhadap gulungan kertas. Setel baut sisi kiri/kanan bila sabuk melenceng.'
          },
          {
            id: 'fig-3-3-1c',
            figureNumber: 'Gbr. 3.3.1c',
            title: 'Silinder Pengangkat Tengah & Katup Manual Naik-Turun Sabuk',
            imageUrl: '/assets/zode-manual/fig_14_belt_lift_valve.png',
            caption: 'Pastikan silinder berada tepat di tengah sabuk (0.5–0.6 MPa). Dorong tuas katup manual ke atas untuk naik, ke bawah untuk turun.'
          },
          {
            id: 'fig-3-3-1d',
            figureNumber: 'Gbr. 3.3.1d',
            title: 'Penyetelan Tengah Kiri-Kanan Poros Kertas (Sisakan Ruang 50 mm)',
            imageUrl: '/assets/zode-manual/fig_15_centering_50mm.png',
            caption: 'Sisakan ruang penyetelan minimal 50 mm di antara pelat pemusat (centering plate) dengan pelat penyangga kedua sisi.'
          },
          {
            id: 'fig-3-3-1e',
            figureNumber: 'Gbr. 3.3.1e',
            title: 'Sistem Penyemprot Kelembaban / Anti-Statik (Opsional Pihak Pabrik)',
            imageUrl: '/assets/zode-manual/fig_16_sprayer_pvc.png',
            caption: 'Posisi pipa PVC penyemprot kabut air ditempatkan tepat di tengah antara dua lembar kertas dasar.'
          }
        ],
        bullets: [
          'Derek Pengisian Kertas Atas (3 Langkah): (1) Posisikan kontrol ke tengah, turunkan sling perlahan hingga sedikit di bawah jari-jari gulungan kertas; (2) Angkat jumbo roll ke posisi dudukan rak belakang; (3) Posisikan agar terkunci pas pada pelat dinding. Catatan: cek kebocoran selang silinder, regulator wajib 0.5–0.6 MPa, oli pada gelas dua-tahap minimal 1/3 minyak mineral putih, hindari benturan kecepatan berlebih.',
          'Penyetelan Sabuk Konveyor Pengurai: Cek keselarasan jarak puli penggerak & puli bebas terhadap pelat samping. Jika sabuk melenceng ke KANAN, kencangkan baut penyetel KANAN; jika melenceng ke KIRI, kencangkan baut penyetel KIRI. Naik-turunkan sabuk perlahan dan sejajarkan pelat samping dengan bantalan karet.',
          'Penyetelan Kecepatan Naik-Turun Sabuk Konveyor: Jika naik terlalu cepat → KENCANGKAN katup throttle depan (jika terlalu lambat → kendurkan). Jika turun terlalu cepat → KENCANGKAN katup throttle belakang (jika terlalu lambat → kendurkan).',
          'Penyetelan Tengah Kiri-Kanan Kertas: Putar sekrup searah jarum jam → kertas bergerak ke KIRI; putar berlawanan arah jarum jam → kertas bergerak ke KANAN. Pastikan poros kertas menempel rapat pada penahan (stopper), tuas pemusat tepat di tengah, sisakan ruang 50 mm di kedua sisi, buat garis acuan di rol pemandu, dan pastikan sensor normal.',
          'Unit Penyemprot Kabut Air / Sprayer (Disiapkan Pelanggan): Menambah kelembaban kertas dan mengurangi listrik statis. Aturan penting (Hal. 55): (1) Catu daya sprayer WAJIB dari sumber listrik eksternal—dilarang mengambil daya dari kotak listrik mesin utama; (2) Ketinggian air tangki ultrasonik MAKSIMUM 30 mm; (3) Pipa PVC harus berada di antara 2 lembar kertas; (4) Pastikan lubang semprot bersih bebas sumbatan.'
        ]
      },
      {
        id: 'bab-3-3-2',
        code: '3.3.2',
        title: 'Mesin Utama: Embossing, Pemotongan, Pelipatan & Penumpukan',
        sourcePages: 'Hal. 55–65',
        summary: 'Panduan mekanik unit inti: tekanan roda emboss 0.1–0.2 MPa + uji tarik A4, pisau potong spiral 0.4–0.5 MPa, celah rol lipat 0.35–0.45 mm, garpu H/L, dan kalibrasi 3 cakar penumpuk.',
        diagrams: [
          {
            id: 'fig-3-3-2a',
            figureNumber: 'Gbr. 3.3.2a',
            title: 'Unit Embossing & Pemakanan Kertas (Rol Karet Lengkung & Uji Tarik A4)',
            imageUrl: '/assets/zode-manual/fig_17_embossing_feed.png',
            caption: 'Jalur kertas melewati rol lengkung dan rol pemakan membentuk huruf "S". Tekanan optimal roda emboss tepi 0.1–0.2 MPa.'
          },
          {
            id: 'fig-3-3-2b',
            figureNumber: 'Gbr. 3.3.2b',
            title: 'Unit Pemotong Kertas: Baut Penahan Fig.1/Fig.2 & Kontrol HMI Rol Pisau',
            imageUrl: '/assets/zode-manual/fig_18_cutting_blades.png',
            caption: 'Tekanan silinder lengan pemotong 0.4–0.5 MPa. Setel pisau atas jika 3 pisau bawah gagal putus, atau setel pisau bawah satuan tiap 1/3 putaran.'
          },
          {
            id: 'fig-3-3-2c',
            figureNumber: 'Gbr. 3.3.2c',
            title: 'Unit Pelipatan: Celah Rol Lipat (0.35–0.45 mm) & Penutup Udara (0.05–0.1 mm)',
            imageUrl: '/assets/zode-manual/fig_19_folding_rollers.png',
            caption: 'Jarak antar dua rol pelipat dijaga 0.35–0.45 mm tanpa benturan pisau; jarak ujung penutup udara (air cover) ke rol 0.05–0.1 mm.'
          },
          {
            id: 'fig-3-3-2d',
            figureNumber: 'Gbr. 3.3.2d',
            title: 'Skema Penyetelan Garpu Pengungkit (Fork), Lebar Baffle L, Jarak H & Roda Eksentrik',
            imageUrl: '/assets/zode-manual/fig_20_fork_baffle.png',
            caption: 'Rumus lebar baffle L = (Spesifikasi/2) + 1 mm. Tinggi ayunan terendah H: Spek 175 → 28 mm, Spek 180 → 30 mm, Spek 190–200 → 32 mm.'
          },
          {
            id: 'fig-3-3-2e',
            figureNumber: 'Gbr. 3.3.2e',
            title: 'Unit Penumpukan: Posisi 3 Cakar Servo & Siklus Kerja 6 Langkah',
            imageUrl: '/assets/zode-manual/fig_21_stacking_claws.png',
            caption: 'Siklus berulang: Selesai Melipat → Cakar Depan Menyerang Keluar → Cakar Depan Turun Sinkron → Cakar Penyangga Memanjang → Cakar Belakang Turun Cepat → Cakar Belakang Naik → Cakar Belakang Turun.'
          }
        ],
        bullets: [
          'Embossing & Pemakanan Kertas (7 Langkah): (1) Tetapkan lebar emboss & kencangkan baut; (2) Jalankan kertas membentuk pola "S" melalui rol karet lengkung & rol pemakan; (3) Setel sudut rol lengkung untuk meratakan kertas; (4) Setel celah rol pemakan dan landasan emboss memakai silinder pneumatik — selipkan kertas A4 di antara keduanya, celah optimal adalah saat kertas A4 terasa sedikit tertahan ketika ditarik; (5) Kencangkan baut pembatas; (6) Jika hasil emboss kurang jelas di salah satu sisi, setel sekrup penekan sisi tersebut (tekanan ideal 0.1–0.2 MPa; beri minyak mineral putih 2 kali per shift); (7) Atur kecepatan servo pemakan lewat HMI.',
          'Pemotongan Kertas (Pisau Spiral): Pastikan tekanan udara stabil 0.4–0.5 MPa. Untuk setel berat potong: putar baut pembatas lengan potong ke maksimal (kertas belum putus), lalu kendurkan bertahap hingga kertas terpotong sempurna, kemudian putar balik 1/2 putaran drat lagi sebagai pengaman. Jika ketiga pisau bawah tidak mampu memotong → setel pisau atas (1/3 putaran per tahap); jika hanya 1–2 bilah tidak putus → kendurkan sekrup pengunci (Gbr.1) pada bilah bermasalah, putar baut penyetel (Gbr.2) 1/3 putaran, kencangkan lagi (Gbr.1) dan uji coba. Beri minyak mineral putih pada kain flanel minimal 2 kali per shift.',
          'Pelipatan Kertas & Penutup Udara: Celah antara dua rol pelipat = 0.35–0.45 mm (kencangkan sekrup kiri untuk memperkecil celah, sekrup kanan untuk memperbesar celah; jika ujung pisau condong ke atas kencangkan sekrup kanan, jika ke bawah kencangkan sekrup kiri). Celah penutup udara (air cover) ke permukaan rol = 0.05–0.1 mm. Atur pewaktuan di HMI agar HISAPAN UDARA terjadi LEBIH DULU sebelum kertas terpotong! Urutan gerak dasar: HISAP (Inhale) → POTONG (Cut) → LIPAT (Fold).',
          'Penyetelan Garpu (Shift Fork) & Baffle: (1) Puncak V garpu harus sejajar puncak V rol pelipat; (2) Lebar dua baffle L = (Spesifikasi Produk / 2) + 1 mm, simetris terhadap garis singgung dua rol; (3) Jarak terendah H dari ujung pisau bawah ke puncak V garpu: Spek 175 = 28 mm, Spek 180 = 30 mm, Spek 190–200 = 32 mm; (4) Putar alur roda eksentrik ke titik terendah untuk meluruskan puncak V garpu dan rol, lalu atur posisi awal ujung garpu tepat menyembul sedikit di lingkar luar rol tanpa menabrak pisau/rol.',
          'Penyetelan Penumpukan / Stacking (9 Langkah): (1) Pastikan baffle sudah disetel benar; (2–4) Masuk menu Zero Return/Home, jog cakar panjat depan horizontal hingga jarak ke baffle 2–3 mm, aktifkan sensor optik, tekan tombol Return-to-Zero; (5–8) Turunkan cakar depan ke posisi paling bawah, putar rol lipat hingga pisau bawah menghadap vertikal lurus ke bawah, majukan & naikkan perlahan cakar depan hingga jarak ke pisau bawah 4–5 mm, tekan tombol batas atas (upper limit), tekan Return-to-Zero; (9) Ulangi prosedur serupa untuk Cakar Penyangga & Cakar Belakang.'
        ]
      },
      {
        id: 'bab-3-3-3',
        code: '3.3.3',
        title: 'Unit Keluaran Kertas: Pengepresan, Pembalikan & Pengeluaran',
        sourcePages: 'Hal. 66',
        summary: 'Proses 3 tahap setelah tumpukan terpisah agar hasil tisu padat, lipatan atas rapi, dan tersalur mulus ke konveyor pengemasan.',
        diagrams: [
          {
            id: 'fig-3-3-3',
            figureNumber: 'Gbr. 3.3.3',
            title: 'Unit Keluaran Kertas (Pressing, Flipping & Ejecting)',
            imageUrl: '/assets/zode-manual/fig_22_paper_output.png',
            caption: 'Mekanisme pengepres tumpukan, lengan pembalik servo, dan pendorong menuju konveyor penyimpanan.'
          }
        ],
        bullets: [
          '1. Pengepresan (Pressing): Memadatkan tumpukan tisu yang baru dipisahkan agar tidak berhamburan saat berpindah.',
          '2. Pembalikan (Flipping): Membalik posisi tisu yang terlipat setengah di bagian bawah agar pindah rapi ke bagian atas.',
          '3. Pengeluaran (Ejecting): Mendorong tumpukan tisu matang menuju sabuk konveyor rak penyimpanan/pemotongan.',
          'Catatan Operasi (4 Poin): Atur kecepatan konveyor agar tidak terlalu cepat/lambat; sesuaikan daya tekan pengepres menurut jenis produk; atur kecepatan pembalik melalui motor servo di HMI; serta pastikan seluruh sensor fotoelektrik terpasang benar dan dalam kondisi menyala.'
        ]
      },
      {
        id: 'bab-3-3-4',
        code: '3.3.4 & 3.4',
        title: 'Unit Pengeleman & Laminasi (Opsional) + Pemilihan Lem Komposit',
        sourcePages: 'Hal. 67–78',
        summary: '9 langkah pengoperasian unit lem, 5 langkah pencucian rol lem, skema 7 rol & sekrup A–F (3.3.4.3.1–3.3.4.3.7), serta rasio campuran lem Henkel/National Starch.',
        diagrams: [
          {
            id: 'fig-3-3-4a',
            figureNumber: 'Gbr. 3.3.4a',
            title: 'Unit Pengeleman & Laminasi Otomatis (Opsional)',
            imageUrl: '/assets/zode-manual/fig_23_gluing_unit.png',
            caption: 'Unit modul pengeleman dan laminasi dua lapis kertas dengan pompa lem sirkulasi dan bilah scraper tertutup.'
          },
          {
            id: 'fig-3-3-4b',
            figureNumber: 'Gbr. 3.3.4b',
            title: 'Blueprint Struktur Rol & Titik Sekrup Penyetel A–F',
            imageUrl: '/assets/zode-manual/fig_24_gluing_structure.png',
            caption: 'Susunan 7 rol presisi dan posisi 6 titik penyetel celah A, B, C, D, E, F beserta ukuran diameternya.'
          }
        ],
        steps: [
          'Langkah 1 (Operasi 3.3.4.1): Tuang lem yang sudah teraduk ke tangki, gunakan pompa udara hingga lem merendam dasar rol lem sedalam 20–25 mm; setel bilah scraper menyentuh rol anilox.',
          'Langkah 2: Nyalakan sumber listrik dan sumber udara tekan.',
          'Langkah 3: Aktifkan katup silinder rol lem atas & bawah agar menekan pas terhadap rol pola atas & bawah.',
          'Langkah 4: Pemakanan Kertas (Threading): Tekan & lepas Emergency Stop bila perlu untuk mengaktifkan tombol Inching/Jog saat memasukkan kertas.',
          'Langkah 5: Setelah kertas terpasang rapi, putar sakelar pemilih ke posisi "Auto" untuk mengaktifkan fungsi pengeleman. (PERINGATAN: Jangan set ke Auto jika kertas belum masuk agar rol pola bawah tidak belepotan lem!).',
          'Langkah 6: Pantau visual ketebalan lem pada rol oles — putaran rol anilox lebih cepat menambah lem; lebih lambat mengurangi lem.',
          'Langkah 7: Pantau visual lapisan lem pada permukaan rol anilox — jika berlebih, perbesar tekanan bilah scraper terhadap rol anilox.',
          'Langkah 8: Saat mesin berhenti atau standby, WAJIB menarik tuas katup untuk melepaskan tekanan silinder rol karet dari rol pola baja (jangan dibiarkan tertekan lama!).',
          'Langkah 9: Saat tidak beroperasi, segera bersihkan sisa kertas, cuci bersih seluruh rol (khususnya bibir bilah scraper & rol lem), kembalikan sisa lem ke wadah, dan bersihkan area sekitar mesin.'
        ],
        bullets: [
          'Pencucian Rol Lem (3.3.4.2 — 5 Langkah): (1) Kuras habis lem dari kotak scraper tertutup; (2) Isi baki dengan air bersih; (3) Isi tangki dengan air bersih sampai batas minimum dan nyalakan pompa untuk membilas bagian dalam kotak tertutup serta permukaan rol hingga bersih; (4) Putar sakelar "Glue Anilox Roller Auto/Manual" ke posisi STOP/pisah dari rol pola bawah, jalankan motor rol pembersih hingga warna dasar rol terlihat bersih lalu pisahkan kedua rol; (5) Lap kering seluruh permukaan dan ujung rol menggunakan kain bebas serat (lint-free).',
          'Fungsi Sekrup Penyetel A–F (3.3.4.3): A = celah Rol Pola Atas (Φ294) & Rol Pola Bawah (Φ294); B = celah Rol Laminasi (Φ243) & Rol Pola Bawah; C = celah Rol Karet Atas (Φ270) & Rol Pola Atas; D = celah Rol Karet Bawah (Φ270) & Rol Pola Bawah; E = celah Rol Oles Lem (Φ236) & Rol Pola Bawah; F = celah Rol Oles Lem & Rol Anilox Pengambil Lem (Φ237).',
          'Rincian Penyetelan Tekanan & Celah (3.3.4.3.1–3.3.4.3.7): • A (Pola Atas-Bawah): celah maks 0.08–0.10 mm (titik-ke-titik / point-to-point) atau 0.60–0.80 mm (titik-ke-dasar / tinggi-rendah); roda gigi tidak boleh lepas; tekanan udara emboss Level 1 (Manual) = 0.20–0.25 MPa, Level 2 (Auto) = 0.30–0.46 MPa. • B & E: Uji kontak memakai sedikit bedak talcum/tepung maizena tipis di permukaan rol lalu putar manual satu putaran untuk melihat keseragaman jejak titik kontak; ujung kiri-kanan wajib rata membentuk kontak garis lurus. • C, D, F: Tekan secukupnya hingga pola tercetak rapi tanpa merobek kertas (kertas densitas rendah tekan lebih ringan); lepas tekan dikontrol silinder pneumatik; kecepatan rol atas diatur di layar sentuh. • Pisau Scraper Tertutup (3.3.4.3.7): Permukaan rol anilox optimal terlihat "keputihan tipis"; setel lewat tuas 5-1/2 (putar searah jarum jam = tekanan naik → lem sedikit; berlawanan arah jarum jam = tekanan turun → lem banyak).',
          '3.4 Pemilihan Lem Komposit: Gunakan merek yang direkomendasikan yaitu "Henkel" atau "National Starch". Rasio pengenceran standar: 1 : 3–6 (1 liter lem pekat dicampur 3–6 liter air murni).'
        ]
      },
      {
        id: 'bab-3-5-to-3-9',
        code: '3.5–3.9',
        title: 'Penjajaran Rol Emboss, Embossing 4 Sisi, Troubleshooting & Perawatan',
        sourcePages: 'Hal. 79–86',
        summary: 'Cara menggeser pola emboss arah aksial (mur 1/2) & melingkar (baut 1/2), unit embossing 1.5.3-1, unit emboss 4 sisi (batas 0.25–0.35 MPa & 2.5–4.5 MPa), dan solusi 4 cacat emboss.',
        diagrams: [
          {
            id: 'fig-3-5',
            figureNumber: 'Gbr. 3.5',
            title: 'Penyetelan Pergeseran Aksial (Mur 1 & 2) dan Melingkar (Baut 1 & 2)',
            imageUrl: '/assets/zode-manual/fig_25_emboss_align.png',
            caption: 'Patokan selalu mengikuti posisi rol emboss bawah; kendurkan rol karet penekan atas terlebih dahulu sebelum menyetel.'
          },
          {
            id: 'fig-3-6',
            figureNumber: 'Gbr. 3.6 / 1.5.3-1',
            title: 'Unit Rakitan Embossing Ganda (Opsional) & Komponen 1–5',
            imageUrl: '/assets/zode-manual/fig_26_emboss_assembly.png',
            caption: 'Bagian skema 1.5.3-1: 1. Pelindung Emboss, 2. Transmisi Emboss, 3. Batang Lengkung, 4. Unit Rol Emboss, 5. Rol Pemandu.'
          },
          {
            id: 'fig-3-7',
            figureNumber: 'Gbr. 3.7',
            title: 'Unit Embossing 4 Sisi Terintegrasi (7 Komponen Utama)',
            imageUrl: '/assets/zode-manual/fig_27_four_side_emboss.png',
            caption: 'Peringatan tekanan mutlak: Kantung udara (airbag) maks 0.25–0.35 MPa; silinder hidraulik maks 2.5–4.5 MPa.'
          }
        ],
        bullets: [
          '3.5.1 Pergeseran Aksial (Kiri-Kanan): Kendurkan mur luar (panah 1) dan kencangkan mur dalam (2) → rol emboss atas bergerak ke KANAN; lakukan kebalikannya untuk menggeser ke KIRI. Wajib kendurkan rol karet emboss atas sebelum menyetel!',
          '3.5.2 Pergeseran Melingkar (Putar/Fase): Kencangkan sekrup #1 ke dalam sambil mengendurkan sekrup #2 ke luar → rol pola atas bergeser mengikuti arah panah hijau b; sebaliknya kencangkan sekrup #2 ke dalam & kendurkan #1 → bergeser berlawanan arah panah hijau b. Wajib kendurkan rol karet emboss sebelum menyetel!',
          '3.6 Unit Embossing (Opsional): Tersedia versi tunggal dan ganda (Skema 1.5.3-1). Membentuk tekstur tisu lebih lembut, terasa lebih tebal/mengembang, namun bobot tumpukan lebih efisien.',
          '3.7 Unit Embossing 4 Sisi (Opsional): Mengintegrasikan unit emboss ke bodi mesin utama untuk menghemat ruang pabrik serta meningkatkan daya serap, kelembutan, dan mencegah pemisahan lapis kertas. Batas keras: Airbag = 0.25–0.35 MPa; Hidraulik = 2.5–4.5 MPa (kelebihan tekanan merusak pola dan meledakkan kantung udara—risiko ditanggung sendiri).',
          '3.9 Ringkasan Perawatan Harian & Berkala: Bersihkan seluruh mesin & lantai dari debu kertas setiap akhir shift; cek semua manometer tiap shift; cuci sensor lem tiap shift; tambahkan minyak putih FOOD-GRADE atau COSMETIC-GRADE pada sikat pembersih debu tiap shift (JANGAN pernah pakai oli mesin biasa!); cek ketegangan rantai dan lumasi gemuk kalsium pada rantai/sprocket/roda gigi sebulan sekali; isi grease bearing tiap 3 bulan; beri lapisan anti-karat bila mesin berhenti lama.'
        ],
        tables: [
          {
            title: '3.8 Panduan Mengatasi Masalah Kualitas Embossing (Pastikan Mesin Level Rata 4 Sudut Sebelum Operasi)',
            headers: ['No.', 'Masalah Kualitas', 'Kemungkinan Penyebab', 'Solusi Perbaikan'],
            rows: [
              ['1', 'Emboss tidak jelas atau kertas sobek/hancur', '(1) Tekanan rol karet ke rol pola terlalu kecil/besar atau berat sebelah; (2) Mahkota (center height) rol karet salah; (3) Sumbu kedua rol tidak sejajar; (4) Permukaan rol pola kotor tersumbat debu kertas.', '(1) Setel ulang keseragaman tekanan; (2) Koreksi profil tengah rol karet; (3) Sejajarkan ulang pelat samping dan posisi sumbu rol; (4) Bersihkan menyeluruh alur pola rol.'],
              ['2', 'Posisi pola meleset / tidak pas', '(1) Lem komposit terlalu banyak; (2) Viskositas lem terlalu kental; (3) Tekanan berlebih; (4) Titik pola atas & bawah bergeser; (5) Tekanan ujung kiri dan kanan tidak seimbang.', '(1) Koreksi tekanan rol lem ke rol pola bawah; (2) Ubah ulang rasio pengenceran lem; (3) Setel ulang tekanan antara rol pola bawah, rol lem, dan anilox; (4) Lakukan penjajaran pola (Bab 3.5); (5) Seimbangkan tekanan hingga membentuk kontak garis lurus.'],
              ['3', 'Ketebalan tonjolan titik emboss tidak seragam', 'Viskositas lem komposit terlalu tinggi sehingga gaya tarik dinamis rol lem menggeser pola yang sudah tercetak.', 'Encerkan ulang rasio campuran lem menjadi 1 : 5–8 (1 bagian lem : 5–8 bagian air murni).'],
              ['4', 'Kertas berkerut (wrinkles)', 'Sudut poros lengkung (curved shaft) tidak tepat dan kedalaman tekanan kedua ujung rol karet emboss tidak merata.', 'Setel ulang sudut rol lengkung serta seimbangkan tekanan kedua ujung hingga kertas bebas kerut.']
            ]
          }
        ]
      }
    ]
  }
];
