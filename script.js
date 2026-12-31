// ============================================
// FIREBASE SETUP
// ============================================
const firebaseConfig = {
  apiKey: "AIzaSyDyDDGKcMYat_llhO96WmyMjr78b2SSNPIuw",
  authDomain: "resolusimemios.firebaseapp.com",
  databaseURL: "https://resolusimemios-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "resolusimemios",
  storageBucket: "resolusimemios.firebasestorage.app",
  messagingSenderId: "335122243200",
  appId: "1:335122243200:web:82fdf42dd70de479469065"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();
const suratRef = db.ref('surat');

// ============================================
// ELEMEN
// ============================================
const body = document.body;
const scene1 = document.getElementById('scene1');
const scene2 = document.getElementById('scene2');
const scene3 = document.getElementById('scene3');
const form = document.getElementById('resolutionForm');
const inputNama = document.getElementById('inputNama');
const inputResolusi = document.getElementById('inputResolusi');
const envelope = document.getElementById('envelope');
const miniLetter = document.getElementById('miniLetter');
const miniTo = document.getElementById('miniTo');
const miniContent = document.getElementById('miniContent');
const envelopeFlap = document.getElementById('envelopeFlap');
const seal = document.getElementById('seal');
const sky = document.getElementById('sky');
const moon = document.getElementById('moon');
const flyingEnvelope = document.getElementById('flyingEnvelope');
const finalMessage = document.getElementById('finalMessage');
const finalName = document.getElementById('finalName');
const btnReset = document.getElementById('btnReset');
const peekingBunny = document.getElementById('peekingBunny');
const jumpingBunny = document.getElementById('jumpingBunny');
const magicSparkles1 = document.getElementById('magicSparkles1');

// Admin elements
const senderMode = document.getElementById('senderMode');
const adminMode = document.getElementById('adminMode');
const modeToggle = document.getElementById('modeToggle');
const modeLabel = document.getElementById('modeLabel');
const adminSky = document.getElementById('adminSky');
const emptyState = document.getElementById('emptyState');
const suratSlide = document.getElementById('suratSlide');
const suratSlideInner = document.getElementById('suratSlideInner');
const slideCounter = document.getElementById('slideCounter');
const suratBadge = document.getElementById('suratBadge');
const slideNama = document.getElementById('slideNama');
const slideContent = document.getElementById('slideContent');
const btnPrev = document.getElementById('btnPrev');
const btnNext = document.getElementById('btnNext');
const totalSuratEl = document.getElementById('totalSurat');
const belumDibacaEl = document.getElementById('belumDibaca');
const btnRefresh = document.getElementById('btnRefresh');
const btnClear = document.getElementById('btnClear');
const btnLogout = document.getElementById('btnLogout');
const modalDetail = document.getElementById('modalDetail');
const modalClose = document.getElementById('modalClose');
const modalNama = document.getElementById('modalNama');
const modalResolusi = document.getElementById('modalResolusi');
const btnDelete = document.getElementById('btnDelete');
const toast = document.getElementById('toast');

// Password modal elements
const passwordModal = document.getElementById('passwordModal');
const passwordModalClose = document.getElementById('passwordModalClose');
const passwordForm = document.getElementById('passwordForm');
const adminPassword = document.getElementById('adminPassword');
const togglePassword = document.getElementById('togglePassword');
const passwordError = document.getElementById('passwordError');
const rememberMe = document.getElementById('rememberMe');

// Audio
const bgMusic = document.getElementById('bgMusic');
const soundToggle = document.getElementById('soundToggle');
const iconOn = soundToggle.querySelector('.icon-on');
const iconOff = soundToggle.querySelector('.icon-off');

const TARGET_VOLUME = 0.5;
let isMusicPlaying = false;
let fadeInterval = null;
let currentMode = 'sender';
let currentSuratId = null;
let isAdminAuthenticated = false;

let currentIndex = 0;
let suratListData = [];

// ============================================
// TOAST
// ============================================
function showToast(message, duration = 3000) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), duration);
}

