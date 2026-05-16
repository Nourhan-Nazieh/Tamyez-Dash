/* ============================================================ */
/* TAMYEZ — Main Script                                         */
/* script.js — All JavaScript for the project                  */
/* ============================================================ */

/* ── index.html: Preloader, Navbar, Scroll, Chatbot ── */
document.addEventListener('DOMContentLoaded', function () {

    /* Preloader */
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', function () {
            preloader.style.opacity = '0';
            setTimeout(() => { preloader.style.display = 'none'; }, 500);
        });
    }

    /* AOS */
    if (typeof AOS !== 'undefined') {
        AOS.init({ duration: 800, easing: 'ease-in-out', once: true });
    }

    /* Navbar scroll */
    const navbar = document.querySelector('.navbar');
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    window.addEventListener('scroll', function () {
        if (!navbar) return;
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            if (scrollTopBtn) scrollTopBtn.style.display = 'flex';
        } else {
            navbar.classList.remove('scrolled');
            if (scrollTopBtn) scrollTopBtn.style.display = 'none';
        }
    });

    if (scrollTopBtn) {
        scrollTopBtn.onclick = function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        };
    }

    console.log(
        "%c TAMYEZ %c System Initialized ",
        "background:#0B6BA0;color:#fff;padding:2px 5px;border-radius:3px 0 0 3px;",
        "background:#1A1A1A;color:#fff;padding:2px 5px;border-radius:0 3px 3px 0;"
    );
});

/* Chatbot toggle (index.html) */
function toggleChat() {
    const chatWindow = document.getElementById('chatWindow');
    if (chatWindow) {
        chatWindow.style.display = chatWindow.style.display === 'flex' ? 'none' : 'flex';
    }
}

/* ============================================================ */
/* login.html                                                   */
/* ============================================================ */
function togglePassword() {
    const input = document.getElementById('password');
    const icon  = document.getElementById('eyeIcon');
    if (!input) return;
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.replace('bi-eye', 'bi-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.replace('bi-eye-slash', 'bi-eye');
    }
}

function handleLogin() {
    const emailVal = document.getElementById('emailUser')?.value.trim();
    const passVal  = document.getElementById('password')?.value.trim();
    let valid = true;

    clearFieldError('emailUser');
    clearFieldError('password');

    if (!emailVal) {
        showFieldError('emailUser', 'Please enter your email or username.');
        valid = false;
    }
    if (!passVal) {
        showFieldError('password', 'Please enter your password.');
        valid = false;
    }
    if (!valid) return;

    window.location.href = 'dashboard.html';
}

/* ============================================================ */
/* register.html                                                */
/* ============================================================ */
function togglePass(inputId, iconId) {
    const input = document.getElementById(inputId);
    const icon  = document.getElementById(iconId);
    if (!input) return;
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.replace('bi-eye', 'bi-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.replace('bi-eye-slash', 'bi-eye');
    }
}

