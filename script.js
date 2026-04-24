// 1. ANA GİRİŞ VE ŞİFRE KONTROLÜ
function checkPassword() {
    const password = document.getElementById('password-input').value;
    const loginScreen = document.getElementById('login-screen');
    const mainContent = document.getElementById('main-content');
    const errorMessage = document.getElementById('error-message');
    const audio = document.getElementById('myAudio');

    // Ana giriş şifresi
    if (password === "1234") {
        loginScreen.style.display = "none";
        mainContent.style.display = "block";

        // Müzik çalmayı dene (Tarayıcı izni için butona basıldığı an tetikliyoruz)
        if (audio) {
            audio.play().catch(e => console.log("Müzik otomatik başlatılamadı, manuel oynatın."));
        }

        // Tüm hesaplamaları başlat
        startCalculations();
    } else {
        errorMessage.style.display = "block";
    }
}

// 2. TÜM DİNAMİK FONKSİYONLARI BAŞLATMA
function startCalculations() {
    calculatePastDays(); // Kaç gündür beraberiz
    startFutureCountdown(); // 1 Hazirana ne kadar kaldı
    loadSavedNote(); // Kayıtlı notu getir
}

// 3. GEÇMİŞ GÜN SAYACI (TANIŞMA)
function calculatePastDays() {
    // BURAYI TANIŞMA TARİHİNİZLE GÜNCELLE (Yıl, Ay-1, Gün)
    // Not: Aylar 0'dan başlar (Ocak=0, Şubat=1...)
    const startDate = new Date(2024, 0, 1); 
    const today = new Date();
    const timeDiff = today - startDate;
    const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
    
    document.getElementById('day-count').innerText = days;
}

// 4. GELECEK GERİ SAYIM (1 HAZİRAN BULUŞMA)
function startFutureCountdown() {
    // Buluşma tarihini 2026 Haziran 1 olarak ayarladık
    const targetDate = new Date("June 1, 2026 00:00:00").getTime();

    setInterval(function() {
        const now = new Date().getTime();
        const distance = targetDate - now;

        // Zaman hesaplamaları
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Ekrana yazdır
        if (distance > 0) {
            document.getElementById("timer").innerHTML = 
                days + "g " + hours + "s " + minutes + "dk " + seconds + "sn";
        } else {
            document.getElementById("timer").innerHTML = "Buluşma Günü Geldi! ❤️";
        }
    }, 1000);
}

// 5. ÖZEL KASA (2. KATMAN ŞİFRE)
function openVault() {
    const vaultPass = prompt("Özel bölme için şifreyi gir sevgilim:");
    
    // Buraya ikinci özel şifreni yazabilirsin
    if (vaultPass === "ozel54") { 
        document.getElementById('vault-content').style.display = "block";
        document.getElementById('vault-btn').style.display = "none";
    } else if (vaultPass !== null) {
        alert("Yanlış şifre! Sadece ikimiz girebiliriz.");
    }
}

// 6. NOT KAYDETME VE YÜKLEME (Local Storage)
function saveNote() {
    const noteText = document.getElementById('love-note-input').value;
    if (noteText.trim() !== "") {
        localStorage.setItem('our_special_note', noteText);
        document.getElementById('note-display').innerText = noteText;
        alert("Notun kalbime (ve tarayıcıya) kaydedildi! ❤️");
        document.getElementById('love-note-input').value = ""; // Kutuyu temizle
    } else {
        alert("Lütfen boş bir not bırakma.");
    }
}

function loadSavedNote() {
    const saved = localStorage.getItem('our_special_note');
    if (saved) {
        document.getElementById('note-display').innerText = saved;
    }
}