// ============================================
// AUDIO
// ============================================
bgMusic.addEventListener('canplaythrough', () => console.log('✅ Audio loaded'));
bgMusic.addEventListener('error', () => showToast('⚠️ File musik tidak ditemukan!'));

function fadeIn(duration = 1500) {
    if (fadeInterval) clearInterval(fadeInterval);
    bgMusic.volume = 0;
    const steps = 20;
    const stepTime = duration / steps;
    let step = 0;
    fadeInterval = setInterval(() => {
        step++;
        bgMusic.volume = Math.min(TARGET_VOLUME, (step / steps) * TARGET_VOLUME);
        if (step >= steps) clearInterval(fadeInterval);
    }, stepTime);
}

function fadeOut(duration = 800) {
    if (fadeInterval) clearInterval(fadeInterval);
    const startVol = bgMusic.volume;
    const steps = 10;
    const stepTime = duration / steps;
    let step = 0;
    fadeInterval = setInterval(() => {
        step++;
        bgMusic.volume = Math.max(0, startVol - (step / steps) * startVol);
        if (step >= steps) {
            clearInterval(fadeInterval);
            bgMusic.pause();
            bgMusic.volume = TARGET_VOLUME;
        }
    }, stepTime);
}

function playMusic() {
    if (isMusicPlaying) return;
    const playPromise = bgMusic.play();
    if (playPromise !== undefined) {
        playPromise.then(() => {
            isMusicPlaying = true;
            fadeIn();
            updateSoundUI();
        }).catch(err => console.warn('⚠️ Autoplay blocked:', err.name));
    }
}

function pauseMusic() {
    if (!isMusicPlaying) return;
    fadeOut();
    isMusicPlaying = false;
    setTimeout(updateSoundUI, 800);
}

function toggleMusic() {
    if (isMusicPlaying) pauseMusic();
    else playMusic();
}

function updateSoundUI() {
    if (isMusicPlaying) {
        iconOn.style.display = 'block';
        iconOff.style.display = 'none';
        soundToggle.classList.add('playing');
    } else {
        iconOn.style.display = 'none';
        iconOff.style.display = 'block';
        soundToggle.classList.remove('playing');
    }
}

soundToggle.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleMusic();
});

let hasUserInteracted = false;
function handleFirstInteraction() {
    if (hasUserInteracted) return;
    hasUserInteracted = true;
    playMusic();
}

document.addEventListener('click', handleFirstInteraction);
document.addEventListener('touchstart', handleFirstInteraction);
document.addEventListener('keydown', handleFirstInteraction);

// ============================================
// SPARKLES & STARS
// ============================================
function createStars() {
    sky.innerHTML = '';
    for (let i = 0; i < 150; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        const size = Math.random() * 3 + 1;
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        star.style.animationDuration = (Math.random() * 2 + 2) + 's';
        sky.appendChild(star);
    }
}
createStars();

function createMagicSparkles() {
    magicSparkles1.innerHTML = '';
    for (let i = 0; i < 25; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle-dot';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animationDelay = Math.random() * 2 + 's';
        sparkle.style.animationDuration = (Math.random() * 1.5 + 1.5) + 's';
        const size = Math.random() * 6 + 3;
        sparkle.style.width = size + 'px';
        sparkle.style.height = size + 'px';
        magicSparkles1.appendChild(sparkle);
    }
}
createMagicSparkles();

function createSparkles() {
    let count = 0;
    const interval = setInterval(() => {
        if (count > 40) { clearInterval(interval); return; }
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        const envRect = flyingEnvelope.getBoundingClientRect();
        sparkle.style.left = (envRect.left + envRect.width/2 + (Math.random() - 0.5) * 60) + 'px';
        sparkle.style.top = (envRect.top + envRect.height/2 + (Math.random() - 0.5) * 30) + 'px';
        document.body.appendChild(sparkle);
        sparkle.animate([
            { transform: 'scale(1)', opacity: 1 },
            { transform: `translate(${(Math.random()-0.5)*80}px, ${Math.random()*100+50}px) scale(0)`, opacity: 0 }
        ], { duration: 1500, easing: 'ease-out' });
        setTimeout(() => sparkle.remove(), 1500);
        count++;
    }, 80);
}

