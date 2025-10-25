// === CẬP NHẬT THÔNG TIN ===
const CORRECT_DATE = "27-10-2005";  // ← Ngày sinh thật (DD-MM-YYYY)
const NY_NAME = "Ngọc Linh yêu dấu của anh ";           // ← Tên yêu
// =========================

// Cập nhật tên NY
document.getElementById('name').textContent = NY_NAME + "...";
document.getElementById('name2').textContent = NY_NAME + "...";

// === CHUYỂN TRANG ===
const pages = ['page1', 'page2', 'page3', 'page4'];
function nextPage(id) {
  pages.forEach(p => document.getElementById(p).classList.remove('active'));
  document.getElementById(id).classList.add('active');
  
  if (id !== 'page1') {
    createHearts();
    if (id === 'page2') playMusic();
    if (id === 'page4') {
      loadPhotoGrid();
      setTimeout(confettiBlast, 500);
    }
  }
}

// === BÀN PHÍM SỐ – NHẬP DD-MM-YYYY (DUY NHẤT) ===
const input = document.getElementById('birthday');
let current = '';

// Bấm số
document.querySelectorAll('.key[data-num]').forEach(key => {
  key.addEventListener('click', () => {
    const num = key.getAttribute('data-num');
    if (current.replace(/-/g, '').length < 8) {
      current += num;
      formatInput();
    }
  });
});

// Xóa
document.querySelector('.key.clear').addEventListener('click', () => {
  current = '';
  input.value = '';
});

// Enter
document.querySelector('.key.enter').addEventListener('click', () => {
  if (input.value === CORRECT_DATE) {
    nextPage('page2');
  } else {
    alert("Sai ngày rồi, thử lại đi nào! [Smiling Face with Heart-Eyes]");
    current = '';
    input.value = '';
  }
});

// Định dạng DD-MM-YYYY
function formatInput() {
  let clean = current.replace(/-/g, '');
  if (clean.length > 2) clean = clean.slice(0, 2) + '-' + clean.slice(2);
  if (clean.length > 5) clean = clean.slice(0, 5) + '-' + clean.slice(5, 9);
  input.value = clean;
  current = clean.replace(/-/g, '');
}

// === NHẠC NỀN ===
function playMusic() {
  const music = document.getElementById('bgMusic');
  music.play().catch(() => {
    // Nếu bị chặn → yêu cầu người dùng bấm 1 lần
    document.body.addEventListener('click', () => music.play(), { once: true });
  });
}

// === TRÁI TIM BAY ===
function createHearts() {
  setInterval(() => {
    const h = document.createElement('div');
    h.className = 'heart';
    // h.innerHTML = '[Red Heart]';
    h.style.left = Math.random() * 100 + 'vw';
    h.style.bottom = '-50px';
    h.style.animationDuration = (Math.random() * 3 + 3) + 's';
    h.style.fontSize = (Math.random() * 1 + 1.5) + 'rem';
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 6000);
  }, 350);
}

// === PHÁO HOA ===
function confettiBlast() {
  const duration = 3 * 1000;
  const end = Date.now() + duration;
  (function frame() {
    confetti({ particleCount: 7, angle: 60, spread: 55, origin: { x: 0 } });
    confetti({ particleCount: 7, angle: 120, spread: 55, origin: { x: 1 } });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}

// === TRANG 4: ẢNH DI CHUYỂN TỪ TRÁI SANG PHẢI ===
const photoUrls = Array.from({ length: 15 }, (_, i) => `photo${i + 1}.jpg`);

function loadPhotoGrid() {
  const grid = document.getElementById('photoGrid');
  grid.innerHTML = ''; // Xóa cũ

  photoUrls.forEach((src, i) => {
    const img = document.createElement('img');
    img.src = src;
    img.className = 'photo-item';

    // Vị trí dọc ngẫu nhiên
    const top = Math.random() * 70 + 15;
    img.style.top = top + '%';

    // Delay để ảnh xuất hiện liên tục
    const delay = (i * 0.8) % 5;
    img.style.setProperty('--delay', delay.toFixed(2));

    img.onerror = () => img.src = `https://via.placeholder.com/120x160?text=Photo+${i + 1}`;
    grid.appendChild(img);
  });
}