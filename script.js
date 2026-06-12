// ============================================================
//  REGISTON ISHLAB CHIQARISH — script.js
// ============================================================

// ---- TRANSLATIONS ----
const T = {
  uz: {
    "nav.home":        "Bosh sahifa",
    "nav.services":    "Xizmatlar",
    "nav.projects":    "Loyihalar",
    "nav.completed":   "Bajarilgan ishlar",
    "nav.forsale":     "Sotuvda bor",
    "nav.about":       "Biz haqimizda",
    "nav.contact":     "Bog'lanish",
    "nav.cta":         "Murojaat",
    "hero.badge":      "Samarqand № 1 Qurilish Kompaniyasi",
    "hero.line1":      "Orzuyingizdagi",
    "hero.line2":      "uyni quramiz",
    "hero.sub":        "Sifat, ishonch va zamonaviy texnologiyalar asosida",
    "hero.cta1":       "Bepul konsultatsiya",
    "hero.cta2":       "Loyihalarimiz",
    "stats.years":     "Yillik tajriba",
    "stats.projects":  "Yakunlangan loyiha",
    "stats.clients":   "Mamnun mijoz",
    "stats.workers":   "Mutaxassis xodim",
    "services.badge":  "Xizmatlarimiz",
    "services.title":  "Biz nima qilamiz?",
    "services.sub":    "Har bir loyiha — bizning yutuqimiz",
    "svc.s1.t":        "Uy Qurish",
    "svc.s1.d":        "Turnkey asosida zamonaviy va qulay uylar qurilishi",
    "svc.s2.t":        "Ko'p Qavatli Binolar",
    "svc.s2.d":        "Zamonaviy ko'p qavatli turar-joy binolarini qurish",
    "svc.s3.t":        "Loyihalash",
    "svc.s3.d":        "Professional arxitektura va dizayn xizmatlari",
    "svc.s4.t":        "Ta'mirlash",
    "svc.s4.d":        "Ichki va tashqi ta'mirlash ishlari, dacha va ofis",
    "svc.s5.t":        "Qurilish Nazorati",
    "svc.s5.d":        "Sifat nazorati va texnik kuzatuv xizmatlari",
    "svc.s6.t":        "Kalit Topshirish",
    "svc.s6.d":        "'Kalit topshirish' tamoyili asosida to'liq qurilish",
    "projects.badge":  "Loyihalar",
    "projects.title":  "Joriy Loyihalar",
    "projects.sub":    "Hozir qurilayotgan ob'ektlarimiz",
    "proj.p1.d":       "5 qavatli zamonaviy turar-joy majmuasi",
    "proj.p2.d":       "Hashamatli villa uylar majmuasi",
    "status.building": "Qurilmoqda",
    "completed.badge": "Portfolio",
    "completed.title": "Bajarilgan Ishlar",
    "completed.sub":   "Mijozlarimizga topshirilgan ob'ektlar",
    "sale.badge":      "Sotuvda Bor",
    "sale.title":      "Mavjud Xonadonlar",
    "sale.sub":        "Hozirda sotuvda bo'lgan uy va xonadonlar",
    "sale.available":  "Sotuvda",
    "sale.hot":        "Eng mashhur",
    "sale.enquire":    "Murojaat",
    "about.badge":     "Biz haqimizda",
    "about.title":     "Registon Ishlab Chiqarish",
    "about.p1":        "«Registon Ishlab Chiqarish» M.Ch.J. — Samarqand shahrida faoliyat yurituvchi yetakchi qurilish kompaniyasidir. Biz mijozlarimizga yuqori sifatli, zamonaviy va qulay uy-joylar qurishni taklif qilamiz.",
    "about.p2":        "Kompaniyamiz 10 yildan ortiq tajribaga ega bo'lib, 50 dan ziyod muvaffaqiyatli loyihalarni amalga oshirgan. Har bir qurilish ob'ektida zamonaviy texnologiyalar va sifatli materiallar qo'llaniladi.",
    "about.v1":        "Yuqori Sifat",
    "about.v2":        "Ishonchlilik",
    "about.v3":        "O'z Vaqtida",
    "about.v4":        "Kafolat",
    "why.badge":       "Afzalliklarimiz",
    "why.title":       "Nega aynan biz?",
    "why.w1.t":        "Litsenziyalangan",
    "why.w1.d":        "Barcha qurilish turlari bo'yicha rasmiy litsenziya va ruxsatnomalar",
    "why.w2.t":        "Tajribali Jamoa",
    "why.w2.d":        "100+ tajribali muhandis, arxitektor va qurilishchilar",
    "why.w3.t":        "Sifatli Material",
    "why.w3.d":        "Faqat sertifikatlangan va yuqori sifatli qurilish materiallari",
    "why.w4.t":        "Qulay To'lov",
    "why.w4.d":        "Bo'lib to'lash va bank krediti orqali qurilish imkoniyati",
    "contact.badge":   "Bog'lanish",
    "contact.title":   "Biz bilan bog'laning",
    "contact.sub":     "Bepul konsultatsiya va narx hisoblash uchun murojaat qiling",
    "contact.phone":   "Telefon",
    "contact.address": "Manzil",
    "contact.landmark":"Mo'ljal: Samarqand Aeroporti, Yuksalish supermarketi",
    "contact.hours":   "Ish vaqti",
    "contact.hoursval":"Du–Sha: 09:00 – 18:00",
    "form.name":       "Ismingiz",
    "form.phone":      "Telefon",
    "form.subject":    "Mavzu",
    "form.opt1":       "Uy qurish",
    "form.opt2":       "Xonadon sotib olish",
    "form.opt3":       "Ta'mirlash",
    "form.opt4":       "Loyihalash",
    "form.opt5":       "Boshqa",
    "form.message":    "Xabar",
    "form.send":       "Yuborish",
    "form.success":    "✅ Xabaringiz qabul qilindi! Tez orada bog'lanamiz.",
    "footer.nav":      "Sahifalar",
    "footer.contacts": "Aloqa",
    "footer.follow":   "Ijtimoiy Tarmoqlar",
    "footer.rights":   "Barcha huquqlar himoyalangan.",
  },

  ru: {
    "nav.home":        "Главная",
    "nav.services":    "Услуги",
    "nav.projects":    "Проекты",
    "nav.completed":   "Выполненные работы",
    "nav.forsale":     "В продаже",
    "nav.about":       "О нас",
    "nav.contact":     "Контакты",
    "nav.cta":         "Связаться",
    "hero.badge":      "Строительная компания № 1 в Самарканде",
    "hero.line1":      "Строим дом",
    "hero.line2":      "вашей мечты",
    "hero.sub":        "На основе качества, доверия и современных технологий",
    "hero.cta1":       "Бесплатная консультация",
    "hero.cta2":       "Наши проекты",
    "stats.years":     "Лет опыта",
    "stats.projects":  "Завершённых проектов",
    "stats.clients":   "Довольных клиентов",
    "stats.workers":   "Специалистов",
    "services.badge":  "Наши услуги",
    "services.title":  "Что мы делаем?",
    "services.sub":    "Каждый проект — наше достижение",
    "svc.s1.t":        "Строительство домов",
    "svc.s1.d":        "Строительство современных и комфортных домов под ключ",
    "svc.s2.t":        "Многоэтажные здания",
    "svc.s2.d":        "Строительство современных многоквартирных домов",
    "svc.s3.t":        "Проектирование",
    "svc.s3.d":        "Профессиональные архитектурные и дизайнерские услуги",
    "svc.s4.t":        "Ремонт",
    "svc.s4.d":        "Внутренние и наружные ремонтные работы, дача и офис",
    "svc.s5.t":        "Строительный контроль",
    "svc.s5.d":        "Контроль качества и технический надзор",
    "svc.s6.t":        "Под ключ",
    "svc.s6.d":        "Полное строительство по принципу «под ключ»",
    "projects.badge":  "Проекты",
    "projects.title":  "Текущие Проекты",
    "projects.sub":    "Объекты, находящиеся в стадии строительства",
    "proj.p1.d":       "Современный жилой комплекс в 5 этажей",
    "proj.p2.d":       "Комплекс роскошных вилл",
    "status.building": "Строится",
    "completed.badge": "Портфолио",
    "completed.title": "Выполненные Работы",
    "completed.sub":   "Объекты, сданные нашим клиентам",
    "sale.badge":      "В Продаже",
    "sale.title":      "Доступные Квартиры",
    "sale.sub":        "Квартиры и дома, доступные для покупки",
    "sale.available":  "В продаже",
    "sale.hot":        "Популярное",
    "sale.enquire":    "Запрос",
    "about.badge":     "О нас",
    "about.title":     "Registon Ishlab Chiqarish",
    "about.p1":        "«Registon Ishlab Chiqarish» — ведущая строительная компания города Самарканда. Мы предлагаем нашим клиентам строительство высококачественного, современного и комфортного жилья.",
    "about.p2":        "Компания имеет более 10 лет опыта и реализовала более 50 успешных проектов. На каждом строительном объекте применяются современные технологии и качественные материалы.",
    "about.v1":        "Высокое качество",
    "about.v2":        "Надёжность",
    "about.v3":        "Вовремя",
    "about.v4":        "Гарантия",
    "why.badge":       "Наши преимущества",
    "why.title":       "Почему именно мы?",
    "why.w1.t":        "Лицензированные",
    "why.w1.d":        "Официальные лицензии и разрешения на все виды строительства",
    "why.w2.t":        "Опытная команда",
    "why.w2.d":        "100+ опытных инженеров, архитекторов и строителей",
    "why.w3.t":        "Качественные материалы",
    "why.w3.d":        "Только сертифицированные высококачественные строительные материалы",
    "why.w4.t":        "Удобная оплата",
    "why.w4.d":        "Возможность строительства в рассрочку или через банковский кредит",
    "contact.badge":   "Контакты",
    "contact.title":   "Свяжитесь с нами",
    "contact.sub":     "Обратитесь для бесплатной консультации и расчёта стоимости",
    "contact.phone":   "Телефон",
    "contact.address": "Адрес",
    "contact.landmark":"Ориентир: Аэропорт Самарканд, супермаркет Yuksalish",
    "contact.hours":   "Рабочие часы",
    "contact.hoursval":"Пн–Сб: 09:00 – 18:00",
    "form.name":       "Ваше имя",
    "form.phone":      "Телефон",
    "form.subject":    "Тема",
    "form.opt1":       "Строительство дома",
    "form.opt2":       "Покупка квартиры",
    "form.opt3":       "Ремонт",
    "form.opt4":       "Проектирование",
    "form.opt5":       "Другое",
    "form.message":    "Сообщение",
    "form.send":       "Отправить",
    "form.success":    "✅ Ваше сообщение принято! Свяжемся с вами в ближайшее время.",
    "footer.nav":      "Страницы",
    "footer.contacts": "Контакты",
    "footer.follow":   "Социальные сети",
    "footer.rights":   "Все права защищены.",
  },

  en: {
    "nav.home":        "Home",
    "nav.services":    "Services",
    "nav.projects":    "Projects",
    "nav.completed":   "Completed Works",
    "nav.forsale":     "For Sale",
    "nav.about":       "About Us",
    "nav.contact":     "Contact",
    "nav.cta":         "Get in Touch",
    "hero.badge":      "Samarkand's #1 Construction Company",
    "hero.line1":      "We Build Your",
    "hero.line2":      "Dream Home",
    "hero.sub":        "Built on quality, trust, and modern technologies",
    "hero.cta1":       "Free Consultation",
    "hero.cta2":       "Our Projects",
    "stats.years":     "Years of Experience",
    "stats.projects":  "Completed Projects",
    "stats.clients":   "Happy Clients",
    "stats.workers":   "Expert Staff",
    "services.badge":  "Our Services",
    "services.title":  "What We Do",
    "services.sub":    "Every project is our achievement",
    "svc.s1.t":        "House Construction",
    "svc.s1.d":        "Modern and comfortable turnkey house construction",
    "svc.s2.t":        "Multi-Storey Buildings",
    "svc.s2.d":        "Modern multi-apartment residential buildings",
    "svc.s3.t":        "Design & Architecture",
    "svc.s3.d":        "Professional architectural and design services",
    "svc.s4.t":        "Renovation",
    "svc.s4.d":        "Interior and exterior renovation works",
    "svc.s5.t":        "Construction Supervision",
    "svc.s5.d":        "Quality control and technical supervision services",
    "svc.s6.t":        "Turnkey Delivery",
    "svc.s6.d":        "Complete construction on a turnkey basis",
    "projects.badge":  "Projects",
    "projects.title":  "Current Projects",
    "projects.sub":    "Objects currently under construction",
    "proj.p1.d":       "Modern 5-storey residential complex",
    "proj.p2.d":       "Luxury villa complex",
    "status.building": "Under Construction",
    "completed.badge": "Portfolio",
    "completed.title": "Completed Works",
    "completed.sub":   "Properties delivered to our clients",
    "sale.badge":      "For Sale",
    "sale.title":      "Available Properties",
    "sale.sub":        "Apartments and houses currently available for purchase",
    "sale.available":  "Available",
    "sale.hot":        "Most Popular",
    "sale.enquire":    "Enquire",
    "about.badge":     "About Us",
    "about.title":     "Registon Ishlab Chiqarish",
    "about.p1":        "Registon Ishlab Chiqarish LLC is a leading construction company operating in Samarkand city. We offer our clients the construction of high-quality, modern, and comfortable housing.",
    "about.p2":        "The company has more than 10 years of experience and has implemented more than 50 successful projects. Modern technologies and quality materials are used at every construction site.",
    "about.v1":        "High Quality",
    "about.v2":        "Reliability",
    "about.v3":        "On Time",
    "about.v4":        "Guarantee",
    "why.badge":       "Our Advantages",
    "why.title":       "Why Choose Us?",
    "why.w1.t":        "Licensed",
    "why.w1.d":        "Official licenses and permits for all types of construction",
    "why.w2.t":        "Experienced Team",
    "why.w2.d":        "100+ experienced engineers, architects and builders",
    "why.w3.t":        "Quality Materials",
    "why.w3.d":        "Only certified, high-quality construction materials used",
    "why.w4.t":        "Flexible Payment",
    "why.w4.d":        "Installment payment and bank financing options available",
    "contact.badge":   "Contact",
    "contact.title":   "Get In Touch",
    "contact.sub":     "Contact us for a free consultation and cost estimate",
    "contact.phone":   "Phone",
    "contact.address": "Address",
    "contact.landmark":"Landmark: Samarkand Airport, Yuksalish Supermarket",
    "contact.hours":   "Working Hours",
    "contact.hoursval":"Mon–Sat: 09:00 – 18:00",
    "form.name":       "Your Name",
    "form.phone":      "Phone Number",
    "form.subject":    "Subject",
    "form.opt1":       "House Construction",
    "form.opt2":       "Buy an Apartment",
    "form.opt3":       "Renovation",
    "form.opt4":       "Design",
    "form.opt5":       "Other",
    "form.message":    "Message",
    "form.send":       "Send Message",
    "form.success":    "✅ Your message has been received! We will contact you soon.",
    "footer.nav":      "Pages",
    "footer.contacts": "Contact Info",
    "footer.follow":   "Social Media",
    "footer.rights":   "All rights reserved.",
  }
};