function createAdminStars() {
    if (!adminSky) return;
    adminSky.innerHTML = '';
    for (let i = 0; i < 120; i++) {
        const star = document.createElement('div');
        star.className = 'admin-star';
        const size = Math.random() * 2 + 1;
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        star.style.animationDuration = (Math.random() * 2 + 2) + 's';
        adminSky.appendChild(star);
    }
}

// ============================================
// FIREBASE DATABASE FUNCTIONS
// ============================================
function tambahSurat(nama, resolusi) {
    const surat = {
        nama: nama,
        resolusi: resolusi,
        dibaca: false,
        timestamp: firebase.database.ServerValue.TIMESTAMP
    };
    return suratRef.push(surat).then(ref => ({ id: ref.key, ...surat }));
}

function hapusSurat(id) {
    return suratRef.child(id).remove();
}

function hapusSemuaSurat() {
    return suratRef.remove();
}

function tandaiDibaca(id) {
    return suratRef.child(id).update({ dibaca: true });
}

function ambilSemuaSurat() {
    return suratRef.once('value').then(snapshot => {
        const data = snapshot.val();
        if (!data) return [];
        return Object.entries(data)
            .map(([id, val]) => ({ id, ...val }))
            .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
    });
}

// ============================================
// RENDER ADMIN
// ============================================
async function renderSuratList() {
    try {
        suratListData = await ambilSemuaSurat();
    } catch (err) {
        console.error('Gagal ambil surat:', err);
        showToast('❌ Gagal memuat surat');
        return;
    }

    totalSuratEl.textContent = suratListData.length;
    belumDibacaEl.textContent = suratListData.filter(s => !s.dibaca).length;

    if (suratListData.length === 0) {
        emptyState.style.display = 'block';
        suratSlide.style.display = 'none';
        return;
    }

    emptyState.style.display = 'none';
    suratSlide.style.display = 'block';

    if (currentIndex >= suratListData.length) currentIndex = suratListData.length - 1;
    if (currentIndex < 0) currentIndex = 0;

    displaySurat(currentIndex);
}

function displaySurat(index) {
    const surat = suratListData[index];
    if (!surat) return;

    suratSlideInner.classList.add('transitioning');

    setTimeout(() => {
        slideCounter.textContent = `${index + 1} / ${suratListData.length}`;

        if (surat.dibaca) {
            suratBadge.textContent = '✓ Sudah Dibaca';
            suratBadge.classList.add('read');
        } else {
            suratBadge.textContent = '📩 Baru';
            suratBadge.classList.remove('read');
        }

        slideNama.textContent = surat.nama;
        slideContent.textContent = surat.resolusi;
        slideContent.scrollTop = 0;

        btnPrev.disabled = index === 0;
        btnNext.disabled = index === suratListData.length - 1;

        suratSlideInner.classList.remove('transitioning');
    }, 300);
}

function goToPrevSurat() {
    if (currentIndex > 0) {
        currentIndex--;
        displaySurat(currentIndex);
    }
}

async function goToNextSurat() {
    if (currentIndex < suratListData.length - 1) {
        currentIndex++;
        displaySurat(currentIndex);
        await tandaiDibaca(suratListData[currentIndex].id);
        belumDibacaEl.textContent = suratListData.filter(s => !s.dibaca).length;
        suratBadge.textContent = '✓ Sudah Dibaca';
        suratBadge.classList.add('read');
    }
}

async function openSuratDetail() {
    const surat = suratListData[currentIndex];
    if (!surat) return;

    currentSuratId = surat.id;
    await tandaiDibaca(surat.id);

    modalNama.textContent = surat.nama;
    modalResolusi.textContent = surat.resolusi;
    modalDetail.classList.add('show');
    renderSuratList();
}

