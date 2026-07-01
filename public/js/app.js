'use strict';

/* ===== THEME ===== */
const html = document.documentElement;
const themeBtn = document.getElementById('themeToggle');
const saved = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', saved);
themeBtn.addEventListener('click', () => {
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

/* ===== NAVBAR ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  document.getElementById('floatBook').classList.toggle('visible', window.scrollY > 500);
}, { passive: true });

/* ===== MOBILE MENU ===== */
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
burger.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

/* ===== SCROLL REVEAL ===== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObserver.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ===== MODALS ===== */
function openModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.add('open'); document.body.style.overflow = 'hidden'; }
}
function closeModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.remove('open'); document.body.style.overflow = ''; }
}
document.querySelectorAll('.modal-overlay').forEach(m => {
  m.addEventListener('click', e => { if (e.target === m) closeModal(m.id); });
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') document.querySelectorAll('.modal-overlay.open').forEach(m => closeModal(m.id));
});

/* ===== FAQ ===== */
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

/* ===== TESTIMONIAL SLIDER ===== */
const testimonials = document.querySelectorAll('.testimonial');
const dotsWrap = document.getElementById('testimonialDots');
let currentSlide = 0;
testimonials.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.className = 't-dot' + (i === 0 ? ' active' : '');
  dot.addEventListener('click', () => showSlide(i));
  dotsWrap.appendChild(dot);
});
function showSlide(n) {
  testimonials[currentSlide].classList.remove('active');
  dotsWrap.children[currentSlide].classList.remove('active');
  currentSlide = (n + testimonials.length) % testimonials.length;
  testimonials[currentSlide].classList.add('active');
  dotsWrap.children[currentSlide].classList.add('active');
}
setInterval(() => showSlide(currentSlide + 1), 5000);

/* ===== EVENTS & CALENDAR ===== */
const events = [
  { id: 'e1', year: 2026, month: 6, day: 12, title: 'Contemporary Dance Workshop', location: 'Toronto Dance Studio, ON', time: '10:00 AM – 2:00 PM', price: '$85', desc: 'An immersive half-day workshop exploring contemporary movement principles with Kaylee.' },
  { id: 'e2', year: 2026, month: 6, day: 19, title: 'Injury Prevention Masterclass', location: 'Canadian Memorial CC, Toronto', time: '1:00 PM – 4:00 PM', price: '$95', desc: 'Learn how to identify and prevent common dance injuries using chiropractic principles.' },
  { id: 'e3', year: 2026, month: 6, day: 26, title: 'Jazz & Performance Technique', location: 'The Dance Hub, Toronto', time: '11:00 AM – 3:00 PM', price: '$80', desc: 'High-energy jazz class focused on performance quality, stage presence, and technical precision.' },
  { id: 'e4', year: 2026, month: 7, day: 5, title: 'Summer Dance Convention', location: 'Metro Toronto Convention Centre', time: 'Aug 5–7, All Day', price: '$220', desc: 'Three days of master classes, performances, and networking with elite dance professionals.' },
  { id: 'e5', year: 2026, month: 7, day: 18, title: 'Private Coaching Intensive', location: 'Online + In-person Options', time: 'Flexible scheduling', price: 'From $150/hr', desc: 'Personalised one-on-one coaching sessions tailored to your individual goals.' },
];

let calDate = new Date(2026, 6, 1);

