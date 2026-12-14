import './style.css';
import { inject } from '@vercel/analytics';

inject();

const WHATSAPP_NUMBER = '5522992215762';
const CLINIC_ADDRESS = 'Rua Arnóbio Francisco de Freitas, 60 - Loja 2, Jardim Vila da Prata, Barra de São João, Casimiro de Abreu - RJ, CEP 28880-000';

const TRIAGE_PROFILES = {
  coluna: {
    label: 'dores nas costas, coluna ou pescoço',
    title: 'Fisioterapia Individualizada & R.P.G.',
    description:
      'Avaliamos a origem real da sua dor na coluna ou cervical para aliviar a tensão desde as primeiras sessões e realinhar sua postura com segurança.',
    tags: ['Avaliação personalizada', 'Horário marcado', 'Alívio progressivo da dor'],
  },
  articulacoes: {
    label: 'dores articulares, joelho ou pós-operatório',
    title: 'Hidroterapia em Piscina Aquecida + Fisioterapia',
    description:
      'Na água aquecida, o impacto sobre joelhos, quadris e articulações diminui drasticamente, acelerando sua recuperação com muito mais conforto.',
    tags: ['Piscina aquecida', 'Baixo impacto', 'Supervisão especializada'],
  },
  postura: {
    label: 'postura, fortalecimento e flexibilidade',
    title: 'Pilates com Aparelhos & R.P.G.',
    description:
      'Fortalecimento profundo, consciência corporal e alinhamento postural no nosso estúdio completo com Reformer e Cadillac, conduzido por fisioterapeutas.',
    tags: ['Estúdio equipado', 'Fortalecimento seguro', 'Prevenção de lesões'],
  },
  estresse: {
    label: 'dores crônicas, tensão ou estresse',
    title: 'Acupuntura & Fisioterapia Integrativa',
    description:
      'Combinação ideal para aliviar dores persistentes, pontos de tensão muscular, enxaquecas e estresse de forma natural e acolhedora.',
    tags: ['Alívio natural', 'Equilíbrio corporal', 'Sessões individuais'],
  },
  hidro: {
    label: 'exercício sem impacto na piscina aquecida',
    title: 'Hidroginástica & Hidroterapia',
    description:
      'Movimente o corpo inteiro com prazer, melhore a circulação e ganhe disposição em nossa piscina aquecida, protegendo suas articulações.',
    tags: ['Água aquecida o ano todo', 'Melhora a circulação', 'Sem impacto'],
  },
  estetica: {
    label: 'estética facial, corporal e autoestima',
    title: 'Estética Facial & Corporal com Olhar Clínico',
    description:
      'Protocolos seguros e personalizados para cuidar da pele, reduzir inchaços e valorizar seu bem-estar e sua autoestima com acompanhamento profissional.',
    tags: ['Cuidado facial e corporal', 'Ambiente acolhedor', 'Atendimento individual'],
  },
};

document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  initScrollSpy();
  initClinicStatus();
  initScrollReveal();
  initMobileMenu();
  initInteractiveTriage();
  initFaqAccordion();
  initCopyAddress();
});

function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  const progressBar = document.querySelector('[data-scroll-progress]');
  if (!navbar) return;

  const update = () => {
    const scrollY = window.scrollY;
    navbar.classList.toggle('scrolled', scrollY > 24);

    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
    }
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

function initScrollSpy() {
  const links = Array.from(document.querySelectorAll('[data-nav-link]'));
  if (!links.length || !('IntersectionObserver' in window)) return;

  const sections = links
    .map((link) => {
      const id = link.getAttribute('href')?.slice(1);
      const section = id ? document.getElementById(id) : null;
      return section ? { link, section } : null;
    })
    .filter(Boolean);

  if (!sections.length) return;

  const setActive = (activeLink) => {
    links.forEach((link) => {
      const isMatch = link === activeLink;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (visible) {
        const match = sections.find((item) => item.section === visible.target);
        if (match) setActive(match.link);
      }
    },
    { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] }
  );

  sections.forEach(({ section }) => observer.observe(section));
}