function closeSuratDetail() {
    modalDetail.classList.remove('show');
    currentSuratId = null;
}

// ============================================
// REAL-TIME LISTENER
// ============================================
function mulaiRealtimeListener() {
    suratRef.on('value', async () => {
        if (currentMode === 'admin') {
            await renderSuratList();
        }
    });
}

// ============================================
// PASSWORD ADMIN
// ============================================
const ADMIN_PASSWORD = 'miomi2027';
const REMEMBER_KEY = 'adminRemembered';

function checkRemembered() {
    return sessionStorage.getItem(REMEMBER_KEY) === 'true';
}

function setRemembered(value) {
    if (value) sessionStorage.setItem(REMEMBER_KEY, 'true');
    else sessionStorage.removeItem(REMEMBER_KEY);
}

function openPasswordModal() {
    passwordModal.classList.add('show');
    adminPassword.value = '';
    passwordError.classList.remove('show');
    setTimeout(() => adminPassword.focus(), 300);
}

function closePasswordModal() {
    passwordModal.classList.remove('show');
    adminPassword.value = '';
    passwordError.classList.remove('show');
}

passwordForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const password = adminPassword.value.trim();

    if (password === ADMIN_PASSWORD) {
        isAdminAuthenticated = true;
        if (rememberMe.checked) setRemembered(true);
        closePasswordModal();
        switchToAdmin();
        showToast('✅ Berhasil masuk ke mode admin!');
    } else {
        passwordError.classList.add('show');
        adminPassword.value = '';
        adminPassword.focus();
        setTimeout(() => passwordError.classList.remove('show'), 3000);
    }
});

passwordModalClose.addEventListener('click', closePasswordModal);

passwordModal.addEventListener('click', (e) => {
    if (e.target === passwordModal) closePasswordModal();
});

togglePassword.addEventListener('click', () => {
    const type = adminPassword.type === 'password' ? 'text' : 'password';
    adminPassword.type = type;
    togglePassword.textContent = type === 'password' ? '👁️' : '🙈';
});

// ============================================
// MODE TOGGLE
// ============================================
function switchMode(mode) {
    if (mode === 'admin') {
        if (!isAdminAuthenticated && !checkRemembered()) {
            openPasswordModal();
            return;
        }
        switchToAdmin();
    } else {
        switchToSender();
    }
}

function switchToAdmin() {
    senderMode.style.display = 'none';
    adminMode.style.display = 'block';
    modeLabel.textContent = '✉️ Pengirim';
    currentIndex = 0;
    createAdminStars();
    renderSuratList();
    mulaiRealtimeListener();
    currentMode = 'admin';
}

function switchToSender() {
    senderMode.style.display = 'block';
    adminMode.style.display = 'none';
    modeLabel.textContent = '🔐 Admin';
    body.className = 'scene-1';
    scene1.classList.add('active');
    scene2.classList.remove('active');
    scene3.classList.remove('active');
    currentMode = 'sender';
}

modeToggle.addEventListener('click', () => {
    const newMode = currentMode === 'sender' ? 'admin' : 'sender';
    switchMode(newMode);
});

// ============================================
// ADMIN ACTIONS
// ============================================
btnRefresh.addEventListener('click', () => {
    renderSuratList();
    showToast('🔄 Surat diperbarui');
});

btnClear.addEventListener('click', async () => {
    if (confirm('⚠️ Yakin ingin menghapus SEMUA surat?')) {
        await hapusSemuaSurat();
        currentIndex = 0;
        renderSuratList();
        showToast('🗑️ Semua surat dihapus');
    }
});

btnLogout.addEventListener('click', () => {
    if (confirm('🚪 Yakin ingin logout dari mode admin?')) {
        isAdminAuthenticated = false;
        setRemembered(false);
        suratRef.off();
        switchToSender();
        showToast('👋 Berhasil logout dari admin');
    }
});

