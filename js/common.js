function requireLogin() {
    if (localStorage.getItem('sittaLoginStatus') !== 'true') {
        Swal.fire({
            title: 'Akses Ditolak',
            text: 'Silakan login terlebih dahulu untuk masuk ke SITTA UT 2.0.',
            icon: 'warning',
            confirmButtonText: 'Login'
        }).then(function () {
            window.location.href = 'login.html';
        });

        return false;
    }

    return true;
}

function getLoginUser() {
    const user = localStorage.getItem('sittaUserLogin');
    return user ? JSON.parse(user) : null;
}

function logoutSitta() {
    Swal.fire({
        title: 'Logout',
        text: 'Apakah Anda yakin ingin keluar dari SITTA UT 2.0?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Ya, Logout',
        cancelButtonText: 'Batal'
    }).then(function (result) {
        if (result.isConfirmed) {
            localStorage.removeItem('sittaLoginStatus');
            localStorage.removeItem('sittaUserLogin');

            Swal.fire({
                title: 'Berhasil Logout',
                text: 'Anda telah keluar dari sistem.',
                icon: 'success',
                timer: 1200,
                showConfirmButton: false
            }).then(function () {
                window.location.href = 'login.html';
            });
        }
    });
}
