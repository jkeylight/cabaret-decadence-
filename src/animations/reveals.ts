import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initReveals() {
  const elements = document.querySelectorAll('[data-reveal]');

  elements.forEach((el) => {
    gsap.fromTo(el,
      {
        opacity: 0,
        y: 40,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el as HTMLElement,
          start: 'top 85%',
          end: 'top 50%',
          toggleActions: 'play none none reverse',
        }
      }
    );
  });

  // Opening narrative staggered reveal
  const narrativePs = document.querySelectorAll('.opening-narrative p');
  if (narrativePs.length) {
    gsap.fromTo(narrativePs,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power2.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: '.opening-narrative',
          start: 'top 70%',
        }
      }
    );
  }
}