// ---- LANGUAGE MANAGER ----
let currentLang = 'uz';

function applyLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = T[lang];

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = dict[key];
      } else {
        el.textContent = dict[key];
      }
    }
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  document.querySelectorAll('.current-lang-text').forEach(el => {
    el.textContent = lang.toUpperCase();
  });

  document.querySelectorAll('.lang-dropdown').forEach(dropdown => {
    dropdown.classList.remove('active');
  });

  // Update page title & description
  const titles = {
    uz: 'Registon Ishlab Chiqarish – Qurilish Kompaniyasi | Samarqand',
    ru: 'Registon Ishlab Chiqarish – Строительная Компания | Самарканд',
    en: 'Registon Ishlab Chiqarish – Construction Company | Samarkand'
  };
  document.title = titles[lang];
  localStorage.setItem('registon-lang', lang);
}

// ---- NAVBAR ----
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateScrollTop();
  updateActiveNav();
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Active nav on scroll
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.scrollY + 100;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    const id = sec.getAttribute('id');
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) {
      link.classList.toggle('active', scrollY >= top && scrollY < top + height);
    }
  });
}

// ---- LANG BUTTONS ----
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => applyLang(btn.dataset.lang));
});

// ---- SCROLL TO TOP ----
const scrollTopBtn = document.getElementById('scrollTop');
function updateScrollTop() {
  scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
}
scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ---- FADE IN ON SCROLL ----
const fadeEls = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

