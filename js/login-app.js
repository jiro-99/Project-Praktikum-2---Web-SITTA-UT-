new Vue({
    el: '#loginApp',

    data: {
        email: '',
        password: '',
        showPassword: false
    },

    methods: {
        login() {
            const email = this.email.trim();
            const password = this.password.trim();

            if (!email || !password) {
                Swal.fire(
                    'Data Belum Lengkap',
                    'Email dan password wajib diisi.',
                    'warning'
                );
                return;
            }

            const user = sittaData.users.find(function (item) {
                return item.email === email && item.password === password;
            });

            if (!user) {
                Swal.fire({
                    title: 'Login Gagal',
                    text: 'email/password yang anda masukkan salah',
                    icon: 'error',
                    confirmButtonText: 'Coba Lagi'
                });
                return;
            }

            localStorage.setItem('sittaLoginStatus', 'true');
            localStorage.setItem('sittaUserLogin', JSON.stringify(user));

            Swal.fire({
                title: 'Login Berhasil',
                html: `
                    <p>Selamat datang, <strong>${user.nama}</strong>.</p>
                    <p>Anda masuk ke SITTA UT 2.0.</p>
                `,
                icon: 'success',
                confirmButtonText: 'Masuk Dashboard'
            }).then(function () {
                window.location.href = 'index.html';
            });
        },

        forgotPassword() {
            Swal.fire({
                title: 'Lupa Password',
                html: `
                    <p>Silakan hubungi administrator SITTA UT untuk melakukan reset password.</p>
                    <p>Email bantuan: <strong>admin@ut.ac.id</strong></p>
                `,
                icon: 'info'
            });
        },

        registerAccount() {
            Swal.fire({
                title: 'Daftar Akun',
                html: `
                    <p>Pendaftaran akun baru dilakukan melalui petugas atau administrator SITTA UT.</p>
                    <p>Untuk simulasi, gunakan akun yang tersedia pada data dummy.</p>
                `,
                icon: 'question'
            });
        }
    }
});
