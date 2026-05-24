/* ============================================
   Lojão das Cozinhas — Catálogo Animado
   ============================================ */

const WA = 'https://wa.me/5511914859006';

// ---------- Catálogo de produtos ----------
const PRODUCTS = [
  {
    id: 'cald-200',
    cat: 'caldeirao',
    catLabel: 'Caldeirão',
    name: 'Caldeirão a Gás 200 Litros',
    desc: 'Aço inox 304, queimador duplo, torneira de descarga.',
    price: 'Sob consulta',
    badge: { type: 'hot', label: 'Mais vendido' },
    specs: ['Capacidade 200L', 'Aço inox 304', 'Queimador duplo de alta pressão', 'Torneira de descarga 1¼"', 'Tampa basculante'],
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 28h40"/><path d="M16 28v22a4 4 0 0 0 4 4h24a4 4 0 0 0 4-4V28"/><path d="M20 28V18a12 12 0 0 1 24 0v10"/><path d="M26 12c0-2 1-4 3-5"/><path d="M36 12c0-2 1-4 3-5"/><circle cx="32" cy="42" r="3"/></svg>`
  },
  {
    id: 'cald-300',
    cat: 'caldeirao',
    catLabel: 'Caldeirão',
    name: 'Caldeirão a Gás 300 Litros',
    desc: 'Ideal para alta produção. Acompanha base reforçada.',
    price: 'Sob consulta',
    badge: { type: 'hot', label: 'Mais vendido' },
    specs: ['Capacidade 300L', 'Aço inox 304', 'Base reforçada', 'Isolamento térmico em lã de rocha', 'Termômetro integrado'],
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 28h44"/><path d="M14 28v22a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4V28"/><path d="M18 28V18a14 14 0 0 1 28 0v10"/><path d="M24 12c0-2 1-4 3-5"/><path d="M37 12c0-2 1-4 3-5"/></svg>`
  },
  {
    id: 'cald-500',
    cat: 'caldeirao',
    catLabel: 'Caldeirão',
    name: 'Caldeirão a Gás 500 Litros',
    desc: 'Grande capacidade para refeitórios e indústrias.',
    price: 'Sob consulta',
    badge: { type: 'new', label: 'Novo' },
    specs: ['Capacidade 500L', 'Aço inox 304', 'Mexedor opcional', '6 queimadores de alta pressão', 'Sistema de segurança termopar'],
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 28h48"/><path d="M12 28v22a4 4 0 0 0 4 4h32a4 4 0 0 0 4-4V28"/><path d="M16 28V18a16 16 0 0 1 32 0v10"/></svg>`
  },
  {
    id: 'mesa-180',
    cat: 'mesa',
    catLabel: 'Mesa Inox',
    name: 'Mesa em Inox 1,80m com Espelho',
    desc: 'Tampo reforçado em inox 304 e prateleira inferior.',
    price: 'Sob consulta',
    badge: { type: 'stock', label: 'Pronta entrega' },
    specs: ['1,80 x 0,70m', 'Aço inox 304', 'Espelho de 10cm', 'Prateleira inferior gradeada', 'Pés com sapata niveladora'],
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="18" width="52" height="6" rx="1"/><path d="M6 14h52"/><path d="M10 24v32"/><path d="M54 24v32"/><path d="M10 42h44"/><path d="M16 56v4"/><path d="M48 56v4"/></svg>`
  },
  {
    id: 'mesa-gab',
    cat: 'mesa',
    catLabel: 'Mesa Inox',
    name: 'Mesa com Gabinete Fechado',
    desc: 'Armazenamento e bancada em uma única peça.',
    price: 'Sob consulta',
    specs: ['1,50 x 0,70m', 'Portas de correr', 'Aço inox 430', 'Prateleira interna', 'Tampo reforçado'],
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="16" width="48" height="40" rx="2"/><path d="M8 22h48"/><path d="M32 22v34"/><path d="M14 38h6"/><path d="M44 38h6"/></svg>`
  },
  {
    id: 'mesa-cent',
    cat: 'mesa',
    catLabel: 'Mesa Inox',
    name: 'Mesa Central 2,00m',
    desc: 'Bancada central para preparo e finalização.',
    price: 'Sob consulta',
    specs: ['2,00 x 0,80m', 'Aço inox 304', 'Estrutura tubular', 'Prateleira inferior', 'Acabamento escovado'],
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="22" width="56" height="6" rx="1"/><path d="M8 28v28"/><path d="M56 28v28"/><path d="M8 44h48"/><path d="M12 56v4"/><path d="M52 56v4"/></svg>`
  },
  {
    id: 'pia-1c',
    cat: 'pia',
    catLabel: 'Pia',
    name: 'Pia 1 Cuba 1,20m',
    desc: 'Cuba estampada profunda em aço inox.',
    price: 'Sob consulta',
    badge: { type: 'stock', label: 'Pronta entrega' },
    specs: ['1,20 x 0,70m', 'Cuba 50x40x30cm', 'Aço inox 304', 'Espelho de 30cm', 'Furos para misturador'],
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="22" width="52" height="22" rx="2"/><path d="M6 44v12"/><path d="M58 44v12"/><circle cx="32" cy="32" r="6"/><path d="M30 18v4"/><path d="M34 18v4"/><path d="M32 14v4"/></svg>`
  },
  {
    id: 'pia-2c',
    cat: 'pia',
    catLabel: 'Pia',
    name: 'Pia 2 Cubas com Bancada',
    desc: 'Bancada lateral integrada para preparo.',
    price: 'Sob consulta',
    badge: { type: 'hot', label: 'Mais vendido' },
    specs: ['1,80 x 0,70m', '2 cubas 40x40cm', 'Bancada de 60cm', 'Aço inox 304', 'Sifão e válvula inclusos'],
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="22" width="56" height="22" rx="2"/><path d="M4 44v12"/><path d="M60 44v12"/><circle cx="20" cy="32" r="5"/><circle cx="40" cy="32" r="5"/></svg>`
  },
  {
    id: 'pia-3c',
    cat: 'pia',
    catLabel: 'Pia',
    name: 'Pia 3 Cubas Industrial',
    desc: 'Para lavagem, enxágue e sanitização.',
    price: 'Sob consulta',
    specs: ['2,40 x 0,70m', '3 cubas 50x50cm', 'Aço inox 304', 'Espelho de 40cm', 'Pés niveladores'],
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="22" width="60" height="22" rx="2"/><path d="M2 44v12"/><path d="M62 44v12"/><circle cx="14" cy="32" r="4.5"/><circle cx="32" cy="32" r="4.5"/><circle cx="50" cy="32" r="4.5"/></svg>`
  },
  {
    id: 'carro-det',
    cat: 'carro',
    catLabel: 'Carro',
    name: 'Carro de Detritos 200L',
    desc: 'Tampa basculante e pedal de acionamento.',
    price: 'Sob consulta',
    specs: ['Capacidade 200L', 'Aço inox 304', 'Rodízios 4" reforçados', 'Pedal frontal', 'Tampa anti-odor'],
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 16h36l-3 30H17z"/><path d="M14 16l-2-6h-4"/><circle cx="22" cy="54" r="4"/><circle cx="42" cy="54" r="4"/></svg>`
  },
  {
    id: 'carro-plat',
    cat: 'carro',
    catLabel: 'Carro',
    name: 'Carro Plataforma 90x60',
    desc: 'Transporte pesado com plataforma reforçada.',
    price: 'Sob consulta',
    badge: { type: 'stock', label: 'Pronta entrega' },
    specs: ['90 x 60cm', 'Capacidade 250kg', 'Aço inox 304', 'Rodízios giratórios com freio', 'Alça ergonômica'],
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="20" width="50" height="6" rx="1"/><path d="M6 26v6"/><path d="M56 26v6"/><circle cx="14" cy="40" r="5"/><circle cx="48" cy="40" r="5"/><path d="M56 20l4-12"/></svg>`
  },
  {
    id: 'carro-aux',
    cat: 'carro',
    catLabel: 'Carro',
    name: 'Carro Auxiliar 3 Prateleiras',
    desc: 'Versátil para hotelaria e cozinhas profissionais.',
    price: 'Sob consulta',
    specs: ['80 x 50cm', '3 prateleiras', 'Aço inox 304', 'Alças laterais', 'Rodízios silenciosos'],
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="10" width="44" height="40" rx="1"/><path d="M10 24h44"/><path d="M10 38h44"/><circle cx="18" cy="56" r="3"/><circle cx="46" cy="56" r="3"/></svg>`
  },
  {
    id: 'estante-grad',
    cat: 'estante',
    catLabel: 'Estante',
    name: 'Estante Gradeada 4 Prateleiras',
    desc: 'Ventilação total para armazenamento higiênico.',
    price: 'Sob consulta',
    specs: ['1,50 x 0,50 x 1,80m', '4 prateleiras', 'Aço inox 304', 'Pés niveladores', 'Capacidade 80kg por prateleira'],
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="6" width="44" height="52" rx="1"/><path d="M10 18h44"/><path d="M10 30h44"/><path d="M10 42h44"/><path d="M10 54h44"/><path d="M18 18v-12"/><path d="M46 18v-12"/></svg>`
  },
  {
    id: 'estante-lisa',
    cat: 'estante',
    catLabel: 'Estante',
    name: 'Estante Lisa 5 Prateleiras',
    desc: 'Para utensílios, panelas e itens delicados.',
    price: 'Sob consulta',
    specs: ['1,20 x 0,50 x 2,00m', '5 prateleiras lisas', 'Aço inox 430', 'Cantos arredondados', 'Sapatas reguláveis'],
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="12" y="6" width="40" height="52" rx="1"/><path d="M12 16h40"/><path d="M12 26h40"/><path d="M12 36h40"/><path d="M12 46h40"/><path d="M12 56h40"/></svg>`
  },
  {
    id: 'fogao-6b',
    cat: 'fogao',
    catLabel: 'Fogão',
    name: 'Fogão Industrial 6 Bocas',
    desc: 'Alta pressão, com forno e chapa.',
    price: 'Sob consulta',
    badge: { type: 'hot', label: 'Mais vendido' },
    specs: ['6 bocas duplas', 'Forno 70L', 'Chapa lateral 30cm', 'Acionamento por válvula', 'Aço carbono pintado + inox'],
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="10" width="52" height="44" rx="2"/><circle cx="20" cy="24" r="4"/><circle cx="44" cy="24" r="4"/><circle cx="20" cy="40" r="4"/><circle cx="44" cy="40" r="4"/><circle cx="32" cy="24" r="4"/><circle cx="32" cy="40" r="4"/></svg>`
  },
  {
    id: 'fogao-4b',
    cat: 'fogao',
    catLabel: 'Fogão',
    name: 'Fogão Industrial 4 Bocas',
    desc: 'Compacto e potente, ideal para cozinhas menores.',
    price: 'Sob consulta',
    specs: ['4 bocas simples', 'Banqueta', 'Aço carbono', 'Alta pressão', 'Bandeja coletora removível'],
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="12" width="44" height="40" rx="2"/><circle cx="22" cy="26" r="4"/><circle cx="42" cy="26" r="4"/><circle cx="22" cy="40" r="4"/><circle cx="42" cy="40" r="4"/></svg>`
  },
  {
    id: 'forno-comb',
    cat: 'forno',
    catLabel: 'Forno',
    name: 'Forno Combinado 10 GNs',
    desc: 'Vapor + ar quente para múltiplos preparos.',
    price: 'Sob consulta',
    badge: { type: 'new', label: 'Novo' },
    specs: ['10 GNs 1/1', 'Painel digital', 'Sonda de temperatura', 'Auto-limpeza', 'Bivolt 220v'],
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="48" height="48" rx="3"/><rect x="14" y="18" width="36" height="30" rx="2"/><circle cx="44" cy="13" r="1.5"/><path d="M18 25h28"/><path d="M18 33h28"/><path d="M18 41h28"/></svg>`
  },
  {
    id: 'forno-lastro',
    cat: 'forno',
    catLabel: 'Forno',
    name: 'Forno de Lastro 2 Câmaras',
    desc: 'Pizzas, pães e assados de alta qualidade.',
    price: 'Sob consulta',
    specs: ['2 câmaras independentes', 'Pedra refratária', 'Até 350°C', 'Iluminação interna', 'Termostato analógico'],
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="8" width="52" height="48" rx="2"/><path d="M6 32h52"/><rect x="12" y="14" width="40" height="14" rx="1"/><rect x="12" y="36" width="40" height="14" rx="1"/></svg>`
  },
  {
    id: 'coifa-150',
    cat: 'coifa',
    catLabel: 'Coifa',
    name: 'Coifa Industrial 1,50m',
    desc: 'Exaustão profissional com filtros laváveis.',
    price: 'Sob consulta',
    specs: ['1,50 x 0,90m', 'Aço inox 430', 'Filtros aluminizados', 'Iluminação LED', 'Sistema modular'],
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 32h48l-6-20H14z"/><path d="M8 32v12h48v-12"/><path d="M20 44v6"/><path d="M44 44v6"/><circle cx="32" cy="22" r="2"/></svg>`
  },
  {
    id: 'coifa-200',
    cat: 'coifa',
    catLabel: 'Coifa',
    name: 'Coifa Central 2,00m',
    desc: 'Para ilhas de cozinha e fogões centrais.',
    price: 'Sob consulta',
    badge: { type: 'new', label: 'Novo' },
    specs: ['2,00 x 1,20m', 'Aço inox 304', 'Iluminação LED 360°', '4 filtros laváveis', 'Calha coletora de gordura'],
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 30h52l-4-18H10z"/><path d="M6 30v14h52v-14"/><path d="M18 44v6"/><path d="M46 44v6"/></svg>`
  }
];

