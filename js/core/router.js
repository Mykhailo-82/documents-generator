const SCREEN_INDEX = { home: 0, form: 1, doc: 2 };
const listeners = new Set();
let currentScreen = 'home';

export const router = {
  get screen() { return currentScreen; },

  navigate(screen) {
    if (!(screen in SCREEN_INDEX)) throw new Error(`Unknown screen: ${screen}`);
    currentScreen = screen;
    document.querySelectorAll('[data-screen]').forEach((section) => {
      section.classList.toggle('section--active', section.dataset.screen === screen);
    });
    document.body.classList.toggle('doc-mode', screen === 'doc');
    listeners.forEach((fn) => fn(screen));
    window.scrollTo(0, 0);
  },

  onChange(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },

  get stepIndex() { return SCREEN_INDEX[currentScreen]; },
};