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
        localStorage.removeItem('mood');
        localStorage.removeItem('moodEmoji');
        localStorage.removeItem('moodDate');
        localStorage.removeItem('moodTime');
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

/*************************
 * RUH HALİ TAKİBİ
 *************************/

// Ruh hali ipuçları
const moodTips = [
    "Ruh halini takip etmek, kendini daha iyi tanımana yardımcı olur. Her gün düzenli kayıt tutmayı dene!",
    "Olumsuz duygular yaşamak normaldir. Önemli olan onları kabul edip, sağlıklı şekilde ifade etmektir.",
    "Düzenli egzersiz, ruh halini olumlu yönde etkileyen en güçlü araçlardan biridir.",
    "Yeterli uyku, duygusal dengen için kritik önem taşır. Her gece 7-8 saat uyumaya çalış.",
    "Sevdiklerinle kaliteli zaman geçirmek, mutluluk hormonlarını artırır.",
    "Meditasyon ve nefes egzersizleri, stres ve kaygıyı azaltmada çok etkilidir.",
    "Günlük tutmak, duygularını anlamlandırmana ve rahatlaman yardımcı olur.",
    "Doğada zaman geçirmek, ruh sağlığını olumlu etkiler. Günde 20 dakika yeşil alan yeterli olabilir."
];

// Ruh hali kaydet
function saveMood(mood, emoji) {
    const now = new Date();
    const dateStr = now.toLocaleDateString('tr-TR');
    const timeStr = now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    
    // Güncel ruh halini kaydet
    localStorage.setItem('mood', mood);
    localStorage.setItem('moodEmoji', emoji);
    localStorage.setItem('moodDate', dateStr);
    localStorage.setItem('moodTime', timeStr);
    
    // Geçmişe ekle
    addMoodToHistory(mood, emoji, dateStr, timeStr);
    
    // Ekranı güncelle
    updateCurrentMoodDisplay();
    displayMoodHistory();
    loadDashboardSummaries();
    
    // Görsel geri bildirim
    showMoodFeedback(mood, emoji);
}

// Not ekle
function saveMoodNote() {
    const noteText = document.getElementById('moodNote').value.trim();
    
    if (!noteText) {
        alert('Lütfen bir not yazın!');
        return;
    }
    
    const mood = localStorage.getItem('mood');
    if (!mood || mood === 'Henüz seçilmedi') {
        alert('Önce bir ruh hali seçmelisiniz!');
        return;
    }
    
    // Son kayıtlı ruh haline not ekle
    const history = getMoodHistory();
    if (history.length > 0) {
        history[0].note = noteText;
        localStorage.setItem('moodHistory', JSON.stringify(history));
    }
    
    // Not alanını temizle
    document.getElementById('moodNote').value = '';
    document.getElementById('charCount').innerText = '0/500';
    
    // Ekranı güncelle
    displayMoodHistory();
    
    alert('✅ Not başarıyla kaydedildi!');
}

// Karakter sayacı
document.addEventListener('DOMContentLoaded', () => {
    const noteArea = document.getElementById('moodNote');
    const charCount = document.getElementById('charCount');
    
    if (noteArea && charCount) {
        noteArea.addEventListener('input', () => {
            const length = noteArea.value.length;
            charCount.innerText = `${length}/500`;
        });
    }
});

// Geçmişe ruh hali ekle
function addMoodToHistory(mood, emoji, date, time) {
    let history = getMoodHistory();
    
    // Yeni kayıt
    const newEntry = {
        mood: mood,
        emoji: emoji,
        date: date,
        time: time,
        note: '',
        timestamp: new Date().getTime()
    };
    
    // Başa ekle (en yeni üstte)
    history.unshift(newEntry);
    
    // Maksimum 30 kayıt tut
    if (history.length > 30) {
        history = history.slice(0, 30);
    }
    
    localStorage.setItem('moodHistory', JSON.stringify(history));
}

// Geçmişi getir
function getMoodHistory() {
    const stored = localStorage.getItem('moodHistory');
    return stored ? JSON.parse(stored) : [];
}

// Güncel ruh halini göster
function updateCurrentMoodDisplay() {
    const mood = localStorage.getItem('mood') || 'Henüz seçilmedi';
    const emoji = localStorage.getItem('moodEmoji') || '❓';
    const date = localStorage.getItem('moodDate') || '';
    const time = localStorage.getItem('moodTime') || '';
    
    const emojiEl = document.getElementById('currentMoodEmoji');
    const textEl = document.getElementById('currentMoodText');
    const dateEl = document.getElementById('currentMoodDate');
    
    if (emojiEl) emojiEl.innerText = emoji;
    if (textEl) textEl.innerText = mood;
    if (dateEl) dateEl.innerText = date && time ? `${date} - ${time}` : '';
}