function handleRegister() {
    const fullName    = document.getElementById('fullName')?.value.trim();
    const email       = document.getElementById('regEmail')?.value.trim();
    const pass        = document.getElementById('regPass')?.value.trim();
    const confirmPass = document.getElementById('confirmPass')?.value.trim();
    const phone       = document.getElementById('phone')?.value.trim();
    const gender      = document.querySelector('input[name="gender"]:checked');
    let valid = true;

    /* clear all errors first */
    ['fullName','regEmail','regPass','confirmPass','phone'].forEach(clearFieldError);
    const matchErr = document.getElementById('matchError');
    const genderErr = document.getElementById('genderError');
    if (matchErr) matchErr.classList.remove('show');
    if (genderErr) genderErr.classList.remove('show');

    /* Full Name */
    if (!fullName) {
        showFieldError('fullName', 'Full name is required.');
        valid = false;
    }

    /* Email */
    if (!email) {
        showFieldError('regEmail', 'Email is required.');
        valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFieldError('regEmail', 'Please enter a valid email address.');
        valid = false;
    }

    /* Password */
    if (!pass) {
        showFieldError('regPass', 'Password is required.');
        valid = false;
    } else if (pass.length < 8) {
        showFieldError('regPass', 'Password must be at least 8 characters.');
        valid = false;
    }

    /* Confirm Password */
    if (!confirmPass) {
        showFieldError('confirmPass', 'Please confirm your password.');
        valid = false;
    } else if (pass && pass !== confirmPass) {
        if (matchErr) matchErr.classList.add('show');
        valid = false;
    }

    /* Phone */
    if (!phone) {
        showFieldError('phone', 'Phone number is required.');
        valid = false;
    } else if (!/^[0-9]{10,11}$/.test(phone)) {
        showFieldError('phone', 'Please enter a valid phone number.');
        valid = false;
    }

    /* Gender */
    if (!gender) {
        if (genderErr) genderErr.classList.add('show');
        valid = false;
    }

    if (!valid) return;

    window.location.href = 'dashboard.html';
}

/* ============================================================ */
/* forgot-password.html                                         */
/* ============================================================ */
function handleForgotPassword() {
    const email = document.getElementById('resetEmail')?.value.trim();
    clearFieldError('resetEmail');
    if (!email) {
        showFieldError('resetEmail', 'Email is required.');
        return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFieldError('resetEmail', 'Please enter a valid email address.');
        return;
    }
    window.location.href = 'otp-verification.html';
}

/* ============================================================ */
/* otp-verification.html                                        */
/* ============================================================ */
function setupOTP() {
    const inputs = document.querySelectorAll('.otp-input');
    if (!inputs.length) return;
    inputs.forEach((input, i) => {
        input.addEventListener('input', () => {
            input.classList.remove('error');
            const err = document.getElementById('otpError');
            if (err) err.classList.remove('show');
            if (input.value && i < inputs.length - 1) inputs[i + 1].focus();
        });
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && !input.value && i > 0) inputs[i - 1].focus();
        });
    });
}

function verifyOTP() {
    const inputs = document.querySelectorAll('.otp-input');
    const code   = Array.from(inputs).map(i => i.value).join('');
    const err    = document.getElementById('otpError');
    if (code.length < 6) {
        inputs.forEach(i => i.classList.add('error'));
        if (err) err.classList.add('show');
        return;
    }
    window.location.href = 'reset-password.html';
}

function resendCode() {
    const inputs = document.querySelectorAll('.otp-input');
    inputs.forEach(i => { i.value = ''; i.classList.remove('error'); });
    if (inputs[0]) inputs[0].focus();
    const err = document.getElementById('otpError');
    if (err) err.classList.remove('show');
}

/* ============================================================ */
/* reset-password.html                                          */
/* ============================================================ */
function toggleResetPass(inputId, iconId) {
    const input = document.getElementById(inputId);
    const icon  = document.getElementById(iconId);
    if (!input) return;
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.replace('bi-eye', 'bi-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.replace('bi-eye-slash', 'bi-eye');
    }
}

function checkStrength() {
    const val   = document.getElementById('newPass')?.value || '';
    const fill  = document.getElementById('strengthFill');
    const label = document.getElementById('strengthLabel');
    if (!fill || !label) return;
    let score = 0;
    if (val.length >= 8)            score++;
    if (/[A-Z]/.test(val))          score++;
    if (/[0-9]/.test(val))          score++;
    if (/[^A-Za-z0-9]/.test(val))  score++;
    const levels = [
        { w: '0%',   color: '#f0f0f0', text: '' },
        { w: '25%',  color: '#e74c3c', text: 'Weak' },
        { w: '50%',  color: '#f39c12', text: 'Fair' },
        { w: '75%',  color: '#3498db', text: 'Good' },
        { w: '100%', color: '#27ae60', text: 'Strong' },
    ];
    const lvl = val.length === 0 ? levels[0] : (levels[score] || levels[1]);
    fill.style.width      = lvl.w;
    fill.style.background = lvl.color;
    label.textContent     = lvl.text;
    label.style.color     = lvl.color;
}

