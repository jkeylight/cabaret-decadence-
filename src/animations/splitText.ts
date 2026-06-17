import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);

export function initSplitText() {
  const elements = document.querySelectorAll<HTMLElement>('[data-split]');

  elements.forEach((el) => {
    const split = new SplitType(el, {
      types: 'chars,words',
      charClass: 'char',
    });

    gsap.fromTo(split.chars,
      {
        opacity: 0,
        y: '100%',
      },
      {
        opacity: 1,
        y: '0%',
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.02,
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        }
      }
    );
  });
}