// Geçmişi göster
function displayMoodHistory() {
    const container = document.getElementById('moodHistory');
    if (!container) return;
    
    const history = getMoodHistory();
    
    if (history.length === 0) {
        container.innerHTML = '<p class="no-history">Henüz kayıt yok</p>';
        return;
    }
    
    let html = '';
    history.forEach((entry, index) => {
        html += `
            <div class="history-item">
                <div class="history-emoji">${entry.emoji}</div>
                <div class="history-info">
                    <div class="history-mood">${entry.mood}</div>
                    <div class="history-date">${entry.date} - ${entry.time}</div>
                    ${entry.note ? `<div class="history-note">"${entry.note}"</div>` : ''}
                </div>
                <button class="delete-history-btn" onclick="deleteMoodEntry(${index})">🗑️</button>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Geçmiş kaydı sil
function deleteMoodEntry(index) {
    if (!confirm('Bu kaydı silmek istediğinize emin misiniz?')) return;
    
    let history = getMoodHistory();
    history.splice(index, 1);
    localStorage.setItem('moodHistory', JSON.stringify(history));
    
    displayMoodHistory();
}

// Rastgele ipucu göster
function showRandomTip() {
    const tipEl = document.getElementById('moodTip');
    if (!tipEl) return;
    
    const randomTip = moodTips[Math.floor(Math.random() * moodTips.length)];
    tipEl.innerText = randomTip;
}

// Görsel geri bildirim
function showMoodFeedback(mood, emoji) {
    const btn = event.target.closest('.mood-btn');
    if (!btn) return;
    
    // Animasyon efekti
    btn.style.transform = 'scale(1.2)';
    setTimeout(() => {
        btn.style.transform = 'scale(1)';
    }, 200);
    
    // Bildirim göster
    const notification = document.createElement('div');
    notification.className = 'mood-notification';
    notification.innerHTML = `${emoji} Ruh halin "${mood}" olarak kaydedildi!`;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Ruh hali sayfası yüklendiğinde
document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;
    
    if (path.includes('mood.html')) {
        applySavedTheme();
        updateCurrentMoodDisplay();
        displayMoodHistory();
        showRandomTip();
    }
});

function moodReset() {
    // Günlük ruh halini sıfırla
    localStorage.removeItem('mood');
    localStorage.removeItem('moodEmoji');
    localStorage.removeItem('moodDate');
    localStorage.removeItem('moodTime');

    // Ekranı güncelle
    updateCurrentMoodDisplay();
    loadDashboardSummaries();

    // Küçük geri bildirim (isteğe bağlı)
    alert("😊 Günlük ruh hali sıfırlandı!");
}

function periodReset() {
    // Günlük regl takibini sıfırla
    localStorage.removeItem('lastPeriod');
    localStorage.removeItem('cycleLength');

    // Günlük kaydedilen semptomları sıfırla
    const today = getTodayDate();
    const symptomsData = JSON.parse(localStorage.getItem('dailySymptoms') || '{}');
    delete symptomsData[today];
    localStorage.setItem('dailySymptoms', JSON.stringify(symptomsData));
    activeSymptoms = [];

    // Ekranı güncelle
    updatePeriodDisplay();
    calculateCycleStats();
    updateSymptomsDisplay();
    loadDashboardSummaries();

    // Küçük geri bildirim (isteğe bağlı)
    alert("🌸 Günlük regl takibi sıfırlandı!");
}

/*************************
 * REGL TAKİBİ
 *************************/

// Regl tarihini kaydet
function savePeriodDate() {
    const dateInput = document.getElementById('periodDate');
    const selectedDate = dateInput.value;
    
    if (!selectedDate) {
        alert('⚠️ Lütfen bir tarih seçin!');
        return;
    }
    
    // Gelecek tarih kontrolü
    const selected = new Date(selectedDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selected > today) {
        alert('⚠️ Gelecek bir tarih seçemezsiniz!');
        return;
    }
    
    // Tarihi kaydet
    localStorage.setItem('lastPeriod', selectedDate);
    
    // Ekranı güncelle
    updatePeriodDisplay();
    calculateCycleStats();
    
    alert('✅ Regl tarihi başarıyla kaydedildi!');
}

// Döngü uzunluğunu kaydet
function saveCycleLength() {
    const input = document.getElementById('cycleLengthInput');
    let length = parseInt(input.value);
    
    if (isNaN(length) || length < 21 || length > 35) {
        alert('⚠️ Lütfen 21-35 arasında bir değer girin!');
        return;
    }
    
    localStorage.setItem('cycleLength', length);
    updatePeriodDisplay();
    calculateCycleStats();
    
    alert('✅ Döngü uzunluğu kaydedildi!');
}

// Hızlı döngü uzunluğu ayarla
function setQuickCycleLength(days) {
    localStorage.setItem('cycleLength', days);
    document.getElementById('cycleLengthInput').value = days;
    updatePeriodDisplay();
    calculateCycleStats();
}

// Döngü bilgilerini güncelle
function updatePeriodDisplay() {
    const lastPeriod = localStorage.getItem('lastPeriod');
    const cycleLength = parseInt(localStorage.getItem('cycleLength') || 28);
    
    const periodInfo = document.getElementById('periodInfo');
    const cycleDay = document.getElementById('cycleDay');
    const cycleLengthDisplay = document.getElementById('cycleLength');
    
    if (!lastPeriod) {
        if (periodInfo) {
            periodInfo.innerHTML = '<p class="info-text">Henüz kayıt yok</p>';
        }
        if (cycleDay) {
            cycleDay.innerText = '';
        }
        return;
    }
    
    const lastDate = new Date(lastPeriod);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Geçen gün sayısı
    const daysPassed = Math.floor((today - lastDate) / (1000 * 60 * 60 * 24));
    const currentCycleDay = (daysPassed % cycleLength) + 1;
    
    // Döngü fazını belirle
    let phase = '';
    let phaseEmoji = '';
    let phaseColor = '';
    
    if (currentCycleDay >= 1 && currentCycleDay <= 5) {
        phase = 'Menstrüasyon';
        phaseEmoji = '🩸';
        phaseColor = '#ff6b9d';
    } else if (currentCycleDay >= 6 && currentCycleDay <= 13) {
        phase = 'Foliküler Faz';
        phaseEmoji = '🌱';
        phaseColor = '#4ecdc4';
    } else if (currentCycleDay >= 14 && currentCycleDay <= 16) {
        phase = 'Ovulasyon';
        phaseEmoji = '🌟';
        phaseColor = '#ffe66d';
    } else {
        phase = 'Luteal Faz';
        phaseEmoji = '🌙';
        phaseColor = '#a8dadc';
    }
    
    // Bilgileri güncelle
    if (periodInfo) {
        periodInfo.innerHTML = `
            <div class="current-phase" style="color: ${phaseColor}">
                <span class="phase-emoji" style="font-size: 3rem">${phaseEmoji}</span>
                <p class="phase-name" style="font-size: 1.2rem; font-weight: bold; margin: 10px 0">${phase}</p>
                <p class="phase-day">Döngü günü: ${currentCycleDay}</p>
            </div>
        `;
    }
    
    if (cycleDay) {
        cycleDay.innerHTML = `<strong>${currentCycleDay}</strong> / ${cycleLength}`;
    }
    
    if (cycleLengthDisplay) {
        cycleLengthDisplay.innerText = `${cycleLength} gün`;
    }
}

// İstatistikleri hesapla
function calculateCycleStats() {
    const lastPeriod = localStorage.getItem('lastPeriod');
    const cycleLength = parseInt(localStorage.getItem('cycleLength') || 28);
    
    const lastPeriodDateEl = document.getElementById('lastPeriodDate');
    const nextPeriodDateEl = document.getElementById('nextPeriodDate');
    const daysUntilEl = document.getElementById('daysUntilPeriod');
    
    if (!lastPeriod) {
        if (lastPeriodDateEl) lastPeriodDateEl.innerText = '-';
        if (nextPeriodDateEl) nextPeriodDateEl.innerText = '-';
        if (daysUntilEl) daysUntilEl.innerText = '-';
        return;
    }
    
    const lastDate = new Date(lastPeriod);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Son regl tarihi
    if (lastPeriodDateEl) {
        lastPeriodDateEl.innerText = lastDate.toLocaleDateString('tr-TR', {
            day: 'numeric',
            month: 'long'
        });
    }
    
    // Sonraki regl tarihi
    const nextDate = new Date(lastDate);
    nextDate.setDate(nextDate.getDate() + cycleLength);
    
    if (nextPeriodDateEl) {
        nextPeriodDateEl.innerText = nextDate.toLocaleDateString('tr-TR', {
            day: 'numeric',
            month: 'long'
        });
    }
    
    // Kalan gün
    const daysUntil = Math.ceil((nextDate - today) / (1000 * 60 * 60 * 24));
    
    if (daysUntilEl) {
        if (daysUntil < 0) {
            daysUntilEl.innerHTML = '<span style="color: #ff6b9d">Geçmiş</span>';
        } else if (daysUntil === 0) {
            daysUntilEl.innerHTML = '<span style="color: #ff6b9d">Bugün</span>';
        } else if (daysUntil <= 3) {
            daysUntilEl.innerHTML = `<span style="color: #ffa500">${daysUntil} gün</span>`;
        } else {
            daysUntilEl.innerText = `${daysUntil} gün`;
        }
    }
}

// Semptom kaydı
let activeSymptoms = [];

function toggleSymptom(symptom, emoji) {
    const btn = event.target.closest('.symptom-btn');
    
    const index = activeSymptoms.findIndex(s => s.name === symptom);
    
    if (index > -1) {
        // Semptom zaten seçili, kaldır
        activeSymptoms.splice(index, 1);
        btn.classList.remove('active');
    } else {
        // Yeni semptom ekle
        activeSymptoms.push({ name: symptom, emoji: emoji });
        btn.classList.add('active');
    }
    
    updateSymptomsDisplay();
    saveSymptomsToStorage();
}

function updateSymptomsDisplay() {
    const symptomsListEl = document.getElementById('symptomsList');
    
    if (!symptomsListEl) return;
    
    if (activeSymptoms.length === 0) {
        symptomsListEl.innerText = 'Yok';
        return;
    }
    
    const symptomText = activeSymptoms
        .map(s => `${s.emoji} ${s.name}`)
        .join(', ');
    
    symptomsListEl.innerText = symptomText;
}

function saveSymptomsToStorage() {
    const today = getTodayDate();
    const symptomsData = JSON.parse(localStorage.getItem('dailySymptoms') || '{}');
    
    if (activeSymptoms.length > 0) {
        symptomsData[today] = activeSymptoms;
    } else {
        delete symptomsData[today];
    }
    
    localStorage.setItem('dailySymptoms', JSON.stringify(symptomsData));
}

function loadTodaySymptoms() {
    const today = getTodayDate();
    const symptomsData = JSON.parse(localStorage.getItem('dailySymptoms') || '{}');
    
    activeSymptoms = symptomsData[today] || [];
    
    // Seçili semptomları görsel olarak işaretle
    const buttons = document.querySelectorAll('.symptom-btn');
    buttons.forEach(btn => {
        const symptomName = btn.textContent.trim();
        const isActive = activeSymptoms.some(s => s.name === symptomName);
        
        if (isActive) {
            btn.classList.add('active');
        }
    });
    
    updateSymptomsDisplay();
}

// Bugünün tarihini al (YYYY-MM-DD formatında)
function getTodayDate() {
    return new Date().toISOString().split('T')[0];
}

// Döngü uzunluğunu yükle
function loadCycleLength() {
    const cycleLength = localStorage.getItem('cycleLength') || 28;
    const input = document.getElementById('cycleLengthInput');
    if (input) {
        input.value = cycleLength;
    }
}

// Bugünün tarihini input'a varsayılan olarak ayarla
function setTodayAsDefault() {
    const dateInput = document.getElementById('periodDate');
    if (dateInput && !localStorage.getItem('lastPeriod')) {
        dateInput.value = getTodayDate();
    } else if (dateInput && localStorage.getItem('lastPeriod')) {
        dateInput.value = localStorage.getItem('lastPeriod');
    }
}

// Regl sayfası yüklendiğinde
document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;
    
    if (path.includes('period.html')) {
        applySavedTheme();
        loadCycleLength();
        setTodayAsDefault();
        updatePeriodDisplay();
        calculateCycleStats();
        loadTodaySymptoms();
        
        // Döngü ilerlemesini her saniye güncelle
        setInterval(() => {
            updatePeriodDisplay();
        }, 60000); // Her dakika
    }
});
function resetDay() {
    const confirmReset = confirm("Bugünkü tüm veriler silinecek. Emin misin?");
    
    if (confirmReset) {
        localStorage.removeItem("water");
        localStorage.removeItem("steps");
        localStorage.removeItem("mood");
        localStorage.removeItem("period");

        alert("Gün başarıyla sıfırlandı 🌸");
        location.reload();
    }
}