// ---------- Render produtos ----------
const grid = document.getElementById('productsGrid');
const emptyState = document.getElementById('emptyState');

function renderProducts(list) {
  grid.innerHTML = '';
  if (list.length === 0) {
    emptyState.hidden = false;
    return;
  }
  emptyState.hidden = true;

  list.forEach((p, i) => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.style.animationDelay = `${Math.min(i * 50, 600)}ms`;
    card.setAttribute('data-id', p.id);

    const badgeHtml = p.badge
      ? `<span class="product-badge badge-${p.badge.type}">${p.badge.label}</span>`
      : '';

    card.innerHTML = `
      ${badgeHtml}
      <div class="product-visual">${p.icon}</div>
      <div class="product-body">
        <span class="product-cat">${p.catLabel}</span>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="product-foot">
          <div class="product-price">
            <span>A partir de</span>
            <strong>${p.price}</strong>
          </div>
          <span class="product-more" aria-hidden="true">+</span>
        </div>
      </div>
    `;
    card.addEventListener('click', () => openModal(p));
    grid.appendChild(card);
  });
}

renderProducts(PRODUCTS);

// ---------- Filtros e busca ----------
let activeFilter = 'all';
let searchQuery = '';

function applyFilters() {
  let list = PRODUCTS;
  if (activeFilter !== 'all') {
    list = list.filter(p => p.cat === activeFilter);
  }
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.catLabel.toLowerCase().includes(q)
    );
  }
  renderProducts(list);
}

