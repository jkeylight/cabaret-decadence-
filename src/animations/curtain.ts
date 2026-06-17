import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initCurtain() {
  const leftCurtain = document.querySelector('.curtain--left');
  const rightCurtain = document.querySelector('.curtain--right');
  const openingSection = document.getElementById('opening-night');

  if (!leftCurtain || !rightCurtain || !openingSection) return;

  gsap.set(leftCurtain, { x: '0%' });
  gsap.set(rightCurtain, { x: '0%' });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: openingSection,
      start: 'top top',
      end: '50% top',
      scrub: 1.5,
    }
  });

  tl.to(leftCurtain, {
    x: '-100%',
    ease: 'power2.inOut'
  }, 0)
  .to(rightCurtain, {
    x: '100%',
    ease: 'power2.inOut'
  }, 0);
}