function initClinicStatus() {
  const statusEls = document.querySelectorAll('[data-clinic-status]');
  const dotEls = document.querySelectorAll('[data-clinic-dot]');
  if (!statusEls.length) return;

  // Compute current time in America/Sao_Paulo (Brasília time)
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Sao_Paulo',
      weekday: 'short',
      hour: 'numeric',
      hour12: false,
    }).formatToParts(now);

    const weekday = parts.find((p) => p.type === 'weekday')?.value ?? '';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? -1);
    const isWeekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(weekday);
    const isOpen = isWeekday && hour >= 8 && hour < 19;

    const text = isOpen
      ? 'Aberto agora · Seg a Sex, 08h às 19h'
      : 'Seg a Sex · 08h às 19h · Hora marcada';

    statusEls.forEach((el) => {
      el.textContent = text;
    });
    dotEls.forEach((dot) => {
      dot.classList.toggle('is-closed', !isOpen);
    });
  } catch {
    statusEls.forEach((el) => {
      el.textContent = 'Seg a Sex · 08h às 19h';
    });
  }
}

function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -32px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
}

function initMobileMenu() {
  const btn = document.querySelector('.mobile-menu-btn');
  const closeBtn = document.querySelector('.drawer-close');
  const nav = document.querySelector('.nav-links');
  const overlay = document.querySelector('.menu-overlay');
  if (!btn || !nav || !overlay) return;

  const isOpen = () => btn.getAttribute('aria-expanded') === 'true';

  const setMenu = (open) => {
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    nav.classList.toggle('active', open);
    overlay.classList.toggle('active', open);

    const icon = btn.querySelector('i');
    if (icon) {
      icon.classList.toggle('ph-x', open);
      icon.classList.toggle('ph-list', !open);
    }
    document.body.style.overflow = open ? 'hidden' : '';
  };

  btn.addEventListener('click', () => setMenu(!isOpen()));
  closeBtn?.addEventListener('click', () => {
    setMenu(false);
    btn.focus();
  });
  overlay.addEventListener('click', () => setMenu(false));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) {
      setMenu(false);
      btn.focus();
    }
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      if (isOpen()) setMenu(false);
    });
  });
}

function initInteractiveTriage() {
  const goalButtons = document.querySelectorAll('[data-goal]');
  const planButtons = document.querySelectorAll('[data-plan]');
  const periodButtons = document.querySelectorAll('[data-period]');

  const titleEl = document.querySelector('[data-triage-title]');
  const descEl = document.querySelector('[data-triage-desc]');
  const tagsEl = document.querySelector('[data-triage-tags]');
  const previewEl = document.querySelector('[data-triage-preview]');
  const ctaEl = document.querySelector('[data-triage-cta]');

  if (!goalButtons.length || !titleEl || !descEl || !tagsEl || !previewEl || !ctaEl) return;

  const state = {
    goal: 'coluna',
    plan: 'Particular',
    period: 'manhã (08h às 12h)',
  };

  const render = () => {
    const profile = TRIAGE_PROFILES[state.goal] ?? TRIAGE_PROFILES.coluna;

    titleEl.textContent = profile.title;
    descEl.textContent = profile.description;

    tagsEl.innerHTML = '';
    profile.tags.forEach((tag) => {
      const li = document.createElement('li');
      li.textContent = tag;
      tagsEl.appendChild(li);
    });

    const planPhrase =
      state.plan === 'Particular' ? 'atendimento particular' : `convênio ${state.plan}`;
    const periodPhrase =
      state.period === 'qualquer horário disponível'
        ? 'em qualquer horário disponível'
        : `de preferência no período da ${state.period}`;
    const message = `Olá! Vim pelo site da Hidrofisio. Busco avaliação para ${profile.label} (${profile.title}), com ${planPhrase}, ${periodPhrase}. Quais horários vocês têm disponíveis?`;

    previewEl.textContent = `"${message}"`;
    ctaEl.setAttribute('href', `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`);
  };

  const bindGroup = (buttons, key, attr) => {
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((other) => {
          other.classList.remove('is-selected');
          other.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-selected');
        btn.setAttribute('aria-pressed', 'true');
        state[key] = btn.getAttribute(attr) || state[key];
        render();
      });
    });
  };

  bindGroup(goalButtons, 'goal', 'data-goal');
  bindGroup(planButtons, 'plan', 'data-plan');
  bindGroup(periodButtons, 'period', 'data-period');
  render();
}

function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-list details');
  items.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        items.forEach((other) => {
          if (other !== item) other.open = false;
        });
      }
    });
  });
}

function initCopyAddress() {
  const copyBtn = document.querySelector('[data-copy-address]');
  const toastEl = document.querySelector('[data-toast]');
  if (!copyBtn || !toastEl) return;

  let toastTimer = null;
  const showToast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2800);
  };

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(CLINIC_ADDRESS);
      showToast('Endereço copiado! Te esperamos em Barra de São João.');
    } catch {
      showToast('R. Arnóbio Francisco de Freitas, 60 - Barra de São João');
    }
  });
}
