/*************************
 * KULLANICI SEÇİMİ
 *************************/
function selectUser(gender) {
    localStorage.setItem('gender', gender);
    localStorage.setItem('theme', gender === 'male' ? 'male-theme' : 'female-theme');

    window.location.href = gender === 'male'
        ? 'male-dashboard.html'
        : 'female-dashboard.html';
}

/*************************
 * TEMA
 *************************/
function applySavedTheme() {
    const theme = localStorage.getItem('theme');
    document.body.classList.remove('male-theme', 'female-theme');

    if (theme) {
        document.body.classList.add(theme);
    }
}

/*************************
 * MOTİVASYON
 *************************/
const femaleMotivationQuotes = [
    "Her gün yeni bir başlangıçtır. Sen harikasın! 💪",
    "Kendine iyi bak, çünkü sen buna layıksın! 🌟",
    "Küçük adımlar büyük değişimler yaratır. 🌈",
    "Bugün kendine nazik ol, yarın daha güçlü ol! 🦋",
    "Sağlığın en değerli hazinedir. Onu koru! 💝",
    "Kendini sev, kendine değer ver! ✨"
];

const maleMotivationQuotes = [
    "Disiplin, başarıyı getirir. Bugün de devam et! 🏆",
    "Güçlü olmak bir tercih değil, bir alışkanlıktır. 💪",
    "Bugün yaptıkların yarın kim olacağını belirler. 🔥",
    "Bahane yok, hedef var. Devam et! 🚀",
    "Kendinle yarış, herkesi geçersin. 🥇",
    "Zorlandığında gelişiyorsun. Vazgeçme! ⚡"
];

function refreshMotivation() {
    const el = document.getElementById('motivationQuotes');
    if (!el) return;

    const gender = localStorage.getItem('gender');
    const quotes =
        gender === 'male'
            ? maleMotivationQuotes
            : femaleMotivationQuotes;

    const randomQuote =
        quotes[Math.floor(Math.random() * quotes.length)];

    el.style.opacity = '0';
    setTimeout(() => {
        el.innerText = randomQuote;
        el.style.opacity = '1';
    }, 300);
}
/*************************
 * DASHBOARD ÖZETLERİ
 *************************/
function loadDashboardSummaries() {
    const waterSummary = document.getElementById('waterSummary');
    if (waterSummary) {
        const drank = localStorage.getItem('waterDrank') || 0;
        const goal = localStorage.getItem('waterGoal') || 2000;
        waterSummary.innerText = `${drank} ml / ${goal} ml`;
    }

    const stepsSummary = document.getElementById('stepsSummary');
    if (stepsSummary) {
        const steps = localStorage.getItem('steps') || 0;
        stepsSummary.innerText = `Bugünkü adım: ${steps}`;
    }

    const moodSummary = document.getElementById('moodSummary');
    if (moodSummary) {
        const mood = localStorage.getItem('mood') || 'Henüz seçilmedi';
        moodSummary.innerText = `Ruh hali: ${mood}`;
    }

    const periodSummary = document.getElementById('periodSummary');
    const lastPeriod = localStorage.getItem('lastPeriod');
    if (periodSummary && lastPeriod) {
        const next = new Date(lastPeriod);
        next.setDate(next.getDate() + 28);
        periodSummary.innerText =
            `Tahmini sonraki dönem: ${next.toLocaleDateString('tr-TR')}`;
    }
}
/*************************
 * SU TAKİBİ
 *************************/
function addWater(amount) {
    let current = parseInt(localStorage.getItem('waterDrank') || 0);
    current += amount;
    localStorage.setItem('waterDrank', current);
    updateWaterDisplay();
    loadDashboardSummaries();
}

function updateWaterDisplay() {
    const drank = parseInt(localStorage.getItem('waterDrank') || 0);
    const goal = parseInt(localStorage.getItem('waterGoal') || 2000);

    const display = document.getElementById('waterDisplay');
    if (display) display.innerText = `${drank} ml / ${goal} ml`;

    const percent = Math.min(Math.round((drank / goal) * 100), 100);
    const fill = document.getElementById('progressFill');
    const text = document.getElementById('progressText');

    if (fill) fill.style.width = percent + '%';
    if (text) text.innerText =
        percent >= 100 ? '🎉 Hedefe ulaştınız!' : `${percent}% tamamlandı`;
}

