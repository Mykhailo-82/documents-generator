let timer;

export function showToast(message, duration = 4500) {
  const toast = document.querySelector('[data-toast]');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('toast--visible');
  clearTimeout(timer);
  timer = setTimeout(() => toast.classList.remove('toast--visible'), duration);
}