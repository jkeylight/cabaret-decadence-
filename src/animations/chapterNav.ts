import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initChapterNav() {
  const nav = document.getElementById('chapter-nav');
  const numberEl = nav?.querySelector('.chapter-number') as HTMLElement | null;
  const sections = document.querySelectorAll<HTMLElement>('[data-chapter]');

  if (!nav || !numberEl || sections.length === 0) return;

  // Show nav after opening
  ScrollTrigger.create({
    trigger: '#the-star',
    start: 'top 80%',
    onEnter: () => nav.classList.add('visible'),
    onLeaveBack: () => nav.classList.remove('visible'),
  });

  // Update chapter number
  sections.forEach((section) => {
    ScrollTrigger.create({
      trigger: section,
      start: 'top center',
      end: 'bottom center',
      onEnter: () => {
        gsap.to(numberEl, {
          opacity: 0,
          y: -10,
          duration: 0.3,
          onComplete: () => {
            numberEl.textContent = section.dataset.chapter ?? null;
            gsap.to(numberEl, {
              opacity: 1,
              y: 0,
              duration: 0.3,
            });
          }
        });
      },
      onEnterBack: () => {
        gsap.to(numberEl, {
          opacity: 0,
          y: 10,
          duration: 0.3,
          onComplete: () => {
            numberEl.textContent = section.dataset.chapter ?? null;
            gsap.to(numberEl, {
              opacity: 1,
              y: 0,
              duration: 0.3,
            });
          }
        });
      }
    });
  });
}