function renderCalendar() {
  const year = calDate.getFullYear(), month = calDate.getMonth();
  document.getElementById('calMonthYear').textContent = calDate.toLocaleString('default', { month: 'long', year: 'numeric' });
  const grid = document.getElementById('calGrid');
  grid.innerHTML = '';
  ['Su','Mo','Tu','We','Th','Fr','Sa'].forEach(d => {
    const el = document.createElement('div'); el.className = 'cal-day-name'; el.textContent = d; grid.appendChild(el);
  });
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevDays = new Date(year, month, 0).getDate();
  for (let i = firstDay - 1; i >= 0; i--) {
    const el = document.createElement('div'); el.className = 'cal-day other-month'; el.textContent = prevDays - i; grid.appendChild(el);
  }
  const today = new Date();
  for (let d = 1; d <= daysInMonth; d++) {
    const el = document.createElement('div'); el.className = 'cal-day';
    el.textContent = d;
    if (d === today.getDate() && month === today.getMonth() && year === today.getFullYear()) el.classList.add('today');
    const ev = events.find(e => e.year === year && e.month === month && e.day === d);
    if (ev) { el.classList.add('has-event'); el.setAttribute('title', ev.title); el.addEventListener('click', () => showEventDetails(ev)); }
    grid.appendChild(el);
  }
  let nextDay = 1;
  while (grid.children.length < 7 + 42) { const el = document.createElement('div'); el.className = 'cal-day other-month'; el.textContent = nextDay++; grid.appendChild(el); if (grid.children.length >= 7 + daysInMonth + firstDay + 7) break; }
}

function showEventDetails(ev) {
  const list = document.getElementById('eventsList');
  list.innerHTML = '';
  const item = document.createElement('div'); item.className = 'event-item';
  item.innerHTML = `<div class="event-date-tag">${new Date(ev.year, ev.month, ev.day).toLocaleDateString('en-CA', { weekday:'long', month:'long', day:'numeric', year:'numeric' })}</div>
    <h4>${ev.title}</h4><p>📍 ${ev.location} &nbsp;|&nbsp; 🕐 ${ev.time} &nbsp;|&nbsp; 💰 ${ev.price}</p>
    <p>${ev.desc}</p>
    <button class="btn-gold" onclick="openEventModal('${ev.id}','${ev.title}','${ev.location}','${ev.time}','${ev.price}')">Register Now</button>`;
  list.appendChild(item);
}

document.getElementById('calPrev').addEventListener('click', () => { calDate.setMonth(calDate.getMonth() - 1); renderCalendar(); });
document.getElementById('calNext').addEventListener('click', () => { calDate.setMonth(calDate.getMonth() + 1); renderCalendar(); });
renderCalendar();

// Show all upcoming events by default
const eventsList = document.getElementById('eventsList');
eventsList.innerHTML = '';
events.slice(0, 3).forEach(ev => {
  const item = document.createElement('div'); item.className = 'event-item';
  item.innerHTML = `<div class="event-date-tag">${new Date(ev.year, ev.month, ev.day).toLocaleDateString('en-CA', { weekday:'long', month:'long', day:'numeric', year:'numeric' })}</div>
    <h4>${ev.title}</h4><p>📍 ${ev.location} &nbsp;|&nbsp; 🕐 ${ev.time}</p><p>${ev.desc}</p>
    <button class="btn-gold" onclick="openEventModal('${ev.id}','${ev.title}','${ev.location}','${ev.time}','${ev.price}')">Register Now</button>`;
  eventsList.appendChild(item);
});

function openEventModal(id, title, loc, time, price) {
  document.getElementById('regEventId').value = id;
  document.getElementById('eventModalDetails').innerHTML = `<h4>${title}</h4><p>📍 ${loc} &nbsp;|&nbsp; 🕐 ${time} &nbsp;|&nbsp; 💰 ${price}</p>`;
  openModal('eventModal');
}

