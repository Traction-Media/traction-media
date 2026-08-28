const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14, rootMargin: '0px 0px -45px' });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 35), { passive: true });

const tilt = document.querySelector('[data-tilt]');
if (tilt && matchMedia('(pointer: fine)').matches) {
  document.querySelector('.hero-visual').addEventListener('pointermove', (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    tilt.style.animation = 'none';
    tilt.style.transform = `rotateY(${x * 20 - 10}deg) rotateX(${y * -14 + 3}deg)`;
  });
  document.querySelector('.hero-visual').addEventListener('pointerleave', () => {
    tilt.removeAttribute('style');
  });
}

document.getElementById('year').textContent = new Date().getFullYear();
