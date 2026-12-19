// ================== PENGATURAN (ubah di sini) ==================
const NAMA = "Sayang";   // ganti dengan nama pacar kamu
const JUMLAH_BALON = 5;
const PESAN =
  "Terima kasih sudah hadir di hidupku. Semoga semua doa dan harapanmu " +
  "tahun ini terkabul. Aku sayang kamu! ❤️";
// ================================================================

const $ = (id) => document.getElementById(id);
const warnaBalon = ["#ff5c8a", "#ffb703", "#4cc9f0", "#8ac926", "#b388ff", "#ff8fab"];

/* ---------- Pindah tahap ---------- */
function goTo(id) {
  document.querySelectorAll(".stage").forEach((s) => s.classList.remove("active"));
  $(id).classList.add("active");
}

/* ---------- Tahap 1: Balon ---------- */
let sisa = JUMLAH_BALON;
$("left").textContent = sisa;

function buatBalon() {
  const area = $("balloon-area");
  for (let i = 0; i < JUMLAH_BALON; i++) {
    const b = document.createElement("div");
    b.className = "balloon";
    b.style.background = warnaBalon[i % warnaBalon.length];
    b.style.left = 5 + Math.random() * 78 + "%";
    b.style.top = 5 + Math.random() * 65 + "%";
    b.style.animationDelay = Math.random() * 2 + "s";
    b.addEventListener("click", (e) => pecahkan(b, e));
    area.appendChild(b);
  }
}

function pecahkan(balon, e) {
  balon.classList.add("pop");
  burst(e.clientX, e.clientY, 25);
  setTimeout(() => balon.remove(), 250);
  sisa--;
  $("left").textContent = sisa;
  if (sisa === 0) setTimeout(mulaiUcapan, 600);
}

/* ---------- Tahap 2: Ucapan + Foto ---------- */
function mulaiUcapan() {
  goTo("stage2");
  // hujan confetti
  for (let i = 0; i < 6; i++) {
    setTimeout(() => burst(Math.random() * innerWidth, innerHeight * 0.3, 60), i * 250);
  }
  ketik($("greeting"), `Selamat Ulang Tahun, ${NAMA}! 🎂`, 70, () => {
    $("photo").classList.add("show");           // foto muncul
    setTimeout(() => {
      $("message").textContent = PESAN;
      $("message").classList.add("show");
    }, 1800);
    setTimeout(() => $("toVideo").classList.remove("hidden"), 3200);
  });
}

function ketik(el, teks, kecepatan, selesai) {
  let i = 0;
  const timer = setInterval(() => {
    el.textContent += teks[i++];
    if (i >= teks.length) {
      clearInterval(timer);
      selesai && selesai();
    }
  }, kecepatan);
}

$("toVideo").addEventListener("click", () => goTo("stage3"));

/* ---------- Tahap 3: Video ---------- */
const video = $("video");
const playBtn = $("playBtn");

playBtn.addEventListener("click", () => {
  video.play();
  video.controls = true;
  playBtn.classList.add("gone");
});
video.addEventListener("pause", () => {
  if (video.ended) playBtn.classList.remove("gone");
});
video.addEventListener("ended", () => {
  playBtn.classList.remove("gone");
  burst(innerWidth / 2, innerHeight / 3, 120);
});

/* ---------- Confetti ---------- */
const canvas = $("confetti");
const ctx = canvas.getContext("2d");
let partikel = [];

function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
}
resize();
addEventListener("resize", resize);

function burst(x, y, jumlah) {
  for (let i = 0; i < jumlah; i++) {
    partikel.push({
      x, y,
      vx: (Math.random() - 0.5) * 12,
      vy: Math.random() * -10 - 2,
      size: Math.random() * 7 + 4,
      warna: warnaBalon[Math.floor(Math.random() * warnaBalon.length)],
      rot: Math.random() * 360,
      life: 120 + Math.random() * 60,
    });
  }
}

function animasi() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  partikel = partikel.filter((p) => p.life > 0);
  partikel.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.25;   // gravitasi
    p.rot += 6;
    p.life--;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rot * Math.PI) / 180);
    ctx.globalAlpha = Math.min(1, p.life / 40);
    ctx.fillStyle = p.warna;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    ctx.restore();
  });
  requestAnimationFrame(animasi);
}

buatBalon();
animasi();