function resetPassword() {
    // Clear ALL existing field errors first to prevent duplicates
    document.querySelectorAll('.field-error').forEach(e => {
        e.style.display = 'none';
        e.textContent = '';
    });
    document.querySelectorAll('.form-control').forEach(i => i.classList.remove('is-invalid'));
    const matchErr = document.getElementById('matchError');
    if (matchErr) matchErr.classList.remove('show');

    const p1 = document.getElementById('newPass')?.value.trim();
    const p2 = document.getElementById('confirmPass')?.value.trim();
    let valid = true;

    if (!p1) { showFieldError('newPass', 'New password is required.'); valid = false; }
    else if (p1.length < 8) { showFieldError('newPass', 'Password must be at least 8 characters.'); valid = false; }
    if (!p2) { showFieldError('confirmPass', 'Please confirm your password.'); valid = false; }
    else if (p1 && p1 !== p2) {
        if (matchErr) matchErr.classList.add('show');
        valid = false;
    }
    if (!valid) return;
    window.location.href = 'reset-success.html';
}

/* ============================================================ */
/* google-auth.html                                             */
/* ============================================================ */
function signInWithGoogle(email) {
    if (!email) {
        // "Use another account" — show email input
        const inputSection = document.getElementById('otherEmailSection');
        if (inputSection) {
            inputSection.style.display = 'block';
            document.getElementById('otherEmail')?.focus();
        }
        return;
    }
    // Proceed with chosen account
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) overlay.classList.add('show');
    setTimeout(() => { window.location.href = 'dashboard.html'; }, 1800);
}

function submitOtherEmail() {
    const email = document.getElementById('otherEmail')?.value.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        const err = document.getElementById('otherEmailErr');
        if (err) err.style.display = 'block';
        return;
    }
    signInWithGoogle(email);
}

/* ============================================================ */
/* assessment.html                                              */
/* ============================================================ */
const totalSteps = 6;
let currentStep  = 1;

function updateProgress(step) {
    const pct = Math.round((step / totalSteps) * 100);
    const fill  = document.getElementById('progressFill');
    const label = document.getElementById('stepLabel');
    const count = document.getElementById('stepCount');
    if (fill)  fill.style.width     = pct + '%';
    if (label) label.textContent    = `Step ${step} of ${totalSteps}`;
    if (count) count.textContent    = pct + '%';
}

