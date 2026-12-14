
document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");
    const emailInput = document.getElementById("loginEmail");
    const passwordInput = document.getElementById("loginPassword");
    const rememberMe = document.getElementById("rememberMe");
    const feedback = document.getElementById("loginFeedback");

    const togglePassword = document.getElementById("togglePassword");
    const forgotPassword = document.getElementById("forgotPassword");

    const strengthBar = document.getElementById("strengthBar");
    const strengthText = document.getElementById("strengthText");

    const profile = document.getElementById("accountProfile");
    const profileEmail = document.getElementById("profileEmail");
    const logoutButton = document.getElementById("logoutButton");

    // TAHUN FOOTER
    const year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();

    // EMAIL TERSIMPAN
    const savedEmail = localStorage.getItem("perpusRememberEmail");

    if (savedEmail) {
        emailInput.value = savedEmail;
        rememberMe.checked = true;
    }

    // CEK STATUS LOGIN
    function checkLogin() {
        const user = localStorage.getItem("perpusUser");

        if (user) {
            try {
                const data = JSON.parse(user);

                if (data.loggedIn && data.email) {
                    loginForm.hidden = true;
                    profile.hidden = false;
                    profileEmail.textContent = data.email;
                    return;
                }
            } catch (error) {
                localStorage.removeItem("perpusUser");
            }
        }

        loginForm.hidden = false;
        profile.hidden = true;
    }

    checkLogin();

    // TAMPILKAN PASSWORD
    togglePassword.addEventListener("click", function () {

        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            togglePassword.textContent = "Sembunyikan";
        } else {
            passwordInput.type = "password";
            togglePassword.textContent = "Lihat";
        }

    });

    // INDIKATOR KEKUATAN PASSWORD
    passwordInput.addEventListener("input", function () {

        const password = passwordInput.value;
        let score = 0;

        if (password.length >= 6) score++;
        if (password.length >= 10) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;

        const levels = [
            { text: "Belum diisi", width: "0%", color: "transparent" },
            { text: "Lemah", width: "20%", color: "#e74c3c" },
            { text: "Cukup", width: "40%", color: "#e67e22" },
            { text: "Sedang", width: "60%", color: "#f1c40f" },
            { text: "Kuat", width: "80%", color: "#2ecc71" },
            { text: "Sangat kuat", width: "100%", color: "#16a085" }
        ];

        const level = levels[score];

        strengthBar.style.width = level.width;
        strengthBar.style.background = level.color;
        strengthText.textContent = level.text;

    });

    // LOGIN
    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value;

        if (!emailInput.checkValidity()) {
            showMessage("Format email tidak valid.", "error");
            emailInput.focus();
            return;
        }

        if (password.length < 6) {
            showMessage("Password minimal 6 karakter.", "error");
            passwordInput.focus();
            return;
        }

        // INGAT EMAIL
        if (rememberMe.checked) {
            localStorage.setItem("perpusRememberEmail", email);
        } else {
            localStorage.removeItem("perpusRememberEmail");
        }

        // SIMPAN STATUS LOGIN DEMO
        const user = {
            email: email,
            loggedIn: true,
            loginTime: new Date().toISOString()
        };

        localStorage.setItem("perpusUser", JSON.stringify(user));

        showMessage("Login berhasil! Selamat datang.", "success");

        checkLogin();

    });

    // LUPA PASSWORD
    forgotPassword.addEventListener("click", function () {

        const email = emailInput.value.trim();

        if (!email || !emailInput.checkValidity()) {
            showMessage("Masukkan email terlebih dahulu.", "error");
            emailInput.focus();
            return;
        }

        showMessage(
            "Simulasi: permintaan pemulihan untuk " +
            email +
            " dicatat. Fitur email pemulihan memerlukan server.",
            "success"
        );

    });

    // LOGOUT
    logoutButton.addEventListener("click", function () {

        localStorage.removeItem("perpusUser");

        passwordInput.value = "";
        strengthBar.style.width = "0%";
        strengthText.textContent = "Kekuatan password";

        checkLogin();

        showMessage("Kamu berhasil keluar dari akun.", "success");

    });

    // PESAN
    function showMessage(message, type) {

        feedback.textContent = message;
        feedback.className = "account-feedback " + type;

    }

});
