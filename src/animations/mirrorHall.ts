import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initMirrorHall() {
  const section = document.getElementById('mirror-hall');
  const engine = document.getElementById('mirror-engine');

  if (!section || !engine) return;

  // Create the mirror fragmentation effect
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top center',
      end: 'bottom center',
      scrub: 2,
    }
  });

  // Original image stays centered
  tl.to('.mirror-image--original', {
    scale: 1.2,
    duration: 1,
  }, 0);

  // Reflections drift apart
  tl.to('.mirror-image--reflection-1', {
    x: -120,
    y: -60,
    rotation: -5,
    opacity: 0.6,
    scale: 1.1,
    duration: 1,
  }, 0);

  tl.to('.mirror-image--reflection-2', {
    x: 150,
    y: -40,
    rotation: 8,
    opacity: 0.5,
    scale: 1.15,
    duration: 1,
  }, 0);

  tl.to('.mirror-image--reflection-3', {
    x: -80,
    y: 80,
    rotation: -12,
    opacity: 0.4,
    scale: 1.2,
    duration: 1,
  }, 0);

  // Additional fragmentation at the end
  tl.to('.mirror-image--reflection-1', {
    x: -200,
    y: -100,
    rotation: -15,
    opacity: 0.3,
    filter: 'blur(4px)',
  }, 0.5);

  tl.to('.mirror-image--reflection-2', {
    x: 250,
    y: -80,
    rotation: 20,
    opacity: 0.2,
    filter: 'blur(6px)',
  }, 0.5);

  tl.to('.mirror-image--reflection-3', {
    x: -150,
    y: 150,
    rotation: -25,
    opacity: 0.15,
    filter: 'blur(8px)',
  }, 0.5);
}
