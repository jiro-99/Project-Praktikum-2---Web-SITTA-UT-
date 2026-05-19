new Vue({
    el: '#dashboardApp',

    data: {
        user: null,
        updateItems: [
            'Dashboard baru dengan tampilan SITTA UT 2.0',
            'Pengelolaan stok bahan ajar menggunakan Vue.js',
            'Tracking Delivery Order dengan nomor DO otomatis',
            'Form tambah dan edit data pada menu stok bahan ajar'
        ]
    },

    computed: {
        greeting() {
            const hour = new Date().getHours();

            if (hour >= 4 && hour < 11) {
                return 'Selamat Pagi';
            }

            if (hour >= 11 && hour < 15) {
                return 'Selamat Siang';
            }

            if (hour >= 15 && hour < 18) {
                return 'Selamat Sore';
            }

            return 'Selamat Malam';
        },

        totalStok() {
            return sittaData.stok.reduce(function (total, item) {
                return total + Number(item.qty);
            }, 0);
        },

        totalReorder() {
            return sittaData.stok.filter(function (item) {
                return Number(item.qty) < Number(item.safety);
            }).length;
        },

        totalTracking() {
            return Object.keys(sittaData.tracking).length;
        }
    },

    created() {
        if (!requireLogin()) {
            return;
        }

        this.user = getLoginUser();
    },

    methods: {
        logout() {
            logoutSitta();
        }
    }
});
