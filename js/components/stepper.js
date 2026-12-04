import { router } from '../core/router.js';

const STEPS = ['Шаблон', 'Дані', 'Документ'];

export function initStepper(host) {
  host.innerHTML = '';
  STEPS.forEach((label, index) => {
    const span = document.createElement('span');
    span.className = 'stepper__step';
    span.textContent = label;
    span.dataset.step = String(index);
    host.appendChild(span);
  });

  const sync = () => {
    host.querySelectorAll('.stepper__step').forEach((el, index) => {
      el.classList.toggle('stepper__step--active', index === router.stepIndex);
    });
  };

  router.onChange(sync);
  sync();
}