// Nav blur on scroll
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Animated counters
const counters = document.querySelectorAll('.stat-num');
const animateCounter = (el) => {
  const target = parseInt(el.dataset.count, 10);
  const duration = 1600;
  const start = performance.now();
  const tick = (now) => {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.floor(target * eased);
    if (p < 1) requestAnimationFrame(tick);
    else el.textContent = target;
  };
  requestAnimationFrame(tick);
};

const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      animateCounter(e.target);
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.4 });

counters.forEach((c) => io.observe(c));

// Pause video carousel on touch (mobile)
const videoTrack = document.getElementById('videoTrack');
if (videoTrack) {
  ['touchstart', 'pointerdown'].forEach((ev) =>
    videoTrack.addEventListener(ev, () => {
      videoTrack.style.animationPlayState = 'paused';
    }, { passive: true })
  );
}
