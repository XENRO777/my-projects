// ===== DATA =====
const mahallalar = [
  {
    id: 1, rank: 1, name: "Bog'ishamol MFY", sektor: "1-sektor",
    rais: "Akmal Karimov", raisInitials: "AK",
    aholi: 4820, hal: 142, kutilmoqda: 8, score: 87,
    color: "green", icon: "🌿",
    news: [
      { title: "Mahallada yangi o'yin maydoni ochildi", tag: "Infratuzilma", body: "Bolalar uchun zamonaviy o'yin maydoni barpo etildi. Mahalla aholisi bu yangiliknidan mamnun.", emoji: "🎡", likes: 45, comments: 12, date: "2 soat oldin" },
      { title: "Subbotnik o'tkazildi", tag: "Ekologiya", body: "Mahalla saflari tozalash ishlarini muvaffaqiyatli yakunladi. 120 nafar faol ishtirok etdi.", emoji: "🧹", likes: 38, comments: 7, date: "1 kun oldin" },
      { title: "Pensionerlar uchun tadbir", tag: "Ijtimoiy", body: "Mahalla pensionerlari bilan uchrashув o'tkazildi, ularga davlat yordamlari haqida ma'lumot berildi.", emoji: "👴", likes: 29, comments: 5, date: "3 kun oldin" }
    ],
    savdogarlar: [
      { name: "Bog'ishamol Bozori", category: "Oziq-ovqat bozori", icon: "🛒", phone: "+998 91 234-56-78", hours: "08:00 - 20:00", rating: 4.7, available: true },
      { name: "Dorixona №12", category: "Dorixona", icon: "💊", phone: "+998 90 123-45-67", hours: "09:00 - 22:00", rating: 4.5, available: true },
      { name: "Osh oshxonasi", category: "Restoran", icon: "🍽️", phone: "+998 93 345-67-89", hours: "10:00 - 23:00", rating: 4.8, available: true },
      { name: "Yangi kiyimlar", category: "Kiyim-kechak", icon: "👔", phone: "+998 94 456-78-90", hours: "09:00 - 19:00", rating: 4.3, available: false },
      { name: "Mebel do'koni", category: "Mebel", icon: "🛋️", phone: "+998 91 567-89-01", hours: "10:00 - 18:00", rating: 4.1, available: true },
      { name: "Sartarosh", category: "Go'zallik", icon: "✂️", phone: "+998 90 678-90-12", hours: "09:00 - 20:00", rating: 4.6, available: true }
    ],
    ustalar: [
      { name: "Jahongir Toshmatov", specialty: "Santexnik", icon: "🔧", phone: "+998 91 111-22-33", rating: 4.8, available: true },
      { name: "Bobur Yusupov", specialty: "Elektrik", icon: "⚡", phone: "+998 90 222-33-44", rating: 4.6, available: false },
      { name: "Sardor Raximov", specialty: "Duradgor", icon: "🪚", phone: "+998 93 333-44-55", rating: 4.9, available: true },
      { name: "Aziz Kamolov", specialty: "Bo'yoqchi", icon: "🎨", phone: "+998 94 444-55-66", rating: 4.4, available: true }
    ],
    residents: [
      { name: "Karimov Akmal Sobirovich", xonadon: "X-001", phone: "+998 91 234-56-78", status: "Faol" },
      { name: "Yusupova Dilnoza Akramovna", xonadon: "X-002", phone: "+998 90 123-45-67", status: "Faol" },
      { name: "Toshmatov Sardor", xonadon: "X-003", phone: "+998 93 345-67-89", status: "Faol" },
      { name: "Rahimova Zulfiya Karimovna", xonadon: "X-004", phone: "+998 94 456-78-90", status: "Pensioner" }
    ],
    murojaatlar: [
      { id: "M-2401", mavzu: "Ko'cha yoritgichlari ishlamayapti", holat: "Yangi", muhimlik: "Yuqori" },
      { id: "M-2402", mavzu: "Suv bosimi past", holat: "Jarayonda", muhimlik: "O'rta" }
    ],
    pins: [
      { x: 35, y: 40, type: "shop", label: "Bozor" },
      { x: 55, y: 30, type: "master", label: "Santexnik" },
      { x: 70, y: 55, type: "shop", label: "Dorixona" },
      { x: 25, y: 65, type: "admin", label: "MFY Binosi" },
      { x: 60, y: 70, type: "master", label: "Elektrik" }
    ]
  },
  {
    id: 2, rank: 2, name: "Chinobod MFY", sektor: "2-sektor",
    rais: "Dilshod Yusupov", raisInitials: "DY",
    aholi: 3210, hal: 98, kutilmoqda: 14, score: 72,
    color: "amber", icon: "🏙️",
    news: [
      { title: "Yangi yo'l ta'mirlandi", tag: "Infratuzilma", body: "Asosiy ko'cha qoplamasi yangilandi, avtomobil yo'llari ta'mirlandi.", emoji: "🛣️", likes: 31, comments: 8, date: "1 soat oldin" },
      { title: "Bog'cha ta'mirlash ishlari", tag: "Ta'lim", body: "Mahalla bog'chasi ta'mirlash ishlari boshlandi. Ota-onalar xursand.", emoji: "🏫", likes: 52, comments: 15, date: "2 kun oldin" }
    ],
    savdogarlar: [
      { name: "Chinobod Supermarket", category: "Supermarket", icon: "🏪", phone: "+998 90 111-22-33", hours: "08:00 - 22:00", rating: 4.5, available: true },
      { name: "Non do'koni", category: "Non mahsulotlari", icon: "🍞", phone: "+998 91 222-33-44", hours: "07:00 - 19:00", rating: 4.7, available: true },
      { name: "Avto ta'mir", category: "Avtomobil ta'miri", icon: "🚗", phone: "+998 93 333-44-55", hours: "09:00 - 18:00", rating: 4.3, available: false }
    ],
    ustalar: [
      { name: "Nodir Hasanov", specialty: "Santexnik", icon: "🔧", phone: "+998 90 444-55-66", rating: 4.5, available: true },
      { name: "Kamol Mirzayev", specialty: "Elektrik", icon: "⚡", phone: "+998 91 555-66-77", rating: 4.7, available: true }
    ],
    residents: [
      { name: "Tursunov Jamshid Olimovich", xonadon: "X-003", phone: "+998 93 345-67-89", status: "Talaba" },
      { name: "Ahmedova Malika", xonadon: "X-005", phone: "+998 94 567-89-01", status: "Faol" }
    ],
    murojaatlar: [
      { id: "M-2403", mavzu: "Yo'lda chuqur paydo bo'lgan", holat: "Hal qilindi", muhimlik: "Yuqori" }
    ],
    pins: [
      { x: 40, y: 35, type: "shop", label: "Supermarket" },
      { x: 65, y: 50, type: "master", label: "Santexnik" },
      { x: 30, y: 60, type: "admin", label: "MFY Binosi" }
    ]
  },
  {
    id: 3, rank: 3, name: "Yangi Hayot MFY", sektor: "3-sektor",
    rais: "Nodira Tursunova", raisInitials: "NT",
    aholi: 5640, hal: 187, kutilmoqda: 5, score: 91,
    color: "green", icon: "🌱",
    news: [
      { title: "Ko'kalamzorlashtirish dasturi", tag: "Ekologiya", body: "Bu hafta 500 ta daraxt ko'chati ekildi. Mahalla yanada yashil bo'lmoqda.", emoji: "🌳", likes: 87, comments: 23, date: "30 daqiqa oldin" },
      { title: "Iste'dodli yoshlar tanlovi", tag: "Yoshlar", body: "Mahalla yoshlari orasida san'at tanlovi o'tkazildi. 45 ta yoshlar qatnashdi.", emoji: "🎭", likes: 63, comments: 18, date: "1 kun oldin" },
      { title: "Sport musobaqasi", tag: "Sport", body: "Mahallalar arasi futbol musobaqasida Yangi Hayot MFY g'olib chiqdi!", emoji: "⚽", likes: 124, comments: 34, date: "3 kun oldin" }
    ],
    savdogarlar: [
      { name: "Hayot Rastani", category: "Oziq-ovqat", icon: "🥬", phone: "+998 91 777-88-99", hours: "07:00 - 21:00", rating: 4.9, available: true },
      { name: "IT aksessuarlar", category: "Texnologiya", icon: "💻", phone: "+998 90 888-99-00", hours: "10:00 - 20:00", rating: 4.6, available: true },
      { name: "Parfyumeriya", category: "Go'zallik", icon: "🌸", phone: "+998 93 999-00-11", hours: "09:00 - 21:00", rating: 4.7, available: true },
      { name: "Kitob do'koni", category: "Ta'lim", icon: "📚", phone: "+998 94 000-11-22", hours: "09:00 - 18:00", rating: 4.8, available: true }
    ],
    ustalar: [
      { name: "Zafar Umarov", specialty: "Santexnik", icon: "🔧", phone: "+998 91 123-11-22", rating: 4.9, available: true },
      { name: "Rustam Nazarov", specialty: "Konditsioner", icon: "❄️", phone: "+998 90 234-22-33", rating: 4.7, available: true },
      { name: "Shokir Holiqov", specialty: "Duradgor", icon: "🪚", phone: "+998 93 345-33-44", rating: 4.8, available: false }
    ],
    residents: [
      { name: "Rahimova Zulfiya Karimovna", xonadon: "X-004", phone: "+998 94 456-78-90", status: "Pensioner" },
      { name: "Nazarova Madina Sobirovna", xonadon: "X-006", phone: "+998 91 678-90-12", status: "Faol" },
      { name: "Hamidov Jasur", xonadon: "X-007", phone: "+998 90 789-01-23", status: "Faol" }
    ],
    murojaatlar: [
      { id: "M-2404", mavzu: "Pensiya hujjatlari", holat: "Jarayonda", muhimlik: "Past" },
      { id: "M-2405", mavzu: "Ish o'rni so'rovi", holat: "Yangi", muhimlik: "O'rta" }
    ],
    pins: [
      { x: 45, y: 30, type: "shop", label: "Rastani" },
      { x: 25, y: 45, type: "master", label: "Santexnik" },
      { x: 65, y: 45, type: "shop", label: "Kitob" },
      { x: 50, y: 65, type: "admin", label: "MFY Binosi" },
      { x: 75, y: 35, type: "master", label: "Konditsioner" }
    ]
  },
  {
    id: 4, rank: 4, name: "Olmazor MFY", sektor: "4-sektor",
    rais: "Sherzod Rahimov", raisInitials: "SR",
    aholi: 4120, hal: 76, kutilmoqda: 22, score: 64,
    color: "red", icon: "🌺",
    news: [
      { title: "Kommunal muammolar hal etilmoqda", tag: "Kommunal", body: "Suv ta'minoti va gaz masalalari bo'yicha tegishli organlar bilan bog'lanildi.", emoji: "🔨", likes: 18, comments: 9, date: "2 soat oldin" }
    ],
    savdogarlar: [
      { name: "Olmazor Bozori", category: "Bozor", icon: "🛍️", phone: "+998 91 111-33-55", hours: "06:00 - 18:00", rating: 4.2, available: true },
      { name: "Apteka Plus", category: "Dorixona", icon: "💊", phone: "+998 90 222-44-66", hours: "08:00 - 22:00", rating: 4.4, available: true }
    ],
    ustalar: [
      { name: "Ismoilov Bekzod", specialty: "Elektrik", icon: "⚡", phone: "+998 93 333-55-77", rating: 4.3, available: true }
    ],
    residents: [
      { name: "Ismoilov Bekzod Anvarovich", xonadon: "X-005", phone: "+998 94 456-78-90", status: "Ishsiz" }
    ],
    murojaatlar: [
      { id: "M-2407", mavzu: "Axlat olib ketilmagan", holat: "Rad etildi", muhimlik: "Past" }
    ],
    pins: [
      { x: 40, y: 40, type: "shop", label: "Bozor" },
      { x: 60, y: 55, type: "admin", label: "MFY Binosi" }
    ]
  },
  {
    id: 5, rank: 5, name: "Mustaqillik MFY", sektor: "5-sektor",
    rais: "Gulnora Ismoilova", raisInitials: "GI",
    aholi: 6280, hal: 156, kutilmoqda: 11, score: 83,
    color: "green", icon: "🏛️",
    news: [
      { title: "Yangi sport maydoni", tag: "Sport", body: "Mahallada yangi basketbol maydoni ochildi. Yoshlar uchun ajoyib imkoniyat.", emoji: "🏀", likes: 56, comments: 14, date: "3 soat oldin" },
      { title: "Xotin-qizlar anjumani", tag: "Ijtimoiy", body: "Mahalla xotin-qizlari anjumani o'tkazildi, muhim masalalar muhokama qilindi.", emoji: "👩‍👩‍👧", likes: 43, comments: 11, date: "2 kun oldin" }
    ],
    savdogarlar: [
      { name: "Mustaqillik Marketi", category: "Supermarket", icon: "🏪", phone: "+998 91 444-66-88", hours: "07:00 - 23:00", rating: 4.6, available: true },
      { name: "Shirinliklar", category: "Qandolat", icon: "🍰", phone: "+998 90 555-77-99", hours: "09:00 - 21:00", rating: 4.8, available: true }
    ],
    ustalar: [
      { name: "Mansur Xoliqov", specialty: "Santexnik", icon: "🔧", phone: "+998 93 666-88-00", rating: 4.6, available: true },
      { name: "Doniyor Rahimov", specialty: "Bo'yoqchi", icon: "🎨", phone: "+998 94 777-99-11", rating: 4.5, available: true }
    ],
    residents: [
      { name: "Nazarova Madina Sobirovna", xonadon: "X-006", phone: "+998 91 678-90-12", status: "Faol" },
      { name: "Toshmatova Gulnora", xonadon: "X-008", phone: "+998 90 789-01-23", status: "Faol" }
    ],
    murojaatlar: [],
    pins: [
      { x: 35, y: 35, type: "shop", label: "Market" },
      { x: 60, y: 40, type: "master", label: "Santexnik" },
      { x: 45, y: 60, type: "admin", label: "MFY Binosi" }
    ]
  },
  {
    id: 6, rank: 6, name: "Do'stlik MFY", sektor: "6-sektor",
    rais: "Bobur Toshmatov", raisInitials: "BT",
    aholi: 3890, hal: 121, kutilmoqda: 9, score: 78,
    color: "green", icon: "🤝",
    news: [
      { title: "Qo'shnichilik festivali", tag: "Madaniyat", body: "Mahalla aholisi o'rtasida qo'shnichilik festivali o'tkazildi. Juda qiziqarli bo'ldi.", emoji: "🎉", likes: 72, comments: 19, date: "5 soat oldin" }
    ],
    savdogarlar: [
      { name: "Do'stlik Bozorchasi", category: "Bozor", icon: "🛒", phone: "+998 93 888-00-22", hours: "08:00 - 19:00", rating: 4.4, available: true }
    ],
    ustalar: [
      { name: "Mirzo Toshqo'ziyev", specialty: "Duradgor", icon: "🪚", phone: "+998 94 999-11-33", rating: 4.7, available: false }
    ],
    residents: [
      { name: "Toshmatov Sardor Mukhammadjonovich", xonadon: "X-007", phone: "+998 91 789-01-23", status: "Faol" }
    ],
    murojaatlar: [
      { id: "M-2406", mavzu: "Bolalar bog'chasiga navbat", holat: "Hal qilindi", muhimlik: "O'rta" }
    ],
    pins: [
      { x: 50, y: 45, type: "shop", label: "Bozorcha" },
      { x: 30, y: 55, type: "admin", label: "MFY Binosi" }
    ]
  },
  {
    id: 7, rank: 7, name: "Navro'z MFY", sektor: "7-sektor",
    rais: "Madina Salimova", raisInitials: "MS",
    aholi: 4560, hal: 168, kutilmoqda: 6, score: 88,
    color: "green", icon: "🌸",
    news: [
      { title: "Navro'z bayrami tayyorgarliği", tag: "Madaniyat", body: "Navro'z bayrami uchun katta tayyorgarlik ko'rilmoqda. Konsert va ko'rgazmalar bo'ladi.", emoji: "🌸", likes: 98, comments: 27, date: "1 soat oldin" },
      { title: "Yangi kutubxona", tag: "Ta'lim", body: "Mahallada yangi kitobxonlik markazi ochildi. 5000 dan ortiq kitob mavjud.", emoji: "📚", likes: 65, comments: 16, date: "4 kun oldin" }
    ],
    savdogarlar: [
      { name: "Navro'z Supermarket", category: "Supermarket", icon: "🏪", phone: "+998 91 222-44-66", hours: "08:00 - 22:00", rating: 4.6, available: true },
      { name: "Choyxona", category: "Restoran", icon: "☕", phone: "+998 90 333-55-77", hours: "07:00 - 22:00", rating: 4.9, available: true }
    ],
    ustalar: [
      { name: "Firdavs Mirzayev", specialty: "Konditsioner", icon: "❄️", phone: "+998 93 444-66-88", rating: 4.8, available: true }
    ],
    residents: [
      { name: "Salimova Nilufar Bakhtiyorovna", xonadon: "X-008", phone: "+998 94 890-12-34", status: "Faol" }
    ],
    murojaatlar: [],
    pins: [
      { x: 45, y: 35, type: "shop", label: "Supermarket" },
      { x: 65, y: 50, type: "shop", label: "Choyxona" },
      { x: 35, y: 60, type: "admin", label: "MFY Binosi" },
      { x: 70, y: 30, type: "master", label: "Konditsioner" }
    ]
  },
  {
    id: 8, rank: 8, name: "Hamkorlik MFY", sektor: "8-sektor",
    rais: "Otabek Nazarov", raisInitials: "ON",
    aholi: 5120, hal: 89, kutilmoqda: 18, score: 69,
    color: "amber", icon: "🏗️",
    news: [
      { title: "Yangi uy qurilishi", tag: "Qurilish", body: "Mahallada yangi ko'p qavatli uy qurilishi boshlandi. 200 ta oila uy olishi kutilmoqda.", emoji: "🏗️", likes: 34, comments: 10, date: "6 soat oldin" }
    ],
    savdogarlar: [
      { name: "Hamkorlik Bozori", category: "Bozor", icon: "🛒", phone: "+998 93 555-77-99", hours: "07:00 - 20:00", rating: 4.3, available: true }
    ],
    ustalar: [
      { name: "Sanjar Qodirov", specialty: "Qurilishchi", icon: "🏗️", phone: "+998 94 666-88-00", rating: 4.4, available: true }
    ],
    residents: [
      { name: "Nazarov Otabek Hamidovich", xonadon: "X-009", phone: "+998 91 901-23-45", status: "Faol" }
    ],
    murojaatlar: [
      { id: "M-2408", mavzu: "Ko'cha shovqin muammosi", holat: "Yangi", muhimlik: "O'rta" }
    ],
    pins: [
      { x: 40, y: 45, type: "shop", label: "Bozor" },
      { x: 60, y: 60, type: "admin", label: "MFY Binosi" }
    ]
  }
];

