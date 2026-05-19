const sittaData = {
    users: [
        {
            id: 1,
            nama: 'Ryan Qory Azmarudin',
            nim: '054596448',
            email: 'ryan@ut.ac.id',
            password: 'ryan123',
            role: 'Administrator',
            lokasi: 'UPBJJ Jakarta'
        },
        {
            id: 2,
            nama: 'Rina Wulandari',
            nim: '123456789',
            email: 'rina@ut.ac.id',
            password: 'rina123',
            role: 'UPBJJ-UT',
            lokasi: 'UPBJJ Jakarta'
        },
        {
            id: 3,
            nama: 'Agus Pranoto',
            nim: '987654321',
            email: 'agus@ut.ac.id',
            password: 'agus123',
            role: 'UPBJJ-UT',
            lokasi: 'UPBJJ Makassar'
        },
        {
            id: 4,
            nama: 'Admin SITTA',
            nim: '000000001',
            email: 'admin@ut.ac.id',
            password: 'admin123',
            role: 'Administrator',
            lokasi: 'Pusat'
        }
    ],

    upbjjList: [
        'Jakarta',
        'Surabaya',
        'Makassar',
        'Padang',
        'Denpasar'
    ],

    kategoriList: [
        'MK Wajib',
        'MK Pilihan',
        'Praktikum',
        'Problem-Based'
    ],

    pengirimanList: [
        {
            kode: 'REG',
            nama: 'JNE Regular',
            estimasi: '3-5 hari'
        },
        {
            kode: 'EXP',
            nama: 'JNE Express',
            estimasi: '1-2 hari'
        }
    ],

    paket: [
        {
            kode: 'PAKET-UT-001',
            nama: 'PAKET IPS Dasar',
            isi: [
                'EKMA4116 - Pengantar Manajemen',
                'EKMA4115 - Pengantar Akuntansi'
            ],
            harga: 120000
        },
        {
            kode: 'PAKET-UT-002',
            nama: 'PAKET IPA Dasar',
            isi: [
                'BIOL4201 - Biologi Umum',
                'FISIP4001 - Dasar-Dasar Sosiologi'
            ],
            harga: 140000
        },
        {
            kode: 'PAKET-UT-003',
            nama: 'PAKET Administrasi dan Manajemen',
            isi: [
                'EKMA4216 - Manajemen Keuangan',
                'EKMA4310 - Kepemimpinan'
            ],
            harga: 155000
        }
    ],

    stok: [
        {
            kode: 'EKMA4116',
            judul: 'Pengantar Manajemen',
            kategori: 'MK Wajib',
            upbjj: 'Jakarta',
            lokasiRak: 'R1-A3',
            harga: 65000,
            qty: 28,
            safety: 20,
            catatanHTML: '<em>Edisi 2024, cetak ulang</em>'
        },
        {
            kode: 'EKMA4115',
            judul: 'Pengantar Akuntansi',
            kategori: 'MK Wajib',
            upbjj: 'Jakarta',
            lokasiRak: 'R1-A4',
            harga: 60000,
            qty: 7,
            safety: 15,
            catatanHTML: '<strong>Cover baru</strong>'
        },
        {
            kode: 'BIOL4201',
            judul: 'Biologi Umum (Praktikum)',
            kategori: 'Praktikum',
            upbjj: 'Surabaya',
            lokasiRak: 'R3-B2',
            harga: 80000,
            qty: 12,
            safety: 10,
            catatanHTML: 'Butuh <u>pendingin</u> untuk kit basah'
        },
        {
            kode: 'FISIP4001',
            judul: 'Dasar-Dasar Sosiologi',
            kategori: 'MK Pilihan',
            upbjj: 'Makassar',
            lokasiRak: 'R2-C1',
            harga: 55000,
            qty: 2,
            safety: 8,
            catatanHTML: 'Stok <i>menipis</i>, prioritaskan reorder'
        },
        {
            kode: 'EKMA4216',
            judul: 'Manajemen Keuangan',
            kategori: 'Problem-Based',
            upbjj: 'Padang',
            lokasiRak: 'R4-D2',
            harga: 70000,
            qty: 0,
            safety: 12,
            catatanHTML: '<strong>Segera lakukan reorder</strong>'
        }
    ],

    tracking: {
        'DO2026-001': {
            nomorDO: 'DO2026-001',
            nim: '123456789',
            nama: 'Rina Wulandari',
            status: 'Dalam Perjalanan',
            ekspedisi: 'JNE Regular',
            tanggalKirim: '2026-05-16',
            paket: 'PAKET-UT-001',
            namaPaket: 'PAKET IPS Dasar',
            total: 120000,
            perjalanan: [
                {
                    waktu: '2026-05-16 10:12:20',
                    keterangan: 'Penerimaan paket dari Universitas Terbuka'
                },
                {
                    waktu: '2026-05-16 14:07:56',
                    keterangan: 'Tiba di Hub Jakarta Selatan'
                },
                {
                    waktu: '2026-05-17 08:44:01',
                    keterangan: 'Diteruskan ke kantor tujuan'
                }
            ]
        },
        'DO2026-002': {
            nomorDO: 'DO2026-002',
            nim: '987654321',
            nama: 'Agus Pranoto',
            status: 'Dikirim',
            ekspedisi: 'JNE Express',
            tanggalKirim: '2026-05-16',
            paket: 'PAKET-UT-002',
            namaPaket: 'PAKET IPA Dasar',
            total: 140000,
            perjalanan: [
                {
                    waktu: '2026-05-16 09:00:00',
                    keterangan: 'Paket diproses oleh petugas SITTA UT'
                },
                {
                    waktu: '2026-05-16 11:30:00',
                    keterangan: 'Paket diserahkan ke ekspedisi'
                },
                {
                    waktu: '2026-05-17 13:10:00',
                    keterangan: 'Paket diterima oleh mahasiswa'
                }
            ]
        }
    }
};

function cloneData(data) {
    return JSON.parse(JSON.stringify(data));
}

function formatRupiah(value) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(value || 0);
}