const chips = document.querySelectorAll('.chip');
chips.forEach(c => {
  c.addEventListener('click', () => {
    chips.forEach(x => x.classList.remove('active'));
    c.classList.add('active');
    activeFilter = c.dataset.filter;
    applyFilters();
    document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

const searchInput = document.getElementById('searchInput');
let searchTimer;
searchInput.addEventListener('input', e => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    searchQuery = e.target.value.trim();
    applyFilters();
  }, 180);
});

// Cards de categoria também filtram
document.querySelectorAll('.cat-card').forEach(c => {
  c.addEventListener('click', () => {
    const target = c.dataset.cat;
    activeFilter = target;
    chips.forEach(x => x.classList.toggle('active', x.dataset.filter === target));
    applyFilters();
    document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ---------- Modal ----------
const modal = document.getElementById('productModal');
const modalVisual = document.getElementById('modalVisual');
const modalCat = document.getElementById('modalCat');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalSpecs = document.getElementById('modalSpecs');
const modalWA = document.getElementById('modalWA');

function openModal(p) {
  modalVisual.innerHTML = p.icon;
  modalCat.textContent = p.catLabel;
  modalTitle.textContent = p.name;
  modalDesc.textContent = p.desc;
  modalSpecs.innerHTML = p.specs.map(s => `<li>${s}</li>`).join('');
  modalWA.href = `${WA}?text=${encodeURIComponent('Olá! Gostaria de um orçamento para: ' + p.name)}`;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
modal.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeModal));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ---------- Navbar scroll ----------
const nav = document.getElementById('nav');
const scrollProgress = document.querySelector('.scroll-progress');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
  const h = document.documentElement.scrollHeight - window.innerHeight;
  const p = Math.min(100, (window.scrollY / h) * 100);
  scrollProgress.style.width = p + '%';
}, { passive: true });

// ---------- Menu mobile ----------
const burger = document.getElementById('navBurger');
const navMobile = document.getElementById('navMobile');
burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  navMobile.classList.toggle('open');
});
navMobile.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  burger.classList.remove('open');
  navMobile.classList.remove('open');
}));