// ===== UTILITY FUNCTIONS =====
function getScoreClass(score) {
  if (score >= 85) return 'score-green';
  if (score >= 70) return 'score-amber';
  return 'score-red';
}

function getScoreColor(score) {
  if (score >= 85) return '#10B981';
  if (score >= 70) return '#F59E0B';
  return '#EF4444';
}

function getHolatBadge(holat) {
  const map = {
    'Yangi': 'badge-blue',
    'Jarayonda': 'badge-amber',
    'Hal qilindi': 'badge-green',
    'Rad etildi': 'badge-red'
  };
  return map[holat] || 'badge-gray';
}

function getMuhimlikBadge(m) {
  return m === 'Yuqori' ? 'badge-red' : m === 'O\'rta' ? 'badge-amber' : 'badge-gray';
}

function showToast(title, msg, type = 'success') {
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type]}</span><div class="toast-text"><h5>${title}</h5><p>${msg}</p></div>`;
  document.getElementById('toast-container').appendChild(toast);
  setTimeout(() => {
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// ===== COUNTER ANIMATION =====
function animateCounter(el, target) {
  const str = target.toString().replace(/\s/g, '');
  const num = parseInt(str);
  if (isNaN(num)) { el.textContent = target; return; }
  let current = 0;
  const step = num / 60;
  const timer = setInterval(() => {
    current = Math.min(current + step, num);
    el.textContent = Math.floor(current).toLocaleString('uz-UZ').replace(/,/g, ' ');
    if (current >= num) clearInterval(timer);
  }, 16);
}

// ===== PROGRESS BAR ANIMATION =====
function animateProgressBars() {
  document.querySelectorAll('.progress-fill[data-width]').forEach(bar => {
    setTimeout(() => {
      bar.style.width = bar.dataset.width + '%';
    }, 100);
  });
}

// ===== LOADING SCREEN =====
function createParticles() {
  const container = document.querySelector('.loading-particles');
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${Math.random() * 4 + 2}px;
      height: ${Math.random() * 4 + 2}px;
      animation-duration: ${Math.random() * 6 + 4}s;
      animation-delay: ${Math.random() * 5}s;
      opacity: ${Math.random() * 0.4 + 0.1};
    `;
    container.appendChild(p);
  }
}

