import { ManualChapter } from './zodeManualTypes';

export const ZODE_MANUAL_CHAPTERS_PART2: ManualChapter[] = [
  {
    id: 'bab-4',
    numberLabel: 'BAB 4',
    title: 'Pengoperasian Antarmuka Layar Sentuh (HMI) & Pemecahan Masalah',
    subtitle: 'Navigasi HMI, Parameter Servo, Timer, Rasio Kecepatan, Monitor I/O & 8 Tabel Troubleshooting',
    sourcePages: 'Hal. 87–103 (PDF Hal. 90–106)',
    sections: [
      {
        id: 'sec-4-1',
        code: '4.1',
        title: 'Pengoperasian Dasar Layar Sentuh HMI & Papan Ketik Virtual',
        sourcePages: 'Hal. 87–88 (PDF Hal. 90–91)',
        summary: 'Panduan lengkap pengoperasian panel layar sentuh (HMI): perpindahan halaman menu, arti kode warna indikator tombol, serta 2 cara mengubah nilai parameter produksi.',
        bullets: [
          'Perpindahan Halaman Menu (Function Screen Switching): Sentuh tombol navigasi di bagian bawah layar (Pengaturan Pengguna, Sistem, Konfigurasi, Operasi Manual, Monitor I/O, Pengeleman) untuk berpindah ke halaman terkait.',
          'Kode Warna Status Operasional: Warna MERAH menandakan fungsi dalam kondisi BERHENTI / MATI; warna HIJAU menandakan fungsi AKTIF / BERJALAN; warna BIRU menunjukkan tombol perintah atau menu halaman.',
          'Metode Input Nilai #1 (Tombol ▲ / ▼): Sentuh panah ▲ untuk menaikkan nilai angka atau ▼ untuk menurunkan nilai. Menahan tombol akan mempercepat perubahan angka secara bertahap.',
          'Metode Input Nilai #2 (Papan Ketik Virtual / Virtual Keyboard): Sentuh langsung kotak angka di samping nama parameter hingga muncul jendela papan ketik angka, ketik angka target produksi yang diinginkan, lalu konfirmasi.'
        ],
        tables: [
          {
            title: 'Terjemahan Lengkap Layar Utama HMI & Fungsi Tombol Papan Ketik Virtual (PDF Hal. 90)',
            headers: ['Label Asli (Mandarin)', 'Arti Bahasa Indonesia', 'Nilai / Fungsi di Layar'],
            rows: [
              ['正常', 'Normal (Status Sistem)', 'Bar status atas menampilkan kondisi mesin normal dan stempel waktu (YYYY-MM-DD HH:MM:SS)'],
              ['当前速度 (条/分钟)', 'Kecepatan Produksi Aktual (pak/menit)', 'Menampilkan kecepatan keluarnya tumpukan tisu jadi saat ini (mis. 0.0 pak/menit)'],
              ['设定速度 1 / 2 / 3', 'Preset Kecepatan Cepat 1 / 2 / 3', 'Pilihan kecepatan cepat yang dapat diklik: 1 = 25.0 | 2 = 50.0 | 3 = 80.0 m/menit'],
              ['设定速度 (米/分钟)', 'Target Kecepatan Jalur (meter/menit)', 'Dial gauge analog & angka digital target kecepatan mesin (skala 0 – 130 m/menit, contoh: 10.0)'],
              ['当前张数 (张)', 'Jumlah Lembar Saat Ini (lembar)', 'Penghitung jumlah tarikan/lembar yang sedang ditumpuk pada siklus aktif (mis. 0 lembar)'],
              ['纸张厚度 (mm)', 'Ketebalan Kertas (mm)', 'Parameter kalibrasi ketebalan tumpukan tisu per lembar (contoh: 1.90 mm)'],
              ['目标张数 (张)', 'Target Jumlah Lembar per Pak (lembar)', 'Total lembar dalam satu tumpukan/pak tisu jadi (contoh: 76 lembar/tarik)'],
              ['分纸交接张数 (张)', 'Jumlah Serah-Terima Pemisahan Lembar', 'Titik jumlah lembar saat cakar pemisah melakukan serah-terima tumpukan (contoh: 40 lembar)'],
              ['风机关闭 / 风机开启', 'Blower Vakum Mati / Hidup', 'Menghidupkan atau mematikan pompa vakum isap utama pada rol pelipat'],
              ['前刀辊打开 / 合上', 'Rol Pisau Depan Buka / Tutup', 'Membuka atau mengunci posisi rol pisau potong bagian depan'],
              ['后刀辊打开 / 合上', 'Rol Pisau Belakang Buka / Tutup', 'Membuka atau mengunci posisi rol pisau potong bagian belakang'],
              ['故障复位', 'Reset Gangguan / Alarm', 'Menghapus alarm dan memulihkan kesiapan mesin setelah kendala mekanik/sensor diatasi'],
              ['分纸关闭 / 开启', 'Pemisah Kertas Mati / Hidup', 'Mengaktifkan atau menonaktifkan fungsi pemisahan tumpukan otomatis'],
              ['全折 / 半折', 'Mode Lipat Penuh / Setengah Lipat', 'Memilih mode kerja mekanisme cakar penumpuk (Full Fold / Half Fold)'],
              ['不压纸 / 压纸', 'Tanpa Press Kertas / Mode Press Aktif', 'Mengaktifkan atau menonaktifkan langkah pengepresan di unit keluaran'],
              ['点动', 'Inching / Jog Mesin Utama', 'Menggerakkan mesin utama secara perlahan langkah demi langkah saat penyetelan'],
              ['灯', 'Lampu Penerangan Mesin', 'Menghidupkan atau mematikan lampu kerja di dalam ruang mesin'],
              ['Navigasi Bawah', 'Menu Utama HMI', '用户设置 (Pengaturan Pengguna) | 系统设置 (Sistem) | 配置设置 (Konfigurasi) | 手动操作 (Operasi Manual) | IO监控 (Monitor I/O) | 上胶复合 (Pengeleman & Laminasi) | 中文 (Bahasa)'],
              ['Tombol Keypad Virtual', 'DEL / ESC / HELP / END / Enter (↵)', 'DEL: Hapus isi | ESC: Batal & tutup keyboard | HELP: Bantuan | END: Selesai & keluar | ↵: Konfirmasi nilai input | ⊗: Tutup']
            ]
          }
        ],
        diagrams: [
          {
            id: 'fig-28',
            figureNumber: 'Gambar 4-1',
            title: 'Tampilan Layar Utama HMI ZODE & Papan Ketik Numerik Virtual',
            imageUrl: '/assets/zode-manual/fig_28_hmi_main_keypad.png',
            caption: 'Layar kontrol utama HMI ZODE menampilkan gauge kecepatan (0–130 m/menit), data penghitung lembar/ketebalan, tombol kendali unit, dan papan ketik numerik virtual.',
            annotations: [
              { label: '当前速度 / 设定速度', meaning: 'Kecepatan Aktual (pak/menit) & Target Kecepatan (meter/menit)' },
              { label: '当前张数 / 纸张厚度 / 目标张数', meaning: 'Jumlah Lembar Saat Ini / Ketebalan Kertas (mm) / Target Lembar per Pak' },
              { label: 'DEL / ESC / HELP / END / ↵', meaning: 'Tombol Hapus, Batal, Bantuan, Selesai Keluar, dan Konfirmasi Input Angka' }
            ]
          }
        ]
      },
      {
        id: 'sec-4-2',
        code: '4.2',
        title: 'Daftar Fungsi Halaman Utama HMI (Main Interface Reference)',
        sourcePages: 'Hal. 89–90 (PDF Hal. 92–93)',
        summary: 'Penjelasan setiap parameter penghitung, status sistem, serta tombol operasi yang muncul pada antarmuka utama operator.',
        tables: [
          {
            title: 'Kamus Fungsi Parameter & Tombol Kontrol Antarmuka Utama',
            headers: ['Nama Menu / Parameter Asli', 'Terjemahan Bahasa Indonesia', 'Penjelasan Fungsi Operasional'],
            rows: [
              ['清零 (Reset)', 'Reset Penghitung (Nol)', 'Mengatur ulang jumlah hitungan lembar/pak saat ini menjadi 0'],
              ['当前速度 (Current Speed)', 'Kecepatan Aktual', 'Menunjukkan kecepatan putar/produksi mesin yang sedang berjalan saat ini'],
              ['速度给定 (Speed Setting)', 'Pengaturan Target Kecepatan', 'Menampilkan nilai target kecepatan jalan mesin yang ditetapkan operator'],
              ['产品速度 (Product Speed)', 'Kecepatan Produk (pak/menit)', 'Menampilkan laju keluaran jumlah batang/tumpukan tisu jadi per menit'],
              ['当前片数 (Current Sheets)', 'Jumlah Lembar Saat Ini', 'Menampilkan jumlah lembar tarikan tisu yang sedang terkumpul'],
              ['当前片数设定 / 生产片数设定', 'Pengaturan Target Jumlah Lembar', 'Mengatur total jumlah tarikan/lembar per tumpukan produk (count target)'],
              ['产量累计条数', 'Akumulasi Produksi Shift', 'Menghitung total kumulatif batang/pak tisu yang sudah diproduksi dalam satu shift'],
              ['生产规格设定', 'Pengaturan Spesifikasi Produksi', 'Mengatur parameter ketebalan kertas agar penurunan meja penumpuk sinkron'],
              ['主机点动 (Host Inching)', 'Jog / Inching Mesin Utama', 'Menggerakkan mesin utama secara perlahan (inching) untuk pemasangan kertas/uji posisi'],
              ['系统状态 (System Status)', 'Status Sistem Mesin', 'Menampilkan status operasional, kesiapan interlock, atau kode gangguan aktif'],
              ['主机电机回零状态', 'Status Nol Motor Utama', 'Menunjukkan kesiapan dan posisi referensi nol jari penyangga dan jari kedua penarik kertas'],
              ['伺服手动 (Servo Manual)', 'Operasi Manual Motor Servo', 'Masuk ke halaman kontrol jog manual dan kalibrasi titik nol masing-masing sumbu servo'],
              ['辅助手动 (Auxiliary Manual)', 'Kontrol Manual Unit Bantu', 'Menguji secara manual silinder, katup udara, pembalik, dan konveyor saat mesin OFF'],
              ['速比调节 (Speed Ratio)', 'Penyetelan Rasio Kecepatan & Tegangan', 'Masuk ke halaman kalibrasi perbandingan kecepatan antar rol & kestabilan tegangan kertas'],
              ['分叠参数 (Stacking Parameters)', 'Parameter Penumpukan & Pemisahan', 'Masuk ke menu penyetelan ketebalan kertas, gerak cepat meja, dan langkah cakar pisah'],
              ['历史报警 (Alarm History)', 'Riwayat Gangguan & Alarm', 'Menampilkan catatan histori seluruh kode gangguan lengkap dengan waktu kejadian'],
              ['真空泵开/关', 'Pompa Vakum Hidup / Mati', 'Tombol start dan stop untuk menghidupkan/mematikan blower pompa hisap vakum'],
              ['前后断刀分合', 'Buka/Tutup Pisau Potong Depan-Belakang', 'Menggerakkan mekanisme buka-tutup silinder rol pisau potong depan dan belakang'],
              ['主机 (运行/停止)', 'Mesin Utama (Jalan / Berhenti)', 'Memulai atau menghentikan putaran produksi mesin utama'],
              ['输送运行', 'Operasi Otomatis Unit Konveyor', 'Mengaktifkan kendali otomatis unit keluaran (pra-press, pembalikan, pendorong)'],
              ['折叠系统回参考点', 'Kalibrasi Titik Referensi Rol Pelipat', 'Memutar rol pelipat secara otomatis untuk mencari sensor titik nol (homing)'],
              ['输送回零', 'Konveyor Kembali ke Posisi Siaga', 'Mengembalikan mekanisme pra-press, pembalik, dan pendorong ke posisi awal siap kerja']
            ]
          }
        ]
      },
      {
        id: 'sec-4-2-1',
        code: '4.2.1',
        title: 'Antarmuka Manual Servo (Servo Manual Interface)',
        sourcePages: 'Hal. 91 (PDF Hal. 94)',
        summary: 'Halaman kontrol manual untuk menggerakkan sumbu motor servo satu per satu, mengembalikan ke titik nol (Homing), menguji batas limit atas/bawah, serta menyalakan komponen pneumatik bantu secara manual.',
        bullets: [
          'Indikator status teratas menampilkan nilai sinkronisasi spindel utama (主轴 220), nama menu (手动操作 / Operasi Manual), serta tombol pengaktifan daya servo (伺服使能开 / Servo Enable Aktif).',
          'Setiap sumbu memiliki tombol putar maju/mundur manual, tombol kembali ke titik asal (原点), tombol konfirmasi titik nol (确定), pengaturan kecepatan jog (r/min), dan pembacaan koordinat posisi aktual (deg / nilai pulsa).'
        ],
        tables: [
          {
            title: 'Terjemahan Sumbu Motor Servo (Layar 1 - Hal. 91 / PDF 94)',
            headers: ['Nama Sumbu (Mandarin)', 'Arti Bahasa Indonesia', 'Tombol Kendali Tersedia', 'Contoh Kec. Manual & Posisi'],
            rows: [
              ['后爪', 'Cakar Belakang (Rear Claw)', '前进 (Maju) | 后退 (Mundur) | 原点 (Titik Nol) | 确定 (Konfirmasi Nol)', '20 r/min | 0.0 deg'],
              ['翻转', 'Unit Pembalik (Flipper / Reversing)', '正转 (Putar Maju) | 反转 (Putar Mundur) | 原点 (Titik Nol)', '30 r/min | 0.0 deg'],
              ['1#后架', 'Rak Belakang #1 (Unwinding Stand 1)', '正转 (Putar Maju) | 反转 (Putar Mundur)', '100 r/min | 222'],
              ['2#后架', 'Rak Belakang #2 (Unwinding Stand 2)', '正转 (Putar Maju) | 反转 (Putar Mundur)', '100 r/min | 224'],
              ['承纸爪', 'Cakar Penyangga Kertas (Receiving Claw)', '前进 (Maju) | 后退 (Mundur) | 原点 (Titik Nol) | 确定 (Konfirmasi Nol)', '30 r/min | 1.8 deg']
            ]
          },
          {
            title: 'Terjemahan Tombol Uji Manual Pneumatik & Motor Bantu (Layar 2 - PDF Hal. 94)',
            headers: ['Label Asli (Mandarin)', 'Arti Bahasa Indonesia', 'Fungsi Pengujian Manual'],
            rows: [
              ['压纸吹气', 'Tiupan Udara Press Kertas', 'Menguji katup tiupan udara untuk menstabilkan kertas sebelum dipress'],
              ['防边吹气', 'Tiupan Udara Anti-Tepi Melipat', 'Menguji tiupan samping agar tepi tisu tidak menekuk ke dalam'],
              ['挡纸', 'Penahan Kertas (Baffle)', 'Menggerakkan silinder penyekat penahan tumpukan kertas'],
              ['推纸', 'Pendorong Kertas (Pusher)', 'Menguji silinder pendorong tumpukan keluar ke konveyor'],
              ['拨纸气缸', 'Silinder Pengungkit Kertas', 'Menggerakkan jari pengungkit/pemisah lembaran secara manual'],
              ['推纸升降', 'Naik-Turun Pendorong Kertas', 'Mengangkat atau menurunkan mekanisme pendorong kertas'],
              ['压纸', 'Silinder Penekan Kertas', 'Menggerakkan pelat press tumpukan kertas naik atau turun'],
              ['翻转', 'Unit Pembalik Tumpukan', 'Menguji putaran atau silinder pembalik posisi tumpukan 90°/180°'],
              ['输送带 / 输送带2', 'Sabuk Konveyor 1 / Konveyor 2', 'Menjalankan sabuk konveyor keluaran 1 atau 2 secara manual'],
              ['理料变频 1 / 2 / 3', 'Inverter Penata Bahan 1 / 2 / 3', 'Menguji putaran motor penata tumpukan bahan tahap 1, 2, dan 3'],
              ['分纸吹气', 'Tiupan Udara Pemisah Kertas', 'Menguji hembusan udara saat pemisahan tumpukan antar pak'],
              ['主页 / 上一页', 'Beranda / Halaman Sebelumnya', 'Kembali ke layar utama atau mundur ke halaman layar servo 1']
            ]
          }
        ],
        diagrams: [
          {
            id: 'fig-29',
            figureNumber: 'Gambar 4-2',
            title: 'Layar Pengoperasian Manual Servo & Tombol Uji Bantu',
            imageUrl: '/assets/zode-manual/fig_29_hmi_servo_manual.png',
            caption: 'Dua halaman layar Manual Operation: Halaman 1 untuk kendali jog & titik nol 5 sumbu servo; Halaman 2 untuk uji manual katup tiup, silinder, pembalik, dan konveyor.',
            annotations: [
              { label: '后爪 / 翻转 / 承纸爪', meaning: 'Sumbu servo Cakar Belakang, Pembalik, dan Cakar Penyangga Kertas' },
              { label: '1#后架 / 2#后架', meaning: 'Kendali putaran pengurai Rak Belakang #1 dan Rak Belakang #2' },
              { label: '压纸 / 推纸 / 输送带', meaning: 'Tombol uji silinder Penekan, Pendorong, dan Sabuk Konveyor' }
            ]
          }
        ]
      },
      {
        id: 'sec-4-2-2',
        code: '4.2.2',
        title: 'Antarmuka Pengaturan Bantu & Pengaturan Waktu (Auxiliary & Timers)',
        sourcePages: 'Hal. 92 (PDF Hal. 95)',
        summary: 'Mengatur posisi langkah cakar penyangga/cakar belakang, tiupan udara, penyemprotan kabut air, penahan statis, serta seluruh timer tunda kerja mekanisme keluaran pasca-lipat.',
        callouts: [
          {
            level: 'warning',
            title: 'PERINGATAN KESELAMATAN & PENGUNCIAN PARAMETER PABRIK',
            items: [
              'Operasi manual hanya boleh dilakukan oleh personel berkualifikasi yang telah terlatih. Setiap gerakan memiliki urutan interlock mekanik untuk mencegah tabrakan dan kerusakan komponen.',
              'Seluruh nilai pada layar telah disetel optimal oleh teknisi pabrik sebelum pengiriman. DILARANG mengubah parameter di kotak merah (terutama parameter Cakar Belakang & Penyemprotan) secara sembarangan!'
            ]
          }
        ],
        tables: [
          {
            title: 'Layar 1 — Parameter Pengguna Cakar & Angkat (用户参数)',
            headers: ['Kelompok', 'Label Asli (Mandarin)', 'Arti Bahasa Indonesia', 'Contoh Nilai Standar Pabrik'],
            rows: [
              ['承纸爪 (Cakar Penyangga)', '当前位置 / 前进速度 / 回退速度 / 前进位置', 'Posisi Aktual / Kec. Maju / Kec. Mundur / Posisi Maju', '1.8° | 10% | 10% | 73.0°'],
              ['后爪升降 (Naik-Turun Cakar Belakang)', '当前位置 / 上升速度 / 下降速度 / 上升位置', 'Posisi Aktual / Kec. Naik / Kec. Turun / Posisi Naik Maks.', '489.6 mm | 33% | 20% | 500.0 mm'],
              ['后爪升降 (Jarak Kerja)', '接纸间距 / 压纸间距 / 后爪提前退', 'Jarak Terima Kertas / Jarak Press Kertas / Mundur Dini Cakar Belakang', '-5.0 mm | -20.0 mm | 240.0 mm'],
              ['后爪 [Kotak Merah - Hati-hati!]', '当前位置 / 前进速度 / 回退速度', 'Posisi Aktual / Kec. Maju / Kec. Mundur Cakar Belakang', '-0.0° | 30% | 30%'],
              ['后爪 [Kotak Merah - Posisi Kritis]', '半折位置 / 全折位置 / 折边吹气 / 吹气时间 / 夹纸位置', 'Posisi Setengah Lipat / Posisi Lipat Penuh / Tiupan Lipat / Waktu Tiup / Posisi Penjepit', '30.0° | 24.0° | 10.0° | 0.8 S | 17.0°']
            ]
          },
          {
            title: 'Layar 2 — Pengaturan Timer Urutan Keluaran (时间设置)',
            headers: ['Kolom Kiri (Mandarin & Indonesia)', 'Nilai Contoh', 'Kolom Kanan (Mandarin & Indonesia)', 'Nilai Contoh'],
            rows: [
              ['出纸延时 — Waktu Tunda Keluar Kertas', '0.2 S', '推纸下降时间 — Waktu Turun Pendorong Kertas', '1.0 S'],
              ['压纸到位延时 — Tunda Posisi Tepat Press Kertas', '0.3 S', '推纸前进时间 — Waktu Maju Pendorong Kertas', '0.7 S'],
              ['压纸时间 — Durasi Penekanan/Press Kertas', '1.0 S', '推纸上升时间 — Waktu Naik Pendorong Kertas', '0.5 S'],
              ['挡料下降延时 — Tunda Turun Penahan Bahan', '0.9 S', '推纸后退时间 — Waktu Mundur Pendorong Kertas', '0.5 S'],
              ['夹纸到位延时 — Tunda Posisi Tepat Penjepit Kertas', '0.2 S', '皮带来料延时 — Tunda Sensor Bahan Datang Konveyor', '0.3 S'],
              ['翻转气缸时间 — Waktu Kerja Silinder Pembalik', '0.7 S', '堵料停机时间 — Batas Waktu Macet Hentikan Mesin', '8.0 S'],
              ['推纸到位延时 — Tunda Posisi Tepat Pendorong', '0.2 S', '堵料超时停机时间 — Timeout Maks. Macet Total', '200.0 S'],
              ['喷雾时间 [Kotak Merah] — Durasi Semprot Kabut Air', '0.0 S', '侧出出纸时间 — Waktu Keluar Kertas Jalur Samping', '4.0 S'],
              ['喷雾间隔 / 启动速度 — Interval & Kec. Mulai Semprot', '0.0 S / 0 m/min', '侧出堵料 — Batas Waktu Macet Jalur Keluar Samping', '8.0 S']
            ],
            note: 'Contoh fungsi: "Waktu Tunda Turun Silinder Press" adalah jeda waktu setelah sensor fotolistrik mendeteksi tumpukan tisu sebelum pelat press turun menekan. "Waktu Press" adalah lamanya pelat press menahan tumpukan tisu.'
          }
        ],
        diagrams: [
          {
            id: 'fig-30',
            figureNumber: 'Gambar 4-3',
            title: 'Layar Parameter Cakar Bantu (用户参数) & Pengaturan Timer (时间设置)',
            imageUrl: '/assets/zode-manual/fig_30_hmi_aux_timers.png',
            caption: 'Dua halaman pengaturan bantu HMI. Parameter di dalam kotak merah merupakan nilai presisi pabrik.',
            annotations: [
              { label: '承纸爪 / 后爪升降 / 后爪', meaning: 'Kecepatan & sudut posisi Cakar Penyangga dan Cakar Belakang' },
              { label: '压纸 / 挡料 / 推纸 / 翻转 时间', meaning: 'Pengaturan waktu tunda dan durasi siklus press, tahan, dorong, dan balik' },
              { label: '喷雾时间 / 间隔 / 启动速度', meaning: 'Kontrol durasi, interval, dan kecepatan minimum penyemprot kabut air' }
            ]
          }
        ]
      },
      {
        id: 'sec-4-2-3',
        code: '4.2.3',
        title: 'Antarmuka Pengaturan Parameter Penumpukan & Pemisahan (Stacking Parameters)',
        sourcePages: 'Hal. 93 (PDF Hal. 96)',
        summary: 'Mengatur profil kurva turun cepat meja penumpuk kertas (承纸台), kecepatan angkat/turun bertingkat, akselerasi dini sebelum jumlah lembar tercapai, dan titik pemicu pemisahan lembar (分叠参数).',
        callouts: [
          {
            level: 'caution',
            title: 'PERHATIAN PENYETELAN PARAMETER PENUMPUKAN',
            items: [
              'Seluruh parameter penumpukan telah dikalibrasi optimal di pabrik sebelum mesin dikirim. Jangan mengubah angka pemicu maupun kurva turun cepat tanpa supervisi teknisi ahli.'
            ]
          }
        ],
        tables: [
          {
            title: 'Layar 1 & 2 — Parameter Meja Penumpuk (承纸) & Pemisahan Tumpukan (分叠参数)',
            headers: ['Label Asli (Mandarin)', 'Terjemahan Bahasa Indonesia', 'Contoh Nilai / Catatan'],
            rows: [
              ['当前位置 / 上升速度 / 下降速度', 'Posisi Aktual Meja / Kec. Naik / Kec. Turun', '0.8 mm | 40% | 15%'],
              ['上升位置 / 接纸间距 / 接纸速度', 'Posisi Naik Atas / Jarak Terima Kertas / Kec. Terima', '585.0 mm | 25.0 mm | 10%'],
              ['压纸吹气 / 吹气时间', 'Posisi Tiupan Press Kertas / Durasi Tiup', '270.0 mm | 0.8 S'],
              ['等待位置 / 顶升速度 / 顶升距离', 'Posisi Tunggu / Kec. Dorong Naik / Jarak Dorong Naik', '300.0 mm | 10% | 25.0 mm'],
              ['下降速度1 & 距离 / 下降速度2 & 距离', 'Kec. Turun Tahap 1 & Jarak / Kec. Turun Tahap 2 & Jarak', '8% & -96.0 mm | 10% & -100.0 mm'],
              ['加速提前 / 加速比例', 'Akselerasi Dini (Lembar Sebelum Target) / Rasio Akselerasi', '3 lembar | 300.0%'],
              ['承纸快降 (Kurva Kiri)', 'Profil Penurunan Cepat Meja Penumpuk (Sudut Awal - Puncak - Akhir)', '-144.0° | -50.0° | 288.0°'],
              ['顶升 关 / 分段1下降 关 / 分段2下降 关', 'Sakelar Dorong Naik / Turun Bertahap 1 / Turun Bertahap 2', 'Status Aktif (Hijau) / Nonaktif (Biru)'],
              ['分纸吹气 / 吹气停留时间', 'Durasi Tiupan Pemisah Kertas / Waktu Tahan Tiupan', '1.0 S | 0.0 S'],
              ['承纸台快降触发片数 [分叠参数]', 'Jumlah Lembar Pemicu Turun Cepat Meja Penumpuk', '-0.720 lembar (relatif target)'],
              ['承纸台快降过程片数 [分叠参数]', 'Rentang Lembar Selama Proses Turun Cepat Meja', '1.800 lembar'],
              ['前爪击出触发片数 [分叠参数]', 'Jumlah Lembar Pemicu Hentakan Keluar Cakar Depan', '-0.650 lembar'],
              ['前爪击出过程片数 [分叠参数]', 'Rentang Lembar Selama Hentakan Cakar Depan', '1.700 lembar'],
              ['参数微调 / 返回', 'Tombol Penyetelan Halus Parameter / Kembali', 'Masuk menu fine-tuning atau kembali']
            ]
          }
        ],
        diagrams: [
          {
            id: 'fig-31',
            figureNumber: 'Gambar 4-4',
            title: 'Layar Parameter Meja Penumpuk (承纸) & Pemisahan Lembar (分叠参数)',
            imageUrl: '/assets/zode-manual/fig_31_hmi_stacking.png',
            caption: 'Layar pengaturan gerak bertingkat meja penumpuk kertas beserta grafik sinkronisasi sudut pemicu pemisahan.',
            annotations: [
              { label: '承纸快降', meaning: 'Kurva penurunan cepat meja penerima saat pergantian tumpukan tisu' },
              { label: '分叠参数 (-0.720 / 1.800)', meaning: 'Titik picu & durasi siklus pemisahan antara cakar depan dan meja penerima' }
            ]
          }
        ]
      },
      {
        id: 'sec-4-2-4',
        code: '4.2.4 & 4.2.5',
        title: 'Antarmuka Pengaturan Koordinat (Coordinate) & Rasio Kecepatan (Speed Ratio)',
        sourcePages: 'Hal. 94 (PDF Hal. 97)',
        summary: 'Mengatur posisi koordinat unit pembalik serta cakar depan, ditambah pengaturan rasio perbandingan kecepatan antara mesin utama, rak belakang, rol embossing, dan unit laminasi lem.',
        bullets: [
          'Prinsip Tombol Rasio Kecepatan (松 vs 紧): Menyentuh tombol 松 (LONGGAR) akan MENAIKKAN nilai angka rasio kecepatan sehingga tarikan kertas lebih kendor/longgar; menyentuh tombol 紧 (KENCANG) akan MENURUNKAN nilai angka rasio sehingga tegangan kertas lebih kencang/tertarik. Menahan tombol akan mengubah nilai secara kontinu.'
        ],
        tables: [
          {
            title: 'Tabel Parameter Koordinat (4.2.4) & Rasio Kecepatan Mesin Utama / Laminasi (4.2.5)',
            headers: ['Kelompok Halaman', 'Parameter Asli (Mandarin)', 'Arti Bahasa Indonesia & Nilai Contoh'],
            rows: [
              ['4.2.4 翻转 (Pembalik)', '当前位置 / 翻转速度 / 原点位置 / 原点 / 单步翻转', 'Posisi 0.0° | Kec. Pembalik 12% | Posisi Nol -3.0° | Tombol Homing | Balik 1 Langkah'],
              ['4.2.4 前爪升降 (Angkat Cakar Depan)', '当前位置 / 上升速度 / 下降速度 / 上升位置 / 回退距离', 'Posisi 104.6 mm | Kec. Naik 50% | Kec. Turun 50% | Posisi Naik 105.0 mm | Jarak Mundur -10.0 mm'],
              ['4.2.4 前爪 (Cakar Depan)', '当前位置 / 前进速度 / 回退速度 & 曲线', 'Posisi 0.1° | Kec. Maju 50% | Kec. Mundur 50% | Kurva sinkron sudut: 45.5 (-108.0° s.d. 288.0°)'],
              ['4.2.5 主机设置 Layar 1', '1#后架启用 / 2#后架启用 / 送纸辊停用', 'Rak Belakang #1 Aktif (106.50) | Rak Belakang #2 Aktif (107.00) | Rol Pengumpan (10.00) + Tombol 正转/反转'],
              ['4.2.5 主机设置 Layar 1', '压花1停用 / 压花2停用 / 6#-8#后架停用', 'Embossing 1 (98.00) | Embossing 2 (98.00) | Rak Belakang #6/#7/#8 (0.00)'],
              ['4.2.5 主机设置 Layar 2', '压花辊停用 / 压纹辊1停用 / 压纹辊2停用', 'Rol Emboss (78.00) | Rol Tekstur 1 (47.50) | Rol Tekstur 2 (47.50)'],
              ['4.2.5 主机设置 Layar 2', '上胶复合1启用 / 网纹辊1启用 / 上胶复合2启用 / 网纹辊2启用 / 压辊8停用', 'Lem Laminasi 1 (79.40) | Rol Anilox 1 (81.00) | Lem Laminasi 2 (78.40) | Rol Anilox 2 (100.00) | Rol Press 8 (100.00)']
            ]
          }
        ],
        diagrams: [
          {
            id: 'fig-32',
            figureNumber: 'Gambar 4-5',
            title: 'Layar Parameter Koordinat (Pembalik & Cakar Depan) serta Rasio Kecepatan Rol',
            imageUrl: '/assets/zode-manual/fig_32_hmi_coord_speed.png',
            caption: 'Tiga layar pengaturan: Koordinat Pembalik & Cakar Depan, Rasio Kecepatan Rak Belakang/Emboss (1), dan Rasio Kecepatan Pengeleman/Anilox (2).',
            annotations: [
              { label: '松 (Longgar) / 紧 (Kencang)', meaning: 'Naikkan angka untuk melonggarkan kertas; turunkan angka untuk mengencangkan kertas' },
              { label: '上胶复合1/2 & 网纹辊1/2', meaning: 'Rasio putaran rol laminasi lem & rol anilox pengambil lem' }
            ]
          }
        ]
      },
      {
        id: 'sec-4-2-6',
        code: '4.2.6',
        title: 'Antarmuka Pengaturan Alarm, Riwayat Gangguan & Monitor I/O (1/2/3)',
        sourcePages: 'Hal. 95 (PDF Hal. 98)',
        summary: 'Layar untuk mengaktifkan/menonaktifkan deteksi sensor alarm, memantau riwayat kode gangguan, serta mendiagnosis sinyal masukan PLC (IO监控) secara real-time untuk mempercepat pelacakan sensor rusak.',
        bullets: [
          'Layar Riwayat Gangguan menampilkan seluruh pesan kesalahan lengkap dengan kode gangguan, waktu kejadian, dan deskripsi masalah agar teknisi cepat memulihkan mesin.',
          'Pada layar Pengaturan Alarm (报警设置), kotak HIJAU (开) berarti fungsi aktif sedangkan BIRU (关) berarti nonaktif. Pada layar Monitor I/O (IO监控), indikator hijau terang menandakan sinyal masukan PLC sedang aktif (ON).'
        ],
        tables: [
          {
            title: 'Sakelar Pengaturan Alarm (报警设置 — 17 Fitur Deteksi)',
            headers: ['Kolom Kiri (Deteksi Kertas)', 'Kolom Tengah (Keselamatan & Fungsi)', 'Kolom Kanan (Keluaran & Lem)'],
            rows: [
              ['切纸连纸检测 — Deteksi Kertas Tersambung saat Potong', '刀辊开机检测 — Deteksi Posisi Rol Pisau saat Start', '喷雾 — Penyemprot Kabut Air'],
              ['主机断纸检测 — Deteksi Putus Kertas Mesin Utama', '风机开机检测 — Deteksi Blower Aktif saat Start', '后爪夹纸 (开) — Penjepit Kertas Cakar Belakang [AKTIF]'],
              ['压花断纸检测 — Deteksi Putus Kertas Unit Embossing', '堵料自启动 — Auto-Start setelah Macet Dibersihkan', '侧出皮带反转 — Putar Balik Konveyor Keluar Samping'],
              ['1#后架断纸检测 — Deteksi Putus Kertas Rak Belakang #1', '静音风机 (开) — Blower Senyap/Silent Blower [AKTIF]', '侧出纸 — Mode Keluar Kertas Jalur Samping'],
              ['2#后架断纸检测 — Deteksi Putus Kertas Rak Belakang #2', '输送带反转 — Putar Balik Sabuk Konveyor Utama', '胶水检测 — Deteksi Sensor Ketinggian Lem'],
              ['测试 — Mode Uji Sensor / Tes', '安全门 — Interlock Sensor Pintu Pengaman', '主页 — Kembali ke Beranda']
            ]
          },
          {
            title: 'Tabel Lengkap Monitor Sinyal Input PLC: IO监控-输入 1 (0X00–0X35)',
            headers: ['Alamat', 'Label Asli & Arti Indonesia', 'Alamat', 'Label Asli & Arti Indonesia', 'Alamat', 'Label Asli & Arti Indonesia'],
            rows: [
              ['0X00', '1后架断纸检测 — Putus Kertas Rak #1', '0X12', '右急停 — E-Stop Sisi Kanan', '0X24', '后切刀到位 — Pisau Belakang Tepat'],
              ['0X01', '2后架断纸检测 — Putus Kertas Rak #2', '0X13', '主机启动按钮 — Tombol Start Utama', '0X25', '压纸缩回到位 — Press Mundur Penuh'],
              ['0X02', '主机断纸 — Putus Kertas Mesin Utama', '0X14', '主机停止按钮 — Tombol Stop Utama', '0X26', '挡纸气缸伸出感应 — Penahan Kertas Maju'],
              ['0X03', '安全门 — Sensor Pintu Pengaman', '0X15', '主机点动按钮 — Tombol Jog Utama', '0X27', '挡纸气缸缩回感应 — Penahan Kertas Mundur'],
              ['0X04', '压花断纸 — Putus Kertas Unit Emboss', '0X16', '侧出纸堵料 — Macet Keluar Samping', '0X30', '输送带过载 — Overload Konveyor 1'],
              ['0X05', '(Cadangan / Kosong)', '0X17', '前切刀到位 — Pisau Depan Tepat', '0X31', '输送带2过载 — Overload Konveyor 2'],
              ['0X06', '压花急停 — E-Stop Unit Embossing', '0X20', '后架急停 — E-Stop Rak Belakang', '0X32', '推纸缩回1 — Pendorong Mundur 1'],
              ['0X07', '压花点动 — Tombol Jog Unit Emboss', '0X21', '后架点动 — Tombol Jog Rak Belakang', '0X33', '翻转出料光电 — Sensor Keluar Pembalik'],
              ['0X10', '侧板急停 — E-Stop Panel Samping', '0X22', '压纸光电 — Sensor Press Kertas', '0X34', '推纸缩回2 — Pendorong Mundur 2'],
              ['0X11', '左急停 — E-Stop Sisi Kiri', '0X23', '来压光电 — Sensor Kertas Pra-Press', '0X35', '主机变频故障 — Gangguan Inverter Utama']
            ]
          },
          {
            title: 'Tabel Lengkap Monitor Sinyal Input PLC: IO监控-输入 2 & 3 (0X36–2X17)',
            headers: ['Alamat', 'Label Asli & Arti Indonesia', 'Alamat', 'Label Asli & Arti Indonesia', 'Alamat', 'Label Asli & Arti Indonesia'],
            rows: [
              ['0X36', '理料1变频故障 — Inv. Penata Bahan 1', '1X05', '来料推纸光电 — Sensor Pemicu Dorong', '1X16', '理料1变频故障 — Inv. Penata Bahan 1'],
              ['0X37', '理料2变频故障 — Inv. Penata Bahan 2', '1X06', '热继电器故障 — Relai Overload Termal', '1X17', '复位 — Tombol Reset Gangguan'],
              ['0X40', '后压辊变频故障 — Inv. Rol Press Blk.', '1X07', '风机主电路启动 — Kontaktor Utama Blower', '2X00', '上胶复合1变频故障 — Inv. Lem Laminasi 1'],
              ['0X41', '出纸平台出纸检测1 — Sensor Meja Keluar 1', '1X10', '风机三角形启动 — Kontaktor Delta Blower', '2X01', '网纹辊1变频故障 — Inv. Rol Anilox 1'],
              ['0X42', '出纸平台出纸检测2 — Sensor Meja Keluar 2', '1X11', '风机星形启动 — Kontaktor Star Blower', '2X02', '复合组1点动 — Jog Unit Laminasi 1'],
              ['0X43', '切纸断纸检测 — Putus Kertas Potong', '1X12', '拨纸伸出1 — Pengungkit Kertas Maju 1', '2X03/13', '复合组1/2急停 — E-Stop Unit Laminasi 1/2'],
              ['1X00', '翻转原点 — Titik Nol Unit Pembalik', '1X13', '拨纸伸出2 — Pengungkit Kertas Maju 2', '2X04/14', '复合组1/2液位低 — Level Lem Unit 1/2 Rendah'],
              ['1X01', '夹纸张开到位 — Penjepit Buka Penuh', '1X14', '前压辊变频故障 — Inv. Rol Press Depan', '2X05/06', '复合组1断纸1/2 — Putus Kertas Laminasi 1'],
              ['1X02', '堵料停机光电 — Sensor Stop Macet', '1X15', '后压辊变频故障 — Inv. Rol Press Blk.', '2X10/11', '上胶2 / 网纹辊2变频故障 — Inv. Lem/Anilox 2'],
              ['1X03/04', '传送到位 / 来料光电 — Tiba & Bahan Datang', '2X12', '复合组2点动 — Jog Unit Laminasi 2', '2X15/16', '复合组2断纸1/2 — Putus Kertas Laminasi 2']
            ]
          }
        ],
        diagrams: [
          {
            id: 'fig-33',
            figureNumber: 'Gambar 4-6',
            title: 'Layar Pengaturan Alarm (报警设置) & Tiga Layar Monitor Input I/O (1/2/3)',
            imageUrl: '/assets/zode-manual/fig_33_hmi_alarm_io.png',
            caption: 'Antarmuka konfigurasi deteksi sensor alarm (atas) serta monitor sinyal masukan PLC 0X00–2X17 (bawah) untuk pemeriksaan kabel dan sensor.',
            annotations: [
              { label: '报警设置', meaning: '17 sakelar aktivasi sensor deteksi putus kertas, pintu pengaman, macet, dan lem' },
              { label: 'IO监控-输入 1 / 2 / 3', meaning: 'Status real-time sinyal input E-Stop, tombol kontrol, sensor fotolistrik, dan inverter' }
            ]
          }
        ]
      },
      {
        id: 'sec-4-3',
        code: '4.3',
        title: 'Panduan Lengkap Pemecahan Masalah Umum & Kualitas Produk (Troubleshooting 4.3.1–4.3.8)',
        sourcePages: 'Hal. 96–103 (PDF Hal. 99–106)',
        summary: 'Tabel diagnosis 8 kategori gangguan operasional mulai dari alarm elektrikal umum, kegagalan pemotongan pisau, goresan pada produk jadi, hingga lipatan buruk atau robek.',
        callouts: [
          {
            level: 'tip',
            title: 'ATURAN WAJIB SETELAH MENGATASI GANGGUAN',
            items: [
              'Ketika lampu indikator gangguan menyala, setelah seluruh sumber masalah selesai diperbaiki, tekan tombol RESET GANGGUAN (故障复位 / Abnormal Reset) pada panel HMI untuk memulihkan status mesin sebelum melanjutkan operasi.'
            ]
          }
        ],
        tables: [
          {
            title: '4.3.1 Gangguan Umum Mesin (General Failures — 14 Poin)',
            headers: ['No.', 'Jenis Gangguan', 'Penyebab Kemungkinan', 'Solusi / Tindakan Perbaikan'],
            rows: [
              ['1', 'Berhenti Darurat (Emergency Stop)', 'Tombol Emergency Stop sedang tertekan sehingga menghentikan mesin.', 'Ikuti petunjuk pada layar HMI untuk menemukan tombol E-Stop yang tertekan, putar lepas untuk mereset, lalu nyalakan kembali mesin.'],
              ['2', 'Beban Berlebih (Overload)', 'Terjadi beban berlebih (overload) pada pompa vakum atau motor sabuk konveyor.', 'Periksa ketegangan sabuk penggerak dan kondisi pompa vakum; setel ulang tegangan sabuk agar tidak macet atau selip.'],
              ['3', 'Kesalahan Inverter (Inverter Error)', 'Kesalahan inverter motor utama (motor overload).', 'Periksa apakah kabel encoder putus atau kopling penggerak (coupling) mengalami patah/retak.'],
              ['4', 'Motor Servo Bermasalah', 'Kesalahan servo meja pengeluaran kertas, limit servo terpicu, atau jari penumpuk rusak.', 'Jika motor overload, matikan daya listrik total lalu nyalakan ulang; setel ulang posisi atau ganti jari penumpuk yang rusak.'],
              ['5', 'Tekanan Angin Kurang', 'Suplai tekanan udara kompresor di bawah standar kerja.', 'Perbesar ukuran pipa suplai udara, periksa tekanan pada regulator, dan naikkan putaran/tekanan pompa suplai udara.'],
              ['6', 'Penutup Pengaman (Safety Cover)', 'Penutup pelindung belum tertutup rapat atau sensor limit switch rusak.', 'Tutup rapat seluruh penutup pengaman; ganti sensor limit switch apabila rusak.'],
              ['7', 'Kertas Putus (Paper Break)', 'Kualitas gulungan kertas dasar (jumbo roll) kurang baik atau rapuh.', 'Periksa kondisi kertas dasar dan atur ulang tegangan kertas (tension) pada layar rasio kecepatan.'],
              ['8', 'Deteksi Kertas Macet (Paper Jam)', 'Umpan jalur masuk kertas tidak lancar atau terlipat.', 'Keluarkan tumpukan macet dan masukkan ulang lembaran kertas dasar ke jalur rol dengan rapi.'],
              ['9', 'Kesalahan Potong Kertas', 'Permukaan kontak pisau bawah buruk; pisau/roda pisau aus; kurang oli pisau; atau mekanisme ambil kertas otomatis tidak tepat.', '1) Setel pisau atau turunkan roda pisau bawah. 2) Ganti unit pelumas, nosel oli, dan kain flanel pelumas. 3) Setel/ganti pemisah kertas depan-belakang serta perbaiki data parameternya.'],
              ['10', 'Kesalahan Sinkronisasi Waktu (Timing Error)', 'Saat serah-terima tumpukan, gerakan penurunan belum selesai; jari tidak menyentuh produk; posisi sensor proximity salah; sakelar otomatis silinder utama bermasalah.', '1) Kurangi kecepatan jalur (m/menit) atau setel/ganti pemicu & jari pemisah depan. 2) Setel atau ganti sensor proximity. 3) Ubah besar tekanan angin dan setel katup cekik (throttle valve).'],
              ['11', 'Koneksi Online Putus (Komunikasi)', 'Koneksi kabel komunikasi PLC/HMI longgar atau kabel rusak.', 'Sambungkan ulang konektor dengan benar; perbaiki atau ganti kabel komunikasi.'],
              ['12', 'Daya Baterai PLC Rendah', 'Indikator baterai PLC menyala karena tegangan baterai cadangan melemah.', 'Ganti baterai PLC maksimal dalam 1 bulan setelah lampu peringatan menyala; lakukan penggantian rutin setiap 5 tahun.'],
              ['13', 'Parameter Tidak Normal', 'Kesalahan input pada pengaturan detail, pengaturan lanjutan, atau pengaturan awal.', 'Periksa dan sesuaikan kembali setiap nilai parameter pada menu HMI.'],
              ['14', 'Kertas Dasar Habis (Out of Paper)', 'Gulungan jumbo roll pada rak belakang telah habis.', 'Pasang dan sambungkan gulungan kertas dasar baru pada rak belakang.']
            ]
          },
          {
            title: '4.3.2 Kegagalan Pemotongan Mesin Lipat (Cutting Failure — 6 Poin)',
            headers: ['No.', 'Gejala Gangguan', 'Tindakan Perbaikan'],
            rows: [
              ['1', 'Ketajaman pisau atas dan pisau bawah menurun / tumpul.', 'Ganti bilah pisau pemotong dengan unit pisau yang baru.'],
              ['2', 'Sebagian lebar kertas tidak terpotong tuntas karena tekanan masuk pisau atas/bawah di area tersebut kurang dalam.', 'Putar sudut poros pisau atas (top blade) atau naik/turunkan slider dudukan poros pisau untuk menambah kedalaman potong.'],
              ['3', 'Hasil potongan buruk akibat kekurangan oli pelumas pisau.', 'Segera tambahkan minyak pelumas putih (food-grade white oil) pada kain flanel pelumas pisau.'],
              ['4', 'Terdapat celah bebas (backlash) berlebih pada roda gigi penggerak pisau atas dan pisau bawah.', 'Setel dan rapatkan kembali celah kerja (backlash) roda gigi penggerak pisau.'],
              ['5', 'Pemotongan buruk secara acak akibat timing putaran antara rol pisau atas dan rol pisau bawah tidak sinkron.', 'Lakukan kalibrasi dan penyetelan ulang timing fasa antara rol pisau atas dan bawah.'],
              ['6', 'Lubang hisap vakum pada permukaan rol pisau bawah tersumbat oleh debu kertas.', 'Bersihkan dan tiup seluruh debu kertas yang menyumbat lubang vakum pada permukaan rol pisau bawah.']
            ]
          },
          {
            title: '4.3.3 & 4.3.4 Goresan / Cacat pada Produk Jadi (Atas, Bawah & Bagian Dalam)',
            headers: ['Bagian Cacat', 'Penyebab Kemungkinan', 'Tindakan Perbaikan'],
            rows: [
              ['4.3.3 Atas/Bawah — 1', 'Jari penumpuk bengkok (jari penyangga, jari kedua, atau jari setengah lipat).', 'Luruskan/kalibrasi ulang kelurusan jari penumpuk atau ganti dengan komponen jari baru.'],
              ['4.3.3 Atas/Bawah — 2', 'Jepitan kertas terlalu kencang atau terlalu longgar sehingga tarikan tidak stabil.', 'Atur ulang tingkat ketegangan (tension) kertas pada parameter rasio kecepatan.'],
              ['4.3.3 Atas/Bawah — 3', 'Nilai parameter ketebalan kertas pada HMI disetel terlalu tinggi atau terlalu rendah.', 'Ubah parameter ketebalan kertas pada layar HMI agar sesuai ketebalan riil tumpukan.'],
              ['4.3.3 Atas/Bawah — 4', 'Alat penghilang listrik statis lemah sehingga muatan listrik statis di tisu sangat tinggi.', 'Perbaiki atau ganti batang penghilang statis; aktifkan sistem penyemprot kabut air (spray system).'],
              ['4.3.3 Atas/Bawah — 5', 'Katup solenoid pengendali jari setengah lipat bekerja tidak normal.', 'Periksa koil dan ganti katup solenoid pengendali jari penumpuk tersebut.'],
              ['4.3.3 Atas/Bawah — 6', 'Kualitas pemotongan tumpul/buruk sehingga tepi tertarik.', 'Lakukan penggantian pisau pemotong atau penyetelan ulang celah pisau.'],
              ['4.3.4 Bagian Dalam — 1', 'Ujung depan jari penumpuk bengkok atau mengalami cacat fisik/goresan.', 'Haluskan/perbaiki ujung jari yang rusak atau ganti unit jari tersebut.'],
              ['4.3.4 Bagian Dalam — 2', 'Ketidaktepatan timing antara gerakan jari dan rol pelipat menimbulkan goresan di dalam pak.', 'Setel ulang timing fasa kerja rol pelipat terhadap gerakan jari penumpuk.']
            ]
          },
          {
            title: '4.3.5 – 4.3.8 Masalah Kualitas Pelipatan: Lipatan Buruk, Tidak Rata, Terbalik & Tumpukan Sobek',
            headers: ['Kategori', 'Penyebab Utama', 'Solusi / Langkah Penyesuaian'],
            rows: [
              ['4.3.5 Lipatan Buruk — 1', 'Tinggi dan timing jari penumpuk tidak sinkron dengan rol pelipat.', 'Setel ulang ketinggian serta timing kerja jari penumpuk (stacking finger).'],
              ['4.3.5 Lipatan Buruk — 2', 'Nilai pengaturan ketebalan kertas tidak cocok dengan kondisi lipatan.', 'Periksa tepi lipatan kertas: jika terlalu rapat/kencang, NAIKKAN nilai setting; jika terlalu longgar, TURUNKAN nilai setting.'],
              ['4.3.5 Lipatan Buruk — 3', 'Jari penumpuk mengalami kerusakan fisik.', 'Ganti jari penumpuk yang rusak dengan unit baru.'],
              ['4.3.5 Lipatan Buruk — 4', 'Tekanan isap vakum tidak normal.', 'Perbaiki pompa vakum serta setel kecepatan roda penegang (tension pulley) dan rol pengumpan kertas.'],
              ['4.3.5 Lipatan Buruk — 5 & 6', 'Tegangan kertas terlalu longgar/kencang; atau posisi tepi kertas tidak sejajar dengan rol pelipat.', 'Setel ulang tegangan kertas (tension); geser posisi gulungan kertas dasar kiri-kanan di rak belakang.'],
              ['4.3.6 Lipatan Tidak Rata — 1', 'Lubang hisap udara pada rol pelipat tersumbat debu kertas.', 'Bersihkan debu kertas dan buka kembali seluruh lubang udara vakum pada rol pelipat.'],
              ['4.3.6 Lipatan Tidak Rata — 2', 'Panjang pemotongan tiap lembar tarikan tidak konstan/abnormal.', 'Atur posisi sabuk pada puli kerucut (cone pulley belt) untuk mengkalibrasi panjang tarik.'],
              ['4.3.6 Lipatan Tidak Rata — 3 & 4', 'Pisau atas & bawah tumpul; atau timing jari terhadap rol tidak tepat.', 'Kalibrasi atau ganti pisau atas & bawah; setel ulang timing rol pelipat.'],
              ['4.3.7 Melipat Terbalik — 1..3', 'Panjang potong per tarikan terlalu panjang; timing hisap vakum rol pelipat salah; atau timing jari tidak normal.', 'Setel sabuk puli kerucut; kalibrasi ulang posisi timing vakum rol pelipat; setel timing jari & rol pelipat.'],
              ['4.3.8 Tumpukan Sobek — 1 & 2', 'Timing hisap/mati angin rol pelipat salah; atau timing penjepit jari penyangga / jari kedua tidak tepat.', 'Kalibrasi timing vakum hisap & buang rol pelipat serta sinkronisasi waktu buka-tutup penjepit jari.']
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'bab-5',
    numberLabel: 'BAB 5',
    title: 'Proses Pemeliharaan & Persyaratan Pelumasan Berkala',
    subtitle: 'Sistem Pemeliharaan 5 Periode (Harian – Tahunan), Rencana Tahunan & Checklist Resmi 36 Item',
    sourcePages: 'Hal. 104–110 (PDF Hal. 107–113)',
    sections: [
      {
        id: 'sec-5-1',
        code: '5.1 & 5.2',
        title: 'Instruksi Umum Kebersihan & Pembagian Kategori Pemeliharaan Berkala',
        sourcePages: 'Hal. 104–105 (PDF Hal. 107–108)',
        summary: 'Kebersihan mesin sangat krusial untuk mencegah korosi mekanis dan kerusakan komponen elektronik. Pekerjaan pemeliharaan wajib dijadwalkan, dicatat, dan diarsipkan untuk memprediksi umur suku cadang.',
        bullets: [
          'Jaga Kebersihan Mesin: Debu kertas dan kelembapan dapat mempercepat korosi pada bagian mekanis maupun papan sirkuit elektronik. Jalankan jadwal pembersihan secara disiplin.',
          'Dokumentasi & Prediksi Suku Cadang: Catat setiap pelaksanaan inspeksi menggunakan tabel formulir resmi. Arsip catatan ini membantu manajemen pabrik merencanakan stok suku cadang sebelum komponen aus.',
          '5 Tingkat Kode Periode Pemeliharaan: [D] Harian (Daily) | [W] Mingguan (Weekly) | [M] Bulanan (Monthly) | [H] Semi-Tahunan / 6 Bulan (Half-yearly) | [Y] Tahunan (Annually).'
        ],
        tables: [
          {
            title: 'Templat Tabel Rencana Pemeliharaan Tahunan (Annual Maintenance Plan — Hal. 105)',
            headers: ['Periode Bulan', 'Estimasi Jam Kerja', 'Tanggal Rencana', 'Tanggal Pelaksanaan', 'Jam Kerja Aktual', 'Penanggung Jawab (PIC)'],
            rows: [
              ['01 – Januari s/d 05 – Mei (Bulanan)', '[Diisi Tim Maintenance]', 'DD/MM/YYYY', 'DD/MM/YYYY', '___ Jam', '[Nama Teknisi / Kepala Regu]'],
              ['06 – Juni & Pemeliharaan Semi-Tahunan (6 Bulan)', '[Diisi Tim Maintenance]', 'DD/MM/YYYY', 'DD/MM/YYYY', '___ Jam', '[Supervisi Maintenance]'],
              ['07 – Juli s/d 11 – November (Bulanan)', '[Diisi Tim Maintenance]', 'DD/MM/YYYY', 'DD/MM/YYYY', '___ Jam', '[Nama Teknisi / Kepala Regu]'],
              ['12 – Desember & Pemeliharaan Tahunan (Annual)', '[Diisi Tim Maintenance]', 'DD/MM/YYYY', 'DD/MM/YYYY', '___ Jam', '[Kepala Pabrik & Supervisor]']
            ],
            note: 'Nama Mesin & Tanggal Serah Terima Mesin (Delivery Date) dicatat di bagian atas formulir resmi perusahaan.'
          }
        ]
      },
      {
        id: 'sec-5-3',
        code: '5.3',
        title: 'Daftar Kerja Pemeliharaan Mesin Berkala (Panel, Pneumatik & Transmisi)',
        sourcePages: 'Hal. 106–108 (PDF Hal. 109–111)',
        summary: 'Matriks rincian 36 titik pemeriksaan wajib mesin Lipat V ZODE beserta frekuensi pelaksanaannya (Harian, Mingguan, Bulanan, 6 Bulanan, Tahunan).',
        tables: [
          {
            title: 'Daftar Tugas Pemeliharaan Berkala Lengkap (D = Harian, W = Mingguan, M = Bulanan, H = 6 Bulan, Y = Tahunan)',
            headers: ['Kategori Unit', 'No.', 'Item Pekerjaan Pemeliharaan (Mandarin & Indonesia)', 'Jadwal Wajib'],
            rows: [
              ['Panel Kontrol & Kotak Operasi', '01', '清除灰尘杂物 — Bersihkan debu dan kotoran permukaan', 'D · W · M · H · Y'],
              ['Panel Kontrol & Kotak Operasi', '02', '清洁人机接口屏幕 — Bersihkan layar sentuh HMI dengan kain lembut', 'D · W · M · H · Y'],
              ['Panel Kontrol & Kotak Operasi', '03', '检查面板指示灯是否正常 — Periksa lampu indikator panel menyala normal', 'D · W · M · H · Y'],
              ['Panel Kontrol & Kotak Operasi', '04', '检查面板各开关是否正常 — Periksa semua tombol sakelar panel berfungsi baik', 'D · W · M · H · Y'],
              ['Panel Kontrol & Kotak Operasi', '05', '清除操作箱内部粉尘 — Bersihkan debu kertas di dalam kotak panel kontrol', 'M · H · Y'],
              ['Panel Kontrol & Kotak Operasi', '06', '检查操作箱各端子接合是否牢固 — Periksa kekencangan seluruh terminal kabel', 'M · H · Y'],
              ['Sistem Pneumatik', '07', '检查空气压力 — Periksa tekanan angin kerja pada manometer regulator', 'D · W · M · H · Y'],
              ['Sistem Pneumatik', '08', '检查管路及接头是否漏气 — Periksa selang angin dan sambungan dari kebocoran', 'D · W · M · H · Y'],
              ['Sistem Pneumatik', '09', '检查翻转机构三联体油量是否足够 — Periksa kecukupan oli pelumas pada unit FRL pembalik', 'D · W · M · H · Y'],
              ['Sistem Pneumatik', '10', '排除三联体过滤水 — Buang air kondensat pada gelas filter regulator FRL', 'D · W · M · H · Y'],
              ['Sistem Pneumatik', '11', '检查各气压阀动作是否正常 — Periksa kelancaran kerja katup-katup pneumatik', 'W · M · H · Y'],
              ['Sistem Pneumatik', '12', '检查各气缸动作是否正常 — Periksa kelancaran gerak seluruh silinder angin', 'W · M · H · Y'],
              ['Mekanisme Transmisi', '13', '检查各传动皮带是否破损 — Periksa keretakan/kerusakan sabuk penggerak (belt)', 'W · M · H · Y'],
              ['Mekanisme Transmisi', '14', '检查各传动皮带张力 — Periksa ketegangan sabuk penggerak', 'W · M · H · Y'],
              ['Mekanisme Transmisi', '15', '检查各传动齿轮的齿形是否断裂 — Periksa profil gigi roda gigi dari keausan/retak', 'W · M · H · Y'],
              ['Mekanisme Transmisi', '16', '检查各传动齿轮配合间隙 — Periksa celah/backlash pasangan roda gigi', 'M · H · Y'],
              ['Mekanisme Transmisi', '17', '添加各传动齿轮润滑油脂 — Tambahkan gemuk pelumas pada roda gigi penggerak', 'M · H · Y'],
              ['Mekanisme Transmisi', '18–20', '检查各传动链条转动顺畅 / 张力 / 磨损 & 添加润滑油脂 — Kelancaran, tegangan, keausan & pelumasan rantai', 'W / M · H · Y'],
              ['Mekanisme Transmisi', '21–22', '检查各运动机构异音 & 电机是否过热 — Cek suara tidak wajar mekanisme & suhu motor', 'D · W · M · H · Y'],
              ['Mekanisme Transmisi', '23–25', '固定螺丝松动 / 摆臂自润轴套间隙 / 凸轮连动顺畅 — Baut pengikat, bushing lengan ayun, gerakan cam', 'M · H · Y'],
              ['Mekanisme Transmisi', '26–27', '检查自动润滑泵油量 & 注油管路是否阻塞或漏油 — Level oli pompa otomatis & kelancaran saluran pipa oli', 'D / W · M · H · Y'],
              ['Mekanisme Transmisi', '28–29', '检查轴承损坏(异音/过热/渗油) & 油嘴添加油品 — Kondisi bearing & pengisian gemuk melalui grease nipple', 'W · M · H · Y'],
              ['Mekanisme Transmisi', '30–31', '检查各减速机油量 & 是否过热 — Level oli gearbox peredam (reducer) & pemeriksaan panas berlebih', 'D / W · M · H · Y'],
              ['Mekanisme Transmisi', '32–34', '线性轴承防尘环磨耗 / 清除污油添新脂 / 联轴器固定 — Bearing linier, ganti gemuk bersih & kekencangan kopling', 'W · M · H · Y']
            ]
          },
          {
            title: 'Ringkasan 36 Item Formulir Checklist Inspeksi Lapangan (Hal. 108–110)',
            headers: ['Rentang Item', 'Kelompok Pemeriksaan di Lembar Checklist Operator/Teknisi', 'Kode Jadwal', 'Status Verifikasi'],
            rows: [
              ['Item 01 – 04', 'Debu/kotoran luar, kebersihan layar HMI, lampu indikator panel, dan fungsi sakelar kontrol.', 'D W M H Y', '[ ] Selesai   [ ] Belum'],
              ['Item 05 – 08', 'Tekanan udara utama, kebocoran pipa/fitting, level oli FRL mekanisme pembalik, pembuangan air FRL.', 'D W M H Y', '[ ] Selesai   [ ] Belum'],
              ['Item 09 – 13', 'Suara abnormal mekanisme gerak, panas berlebih motor, saluran oli tersumbat/bocor, panas reducer, debu dalam panel.', 'D W M H Y / M H Y', '[ ] Selesai   [ ] Belum'],
              ['Item 14 – 22', 'Katup udara, silinder, kondisi & tegangan belt, retak roda gigi, keausan rantai, level oli pompa pelumas, bearing & nipple oli.', 'W M H Y', '[ ] Selesai   [ ] Belum'],
              ['Item 23 – 27', 'Level oli gearbox reducer, keausan dust ring bearing linier, pembersihan gemuk lama bearing linier, kekencangan kopling, terminal kabel kotak operasi.', 'W M H Y / M H Y', '[ ] Selesai   [ ] Belum'],
              ['Item 28 – 36', 'Celah gigi roda gigi, gemuk roda gigi, kelancaran & tegangan & gemuk rantai, kekencangan baut gerak, celah bushing lengan ayun, kelancaran cam.', 'M H Y', '[ ] Selesai   [ ] Belum']
            ],
            note: 'Kolom wajib di header lembar checklist fisik pabrik: Nomor Mesin | Tanggal Pemeliharaan | Pelaksana | Pemeriksa | Supervisor | Catatan Penggantian Suku Cadang.'
          }
        ]
      }
    ]
  },
  {
    id: 'bab-6',
    numberLabel: 'BAB 6',
    title: 'Persyaratan Pemeliharaan Peralatan, Pelumasan & Konfirmasi Pelanggan',
    subtitle: '17 Aturan Kunci Perawatan, Jadwal Tiup Flanel 4 Jam, Tabel Pelumas & Formulir Serah Terima',
    sourcePages: 'Hal. 111–117 (PDF Hal. 114–120)',
    sections: [
      {
        id: 'sec-6-1',
        code: '6.1',
        title: '17 Langkah Kunci Pemeliharaan Harian & Perlindungan Peralatan ZODE',
        sourcePages: 'Hal. 111–112 (PDF Hal. 114–115)',
        summary: 'Tujuh belas aturan emas yang wajib dipatuhi operator dan tim teknik agar mesin beroperasi stabil, aman, awet, serta menghasilkan produk tisu berkualitas tinggi.',
        steps: [
          '1. Pembersihan Peralatan (Cleaning): Bersihkan mesin secara rutin untuk menghilangkan debu dan sisa kertas agar tidak menghambat komponen mekanis.',
          '2. Pemeriksaan Keausan (Checking for Wear): Periksa secara berkala rol, bearing, dan bilah pisau untuk mendeteksi keausan atau kerusakan sejak dini.',
          '3. Pelumasan Teratur (Lubrication): Lumasi komponen bergerak secara terjadwal guna meminimalkan gesekan dan keausan.',
          '4. Pemeriksaan Pengencang (Checking Fasteners): Periksa seluruh baut, mur, dan pengencang agar tetap kencang sempurna dan tidak kendor akibat getaran.',
          '5. Pemeriksaan Sistem Kelistrikan: Inspeksi kabel, blok terminal, serta komponen listrik guna memastikan tidak ada sambungan kendor, aus, atau rusak.',
          '6. Penggantian Suku Cadang Aus: Segera ganti komponen yang keausannya melebihi batas (seperti rol karet atau bearing) sebelum merusak komponen pasangan.',
          '7. Pelatihan Operator: Pastikan setiap operator memahami prosedur pengoperasian yang benar dan tata cara perawatan mesin pembuat tisu.',
          '8. Penyimpanan Jangka Panjang: Jika mesin tidak digunakan dalam waktu lama, simpan di ruang kering berventilasi baik dan beri lapisan pelindung anti-karat.',
          '9. Kepatuhan pada Buku Panduan: Ikuti seluruh rekomendasi serta interval waktu jadwal perawatan dalam buku manual resmi pabrikan.',
          '10. Pencatatan Riwayat Perawatan: Dokumentasikan waktu dan jenis pekerjaan setiap perawatan selesai dilakukan sebagai dasar perencanaan pemeliharaan berikutnya.',
          '11. Pemeriksaan Sistem Penggerak: Pastikan semua sabuk penggerak dan rantai dalam kondisi baik; setel tegangan atau ganti bila diperlukan.',
          '12. Pemeriksaan Sistem Kontrol: Uji kepekaan sensor dan ketepatan respon sistem kontrol HMI/PLC agar presisi mesin terjaga.',
          '13. Pemeriksaan Perangkat Keselamatan: Pastikan seluruh tombol Emergency Stop dan sakelar pintu pelindung bekerja responsif dan normal.',
          '14. Hindari Beban Berlebih (Overloading): Hindari menjalankan mesin dalam kondisi beban berlebih berkepanjangan karena akan memperpendek umur peralatan.',
          '15. Batas Tekanan Kerja Ketat: DILARANG beroperasi melebihi batas tekanan desain. Batas tekanan angin airbag emboss 4 sisi adalah 0.25–0.35 MPa dan batas tekanan hidraulik silinder adalah 2.5–4.5 MPa. Segala risiko akibat over-pressure ditanggung pengguna.',
          '16. Pembersihan Sisa Lem Laminasi: Bersihkan sisa lem pada rol secara rutin serta bilas pompa lem dan tangki lem menggunakan AIR BERSIH agar lem kering tidak menyumbat pompa.',
          '17. Keseragaman Penyetelan Perangkat Emboss: Pastikan penyetelan sisi kiri dan sisi kanan perangkat emboss selalu seimbang/seragam. DILARANG KERAS menyetel hanya satu sisi karena tekanan timpang akan merusak pola emboss!'
        ]
      },
      {
        id: 'sec-6-2',
        code: '6.2',
        title: 'Jadwal Rekomendasi Pemeliharaan Berkala (Tabel Asli Halaman 111)',
        sourcePages: 'Hal. 111 (PDF Hal. 114)',
        summary: 'Terjemahan lengkap tabel "设备定期保养建议时间表" yang sebelumnya hanya tercantum dalam bahasa Mandarin di halaman 111 buku manual.',
        tables: [
          {
            title: 'Jadwal Rekomendasi Pemeliharaan Berkala (设备定期保养建议时间表)',
            headers: ['Frekuensi', 'Item Pekerjaan Pemeliharaan (Terjemahan Lengkap dari Mandarin)'],
            rows: [
              ['Setiap 4 Jam (每4小时)', 'Tambahkan secara berkala minyak putih LN-46# (LN-46# 白油) pada kain flanel di samping rol (dan tiup debu pada celahnya).'],
              ['Setiap Hari (每天)', '1. Sebelum menyalakan mesin, periksa tekanan udara, tekanan oli, dan tegangan listrik apakah dalam kondisi normal.'],
              ['Setiap Hari (每天)', '2. Bersihkan permukaan bodi mesin serta seluruh debu kertas pada permukaan rol.'],
              ['Setiap Hari (每天)', '3. Periksa semua sakelar dan tombol fungsi apakah bekerja dengan normal.'],
              ['Setiap Hari (每天)', '4. Bersihkan sisa lem pada rol pengeleman & laminasi; gunakan air bersih untuk membilas pompa lem dan tangki lem.'],
              ['Setiap Hari (每天)', '5. Periksa apakah pergerakan mekanisme mesin selama berjalan sudah normal tanpa suara aneh.'],
              ['Setiap Minggu (每周)', '1. Bersihkan elemen saringan (filter core) pada unit blower.'],
              ['Setiap Minggu (每周)', '2. Bersihkan rel luncur (slide rail), blok luncur (slider), serta roda gigi lalu lumasi dengan gemuk (butter/grease).'],
              ['Setiap Minggu (每周)', '3. Periksa tingkat keausan pisau bawah dan pisau atas pada rol pelipat; setel posisi pisau sesuai kebutuhan.'],
              ['Setiap Bulan (每月)', '1. Bersihkan bagian dalam setiap kotak panel kontrol dan panel listrik.'],
              ['Setiap Bulan (每月)', '2. Pompakan gemuk pelumas ke dalam bantalan/bearing.'],
              ['Setiap Bulan (每月)', '3. Periksa kekencangan dan tingkat keausan sabuk (belt); lakukan penyetelan yang sesuai.'],
              ['Setiap 6 Bulan (每半年)', '1. Periksa kondisi oli hidraulik apakah sudah perlu diganti.'],
              ['Setiap 6 Bulan (每半年)', '2. Periksa bearing apakah mengeluarkan suara bising atau getaran aneh; isi ulang oli/gemuk atau ganti bila perlu.'],
              ['Setiap Tahun (每年)', '1. Periksa seluruh komponen mesin apakah terdapat kebocoran oli.'],
              ['Setiap Tahun (每年)', '2. Periksa apakah tekanan kerja sistem hidraulik/pneumatik terlalu tinggi.'],
              ['Setiap Tahun (每年)', '3. Periksa ulang kerataan level horizontal rangka badan mesin (leveling).'],
              ['Setiap Tahun (每年)', '4. Periksa kondisi kabel dan rangkaian kawat listrik peralatan; segera ganti apabila terdapat kerusakan isolasi.']
            ]
          }
        ]
      },
      {
        id: 'sec-6-3',
        code: '6.3',
        title: 'Peringatan Kritis Kebersihan Celah Kain Flanel (Setiap 4 Jam) & Referensi Pelumas',
        sourcePages: 'Hal. 113–114 (PDF Hal. 116–117)',
        summary: 'Prosedur wajib tiup angin pada celah kain flanel & roda baja unit emboss setiap 4 jam untuk mencegah tisu menempel/melilit pada rol baja, serta daftar standar merek pelumas resmi.',
        callouts: [
          {
            level: 'danger',
            title: 'PERINGATAN PEMBERSIHAN WAJIB SETIAP 4 JAM!',
            items: [
              'Saat menggunakan sistem tekanan udara airbag emboss 4 sisi, debu kertas akan terus menumpuk di celah antara kain flanel (oilcloth/felt) dan roda baja (steel wheel).',
              'Jika debu kertas menumpuk tebal lalu jatuh ke titik kontak roda baja dan rol emboss, tisu akan MENEMPEL dan MELILIT (缠纸 / paper tangling) pada rol.',
              'Oleh karena itu, selama produksi berjalan WAJIB membersihkan seluruh debu kertas pada setiap celah kain flanel dan roda baja menggunakan semprotan pistol udara (air gun) setiap 4 JAM SEKALI.'
            ]
          }
        ],
        tables: [
          {
            title: 'Tabel Referensi Spesifikasi Pelumas Resmi (Lubricant Reference — Hal. 114)',
            headers: ['Titik Pelumasan', 'Jenis Pelumas', 'Kode / Merek Pelumas Disarankan', 'Metode', 'Interval Waktu'],
            rows: [
              ['Bantalan / Bearing', 'Gemuk / Pelumas Industri (Industrial Lubricant)', 'LS-EP(2)', 'Tambahkan (Add)', 'Setiap 3 Bulan'],
              ['Roda Gigi (Gears)', 'Gemuk Kental (Grease / Butter)', 'ISO VG220 / R220', 'Tambahkan (Add)', 'Setiap 1 Bulan'],
              ['Rantai & Sproket (Chains & Sprockets)', 'Gemuk Kental (Grease / Butter)', 'ISO VG220 / R220', 'Tambahkan (Add)', 'Setiap 1 Bulan'],
              ['Pisau Bawah & Pisau Atas', 'Minyak Mineral Putih Food-Grade (Edible White Mineral Oil)', 'Minyak Putih Standar Makanan / LN-46#', 'Tambahkan (Add)', 'Setiap 2–3 Hari (atau per 4 jam di felt)'],
              ['Segel Putar (Rotary Seals)', 'Oli Turbin No. 1 (Turbine Oil No. 1)', 'ISO VG32', 'Tambahkan (Add)', 'Setiap 1 Bulan']
            ]
          }
        ],
        diagrams: [
          {
            id: 'fig-34',
            figureNumber: 'Gambar 6-1',
            title: 'Titik Wajib Pembersihan Debu Kertas Celah Kain Flanel & Roda Baja (Setiap 4 Jam)',
            imageUrl: '/assets/zode-manual/fig_34_cleaning_felt_gap.png',
            caption: 'Panah merah menunjukkan celah antara kain flanel pelumas dan roda baja yang wajib ditiup bersih dengan air gun setiap 4 jam produksi.',
            annotations: [
              { label: 'Celah Kain Flanel & Roda Baja', meaning: 'Lokasi akumulasi debu kertas yang memicu pelilitan tisu bila tidak ditiup tiap 4 jam' }
            ]
          }
        ]
      },
      {
        id: 'sec-6-4',
        code: '6.4',
        title: 'Formulir Konfirmasi Persiapan & Serah Terima Pelanggan (Customer Confirmation Form)',
        sourcePages: 'Hal. 115–117 (PDF Hal. 118–120)',
        summary: 'Daftar pemeriksaan kesiapan infrastruktur pabrik pelanggan sebelum teknisi instalasi ZODE melakukan pemasangan, lengkap dengan 6 ketentuan resmi penandatanganan.',
        tables: [
          {
            title: 'Formulir Checklist Konfirmasi Kesiapan Pelanggan (Hal. 115–116)',
            headers: ['No. & Item Persiapan', 'Spesifikasi Teknis & Jumlah yang Wajib Disediakan', 'Check'],
            rows: [
              ['1. Daftar Kemasan (Packing List)', 'Telah menerima daftar kemasan dan memeriksa penerimaan barang sesuai daftar kemasan.', '[ ]'],
              ['2. Buku Panduan (Instructions)', 'Telah menerima buku panduan pengoperasian & telah membacanya dengan teliti.', '[ ]'],
              ['3. Peralatan Mesin Utama', 'Telah menurunkan seluruh unit mesin dari kontainer/truk dan memindahkannya ke lokasi pemasangan.', '[ ]'],
              ['4. Sumber Daya Listrik (Power Supply)', '380V, 50Hz, 3-Fase 4-Kawat (three-phase four-wire), sudah terpasang sampai titik lokasi mesin. (Sebutkan bila spek berbeda).', '[ ]'],
              ['5. Sumber Angin (Compressed Air)', 'Tekanan minimum 4.5 bar, maksimum 7.0 bar, instalasi pipa udara sudah tersedia di lokasi.', '[ ]'],
              ['6. Tenaga Pembantu Pemasangan', '1–3 orang personel mekanik/maintenance berpengalaman, serta 1–3 operator calon pengguna mesin.', '[ ]'],
              ['7. Kertas Dasar & Oli Awal', '2–6 gulungan kertas dasar (jumbo roll) sesuai spesifikasi kontrak + 2 kg Minyak Mineral Putih Food-Grade.', '[ ]'],
              ['8. Bahan Cetak (Jika Ada Unit Print)', 'Tinta berbasis air flexographic ramah lingkungan dalam jumlah cukup + pelat cetak karet flexo/offset.', '[ ]'],
              ['9. Bahan Lem (Jika Ada Unit Laminasi)', 'Lem laminasi khusus (seperti Henkel / National Starch) + cairan pengencer/thinner (atau air murni sesuai rasio).', '[ ]'],
              ['10. Alat Berat & Alat Kerja Tambahan', 'Forklift kapasitas > 5 ton [ ]; Crane atas > 10 ton [ ]; Mesin las listrik [ ]; Mesin gerinda tangan portabel [ ]; Jangka sorong digital (vernier caliper dengan pengukur tinggi) [ ].', '[ ]']
            ]
          }
        ],
        bullets: [
          'Ketentuan 1: Pelanggan wajib memberi tanda centang [✓] pada setiap kotak konfirmasi, mengisi nama jelas serta tanggal pada kolom Tanda Tangan Pelanggan.',
          'Ketentuan 2 & 3: Setelah diisi dan distempel, kirimkan kembali formulir kepada Regional Sales Manager untuk diteruskan ke Departemen Layanan Purnajual (After-Sales) agar jadwal keberangkatan teknisi dapat ditetapkan.',
          'Ketentuan 4: Segala keterlambatan atau kerugian waktu akibat konfirmasi kesiapan pelanggan yang tidak akurat menjadi tanggung jawab pihak pelanggan sepenuhnya.',
          'Ketentuan 5 & 6: Bahan, perkakas khusus, atau catatan tambahan wajib ditulis tangan pada kolom catatan. Formulir ini tidak berlaku tanpa tanda tangan/stempel Pelanggan dan Regional Sales Manager.',
          'Penutup Resmi ZODE Machinery (Hal. 117): "Terima kasih telah menggunakan mesin kami — Selamat berproduksi dengan sukses dan kami nantikan kerja sama pembelian Anda berikutnya!"'
        ]
      }
    ]
  }
];
