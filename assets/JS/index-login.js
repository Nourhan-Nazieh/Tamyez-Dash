/* ── Login page (index.html) ─────────────────────────────── */
function toggleAdminPass() {
    var input = document.getElementById('adminPass');
    var icon  = document.getElementById('adminEye');
    if (!input) return;
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.replace('bi-eye', 'bi-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.replace('bi-eye-slash', 'bi-eye');
    }
}

function showErr(inputId, errId, msg) {
    var inp = document.getElementById(inputId);
    var err = document.getElementById(errId);
    if (inp) inp.classList.add('is-invalid');
    if (err) { err.textContent = msg; err.style.display = 'block'; }
}
function clearErr(inputId, errId) {
    var inp = document.getElementById(inputId);
    var err = document.getElementById(errId);
    if (inp) inp.classList.remove('is-invalid');
    if (err) { err.textContent = ''; err.style.display = 'none'; }
}

function handleAdminLogin() {
    var email = document.getElementById('adminEmail').value.trim();
    var pass  = document.getElementById('adminPass').value.trim();
    var valid = true;

    clearErr('adminEmail', 'adminEmail-error');
    clearErr('adminPass',  'adminPass-error');

    if (!email) {
        showErr('adminEmail', 'adminEmail-error', 'Please enter your email or username.');
        valid = false;
    }
    if (!pass) {
        showErr('adminPass', 'adminPass-error', 'Please enter your password.');
        valid = false;
    }
    if (!valid) return;

    window.location.href = 'pages/dashboard.html';
}