// ===== NAVIGATION =====
function navigateTo(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  const page = document.getElementById('page-' + pageId);
  if (page) {
    page.classList.add('active');
    page.querySelector('.page-content')?.querySelectorAll('.stat-value[data-count]').forEach(el => {
      animateCounter(el, el.dataset.count);
    });
    setTimeout(animateProgressBars, 200);
  }

  const nav = document.querySelector(`[data-page="${pageId}"]`);
  if (nav) nav.classList.add('active');
}

// ===== DASHBOARD =====
function renderDashboard() {
  // Rating list
  const ratingList = document.getElementById('rating-list');
  if (!ratingList) return;
  const sorted = [...mahallalar].sort((a, b) => b.score - a.score).slice(0, 6);
  ratingList.innerHTML = sorted.map(m => `
    <div class="rating-item">
      <div class="rating-num">${m.rank}</div>
      <div class="rating-name">${m.name}</div>
      <div class="rating-bar-wrap">
        <div class="progress-bar">
          <div class="progress-fill" data-width="${m.score}" style="background: ${getScoreColor(m.score)}; width:0"></div>
        </div>
      </div>
      <div class="rating-score-text" style="color:${getScoreColor(m.score)}">${m.score}</div>
    </div>
  `).join('');
  setTimeout(animateProgressBars, 200);
}

