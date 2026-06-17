import gsap from 'gsap';

export function initLoader() {
  const screen = document.getElementById('loading-screen');
  const ticket = screen?.querySelector('.loading-ticket') as HTMLElement;
  const stamp = screen?.querySelector('.ticket-stamp') as HTMLElement;

  let resolvePromise: () => void = () => {};
  const promise = new Promise<void>((resolve) => {
    resolvePromise = resolve;
  });

  if (!screen || !ticket || !stamp) {
    resolvePromise();
    return { promise };
  }

  const tl = gsap.timeline({
    onComplete: () => {
      gsap.to(screen, {
        opacity: 0,
        duration: 1.2,
        ease: 'power2.inOut',
        onComplete: () => {
          screen.style.display = 'none';
          resolvePromise();
        }
      });
    }
  });

  tl.to(ticket, {
    opacity: 1,
    scale: 1,
    duration: 1.5,
    ease: 'power3.out'
  })
  .to(stamp, {
    opacity: 1,
    duration: 0.6,
    ease: 'power2.out'
  }, '+=0.3')
  .to({}, { duration: 0.8 });

  return { promise };
}