/* ===== RESOURCES ===== */
const resourcesData = [
  { title: 'Hip Flexor Mobility Routine', cat: 'mobility', desc: 'A 10-minute daily routine to open hips and improve turnout for dancers.', emoji: '🦵', type: 'Video' },
  { title: 'Shoulder Stability Drills', cat: 'strength', desc: 'Targeted exercises to build overhead stability and prevent shoulder injuries.', emoji: '💪', type: 'Guide' },
  { title: 'Post-Performance Recovery Protocol', cat: 'recovery', desc: 'Wind down your body after intense rehearsal or performance with this recovery plan.', emoji: '🧘', type: 'Guide' },
  { title: '5 Common Dance Injuries & How to Avoid Them', cat: 'tips', desc: 'Dr. Cacciotti breaks down the most frequent injuries seen in dancers and how prevention works.', emoji: '📋', type: 'Article' },
  { title: 'Ankle Strengthening Program', cat: 'strength', desc: '4-week progressive ankle stability program for ballet and contemporary dancers.', emoji: '🦶', type: 'Program' },
  { title: 'Thoracic Spine Mobility Flow', cat: 'mobility', desc: 'Improve your backbends and upper back range of motion with this daily flow.', emoji: '🔄', type: 'Video' },
  { title: 'Foam Rolling for Dancers', cat: 'recovery', desc: 'Targeted foam rolling sequences to release tension in key muscle groups.', emoji: '🎯', type: 'Video' },
  { title: 'Nutrition Tips for Active Dancers', cat: 'tips', desc: 'Simple, evidence-based nutrition guidance to fuel performance and aid recovery.', emoji: '🥗', type: 'Article' },
];

const resourcesGrid = document.getElementById('resourcesGrid');
function renderResources(filter = 'all', query = '') {
  resourcesGrid.innerHTML = '';
  resourcesData.filter(r => (filter === 'all' || r.cat === filter) && (r.title.toLowerCase().includes(query) || r.desc.toLowerCase().includes(query)))
    .forEach(r => {
      const card = document.createElement('div'); card.className = 'resource-card';
      card.innerHTML = `<div class="resource-thumb"><span>${r.emoji}</span><span class="resource-type">${r.type}</span></div>
        <div class="resource-body"><h4>${r.title}</h4><p>${r.desc}</p></div>`;
      resourcesGrid.appendChild(card);
    });
}
renderResources();

let activeFilter = 'all';
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    renderResources(activeFilter, document.getElementById('resourceSearch').value.toLowerCase());
  });
});
document.getElementById('resourceSearch').addEventListener('input', e => {
  renderResources(activeFilter, e.target.value.toLowerCase());
});

/* ===== GALLERY / LIGHTBOX ===== */
const galleryImages = [
  { src: 'images/dance_performance.png', label: 'Performance' },
  { src: 'images/dance_workshop.png', label: 'Workshop' },
  { src: 'images/kaylee_portrait.png', label: 'Portrait' },
  { src: 'images/chiro_session.png', label: 'Chiropractic' },
  { src: 'images/hero_bg.png', label: 'On Stage' },
  { src: 'images/dance_workshop.png', label: 'Masterclass' },
  { src: 'images/dance_performance.png', label: 'Convention' },
  { src: 'images/chiro_session.png', label: 'Clinical' },
];

const masonryGrid = document.getElementById('masonryGrid');
galleryImages.forEach((img, i) => {
  const item = document.createElement('div'); item.className = 'masonry-item';
  item.innerHTML = `<img src="${img.src}" alt="${img.label}" loading="lazy"/><span class="gallery-label">${img.label}</span>`;
  item.addEventListener('click', () => openLightbox(i));
  masonryGrid.appendChild(item);
});

let lbIndex = 0;
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lightboxImg');
function openLightbox(i) { lbIndex = i; lbImg.src = galleryImages[i].src; lbImg.alt = galleryImages[i].label; lightbox.classList.add('open'); document.body.style.overflow = 'hidden'; }
document.getElementById('lightboxClose').addEventListener('click', () => { lightbox.classList.remove('open'); document.body.style.overflow = ''; });
document.getElementById('lightboxPrev').addEventListener('click', () => { lbIndex = (lbIndex - 1 + galleryImages.length) % galleryImages.length; lbImg.src = galleryImages[lbIndex].src; lbImg.alt = galleryImages[lbIndex].label; });
document.getElementById('lightboxNext').addEventListener('click', () => { lbIndex = (lbIndex + 1) % galleryImages.length; lbImg.src = galleryImages[lbIndex].src; lbImg.alt = galleryImages[lbIndex].label; });
lightbox.addEventListener('click', e => { if (e.target === lightbox) { lightbox.classList.remove('open'); document.body.style.overflow = ''; } });
document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'ArrowLeft') document.getElementById('lightboxPrev').click();
  if (e.key === 'ArrowRight') document.getElementById('lightboxNext').click();
  if (e.key === 'Escape') { lightbox.classList.remove('open'); document.body.style.overflow = ''; }
});