// ===== MAHALLALAR PAGE =====
function renderMahallalar() {
  const grid = document.getElementById('mahalla-grid');
  if (!grid) return;
  grid.innerHTML = mahallalar.map((m, i) => `
    <div class="mahalla-card" onclick="openMahallaDetail(${m.id})" style="animation-delay:${i*0.06}s">
      <div class="mahalla-card-top">
        <div class="mahalla-rank">${m.rank}</div>
        <div class="mahalla-score ${getScoreClass(m.score)}">${m.score}/100</div>
      </div>
      <h3>${m.name}</h3>
      <div class="sektor">📍 ${m.sektor}</div>
      <div class="rais-info">
        <div class="rais-avatar">${m.raisInitials}</div>
        <div class="rais-info-text">
          <label>Rais</label>
          <span>${m.rais}</span>
        </div>
      </div>
      <div class="mahalla-stats">
        <div class="mahalla-stat">
          <label>Aholi</label>
          <span>${m.aholi.toLocaleString('uz-UZ').replace(/,/g,' ')}</span>
        </div>
        <div class="mahalla-stat">
          <label>Hal</label>
          <span class="green">${m.hal}</span>
        </div>
        <div class="mahalla-stat">
          <label>Kutilmoqda</label>
          <span class="amber">${m.kutilmoqda}</span>
        </div>
      </div>
      <div class="progress-bar">
        <div class="progress-fill" data-width="${m.score}" style="background:${getScoreColor(m.score)};width:0"></div>
      </div>
    </div>
  `).join('');
  setTimeout(animateProgressBars, 300);
}