function showStep(step) {
    document.querySelectorAll('.step-card').forEach(c => c.classList.remove('active'));
    const card = document.getElementById('step' + step);
    if (card) card.classList.add('active');
    updateProgress(step);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function validateStep(step) {
    const err = document.getElementById('err' + step);
    if (step === 6) {
        const txt = document.getElementById('s6_text')?.value.trim();
        if (!txt) { if (err) err.classList.add('show'); return false; }
        if (err) err.classList.remove('show');
        return true;
    }
    const checked = document.querySelectorAll(`input[name="step${step}"]:checked`);
    if (checked.length === 0) { if (err) err.classList.add('show'); return false; }
    if (err) err.classList.remove('show');
    return true;
}

function goNext(step) {
    if (!validateStep(step)) return;
    currentStep = step + 1;
    showStep(currentStep);
}

function goPrev(step) {
    currentStep = step - 1;
    showStep(currentStep);
}

function submitAssessment() {
    if (!validateStep(6)) return;
    const btn = document.querySelector('#step6 .btn-next');
    if (btn) {
        btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span> Analyzing...';
        btn.disabled  = true;
    }
    setTimeout(() => {
        window.location.href = 'career-path.html';
    }, 1500);
}

/* init assessment on load */
document.addEventListener('DOMContentLoaded', function () {
    if (document.getElementById('step1')) {
        updateProgress(1);
        /* Enforce max 3 for step 1 */
        document.querySelectorAll('input[name="step1"]').forEach(cb => {
            cb.addEventListener('change', () => {
                const checked = document.querySelectorAll('input[name="step1"]:checked');
                if (checked.length > 3) cb.checked = false;
            });
        });
    }
    /* OTP setup */
    setupOTP();
    /* Quiz */
    if (document.getElementById('timerHours')) startQuiz();
});

/* ============================================================ */
/* Shared helpers                                               */
/* ============================================================ */
function showFieldError(inputId, message) {
    const input = document.getElementById(inputId);
    if (!input) return;
    input.classList.add('is-invalid');
    /* look for existing error div next to input (or inside parent) */
    let errDiv = input.parentElement.querySelector('.field-error');
    if (!errDiv) {
        /* if input is inside input-group, look in grandparent */
        errDiv = input.closest('.mb-3, .mb-4')?.querySelector('.field-error');
    }
    if (!errDiv) {
        errDiv = document.createElement('div');
        errDiv.className = 'field-error';
        /* insert after input or after input-group wrapper */
        const wrapper = input.closest('.input-group') || input;
        wrapper.insertAdjacentElement('afterend', errDiv);
    }
    errDiv.textContent = message;
    errDiv.style.display = 'block';
}

function clearFieldError(inputId) {
    const input = document.getElementById(inputId);
    if (!input) return;
    input.classList.remove('is-invalid');
    const parent = input.closest('.mb-3, .mb-4');
    if (parent) {
        parent.querySelectorAll('.field-error').forEach(e => {
            e.style.display = 'none';
            e.textContent   = '';
        });
    }
}


/* ============================================================ */
/* verify.html                                                  */
/* ============================================================ */
function handleVerifyEmail() {
    const email = document.getElementById('verifyEmail')?.value.trim();
    clearFieldError('verifyEmail');
    if (!email) {
        showFieldError('verifyEmail', 'Please enter your email address.');
        return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFieldError('verifyEmail', 'Please enter a valid email address.');
        return;
    }
    window.location.href = 'otp-verification.html';
}
/* ============================================================ */
/* quiz-questions.html — AI-powered quiz engine                 */
/* ============================================================ */

// 20 questions for Foundational Skills (track: Software Engineering)
const QUIZ_QUESTIONS = [
    { q: "What is the most important aspect of effective communication?", opts: ["Clarity", "Conciseness", "Confidence", "Creativity"], correct: 0 },
    { q: "Which of the following best describes 'active listening'?", opts: ["Waiting for your turn to speak", "Fully focusing on the speaker", "Taking notes quickly", "Nodding repeatedly"], correct: 1 },
    { q: "Problem-solving typically begins with which step?", opts: ["Implementing a solution", "Identifying the problem", "Evaluating results", "Brainstorming ideas"], correct: 1 },
    { q: "What does 'teamwork' primarily require?", opts: ["Individual excellence only", "Competition among members", "Collaboration and shared goals", "Strict hierarchy"], correct: 2 },
    { q: "Which skill helps in breaking complex tasks into smaller parts?", opts: ["Analytical thinking", "Speed reading", "Memorization", "Physical endurance"], correct: 0 },
    { q: "Constructive feedback should be:", opts: ["Vague and general", "Specific and actionable", "Only positive", "Delivered publicly"], correct: 1 },
    { q: "What is a key characteristic of an effective team leader?", opts: ["Doing all work alone", "Micromanaging every task", "Inspiring and guiding the team", "Avoiding difficult decisions"], correct: 2 },
    { q: "Adaptability in the workplace means:", opts: ["Resisting change", "Adjusting to new situations effectively", "Following only old methods", "Avoiding new technologies"], correct: 1 },
    { q: "Which communication style is most effective in professional settings?", opts: ["Aggressive", "Passive", "Assertive", "Passive-aggressive"], correct: 2 },
    { q: "Time management primarily helps with:", opts: ["Avoiding work", "Completing tasks efficiently within deadlines", "Working longer hours", "Delegating everything"], correct: 1 },
    { q: "Critical thinking involves:", opts: ["Accepting information without question", "Analyzing and evaluating information objectively", "Following orders blindly", "Memorizing facts"], correct: 1 },
    { q: "What does 'growth mindset' mean?", opts: ["Believing abilities are fixed", "Avoiding challenges", "Believing skills can be developed through effort", "Only focusing on strengths"], correct: 2 },
    { q: "Conflict resolution works best when parties:", opts: ["Avoid the conflict", "Compete to win", "Seek a mutually beneficial solution", "Ignore each other's views"], correct: 2 },
    { q: "Which is a core component of emotional intelligence?", opts: ["Technical expertise", "Self-awareness", "Speed typing", "Physical fitness"], correct: 1 },
    { q: "Effective presentations require:", opts: ["Reading directly from slides", "Clear structure and engaging delivery", "Using complex vocabulary only", "Speaking as fast as possible"], correct: 1 },
    { q: "Decision making improves when you:", opts: ["Act impulsively", "Gather relevant information first", "Always follow others", "Ignore consequences"], correct: 1 },
    { q: "What is the benefit of setting SMART goals?", opts: ["They are vague and flexible", "They provide clear direction and measurability", "They avoid accountability", "They eliminate planning"], correct: 1 },
    { q: "Networking in a professional context means:", opts: ["Using social media for entertainment", "Building mutually beneficial relationships", "Collecting business cards only", "Avoiding colleagues"], correct: 1 },
    { q: "Continuous learning in a career means:", opts: ["Learning only during school", "Regularly updating knowledge and skills", "Avoiding new technologies", "Sticking to one method forever"], correct: 1 },
    { q: "Which best describes professional integrity?", opts: ["Doing the minimum required", "Honesty and strong ethical principles", "Saying what others want to hear", "Following rules only when watched"], correct: 1 }
];

let currentQ = 0;
let userAnswers = new Array(20).fill(null);
let timerInterval = null;
let totalSeconds = 30 * 60;

function startQuiz() {
    if (!document.getElementById('timerHours')) return;
    renderQuestion(0);
    startTimer();
}

function renderQuestion(idx) {
    const q = QUIZ_QUESTIONS[idx];
    document.getElementById('qMeta').textContent = `Question ${idx + 1} of ${QUIZ_QUESTIONS.length}`;
    document.getElementById('qText').textContent = q.q;

    const list = document.getElementById('optionsList');
    list.innerHTML = '';
    q.opts.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'qq-option' + (userAnswers[idx] === i ? ' selected' : '');
        btn.innerHTML = `<span class="qq-option-radio"></span>${opt}`;
        btn.onclick = () => selectOption(idx, i);
        list.appendChild(btn);
    });

    // Prev button
    const prev = document.getElementById('btnPrev');
    if (prev) prev.disabled = idx === 0;

    // Next button
    const next = document.getElementById('btnNext');
    if (next) {
        if (idx === QUIZ_QUESTIONS.length - 1) {
            next.textContent = 'Submit';
            next.onclick = submitQuiz;
        } else {
            next.textContent = 'Next';
            next.onclick = nextQuestion;
        }
    }
}

