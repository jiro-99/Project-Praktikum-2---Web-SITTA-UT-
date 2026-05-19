new Vue({
    el: '#trackingApp',

    data: {
        user: null,
        tracking: cloneData(sittaData.tracking),
        pengirimanList: sittaData.pengirimanList,
        paketList: sittaData.paket,

        searchDO: '',
        selectedDO: '',
        watcherMessage: '',
        modalOpen: false,

        form: {
            nomorDO: '',
            nim: '',
            nama: '',
            ekspedisi: '',
            paket: '',
            tanggalKirim: new Date().toISOString().slice(0, 10)
        }
    },

    computed: {
        trackingList() {
            return Object.keys(this.tracking).map((key) => this.tracking[key]);
        },

        nextDONumber() {
            const year = new Date().getFullYear();
            const prefix = `DO${year}-`;

            const nums = Object.keys(this.tracking)
                .filter((key) => key.startsWith(prefix))
                .map((key) => Number(key.replace(prefix, '')))
                .filter((num) => !isNaN(num));

            const next = nums.length ? Math.max(...nums) + 1 : 1;

            return prefix + String(next).padStart(3, '0');
        },

        selectedPaket() {
            return this.paketList.find((item) => item.kode === this.form.paket) || null;
        },

        totalHarga() {
            return this.selectedPaket ? this.selectedPaket.harga : 0;
        },

        selectedTracking() {
            if (!this.selectedDO) {
                return null;
            }

            return this.tracking[this.selectedDO] || null;
        }
    },

    watch: {
        'form.paket'(newValue) {
            if (newValue) {
                this.watcherMessage = 'Paket bahan ajar dipilih, total harga diperbarui otomatis.';
            }
        },

        'form.ekspedisi'(newValue) {
            if (newValue) {
                this.watcherMessage = 'Ekspedisi pengiriman telah dipilih.';
            }
        }
    },

    created() {
        if (!requireLogin()) {
            return;
        }

        this.user = getLoginUser();
        this.form.nomorDO = this.nextDONumber;
    },

    methods: {
        formatRupiah,

        logout() {
            logoutSitta();
        },

        openAddModal() {
            this.form = {
                nomorDO: this.nextDONumber,
                nim: '',
                nama: '',
                ekspedisi: '',
                paket: '',
                tanggalKirim: new Date().toISOString().slice(0, 10)
            };

            this.modalOpen = true;
        },

        closeModal() {
            this.modalOpen = false;
        },

        cariTracking() {
            const nomor = this.searchDO.trim().toUpperCase();

            if (!nomor) {
                Swal.fire(
                    'Input Kosong',
                    'Nomor Delivery Order wajib diisi.',
                    'warning'
                );
                return;
            }

            if (!this.tracking[nomor]) {
                this.selectedDO = '';
                Swal.fire(
                    'Data Tidak Ditemukan',
                    'Nomor Delivery Order tidak tersedia pada data tracking.',
                    'error'
                );
                return;
            }

            this.selectedDO = nomor;

            Swal.fire({
                title: 'Data Tracking Ditemukan',
                text: 'Detail pengiriman berhasil ditampilkan.',
                icon: 'success',
                timer: 1200,
                showConfirmButton: false
            });
        },

        validateDO() {
            if (!this.form.nim ||
                !this.form.nama ||
                !this.form.ekspedisi ||
                !this.form.paket ||
                !this.form.tanggalKirim) {
                Swal.fire(
                    'Data Belum Lengkap',
                    'NIM, nama, ekspedisi, paket, dan tanggal kirim wajib diisi.',
                    'warning'
                );
                return false;
            }

            if (!/^[0-9]+$/.test(this.form.nim)) {
                Swal.fire(
                    'NIM Tidak Valid',
                    'NIM hanya boleh berisi angka.',
                    'warning'
                );
                return false;
            }

            return true;
        },

        tambahDO() {
            if (!this.validateDO()) {
                return;
            }

            const paket = this.selectedPaket;
            const ekspedisi = this.pengirimanList.find((item) => {
                return item.kode === this.form.ekspedisi;
            });

            const dataBaru = {
                nomorDO: this.form.nomorDO,
                nim: this.form.nim,
                nama: this.form.nama,
                status: 'Dalam Perjalanan',
                ekspedisi: ekspedisi ? ekspedisi.nama : this.form.ekspedisi,
                tanggalKirim: this.form.tanggalKirim,
                paket: paket.kode,
                namaPaket: paket.nama,
                total: paket.harga,
                perjalanan: [
                    {
                        waktu: this.form.tanggalKirim + ' 09:00:00',
                        keterangan: 'Delivery Order baru dibuat pada sistem SITTA UT 2.0'
                    },
                    {
                        waktu: this.form.tanggalKirim + ' 10:30:00',
                        keterangan: 'Paket bahan ajar sedang diproses oleh petugas'
                    }
                ]
            };

            this.$set(this.tracking, dataBaru.nomorDO, dataBaru);
            this.searchDO = dataBaru.nomorDO;
            this.selectedDO = dataBaru.nomorDO;
            this.modalOpen = false;

            Swal.fire({
                title: 'Delivery Order Ditambahkan',
                html: `<p>Nomor DO <strong>${dataBaru.nomorDO}</strong> berhasil dibuat.</p>`,
                icon: 'success'
            });
        },

        progressValue(status) {
            return status.toLowerCase() === 'dikirim' ? 100 : 70;
        }
    }
});