// ===== MAHALLA DETAIL =====
let currentMahallaId = null;

function openMahallaDetail(id) {
  const m = mahallalar.find(x => x.id === id);
  if (!m) return;
  currentMahallaId = id;

  const detail = document.getElementById('mahalla-detail');
  detail.classList.add('active');
  document.body.style.overflow = 'hidden';

  // Header
  document.getElementById('detail-icon').textContent = m.icon;
  document.getElementById('detail-name').textContent = m.name;
  document.getElementById('detail-subtitle').textContent = `${m.sektor} | Rais: ${m.rais}`;
  document.getElementById('detail-aholi').textContent = m.aholi.toLocaleString('uz-UZ').replace(/,/g,' ');
  document.getElementById('detail-hal').textContent = m.hal;
  document.getElementById('detail-kutilmoqda').textContent = m.kutilmoqda;
  document.getElementById('detail-score').textContent = m.score + '/100';

  // Load default tab
  openDetailTab('yangiliklar', m);
}

function closeMahallaDetail() {
  document.getElementById('mahalla-detail').classList.remove('active');
  document.body.style.overflow = '';
  currentMahallaId = null;
}

function openDetailTab(tabName, m) {
  if (!m && currentMahallaId) m = mahallalar.find(x => x.id === currentMahallaId);
  if (!m) return;

  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

  document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
  document.getElementById('tab-' + tabName).classList.add('active');

  // Render tab content
  if (tabName === 'yangiliklar') renderNews(m);
  else if (tabName === 'savdogarlar') renderSavdogarlar(m);
  else if (tabName === 'ustalar') renderUstalar(m);
  else if (tabName === 'xarita') renderMap(m);
  else if (tabName === 'murojaatlar') renderDetailMurojaatlar(m);
  else if (tabName === 'aholi') renderAholi(m);
}

function renderNews(m) {
  const container = document.getElementById('tab-yangiliklar');
  if (m.news.length === 0) {
    container.innerHTML = '<div class="empty-state"><div class="empty-icon">📰</div><h3>Yangilik yo\'q</h3><p>Hozircha hech qanday yangilik qo\'shilmagan</p></div>';
    return;
  }
  container.innerHTML = `<div class="news-grid">${m.news.map(n => `
    <div class="news-card">
      <div class="news-img" style="background: linear-gradient(135deg, #4F46E5, #7C3AED)">
        <span class="news-tag">${n.tag}</span>
        <span class="news-emoji">${n.emoji}</span>
      </div>
      <div class="news-body">
        <h4>${n.title}</h4>
        <p>${n.body}</p>
        <div class="news-meta">
          <span>📅 ${n.date}</span>
          <div class="news-actions">
            <span class="news-action" onclick="likeNews(this, ${n.likes})">❤️ <span>${n.likes}</span></span>
            <span class="news-action">💬 ${n.comments}</span>
          </div>
        </div>
      </div>
    </div>
  `).join('')}</div>`;
}

