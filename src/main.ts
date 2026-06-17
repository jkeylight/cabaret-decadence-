import './styles/main.scss';
import { initLoader } from './animations/loader';
import { initCurtain } from './animations/curtain';
import { initReveals } from './animations/reveals';
import { initSplitText } from './animations/splitText';
import { initParallax } from './animations/parallax';
import { initMirrorHall } from './animations/mirrorHall';
import { initLastDance } from './animations/lastDance';
import { initChapterNav } from './animations/chapterNav';
import { initCursor } from './utils/cursor';
import { initLenis } from './utils/lenis';

async function init() {
  const loader = initLoader();
  await loader.promise;

  initLenis();
  initCursor();
  initCurtain();
  initSplitText();
  initReveals();
  initParallax();
  initMirrorHall();
  initLastDance();
  initChapterNav();
}

init();
