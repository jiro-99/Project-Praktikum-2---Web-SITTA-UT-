new Vue({
    el: '#stokApp',

    data: {
        user: null,
        stok: cloneData(sittaData.stok),
        upbjjList: sittaData.upbjjList,
        kategoriList: sittaData.kategoriList,

        filterUpbjj: '',
        filterKategori: '',
        filterReorder: false,
        sortBy: 'judul',
        keyword: '',

        modalMode: '',
        isModalOpen: false,
        watcherMessage: '',

        form: {
            index: null,
            kode: '',
            judul: '',
            kategori: '',
            upbjj: '',
            lokasiRak: '',
            harga: '',
            qty: '',
            safety: '',
            catatanHTML: ''
        }
    },

    computed: {
        filteredKategoriList() {
            if (!this.filterUpbjj) {
                return [];
            }

            const kategoriByUpbjj = this.stok
                .filter((item) => item.upbjj === this.filterUpbjj)
                .map((item) => item.kategori);

            return Array.from(new Set(kategoriByUpbjj));
        },

        filteredStok() {
            let hasil = this.stok.slice();

            if (this.keyword.trim()) {
                const q = this.keyword.toLowerCase();

                hasil = hasil.filter(function (item) {
                    return item.kode.toLowerCase().includes(q) ||
                        item.judul.toLowerCase().includes(q) ||
                        item.upbjj.toLowerCase().includes(q);
                });
            }

            if (this.filterUpbjj) {
                hasil = hasil.filter((item) => item.upbjj === this.filterUpbjj);
            }

            if (this.filterKategori) {
                hasil = hasil.filter((item) => item.kategori === this.filterKategori);
            }

            if (this.filterReorder) {
                hasil = hasil.filter(function (item) {
                    return Number(item.qty) < Number(item.safety) ||
                        Number(item.qty) === 0;
                });
            }

            return hasil.sort((a, b) => {
                if (this.sortBy === 'judul') {
                    return a.judul.localeCompare(b.judul);
                }

                if (this.sortBy === 'qty') {
                    return Number(a.qty) - Number(b.qty);
                }

                if (this.sortBy === 'harga') {
                    return Number(a.harga) - Number(b.harga);
                }

                return 0;
            });
        },

        totalData() {
            return this.filteredStok.length;
        },

        totalMenipis() {
            return this.stok.filter(function (item) {
                return Number(item.qty) < Number(item.safety) && Number(item.qty) > 0;
            }).length;
        },

        totalKosong() {
            return this.stok.filter(function (item) {
                return Number(item.qty) === 0;
            }).length;
        }
    },

    watch: {
        filterUpbjj(newValue, oldValue) {
            this.filterKategori = '';

            if (newValue) {
                this.watcherMessage = 'Filter kategori diperbarui berdasarkan UT-Daerah ' + newValue + '.';
            } else if (oldValue) {
                this.watcherMessage = 'Filter UT-Daerah direset.';
            }
        },

        filterReorder(newValue) {
            this.watcherMessage = newValue ?
                'Mode reorder aktif, sistem hanya menampilkan stok menipis dan kosong.' :
                'Mode reorder dinonaktifkan.';
        },

        sortBy(newValue) {
            this.watcherMessage = 'Data diurutkan berdasarkan ' + newValue + '.';
        }
    },

    created() {
        if (!requireLogin()) {
            return;
        }

        this.user = getLoginUser();
    },

    methods: {
        formatRupiah,

        logout() {
            logoutSitta();
        },

        statusStok(item) {
            if (Number(item.qty) === 0) {
                return {
                    text: 'Kosong',
                    className: 'status-danger',
                    icon: '⛔'
                };
            }

            if (Number(item.qty) < Number(item.safety)) {
                return {
                    text: 'Menipis',
                    className: 'status-warning',
                    icon: '⚠️'
                };
            }

            return {
                text: 'Aman',
                className: 'status-success',
                icon: '✅'
            };
        },

        resetFilter() {
            this.keyword = '';
            this.filterUpbjj = '';
            this.filterKategori = '';
            this.filterReorder = false;
            this.sortBy = 'judul';

            Swal.fire({
                title: 'Filter Direset',
                text: 'Semua filter data stok sudah dikembalikan ke kondisi awal.',
                icon: 'success',
                timer: 1200,
                showConfirmButton: false
            });
        },

        openAddModal() {
            this.modalMode = 'add';
            this.form = {
                index: null,
                kode: '',
                judul: '',
                kategori: '',
                upbjj: '',
                lokasiRak: '',
                harga: '',
                qty: '',
                safety: '',
                catatanHTML: ''
            };
            this.isModalOpen = true;
        },

        openEditModal(item) {
            const index = this.stok.findIndex(function (data) {
                return data.kode === item.kode && data.upbjj === item.upbjj;
            });

            this.modalMode = 'edit';
            this.form = {
                index: index,
                kode: item.kode,
                judul: item.judul,
                kategori: item.kategori,
                upbjj: item.upbjj,
                lokasiRak: item.lokasiRak,
                harga: item.harga,
                qty: item.qty,
                safety: item.safety,
                catatanHTML: item.catatanHTML
            };
            this.isModalOpen = true;
        },

        closeModal() {
            this.isModalOpen = false;
        },

        validateForm() {
            if (!this.form.kode ||
                !this.form.judul ||
                !this.form.kategori ||
                !this.form.upbjj ||
                !this.form.lokasiRak) {
                Swal.fire(
                    'Data Belum Lengkap',
                    'Kode, judul, kategori, UPBJJ, dan lokasi rak wajib diisi.',
                    'warning'
                );
                return false;
            }

            if (Number(this.form.harga) <= 0 ||
                Number(this.form.qty) < 0 ||
                Number(this.form.safety) < 0) {
                Swal.fire(
                    'Data Tidak Valid',
                    'Harga harus lebih dari 0. Stok dan safety stock tidak boleh bernilai negatif.',
                    'warning'
                );
                return false;
            }

            return true;
        },

        saveStock() {
            if (!this.validateForm()) {
                return;
            }

            const payload = {
                kode: this.form.kode.toUpperCase(),
                judul: this.form.judul,
                kategori: this.form.kategori,
                upbjj: this.form.upbjj,
                lokasiRak: this.form.lokasiRak,
                harga: Number(this.form.harga),
                qty: Number(this.form.qty),
                safety: Number(this.form.safety),
                catatanHTML: this.form.catatanHTML || '-'
            };

            if (this.modalMode === 'add') {
                const isDuplicate = this.stok.some(function (item) {
                    return item.kode === payload.kode && item.upbjj === payload.upbjj;
                });

                if (isDuplicate) {
                    Swal.fire(
                        'Data Sudah Ada',
                        'Kode bahan ajar pada UT-Daerah tersebut sudah tersedia. Gunakan tombol edit untuk mengubah data.',
                        'error'
                    );
                    return;
                }

                this.stok.push(payload);
                this.isModalOpen = false;

                Swal.fire({
                    title: 'Bahan Ajar Ditambahkan',
                    html: `<p>Data <strong>${payload.judul}</strong> berhasil ditambahkan.</p>`,
                    icon: 'success'
                });
            } else {
                this.$set(this.stok, this.form.index, payload);
                this.isModalOpen = false;

                Swal.fire({
                    title: 'Bahan Ajar Diperbarui',
                    html: `<p>Data <strong>${payload.judul}</strong> berhasil diperbarui.</p>`,
                    icon: 'success'
                });
            }
        }
    }
});