fadeEls.forEach(el => observer.observe(el));

// ---- CONTACT FORM ----
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const btn = this.querySelector('button[type="submit"]');
  btn.textContent = '⏳';
  btn.disabled = true;

  setTimeout(() => {
    const dict = T[currentLang];
    document.getElementById('formSuccess').textContent = dict['form.success'] || '✅ Yuborildi!';
    document.getElementById('formSuccess').style.display = 'block';
    this.reset();
    btn.textContent = dict['form.send'] || 'Yuborish';
    btn.disabled = false;
    setTimeout(() => { document.getElementById('formSuccess').style.display = 'none'; }, 5000);
  }, 1200);
});

// ---- SMOOTH SCROLL FOR ANCHOR LINKS ----
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ---- COUNTER ANIMATION ----
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const text = el.textContent;
    const num = parseInt(text.replace(/\D/g, ''));
    const suffix = text.replace(/\d/g, '');
    let start = 0;
    const duration = 1800;
    const step = Math.ceil(num / (duration / 16));
    const timer = setInterval(() => {
      start = Math.min(start + step, num);
      el.textContent = start + suffix;
      if (start >= num) clearInterval(timer);
    }, 16);
  });
}

const statsSection = document.querySelector('.hero-stats');
const statsObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    animateCounters();
    statsObserver.disconnect();
  }
}, { threshold: 0.5 });
if (statsSection) statsObserver.observe(statsSection);