function likeNews(el, current) {
  const span = el.querySelector('span');
  const liked = el.classList.toggle('liked');
  span.textContent = liked ? current + 1 : current;
  el.style.color = liked ? '#EF4444' : '';
}

function renderSavdogarlar(m) {
  const container = document.getElementById('tab-savdogarlar');
  if (m.savdogarlar.length === 0) {
    container.innerHTML = '<div class="empty-state"><div class="empty-icon">🏪</div><h3>Savdogar yo\'q</h3><p>Hali savdogarlar qo\'shilmagan</p></div>';
    return;
  }
  container.innerHTML = `<div class="merchant-grid">${m.savdogarlar.map(s => `
    <div class="merchant-card">
      <div class="merchant-top">
        <div class="merchant-icon">${s.icon}</div>
        <div class="merchant-top-text">
          <h4>${s.name}</h4>
          <p>${s.category}</p>
        </div>
      </div>
      <div class="stars">${'★'.repeat(Math.floor(s.rating))}${'☆'.repeat(5-Math.floor(s.rating))} <small style="color:#6B7280">${s.rating}</small></div>
      <div class="merchant-info">
        <span>📞 ${s.phone}</span>
        <span>🕐 ${s.hours}</span>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between">
        <span class="availability ${s.available ? 'available' : 'busy'}">
          ${s.available ? '● Ochiq' : '● Yopiq'}
        </span>
        <button class="btn btn-primary btn-sm" onclick="showRegisterPrompt()">Bog'lanish</button>
      </div>
    </div>
  `).join('')}</div>`;
}

function renderUstalar(m) {
  const container = document.getElementById('tab-ustalar');
  if (m.ustalar.length === 0) {
    container.innerHTML = '<div class="empty-state"><div class="empty-icon">🔧</div><h3>Usta yo\'q</h3><p>Hali ustalar qo\'shilmagan</p></div>';
    return;
  }
  container.innerHTML = `<div class="merchant-grid">${m.ustalar.map(u => `
    <div class="merchant-card">
      <div class="merchant-top">
        <div class="merchant-icon">${u.icon}</div>
        <div class="merchant-top-text">
          <h4>${u.name}</h4>
          <p>${u.specialty}</p>
        </div>
      </div>
      <div class="stars">${'★'.repeat(Math.floor(u.rating))}${'☆'.repeat(5-Math.floor(u.rating))} <small style="color:#6B7280">${u.rating}</small></div>
      <div class="merchant-info">
        <span>📞 ${u.phone}</span>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between">
        <span class="availability ${u.available ? 'available' : 'busy'}">
          ${u.available ? '● Faol' : '● Band'}
        </span>
        <button class="btn btn-primary btn-sm" onclick="showRegisterPrompt()">Chaqirish</button>
      </div>
    </div>
  `).join('')}</div>`;
}

function renderMap(m) {
  const container = document.getElementById('tab-xarita');
  const pinsHtml = m.pins.map((pin, i) => `
    <div class="map-pin" style="left:${pin.x}%;top:${pin.y}%;animation-delay:${i*0.1}s" onclick="handleMapPinClick()">
      <div class="map-pin-icon pin-${pin.type}">
        <span>${pin.type === 'shop' ? '🏪' : pin.type === 'master' ? '🔧' : '🏛️'}</span>
      </div>
      <div class="map-pin-label">${pin.label}</div>
    </div>
  `).join('');

  container.innerHTML = `
    <div style="margin-bottom:16px">
      <h3 style="font-family:'Outfit',sans-serif;font-size:18px;font-weight:700;margin-bottom:4px">${m.name} Xaritasi</h3>
      <p style="font-size:13px;color:#6B7280">Mahalladagi do'konlar, ustalar va ma'muriyat binolari</p>
    </div>
    <div class="map-container">
      <div class="map-placeholder">
        <div class="map-grid"></div>
        <div class="map-roads">
          <div class="map-road-h" style="top:33%"></div>
          <div class="map-road-h" style="top:66%"></div>
          <div class="map-road-v" style="left:33%"></div>
          <div class="map-road-v" style="left:66%"></div>
        </div>
        ${pinsHtml}
        <div class="map-legend">
          <div class="legend-item"><div class="legend-dot" style="background:#4F46E5"></div> <span>Do'kon/Bozor</span></div>
          <div class="legend-item"><div class="legend-dot" style="background:#10B981"></div> <span>Usta</span></div>
          <div class="legend-item"><div class="legend-dot" style="background:#7C3AED"></div> <span>Ma'muriyat</span></div>
        </div>
        <div class="map-register-overlay" id="map-register-overlay">
          <div class="map-register-card">
            <div class="map-register-icon">🗺️</div>
            <h3>Xaritani to'liq ko'rish</h3>
            <p>Barcha joy va xizmatlarni ko'rish uchun tizimga kiring yoki ro'yxatdan o'ting</p>
            <div style="display:flex;flex-direction:column;gap:10px">
              <button class="btn btn-primary" onclick="closeMapOverlay()">Ro'yxatdan o'ting</button>
              <button class="btn btn-outline" onclick="closeMapOverlay()">Kirish</button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:16px">
      <div class="card"><div class="card-body" style="text-align:center;padding:16px">
        <div style="font-size:28px;margin-bottom:6px">🏪</div>
        <div style="font-family:'Outfit',sans-serif;font-size:20px;font-weight:800;color:#4F46E5">${m.savdogarlar.length}</div>
        <div style="font-size:12px;color:#6B7280">Savdogar</div>
      </div></div>
      <div class="card"><div class="card-body" style="text-align:center;padding:16px">
        <div style="font-size:28px;margin-bottom:6px">🔧</div>
        <div style="font-family:'Outfit',sans-serif;font-size:20px;font-weight:800;color:#10B981">${m.ustalar.length}</div>
        <div style="font-size:12px;color:#6B7280">Usta</div>
      </div></div>
      <div class="card"><div class="card-body" style="text-align:center;padding:16px">
        <div style="font-size:28px;margin-bottom:6px">👥</div>
        <div style="font-family:'Outfit',sans-serif;font-size:20px;font-weight:800;color:#7C3AED">${m.aholi.toLocaleString('uz-UZ').replace(/,/g,' ')}</div>
        <div style="font-size:12px;color:#6B7280">Aholi</div>
      </div></div>
    </div>
  `;
}

