// --- FIREBASE BAĞLANTISI ---
const firebaseConfig = {
    apiKey: "AIzaSyCWj7xOdsNRcNZv6VcQ8DrdDWFi4yT3qvo",
    authDomain: "bizimhikayemiz-1b140.firebaseapp.com",
    databaseURL: "https://bizimhikayemiz-1b140-default-rtdb.europe-west1.firebasedatabase.app/",
    projectId: "bizimhikayemiz-1b140",
    storageBucket: "bizimhikayemiz-1b140.firebasestorage.app",
    messagingSenderId: "448854502452",
    appId: "1:448854502452:web:97499e1f9ff58d689dee61"
};

// Firebase Başlat
firebase.initializeApp(firebaseConfig);
const database = firebase.database();

// Giriş Kontrolü
function checkPassword() {
    const pass = document.getElementById('password-input').value;
    if (pass === "1234") {
        document.getElementById('login-screen').style.display = "none";
        document.getElementById('main-content').style.display = "block";
        startApp();
    } else {
        document.getElementById('error-message').style.display = "block";
    }
}

// Uygulamayı Başlat
function startApp() {
    calculateDays();
    startCountdown();
    createHearts();
    // Mesajları Firebase'den dinle
    loadMessages('chat', 'chat-box');
    loadMessages('vault', 'vault-chat-box');
}

// Mesaj Gönderme
function postMessage(type) {
    const textId = type === 'chat' ? 'chat-text' : 'vault-text';
    const text = document.getElementById(textId).value;

    if (text.trim() !== "") {
        database.ref('messages/' + type).push({
            text: text,
            date: new Date().toLocaleString(),
            timestamp: Date.now()
        });
        document.getElementById(textId).value = "";
    }
}

// Mesajları Yükle (Anlık)
function loadMessages(type, boxId) {
    database.ref('messages/' + type).orderByChild('timestamp').on('child_added', (snap) => {
        const data = snap.val();
        const box = document.getElementById(boxId);
        const div = document.createElement('div');
        div.className = 'message';
        div.innerHTML = `<small style="font-size:10px; opacity:0.6;">${data.date}</small><p style="margin:5px 0;">${data.text}</p>`;
        box.appendChild(div);
        box.scrollTop = box.scrollHeight;
    });
}

// Gün Sayacı (1 Ocak 2024 tanışma varsayıldı)
function calculateDays() {
    const start = new Date(2024, 0, 1);
    const now = new Date();
    const diff = Math.floor((now - start) / (1000 * 60 * 60 * 24));
    document.getElementById('day-count').innerText = diff;
}

// Geri Sayım (1 Haziran 2026)
function startCountdown() {
    const target = new Date("June 1, 2026 00:00:00").getTime();
    setInterval(() => {
        const now = new Date().getTime();
        const d = target - now;
        if (d > 0) {
            const days = Math.floor(d / (1000 * 60 * 60 * 24));
            const hrs = Math.floor((d % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const mins = Math.floor((d % (1000 * 60 * 60)) / (1000 * 60));
            const secs = Math.floor((d % (1000 * 60)) / 1000);
            document.getElementById("timer").innerHTML = `${days}g ${hrs}s ${mins}dk ${secs}sn`;
        } else {
            document.getElementById("timer").innerHTML = "Buluşma Vakti! ❤️";
        }
    }, 1000);
}

// Kalp Efekti
function createHearts() {
    const container = document.getElementById('heart-container');
    setInterval(() => {
        const h = document.createElement('div');
        h.className = 'floating-heart';
        h.innerHTML = '❤️';
        h.style.left = Math.random() * 100 + 'vw';
        h.style.animationDuration = (Math.random() * 3 + 2) + 's';
        container.appendChild(h);
        setTimeout(() => h.remove(), 5000);
    }, 600);
}

// Kategori Değiştirme
function showSection(id) {
    document.querySelectorAll('.page-section').forEach(s => s.style.display = 'none');
    document.getElementById(id).style.display = 'block';
}

// Özel Kasa Açma
function openVault() {
    if (prompt("Gizli şifremizi gir:") === "ozel54") {
        document.getElementById('vault-locked').style.display = "none";
        document.getElementById('vault-unlocked').style.display = "block";
    }
}