function loadWaterGoal() {
    const goal = localStorage.getItem('waterGoal') || 2000;
    const input = document.getElementById('goalAmount');
    if (input) input.value = goal;
}

function resetWaterDay() {
    // Günlük içilen suyu sıfırla
    localStorage.setItem('waterDrank', 0);

    // Ekranı güncelle
    updateWaterDisplay();
    loadDashboardSummaries();

    // Küçük geri bildirim (isteğe bağlı)
    alert("💧 Günlük su takibi sıfırlandı!");
}

/*************************
 * ADIM TAKİBİ
 *************************/
function addSteps(count) {
    let current = parseInt(localStorage.getItem('steps') || 0);
    current += count;
    localStorage.setItem('steps', current);
    updateStepsDisplay();
    loadDashboardSummaries();
}

function updateStepsDisplay() {
    const steps = parseInt(localStorage.getItem('steps') || 0);
    const goal = parseInt(localStorage.getItem('stepsGoal') || 10000);

    const display = document.getElementById('stepsDisplay');
    if (display) display.innerText = `${steps} / ${goal} adım`;

    const percent = Math.min(Math.round((steps / goal) * 100), 100);
    const fill = document.getElementById('stepsProgressFill');
    const text = document.getElementById('stepsProgressText');

    if (fill) fill.style.width = percent + '%';
    if (text) text.innerText =
        percent >= 100 ? '🎉 Hedefe ulaştınız!' : `${percent}% tamamlandı`;
}
function resetStepDay() {
    // Günlük içilen suyu sıfırla
    localStorage.setItem('steps', 0);

    // Ekranı güncelle
    updateStepsDisplay();
    loadDashboardSummaries();

    // Küçük geri bildirim (isteğe bağlı)
    alert("👣 Günlük adım takibi sıfırlandı!");
}

/*************************
 * GÜNLÜK RESET
 *************************/
function getTodayDate() {
    return new Date().toISOString().split('T')[0];
}

function checkDailyReset() {
    const last = localStorage.getItem('lastResetDate');
    const today = getTodayDate();

    if (last !== today) {
        localStorage.setItem('waterDrank', 0);
        localStorage.setItem('steps', 0);
        localStorage.setItem('lastResetDate', today);
    }
}

/*************************
 * SAYFA YÜKLENİNCE
 *************************/
document.addEventListener('DOMContentLoaded', () => {
    applySavedTheme();
    checkDailyReset();

    const path = window.location.pathname;

    if (
        path.includes('female-dashboard.html') ||
        path.includes('male-dashboard.html')
    ) {
        refreshMotivation();
        loadDashboardSummaries();
    }

    if (path.includes('water.html')) {
        updateWaterDisplay();
        loadWaterGoal();
    }

    if (path.includes('steps.html')) {
        updateStepsDisplay();
    }

    /* INDEX hover efektleri */
    if (path.includes('index.html') || path.endsWith('/')) {
        const body = document.body;

        document.querySelector('.male-btn')?.addEventListener('mouseenter', () => {
            body.classList.add('hover-male');
        });
        document.querySelector('.male-btn')?.addEventListener('mouseleave', () => {
            body.classList.remove('hover-male');
        });

        document.querySelector('.female-btn')?.addEventListener('mouseenter', () => {
            body.classList.add('hover-female');
        });
        document.querySelector('.female-btn')?.addEventListener('mouseleave', () => {
            body.classList.remove('hover-female');
        });
    }
});

function goToDashboard() {
    const gender = localStorage.getItem('gender');
    const theme = localStorage.getItem('theme');

    if (gender === 'male' || theme === 'male-theme') {
        window.location.href = 'male-dashboard.html';
    } else {
        window.location.href = 'female-dashboard.html';
    }
}
