const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu');
  nav.classList.toggle('is-open', !isOpen);
  document.body.classList.toggle('menu-open', !isOpen);
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
    document.body.classList.remove('menu-open');
  });
});

document.querySelectorAll('.accordion__item button').forEach((button) => {
  button.addEventListener('click', () => {
    const item = button.closest('.accordion__item');
    const content = item.querySelector('.accordion__content');
    const wasOpen = item.classList.contains('is-open');

    document.querySelectorAll('.accordion__item').forEach((otherItem) => {
      otherItem.classList.remove('is-open');
      otherItem.querySelector('button').setAttribute('aria-expanded', 'false');
      otherItem.querySelector('button b').textContent = '+';
      otherItem.querySelector('.accordion__content').style.maxHeight = null;
    });

    if (!wasOpen) {
      item.classList.add('is-open');
      button.setAttribute('aria-expanded', 'true');
      button.querySelector('b').textContent = '−';
      content.style.maxHeight = `${content.scrollHeight}px`;
    }
  });
});

const firstAccordion = document.querySelector('.accordion__item.is-open .accordion__content');
if (firstAccordion) firstAccordion.style.maxHeight = `${firstAccordion.scrollHeight}px`;

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.13 });

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
document.getElementById('current-year').textContent = new Date().getFullYear();
