/* =========================
   GALERIA (DESATIVADA)
========================= */
const cards = document.querySelectorAll('.experience-card');
const modal = document.getElementById('galleryModal');
const images = document.querySelectorAll('.modal-image');
const closeBtn = document.querySelector('.modal-close');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');

let currentIndex = 0;

function showImage(index) {
  images.forEach(img => img.classList.remove('active'));
  if (images[index]) {
    images[index].classList.add('active');
  }
}

cards.forEach(card => {
  card.addEventListener('click', (e) => {
    e.preventDefault();
  });
});

if (closeBtn && modal) {
  closeBtn.addEventListener('click', () => {
    modal.classList.remove('active');
  });
}

if (nextBtn) {
  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
  });
}

if (prevBtn) {
  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage(currentIndex);
  });
}

if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });
}

/* =========================
   HEADER — SCROLL
========================= */
const header = document.getElementById('mainHeader');

window.addEventListener('scroll', () => {
  if (!header) return;

  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

/* =========================
   CONTADORES — NOSSOS RESULTADOS
========================= */
const counters = document.querySelectorAll('.counter');

const animateCounter = (counter) => {
  const target = Number(counter.dataset.target);
  const prefix = counter.dataset.prefix || '';
  const suffix = counter.dataset.suffix || '';
  const duration = 1500;
  const startTime = performance.now();

  const update = (time) => {
    const progress = Math.min((time - startTime) / duration, 1);
    const value = Math.floor(progress * target);
    counter.textContent = `${prefix}${value}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      counter.textContent = `${prefix}${target}${suffix}`;
    }
  };

  requestAnimationFrame(update);
};

const counterObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

counters.forEach(counter => counterObserver.observe(counter));

/* =========================
   MENU MOBILE
========================= */
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });
}

/* =========================
   ANIMAÇÃO DE ENTRADA — TÍTULOS
========================= */
const animatedTitles = document.querySelectorAll('.animate-title');

const titleObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.4 }
);

animatedTitles.forEach(title => titleObserver.observe(title));

/* =========================
   ANIMAÇÃO DE SUBIDA — FEATURES
========================= */
const animatedUps = document.querySelectorAll('.animate-up');

const upObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = `${index * 0.15}s`;
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);

animatedUps.forEach(item => upObserver.observe(item));
