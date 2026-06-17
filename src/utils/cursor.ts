export function initCursor() {
  const cursor = document.getElementById('cursor');
  if (!cursor) return;

  // Only on desktop
  if (window.matchMedia('(hover: none)').matches) {
    cursor.style.display = 'none';
    return;
  }

  let mouseX = 0;
  let mouseY = 0;
  let cursorX = 0;
  let cursorY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Hover detection
  const interactiveElements = document.querySelectorAll('a, button, .campaign-poster, .polaroid, .relic, .city-block');

  interactiveElements.forEach((el) => {
    el.addEventListener('mouseenter', () => cursor.classList.add('cursor--hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('cursor--hover'));
  });

  // Smooth follow
  const el = cursor;
  function animate() {
    cursorX += (mouseX - cursorX) * 0.15;
    cursorY += (mouseY - cursorY) * 0.15;
    el.style.left = `${cursorX}px`;
    el.style.top = `${cursorY}px`;
    requestAnimationFrame(animate);
  }

  animate();
}