function selectOption(qIdx, optIdx) {
    userAnswers[qIdx] = optIdx;
    renderQuestion(qIdx);
}

function nextQuestion() {
    if (currentQ < QUIZ_QUESTIONS.length - 1) {
        currentQ++;
        renderQuestion(currentQ);
    }
}

function prevQuestion() {
    if (currentQ > 0) {
        currentQ--;
        renderQuestion(currentQ);
    }
}

function submitQuiz() {
    clearInterval(timerInterval);
    // Calculate score
    let correct = 0;
    QUIZ_QUESTIONS.forEach((q, i) => {
        if (userAnswers[i] === q.correct) correct++;
    });
    const score = Math.round((correct / QUIZ_QUESTIONS.length) * 100);
    // Store result
    sessionStorage.setItem('quizScore', score);
    sessionStorage.setItem('quizCorrect', correct);
    sessionStorage.setItem('quizWrong', QUIZ_QUESTIONS.length - correct);
    // Redirect based on pass/fail (50% pass mark per Figma)
    if (score >= 50) {
        window.location.href = 'quiz-results-pass.html';
    } else {
        window.location.href = 'quiz-results-fail.html';
    }
}

function startTimer() {
    timerInterval = setInterval(() => {
        totalSeconds--;
        if (totalSeconds <= 0) {
            clearInterval(timerInterval);
            submitQuiz();
            return;
        }
        const h = Math.floor(totalSeconds / 3600);
        const m = Math.floor((totalSeconds % 3600) / 60);
        const s = totalSeconds % 60;
        const hEl = document.getElementById('timerHours');
        const mEl = document.getElementById('timerMinutes');
        const sEl = document.getElementById('timerSeconds');
        if (hEl) hEl.textContent = String(h).padStart(2, '0');
        if (mEl) mEl.textContent = String(m).padStart(2, '0');
        if (sEl) sEl.textContent = String(s).padStart(2, '0');
    }, 1000);
}