/* ===== CONTACT FORM ===== */
document.getElementById('contactForm').addEventListener('submit', async e => {
  e.preventDefault();
  const btn = document.getElementById('cfSubmit'); btn.textContent = 'Sending…'; btn.disabled = true;
  const fb = document.getElementById('cfFeedback'); fb.className = 'form-feedback';
  const data = Object.fromEntries(new FormData(e.target));
  try {
    const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    const json = await res.json();
    fb.textContent = json.message; fb.className = json.success ? 'form-feedback success' : 'form-feedback error';
    if (json.success) e.target.reset();
  } catch { fb.textContent = 'Something went wrong. Please try again.'; fb.className = 'form-feedback error'; }
  btn.textContent = 'Send Message'; btn.disabled = false;
});

/* ===== BOOKING FORM ===== */
document.getElementById('bookingForm').addEventListener('submit', async e => {
  e.preventDefault();
  const btn = e.target.querySelector('[type=submit]'); btn.textContent = 'Sending…'; btn.disabled = true;
  const fb = document.getElementById('bookFeedback'); fb.className = 'form-feedback';
  const data = Object.fromEntries(new FormData(e.target));
  try {
    const res = await fetch('/api/booking', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    const json = await res.json();
    fb.textContent = json.message; fb.className = json.success ? 'form-feedback success' : 'form-feedback error';
    if (json.success) { e.target.reset(); setTimeout(() => closeModal('bookingModal'), 2500); }
  } catch { fb.textContent = 'Something went wrong. Please try again.'; fb.className = 'form-feedback error'; }
  btn.textContent = 'Request Booking'; btn.disabled = false;
});

/* ===== EVENT REGISTER FORM ===== */
document.getElementById('eventRegForm').addEventListener('submit', async e => {
  e.preventDefault();
  const btn = e.target.querySelector('[type=submit]'); btn.textContent = 'Registering…'; btn.disabled = true;
  const fb = document.getElementById('eventFeedback'); fb.className = 'form-feedback';
  const data = Object.fromEntries(new FormData(e.target));
  try {
    const res = await fetch('/api/event-register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    const json = await res.json();
    fb.textContent = json.message; fb.className = json.success ? 'form-feedback success' : 'form-feedback error';
    if (json.success) { e.target.reset(); setTimeout(() => closeModal('eventModal'), 2500); }
  } catch { fb.textContent = 'Something went wrong. Please try again.'; fb.className = 'form-feedback error'; }
  btn.textContent = 'Register Now'; btn.disabled = false;
});

/* ===== NEWSLETTER ===== */
document.getElementById('newsletterForm').addEventListener('submit', async e => {
  e.preventDefault();
  const btn = e.target.querySelector('[type=submit]'); btn.textContent = '…'; btn.disabled = true;
  const data = Object.fromEntries(new FormData(e.target));
  try {
    const res = await fetch('/api/newsletter', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    const json = await res.json();
    btn.textContent = json.success ? '✓ Subscribed!' : 'Error';
    btn.style.background = json.success ? '#4a9' : '#c55';
    if (json.success) e.target.reset();
  } catch { btn.textContent = 'Error'; btn.style.background = '#c55'; }
});

/* ===== FOOTER YEAR ===== */
document.getElementById('footerYear').textContent = new Date().getFullYear();

/* ===== ACTIVE NAV LINK ON SCROLL ===== */
const sections = document.querySelectorAll('section[id]');
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      document.querySelectorAll('.nav-links a').forEach(a => { a.style.color = ''; });
      const link = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
      if (link) link.style.color = 'var(--gold)';
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(s => sectionObserver.observe(s));