btnPrev.addEventListener('click', goToPrevSurat);
btnNext.addEventListener('click', goToNextSurat);

suratSlide.addEventListener('click', (e) => {
    if (e.target.closest('.nav-btn')) return;
    openSuratDetail();
});

modalClose.addEventListener('click', closeSuratDetail);

btnDelete.addEventListener('click', async () => {
    if (currentSuratId && confirm('⚠️ Yakin ingin menghapus surat ini?')) {
        await hapusSurat(currentSuratId);
        closeSuratDetail();
        renderSuratList();
        showToast('🗑️ Surat dihapus');
    }
});

modalDetail.addEventListener('click', (e) => {
    if (e.target === modalDetail) closeSuratDetail();
});

document.addEventListener('keydown', (e) => {
    if (currentMode !== 'admin') return;
    if (modalDetail.classList.contains('show')) return;
    if (passwordModal.classList.contains('show')) return;

    if (e.key === 'ArrowLeft') goToPrevSurat();
    if (e.key === 'ArrowRight') goToNextSurat();
});

// ============================================
// ALUR PENGIRIM
// ============================================
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const nama = inputNama.value.trim();
    const resolusi = inputResolusi.value.trim();
    if (!nama || !resolusi) return;

    playMusic();

    try {
        await tambahSurat(nama, resolusi);
        showToast('✅ Surat berhasil dikirim!');
    } catch (err) {
        console.error('Gagal kirim:', err);
        showToast('❌ Gagal mengirim surat');
        return;
    }

    miniTo.textContent = `Dari: ${nama}`;
    miniContent.textContent = resolusi;

    body.classList.remove('scene-1');
    body.classList.add('scene-2');
    scene1.classList.remove('active');

    setTimeout(() => {
        scene2.classList.add('active');
        setTimeout(() => envelope.classList.add('show'), 300);
        setTimeout(() => {
            const bunnyUnder = document.getElementById('bunnyUnderEnvelope');
            if (bunnyUnder) bunnyUnder.classList.add('show');
        }, 800);
        setTimeout(() => peekingBunny.classList.add('show'), 1200);
        setTimeout(() => miniLetter.classList.add('entering'), 2000);
        setTimeout(() => {
            peekingBunny.classList.remove('show');
            peekingBunny.classList.add('hide');
        }, 2400);
        setTimeout(() => envelopeFlap.classList.add('closed'), 3000);
        setTimeout(() => seal.classList.add('show'), 3600);

        setTimeout(() => {
            body.classList.remove('scene-2');
            body.classList.add('scene-3');
            scene2.classList.remove('active');

            setTimeout(() => {
                scene3.classList.add('active');
                moon.classList.add('show');
                jumpingBunny.classList.add('show');
                finalName.textContent = nama;

                setTimeout(() => {
                    flyingEnvelope.classList.add('fly');
                    createSparkles();
                }, 1200);

                setTimeout(() => {
                    finalMessage.classList.add('show');
                }, 5000);
            }, 800);
        }, 5000);
    }, 800);
});

btnReset.addEventListener('click', () => {
    body.classList.remove('scene-2', 'scene-3');
    body.classList.add('scene-1');
    scene2.classList.remove('active');
    scene3.classList.remove('active');

    envelope.classList.remove('show');
    miniLetter.classList.remove('entering');
    envelopeFlap.classList.remove('closed');
    seal.classList.remove('show');
    moon.classList.remove('show');
    flyingEnvelope.classList.remove('fly');
    finalMessage.classList.remove('show');
    peekingBunny.classList.remove('show', 'hide');
    jumpingBunny.classList.remove('show');

    const bunnyUnder = document.getElementById('bunnyUnderEnvelope');
    if (bunnyUnder) bunnyUnder.classList.remove('show');

    form.reset();

    setTimeout(() => scene1.classList.add('active'), 100);
});

// ============================================
// INIT
// ============================================
switchToSender();