// ---- FLOATING CONTACT MENU ----
const menuToggle = document.getElementById('floatingMenuToggle');
const contactMenu = document.getElementById('floatingContactMenu');

if (menuToggle && contactMenu) {
  menuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    contactMenu.classList.toggle('active');
    
    const toggleIcon = menuToggle.querySelector('i');
    if (contactMenu.classList.contains('active')) {
      toggleIcon.className = 'fas fa-times'; // close icon
    } else {
      toggleIcon.className = 'fas fa-phone-alt'; // phone icon
    }
  });

  // Close when clicking outside
  document.addEventListener('click', () => {
    contactMenu.classList.remove('active');
    const toggleIcon = menuToggle.querySelector('i');
    if (toggleIcon) {
      toggleIcon.className = 'fas fa-phone-alt';
    }
  });
}

// ---- LANGUAGE DROPDOWN ----
document.querySelectorAll('.lang-dropdown-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    
    // Close other dropdowns
    const currentDropdown = btn.closest('.lang-dropdown');
    document.querySelectorAll('.lang-dropdown').forEach(dropdown => {
      if (dropdown !== currentDropdown) {
        dropdown.classList.remove('active');
      }
    });
    
    if (currentDropdown) {
      currentDropdown.classList.toggle('active');
    }
  });
});

// Close dropdowns on outside click
document.addEventListener('click', () => {
  document.querySelectorAll('.lang-dropdown').forEach(dropdown => {
    dropdown.classList.remove('active');
  });
});

// ---- INIT ----
const savedLang = localStorage.getItem('registon-lang') || 'uz';
applyLang(savedLang);
