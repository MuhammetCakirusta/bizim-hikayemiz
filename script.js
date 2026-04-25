// --- SENİN FIREBASE BİLGİLERİN ---
const firebaseConfig = {
    apiKey: "AIzaSyCWj7xOdsNRcNZv6VcQ8DrdDWFi4yT3qvo",
    authDomain: "bizimhikayemiz-1b140.firebaseapp.com",
    databaseURL: "https://bizimhikayemiz-1b140-default-rtdb.firebaseio.com", // Bunu Realtime Database sayfasından kontrol et
    projectId: "bizimhikayemiz-1b140",
    storageBucket: "bizimhikayemiz-1b140.firebasestorage.app",
    messagingSenderId: "448854502452",
    appId: "1:448854502452:web:97499e1f9ff58d689dee61"
};

// Firebase'i Başlat
firebase.initializeApp(firebaseConfig);
const database = firebase.database();
const storage = firebase.storage();

// --- SES KAYDI DEĞİŞKENLERİ ---
let mediaRecorder;
let audioChunks = [];

// --- GİRİŞ KONTROLÜ ---
function checkPassword() {
    const pass = document.getElementById('password-input').value;
    if (pass === "1234") {
        document.getElementById('login-screen').style.display = "none";
        document.getElementById('main-content').style.display = "block";
        document.getElementById('myAudio').play().catch(() => {});
        startAll();
    } else {
        document.getElementById('error-message').style.display = "block";
    }
}

function startAll() {
    createHearts();
    calculatePastDays();
    startCountdown();
    loadFirebaseMessages('chat', 'chat-box');
    loadFirebaseMessages('vault', 'vault-chat-box');
}

// --- MESAJ GÖNDERME (FOTO + YAZI) ---
async function postMessage(type) {
    const textId = type === 'chat' ? 'chat-text' : 'vault-text';
    const fileId = type === 'chat' ? 'chat-photo' : 'vault-photo';
    
    const text = document.getElementById(textId).value;
    const fileInput = document.getElementById(fileId);
    let fileUrl = null;

    if (fileInput.files[0]) {
        const file = fileInput.files[0];
        const storageRef = storage.ref(`${type}_photos/${Date.now()}_${file.name}`);
        await storageRef.put(file);
        fileUrl = await storageRef.getDownloadURL();
    }

    if (text || fileUrl) {
        database.ref('messages/' + type).push({
            text: text,
            photo: fileUrl,
            timestamp: Date.now(),
            date: new Date().toLocaleString()
        });
        document.getElementById(textId).value = "";
        fileInput.value = "";
    }
}

// --- SES KAYDI (BAS KONUŞ) ---
async function startRecording() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaRecorder = new MediaRecorder(stream);
        audioChunks = [];
        mediaRecorder.ondataavailable = e => audioChunks.push(e.data);
        mediaRecorder.onstop = async () => {
            const audioBlob = new Blob(audioChunks, { type: 'audio/mpeg' });
            const storageRef = storage.ref(`voice/${Date.now()}.mp3`);
            await storageRef.put(audioBlob);
            const url = await storageRef.getDownloadURL();
            database.ref('messages/chat').push({ 
                audio: url, 
                date: new Date().toLocaleString(), 
                timestamp: Date.now() 
            });
        };
        mediaRecorder.start();
        document.getElementById('record-btn').innerText = "🔴 Kaydediyor...";
    } catch (err) {
        alert("Mikrofon izni verilmedi!");
    }
}

function stopRecording() {
    if(mediaRecorder && mediaRecorder.state !== "inactive") {
        mediaRecorder.stop();
        document.getElementById('record-btn').innerText = "🎤 Ses Kaydet";
    }
}

// --- VERİLERİ DİNLEME ---
function loadFirebaseMessages(type, boxId) {
    database.ref('messages/' + type).orderByChild('timestamp').on('child_added', (snapshot) => {
        renderMessage(boxId, snapshot.val());
    });
}

function renderMessage(boxId, data) {
    const box = document.getElementById(boxId);
    const msgDiv = document.createElement('div');
    msgDiv.className = 'message';
    msgDiv.innerHTML = `<small style="font-size:10px; opacity:0.7;">${data.date}</small>`;
    if (data.text) msgDiv.innerHTML += `<p style="margin:5px 0;">${data.text}</p>`;
    if (data.photo) msgDiv.innerHTML += `<img src="${data.photo}" style="width:100%; border-radius:10px; margin-top:5px;">`;
    if (data.audio) msgDiv.innerHTML += `<audio controls src="${data.audio}" style="width:100%; margin-top:5px;"></audio>`;
    box.appendChild(msgDiv);
    box.scrollTop = box.scrollHeight;
}

// --- YARDIMCI FONKSİYONLAR ---
function createHearts() {
    const container = document.getElementById('heart-container');
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
        container.appendChild(heart);
        setTimeout(() => heart.remove(), 5000);
    }, 600);
}

function calculatePastDays() {
    const start = new Date(2024, 0, 1); // TANIŞMA TARİHİNİ BURADAN DÜZELT
    const days = Math.floor((new Date() - start) / (1000 * 60 * 60 * 24));
    document.getElementById('day-count').innerText = days;
}

function startCountdown() {
    const target = new Date("June 1, 2026 00:00:00").getTime();
    setInterval(() => {
        const now = new Date().getTime();
        const d = target - now;
        const days = Math.floor(d / (1000 * 60 * 60 * 24));
        const hours = Math.floor((d % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const mins = Math.floor((d % (1000 * 60 * 60)) / (1000 * 60));
        const secs = Math.floor((d % (1000 * 60)) / 1000);
        document.getElementById("timer").innerHTML = days + "g " + hours + "s " + mins + "dk " + secs + "sn";
    }, 1000);
}

function showSection(id) {
    document.querySelectorAll('.page-section').forEach(s => s.style.display = 'none');
    document.getElementById(id).style.display = 'block';
}

function openVault() {
    if (prompt("Özel şifre:") === "ozel54") {
        document.getElementById('vault-locked').style.display = "none";
        document.getElementById('vault-unlocked').style.display = "block";
    }
}