/* ============================================================ */
/* TAMYEZ DASHBOARD — JS                                        */
/* ============================================================ */

/* Modal helpers */
function showModal(id) {
    const m = document.getElementById(id);
    if (m) m.classList.add('show');
}
function closeModal(id) {
    const m = document.getElementById(id);
    if (m) m.classList.remove('show');
}

/* Tab switch (notifications) */
function switchTab(name) {
    document.querySelectorAll('.dash-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.dash-tab-content').forEach(c => c.classList.remove('active'));
    const tab = document.querySelector('[data-tab="' + name + '"]');
    const content = document.getElementById('tab-' + name);
    if (tab) tab.classList.add('active');
    if (content) content.classList.add('active');
}

/* Dashboard admin login */
function handleAdminLogin() {
    const email = document.getElementById('adminEmail')?.value.trim();
    const pass  = document.getElementById('adminPass')?.value.trim();
    let valid = true;

    document.querySelectorAll('.field-error').forEach(e => { e.style.display='none'; e.textContent=''; });
    document.querySelectorAll('.form-control').forEach(i => i.classList.remove('is-invalid'));

    if (!email) { showFieldError('adminEmail', 'Email is required.'); valid = false; }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showFieldError('adminEmail', 'Enter a valid email.'); valid = false; }
    if (!pass) { showFieldError('adminPass', 'Password is required.'); valid = false; }
    if (!valid) return;

    window.location.href = 'pages/dashboard.html';
}

function toggleAdminPass() {
    const input = document.getElementById('adminPass');
    const icon  = document.getElementById('adminEye');
    if (!input) return;
    if (input.type === 'password') { input.type = 'text'; icon.classList.replace('bi-eye','bi-eye-slash'); }
    else { input.type = 'password'; icon.classList.replace('bi-eye-slash','bi-eye'); }
}

/* ── Dashboard modal/tab helpers ── */
function admShowModal(id) {
    const m = document.getElementById(id);
    if (m) m.classList.add('show');
}
function admCloseModal(id) {
    const m = document.getElementById(id);
    if (m) m.classList.remove('show');
}
function admTab(btn, name) {
    btn.closest('.adm-body').querySelectorAll('.adm-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    btn.closest('.adm-body').querySelectorAll('.adm-tab-content').forEach(c => c.classList.remove('active'));
    const tc = document.getElementById('adm-tab-' + name);
    if (tc) tc.classList.add('active');
}
// Close modal on overlay click
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('adm-modal-overlay')) {
        e.target.classList.remove('show');
    }
});
