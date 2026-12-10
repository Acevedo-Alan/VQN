const WHATSAPP = '5493424461855';

/* ---------- Horarios ---------- */
const DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const daysEl = document.getElementById('days');
const slotsEl = document.getElementById('slots');

function slotsFor(day) {
  if (day === 5) return [{ time: '10:30', name: 'Open Box', note: 'Hasta las 12:30 hs', hi: true }];
  const list = [];
  for (let h = 8; h <= 21; h++) {
    const time = String(h).padStart(2, '0') + ':00';
    list.push({ time, name: 'CrossFit / Funcional', note: 'Musculación libre' });
    if (h === 18 && (day === 1 || day === 3)) list.push({ time: '18:00', name: 'HYROX', note: 'Clase especial', hi: true });
  }
  return list;
}

function renderSlots(day) {
  slotsEl.innerHTML = slotsFor(day).map((s, i) => `
    <div class="slot${s.hi ? ' slot--hi' : ''}" style="animation-delay:${i * 25}ms">
      <div class="slot__time">${s.time}</div>
      <div><span class="slot__name">${s.name}</span><span class="slot__note">${s.note}</span></div>
    </div>`).join('');
}

function selectDay(day) {
  daysEl.querySelectorAll('.day').forEach((b, i) => {
    b.setAttribute('aria-selected', i === day ? 'true' : 'false');
    b.tabIndex = i === day ? 0 : -1;
  });
  renderSlots(day);
}

DAYS.forEach((label, i) => {
  const b = document.createElement('button');
  b.className = 'day';
  b.type = 'button';
  b.setAttribute('role', 'tab');
  b.textContent = label;
  b.addEventListener('click', () => selectDay(i));
  daysEl.appendChild(b);
});

// Arranca en el día de hoy (domingo → lunes)
const today = new Date().getDay(); // 0 = domingo
selectDay(today === 0 ? 0 : today - 1);

/* ---------- Navegación: scroll suave + animación de llegada ---------- */
const navLinks = [...document.querySelectorAll('.nav__link')];

function setActive(id) {
  navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + id));
}

document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href').slice(1);
    const section = document.getElementById(id);
    if (!section) return;
    e.preventDefault();
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(null, '', '#' + id);
    if (a.classList.contains('nav__link')) setActive(id);
  });
});

// Marca la sección visible mientras se scrollea
const spy = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) setActive(en.target.id); });
}, { rootMargin: '-45% 0px -50% 0px' });
['inicio', 'disciplinas', 'horarios', 'planes', 'contacto'].forEach((id) => {
  const el = document.getElementById(id);
  if (el) spy.observe(el);
});

/* ---------- Menú mobile ---------- */
const nav = document.getElementById('nav');
const menuToggle = document.getElementById('menu-toggle');

function setMenu(open) {
  nav.classList.toggle('is-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
}
menuToggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
navLinks.forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

/* ---------- CTA del header y WhatsApp flotante: aparecen cuando pasan los botones del hero ---------- */
new IntersectionObserver(([en]) => {
  document.body.classList.toggle('past-hero', !en.isIntersecting && en.boundingClientRect.top < 0);
}).observe(document.getElementById('hero-ctas'));

document.getElementById('trial-link').href =
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hola! ¿Cuál es el valor de la clase de prueba?')}`;

/* ---------- Botones de planes → WhatsApp con mensaje armado ---------- */
document.querySelectorAll('[data-plan]').forEach((a) => {
  const msg = `Hola! Quiero consultar el valor del plan ${a.dataset.plan}.`;
  a.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
});

/* ---------- WhatsApp flotante: se oculta en Contacto (la sección ya tiene sus accesos a WhatsApp) ---------- */
const waFloat = document.getElementById('wa-float');
waFloat.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hola! Quiero info para probar una clase.')}`;
new IntersectionObserver(([en]) => {
  waFloat.classList.toggle('is-hidden', en.isIntersecting);
}, { rootMargin: '0px 0px -35% 0px' }).observe(document.getElementById('contacto'));

/* ---------- Copiar dirección ---------- */
const copyBtn = document.getElementById('copy-address');
copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copyBtn.dataset.address);
    copyBtn.textContent = '¡Copiada!';
  } catch {
    copyBtn.textContent = copyBtn.dataset.address;
  }
  setTimeout(() => { copyBtn.textContent = 'Copiar dirección'; }, 2000);
});

/* ---------- Formulario → WhatsApp ---------- */
document.getElementById('form').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target;
  const nombre = f.nombre.value.trim();
  const tel = f.telefono.value.trim();
  const disc = f.disciplina.value;
  const msg = `Hola! Soy ${nombre}. Quiero probar una clase de ${disc}.` + (tel ? ` Mi teléfono: ${tel}.` : '');
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
});
