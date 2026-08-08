// ═══ MENÚ MOBILE ═══
const burger = document.getElementById('burger');
const mnav = document.getElementById('mnav');
const moverlay = document.getElementById('moverlay');

function toggleMenu() {
  burger.classList.toggle('open');
  mnav.classList.toggle('open');
  moverlay.classList.toggle('open');
}

burger.addEventListener('click', toggleMenu);
moverlay.addEventListener('click', toggleMenu);
document.querySelectorAll('#mnav a').forEach(a => a.addEventListener('click', () => {
  if (mnav.classList.contains('open')) toggleMenu();
}));

// ═══ WHATSAPP FLOAT + VOLVER ARRIBA + HEADER TRANSPARENTE → SÓLIDO ═══
const wapFloat = document.querySelector('.wap-float');
const topFloat = document.getElementById('topFloat');
const siteHeader = document.getElementById('siteHeader');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    wapFloat.classList.add('show');
    topFloat.classList.add('show');
  } else {
    wapFloat.classList.remove('show');
    topFloat.classList.remove('show');
  }

  if (window.scrollY > 60) siteHeader.classList.add('scrolled');
  else siteHeader.classList.remove('scrolled');
});

topFloat.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ═══ REVEAL ON SCROLL (con cascade escalonado dentro de grillas) ═══
document.querySelectorAll('.creds-inner').forEach(container => {
  Array.from(container.children).forEach((el, i) => {
    if (el.classList.contains('reveal')) el.style.transitionDelay = (i * 70) + 'ms';
  });
});

// ═══ FAQ ACCORDION ═══
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const answer = item.querySelector('.faq-a');
  const isOpen = item.classList.contains('open');

  document.querySelectorAll('.faq-item.open').forEach(open => {
    if (open !== item) {
      open.classList.remove('open');
      open.querySelector('.faq-a').style.maxHeight = null;
    }
  });

  if (isOpen) {
    item.classList.remove('open');
    answer.style.maxHeight = null;
  } else {
    item.classList.add('open');
    answer.style.maxHeight = answer.scrollHeight + 'px';
  }
}

const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

// ═══ SELECT CUSTOM (Área de consulta) ═══
document.querySelectorAll('.cs').forEach(cs => {
  const nativeSelect = cs.querySelector('.cs-native');
  const trigger = cs.querySelector('.cs-trigger');
  const label = trigger.querySelector('.cs-label');
  const list = cs.querySelector('.cs-list');
  const options = list.querySelectorAll('li');

  const openList = () => {
    cs.classList.add('open');
    list.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
  };
  const closeList = () => {
    cs.classList.remove('open');
    list.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
  };

  trigger.addEventListener('click', () => {
    cs.classList.contains('open') ? closeList() : openList();
  });

  options.forEach(opt => {
    opt.addEventListener('click', () => {
      nativeSelect.value = opt.dataset.value;
      nativeSelect.dispatchEvent(new Event('change'));
      closeList();
    });
  });

  nativeSelect.addEventListener('change', () => {
    const selected = nativeSelect.options[nativeSelect.selectedIndex];
    label.textContent = selected.textContent;
    label.classList.toggle('cs-filled', !!nativeSelect.value);
    options.forEach(o => o.classList.toggle('selected', o.dataset.value === nativeSelect.value));
  });

  document.addEventListener('click', (e) => {
    if (!cs.contains(e.target)) closeList();
  });
});

// ═══ CARRUSEL DE TESTIMONIOS ═══
const testSlides = document.querySelectorAll('.test-slide');
if (testSlides.length) {
  const testTrack = document.querySelector('.test-track');
  let testIndex = 0;

  const updateTestTrackHeight = () => {
    const active = document.querySelector('.test-slide.active');
    if (active && testTrack) testTrack.style.height = active.scrollHeight + 'px';
  };

  const showTestSlide = (i) => {
    testSlides.forEach(s => s.classList.remove('active'));
    testSlides[i].classList.add('active');
    updateTestTrackHeight();
  };
  const nextTest = () => { testIndex = (testIndex + 1) % testSlides.length; showTestSlide(testIndex); };
  const prevTest = () => { testIndex = (testIndex - 1 + testSlides.length) % testSlides.length; showTestSlide(testIndex); };

  let testTimer = setInterval(nextTest, 6000);
  const resetTestTimer = () => { clearInterval(testTimer); testTimer = setInterval(nextTest, 6000); };

  document.querySelector('.test-next').addEventListener('click', () => { nextTest(); resetTestTimer(); });
  document.querySelector('.test-prev').addEventListener('click', () => { prevTest(); resetTestTimer(); });

  window.addEventListener('resize', updateTestTrackHeight);
  updateTestTrackHeight();
}
