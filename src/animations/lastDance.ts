import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initLastDance() {
  const section = document.getElementById('last-dance');
  const sequence = document.getElementById('dance-sequence');

  if (!section || !sequence) return;

  const frames = sequence.querySelectorAll('.dance-frame');
  const totalWidth = (frames.length - 1) * (window.innerWidth * 0.6 + 4);

  // Pinned horizontal scroll
  gsap.to(sequence, {
    x: -totalWidth,
    ease: 'none',
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: `+=${totalWidth}`,
      pin: true,
      scrub: 1.5,
      anticipatePin: 1,
    }
  });

  // Scale effect on frames as they enter
  frames.forEach((frame) => {
    gsap.fromTo(frame,
      { scale: 0.9, opacity: 0.5 },
      {
        scale: 1,
        opacity: 1,
        scrollTrigger: {
          trigger: frame,
          start: 'left right',
          end: 'left center',
          scrub: true,
        }
      }
    );
  });
}