function handleMapPinClick() {
  document.getElementById('map-register-overlay').classList.add('show');
}

function closeMapOverlay() {
  const overlay = document.getElementById('map-register-overlay');
  if (overlay) overlay.classList.remove('show');
  showToast("Ro'yxatdan o'ting", "Xizmatdan foydalanish uchun hisob yarating", 'info');
}

function showRegisterPrompt() {
  showToast("Ro'yxatdan o'ting", "Bog'lanish uchun avval ro'yxatdan o'ting", 'info');
}

function renderDetailMurojaatlar(m) {
  const container = document.getElementById('tab-murojaatlar');
  if (m.murojaatlar.length === 0) {
    container.innerHTML = '<div class="empty-state"><div class="empty-icon">💬</div><h3>Murojaat yo\'q</h3><p>Bu mahallada hali murojaat yo\'q</p></div>';
    return;
  }
  container.innerHTML = `
    <div class="card">
      <div style="overflow-x:auto">
        <table class="data-table">
          <thead><tr>
            <th>ID</th><th>Mavzu</th><th>Muhimlik</th><th>Holat</th><th>Amal</th>
          </tr></thead>
          <tbody>${m.murojaatlar.map(mr => `
            <tr>
              <td><span style="font-family:'Outfit',sans-serif;font-weight:700;color:#4F46E5">${mr.id}</span></td>
              <td>${mr.mavzu}</td>
              <td><span class="badge ${getMuhimlikBadge(mr.muhimlik)}">${mr.muhimlik}</span></td>
              <td><span class="badge ${getHolatBadge(mr.holat)}">${mr.holat}</span></td>
              <td><button class="btn btn-outline btn-sm" onclick="showToast('Ko\\'rilmoqda','Murojaat tafsilotlari yuklanmoqda','info')">Ko'rish</button></td>
            </tr>
          `).join('')}</tbody>
        </table>
      </div>
    </div>
  `;
}

