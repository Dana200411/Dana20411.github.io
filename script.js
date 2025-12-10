// Открытие — ТОЛЬКО так:
document.getElementById('contactModal').showModal();

// Закрытие — так:
document.getElementById('contactModal').close();

// === БУРГЕР-МЕНЮ ===
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Закрытие меню при клике по пункту
  navMenu.querySelectorAll('a, button').forEach(item => {
    item.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });
}

// === ЭФФЕКТ ПРОКРУТКИ (исчезновение меню) ===
window.addEventListener('scroll', () => {
  document.body.classList.toggle('scrolled', window.scrollY > 10);
});

// === МОДАЛЬНОЕ ОКНО ===
document.querySelectorAll('[data-modal="open"]').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('contactModal')?.showModal();
  });
});

document.querySelector('.close')?.addEventListener('click', () => {
  document.getElementById('contactModal')?.close();
});

document.getElementById('contactForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thank you!');
  e.target.reset();
  document.getElementById('contactModal')?.close();
});