// ---------- Scroll reveal ----------
const io = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      const delay = en.target.dataset.animDelay || 0;
      setTimeout(() => en.target.classList.add('in'), delay);
      io.unobserve(en.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('[data-anim]').forEach(el => io.observe(el));

// ---------- Counters ----------
function animateCounter(el) {
  const target = parseInt(el.dataset.count, 10);
  const suffix = el.dataset.suffix || '';
  const duration = 1500;
  const start = performance.now();
  function tick(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const val = Math.round(target * eased);
    el.textContent = val.toLocaleString('pt-BR') + (target >= 1000 && t === 1 ? '+' : (t === 1 ? suffix : suffix));
    if (target >= 1000 && t < 1) {
      el.textContent = val.toLocaleString('pt-BR');
    }
    if (t < 1) requestAnimationFrame(tick);
    else {
      if (target >= 1000) el.textContent = val.toLocaleString('pt-BR') + '+';
      else el.textContent = val + suffix;
    }
  }
  requestAnimationFrame(tick);
}
const counterIO = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      animateCounter(en.target);
      counterIO.unobserve(en.target);
    }
  });
}, { threshold: 0.4 });
document.querySelectorAll('[data-count]').forEach(el => counterIO.observe(el));

// ---------- Cursor glow ----------
const cursor = document.querySelector('.cursor-glow');
if (cursor && window.matchMedia('(hover: hover)').matches) {
  let mouseX = 0, mouseY = 0, curX = 0, curY = 0;
  document.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });
  function loop() {
    curX += (mouseX - curX) * 0.12;
    curY += (mouseY - curY) * 0.12;
    cursor.style.left = curX + 'px';
    cursor.style.top = curY + 'px';
    requestAnimationFrame(loop);
  }
  loop();
}

// ---------- Tilt cards (hero) ----------
document.querySelectorAll('[data-tilt]').forEach(el => {
  el.addEventListener('mousemove', (e) => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `translateY(-8px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
  });
  el.addEventListener('mouseleave', () => { el.style.transform = ''; });
});

// ---------- Ano no footer ----------
document.getElementById('year').textContent = new Date().getFullYear();

// ---------- Smooth scroll para todos os links ----------
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id.length > 1) {
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        const offset = 60;
        const y = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  });
});