function renderAholi(m) {
  const container = document.getElementById('tab-aholi');
  const statusColor = { 'Faol': 'badge-green', 'Talaba': 'badge-blue', 'Pensioner': 'badge-violet', 'Ishsiz': 'badge-red' };
  container.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
      <h3 style="font-family:'Outfit',sans-serif;font-size:16px;font-weight:700">${m.residents.length} nafar aholi</h3>
      <button class="btn btn-primary btn-sm" onclick="showToast('Xabar yuborildi','Barcha aholiga xabar yuborildi','success')">📢 Barchaga xabar</button>
    </div>
    <div class="residents-list">${m.residents.map(r => `
      <div class="resident-row">
        <div class="resident-avatar">${r.name.split(' ').map(w => w[0]).join('').slice(0,2)}</div>
        <div class="resident-info">
          <h4>${r.name}</h4>
          <p>Xonadon: ${r.xonadon} • ${r.phone}</p>
        </div>
        <span class="badge ${statusColor[r.status] || 'badge-gray'}">${r.status}</span>
        <div class="resident-contact">
          <div class="contact-btn" onclick="showToast('Qo\\'ng\\'iroq','${r.phone} raqamiga qo\\'ng\\'iroq qilinmoqda','info')" title="Qo'ng'iroq">📞</div>
          <div class="contact-btn" onclick="showToast('Xabar','${r.name}ga xabar yuborildi','success')" title="Xabar">💬</div>
        </div>
      </div>
    `).join('')}</div>
  `;
}

// ===== KPI PAGE =====
function renderKPI() {
  const sorted = [...mahallalar].sort((a, b) => b.score - a.score);
  const container = document.getElementById('kpi-list');
  if (!container) return;
  container.innerHTML = sorted.map((m, i) => `
    <div class="kpi-bar-item" style="animation-delay:${i*0.05}s">
      <div class="kpi-rank">#${i+1}</div>
      <div class="kpi-name">${m.name}</div>
      <div class="kpi-bar-wrap">
        <div class="progress-bar">
          <div class="progress-fill" data-width="${m.score}" style="background:${getScoreColor(m.score)};width:0"></div>
        </div>
      </div>
      <div class="kpi-score" style="color:${getScoreColor(m.score)}">${m.score}</div>
      <div class="kpi-trend">+${Math.floor(Math.random()*5)+2}</div>
    </div>
  `).join('');
  setTimeout(animateProgressBars, 200);
}

// ===== AI CHAT =====
const aiResponses = [
  "Bugun jami 47 ta murojaat qabul qilindi — bu o'rtacha kunlik ko'rsatkichdan 23% yuqori. Yangi Hayot MFY eng faol hisoblanadi.",
  "Olmazor MFY (4-sektor) da kommunal shikoyatlar 14% ga oshdi. Xizmat ko'rsatuvchi tashkilot bilan bog'lanish tavsiya etiladi.",
  "Yangi Hayot MFY bu hafta 187 ta murojaatni hal qildi, fuqarolar qoniqishi 91% ga yetdi — bu ajoyib natija!",
  "4-sektorda ishsizlik darajasi 5% ga oshdi. Bandlik dasturini faollash va Temir daftarni yangilash tavsiya etiladi.",
  "Umumiy mahalla salomatligi indeksi: 79.5/100. O'tgan oyga nisbatan +3.2 ball oshdi.",
  "MyGov.uz orqali 1247 ta murojaat qabul qilindi, ularning 94% i o'z vaqtida hal etildi."
];

let aiResponseIndex = 0;

function sendAIMessage() {
  const input = document.getElementById('ai-input');
  const msg = input.value.trim();
  if (!msg) return;

  const messages = document.getElementById('ai-messages');

  // User message
  const userMsg = document.createElement('div');
  userMsg.className = 'chat-msg user';
  userMsg.innerHTML = `
    <div class="chat-avatar user-av">👤</div>
    <div class="chat-bubble">${msg}</div>
  `;
  messages.appendChild(userMsg);
  input.value = '';

  // Typing indicator
  const typing = document.createElement('div');
  typing.className = 'chat-msg';
  typing.innerHTML = `
    <div class="chat-avatar ai">✨</div>
    <div class="chat-bubble">
      <div class="typing-indicator">
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
      </div>
    </div>
  `;
  messages.appendChild(typing);
  messages.scrollTop = messages.scrollHeight;

  setTimeout(() => {
    typing.remove();
    const aiMsg = document.createElement('div');
    aiMsg.className = 'chat-msg';
    aiMsg.innerHTML = `
      <div class="chat-avatar ai">✨</div>
      <div class="chat-bubble">${aiResponses[aiResponseIndex % aiResponses.length]}</div>
    `;
    aiResponseIndex++;
    messages.appendChild(aiMsg);
    messages.scrollTop = messages.scrollHeight;
  }, 1500);
}

// ===== SEARCH (Mahallalar) =====
function searchMahallalar(query) {
  const cards = document.querySelectorAll('.mahalla-card');
  cards.forEach((card, i) => {
    const m = mahallalar[i];
    if (!m) return;
    const match = m.name.toLowerCase().includes(query.toLowerCase()) ||
                  m.rais.toLowerCase().includes(query.toLowerCase()) ||
                  m.sektor.toLowerCase().includes(query.toLowerCase());
    card.style.display = match ? 'block' : 'none';
  });
}

// ===== TOKEN TOGGLES =====
function initToggles() {
  document.querySelectorAll('.toggle').forEach(t => {
    t.addEventListener('click', function() {
      this.classList.toggle('on');
      showToast(
        this.classList.contains('on') ? 'Qoida faollashtirildi' : 'Qoida o\'chirildi',
        this.classList.contains('on') ? 'Token qoidasi muvaffaqiyatli yoqildi' : 'Token qoidasi o\'chirildi',
        this.classList.contains('on') ? 'success' : 'info'
      );
    });
  });
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', function() {
  createParticles();

  // Hide loading screen
  setTimeout(() => {
    const loadingScreen = document.getElementById('loading-screen');
    const app = document.getElementById('app');
    loadingScreen.classList.add('hidden');
    app.classList.add('visible');

    // Init everything
    renderDashboard();
    renderMahallalar();
    renderKPI();
    initToggles();

    // Animate counters on dashboard
    setTimeout(() => {
      document.querySelectorAll('.stat-value[data-count]').forEach(el => {
        animateCounter(el, el.dataset.count);
      });
      animateProgressBars();
    }, 200);

  }, 3000);

  // Navigation
  document.querySelectorAll('.nav-item[data-page]').forEach(item => {
    item.addEventListener('click', function() {
      navigateTo(this.dataset.page);
    });
  });

  // Tab close / back
  document.getElementById('detail-back').addEventListener('click', closeMahallaDetail);

  // Detail tabs
  document.querySelectorAll('.tab-btn[data-tab]').forEach(btn => {
    btn.addEventListener('click', function() {
      openDetailTab(this.dataset.tab);
    });
  });

  // AI Chat
  const aiInput = document.getElementById('ai-input');
  if (aiInput) {
    aiInput.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') sendAIMessage();
    });
  }

  // Mahallalar search
  const mahallaSearch = document.getElementById('mahalla-search');
  if (mahallaSearch) {
    mahallaSearch.addEventListener('input', function() {
      searchMahallalar(this.value);
    });
  }

  // Close detail on backdrop click
  document.getElementById('mahalla-detail').addEventListener('click', function(e) {
    if (e.target === this) closeMahallaDetail();
  });
});