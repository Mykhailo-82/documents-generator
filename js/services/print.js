export function printDocument(filename) {
  const previous = document.title;
  document.title = filename;
  window.print();
  document.title = previous;
}