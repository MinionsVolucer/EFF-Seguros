/* ===================== HEADER scrolled ===================== */
// Páginas com hero escuro: deixa o header legível (texto/logo claros) no topo
if (document.querySelector('.page-hero')) document.body.classList.add('has-dark-hero');

const header = document.getElementById('header');
const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 30);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ===================== MENU MOBILE ===================== */
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');
navToggle.addEventListener('click', () => {
  nav.classList.toggle('open');
  navToggle.classList.toggle('active');
});
nav.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    nav.classList.remove('open');
    navToggle.classList.remove('active');
  })
);

/* ===================== REVEAL ON SCROLL (chegada + scroll) ===================== */
const revealEls = document.querySelectorAll('[data-reveal]');

revealEls.forEach(el => {
  const delay = el.dataset.delay;
  if (delay) el.style.setProperty('--d', `${delay * 0.12}s`);
});

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

revealEls.forEach(el => io.observe(el));

/* ===================== CONTADORES ANIMADOS ===================== */
const counters = document.querySelectorAll('[data-count]');
const animateCount = (el) => {
  const target = +el.dataset.count;
  const duration = 1600;
  const start = performance.now();
  const step = (now) => {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
    el.textContent = Math.floor(eased * target).toLocaleString('pt-BR');
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = target.toLocaleString('pt-BR');
  };
  requestAnimationFrame(step);
};

const counterIO = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCount(entry.target);
      counterIO.unobserve(entry.target);
    }
  });
}, { threshold: 0.6 });

counters.forEach(c => counterIO.observe(c));

/* ===================== FAQ ACCORDION ===================== */
document.querySelectorAll('.faq-q').forEach((q) => {
  q.addEventListener('click', () => {
    const item = q.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    item.parentElement.querySelectorAll('.faq-item.open').forEach((i) => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

/* ===================== CALCULADORA -> WHATSAPP ===================== */
const calcForm = document.getElementById('calcForm');
if (calcForm) {
  const PHONE = '5548991686643';
  calcForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;
    calcForm.querySelectorAll('[required]').forEach((el) => {
      const field = el.closest('.field');
      if (!el.value.trim()) { field.classList.add('invalid'); ok = false; }
      else field.classList.remove('invalid');
    });
    if (!ok) {
      const first = calcForm.querySelector('.field.invalid input, .field.invalid select');
      if (first) first.focus();
      return;
    }
    const tipo = calcForm.tipo.value;
    const valor = calcForm.valor.value.trim();
    const cidade = calcForm.cidade.value.trim();
    const whats = calcForm.whats.value.trim();
    const msg =
      `Olá! Gostaria de uma cotação de seguro.%0A%0A` +
      `*Tipo:* ${tipo}%0A` +
      (valor ? `*Valor aproximado do bem:* ${valor}%0A` : '') +
      `*Cidade:* ${cidade}%0A` +
      `*Meu WhatsApp:* ${whats}`;
    window.open(`https://api.whatsapp.com/send?phone=${PHONE}&text=${msg}`, '_blank');
  });
  // remove o estado de erro ao digitar
  calcForm.querySelectorAll('input, select').forEach((el) =>
    el.addEventListener('input', () => el.closest('.field').classList.remove('invalid'))
  );
}

/* ===================== FORMULÁRIO DE CONTATO -> WHATSAPP ===================== */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;
    contactForm.querySelectorAll('[required]').forEach((el) => {
      const field = el.closest('.field');
      if (!el.value.trim()) { field.classList.add('invalid'); ok = false; }
      else field.classList.remove('invalid');
    });
    if (!ok) return;
    const nome = contactForm.nome.value.trim();
    const assunto = contactForm.assunto.value;
    const mensagem = contactForm.mensagem.value.trim();
    const msg =
      `Olá! Meu nome é *${nome}*.%0A%0A` +
      `*Assunto:* ${assunto}%0A` +
      `*Mensagem:* ${mensagem}`;
    window.open(`https://api.whatsapp.com/send?phone=5548991686643&text=${msg}`, '_blank');
  });
  contactForm.querySelectorAll('input, select, textarea').forEach((el) =>
    el.addEventListener('input', () => el.closest('.field').classList.remove('invalid'))
  );
}

/* ===================== CARROSSEL DEPOIMENTOS ===================== */
const track = document.getElementById('track');
const dotsWrap = document.getElementById('dots');
const cards = track ? track.children.length : 0;

if (track) {
  const perView = () => (window.innerWidth <= 980 ? 1 : 2);
  let index = 0;

  const maxIndex = () => Math.max(0, cards - perView());

  const buildDots = () => {
    dotsWrap.innerHTML = '';
    // só constrói os pontos se houver mais de uma "página"
    if (maxIndex() < 1) { dotsWrap.style.display = 'none'; return; }
    dotsWrap.style.display = 'flex';
    for (let i = 0; i <= maxIndex(); i++) {
      const b = document.createElement('button');
      b.setAttribute('aria-label', `Ir para depoimento ${i + 1}`);
      b.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(b);
    }
  };

  const update = () => {
    const card = track.children[0];
    const gap = parseFloat(getComputedStyle(card).marginRight) || 28;
    const shift = (card.offsetWidth + gap) * index;
    track.style.transform = `translateX(-${shift}px)`;
    [...dotsWrap.children].forEach((d, i) => d.classList.toggle('active', i === index));
  };

  const goTo = (i) => {
    index = Math.max(0, Math.min(i, maxIndex()));
    update();
  };

  const carousel = document.getElementById('carousel');
  let auto;
  const startAuto = () => {
    if (maxIndex() < 1) return; // nada a rotacionar
    auto = setInterval(() => goTo(index >= maxIndex() ? 0 : index + 1), 5000);
  };
  startAuto();
  carousel.addEventListener('mouseenter', () => clearInterval(auto));
  carousel.addEventListener('mouseleave', startAuto);

  // suporte a swipe (touch)
  let startX = 0;
  carousel.addEventListener('touchstart', e => (startX = e.touches[0].clientX), { passive: true });
  carousel.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) goTo(diff > 0 ? index + 1 : index - 1);
  }, { passive: true });

  buildDots();
  update();
  window.addEventListener('resize', () => { buildDots(); goTo(index); });
}
