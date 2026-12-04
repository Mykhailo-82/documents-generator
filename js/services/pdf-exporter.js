const HTML2CANVAS_URL = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
const JSPDF_URL = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';

let libsPromise = null;

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(script);
  });
}

function ensureLibraries() {
  if (libsPromise) return libsPromise;
  libsPromise = (async () => {
    if (!window.html2canvas) await loadScript(HTML2CANVAS_URL);
    if (!window.jspdf) await loadScript(JSPDF_URL);
    if (!window.html2canvas || !window.jspdf) throw new Error('Libraries unavailable');
  })();
  return libsPromise;
}

export async function exportToPdf({ filename, sheets, onProgress }) {
  await ensureLibraries();
  const staging = document.createElement('div');
  staging.style.cssText = 'position:fixed;left:-10000px;top:0';
  document.body.appendChild(staging);

  try {
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
    for (let i = 0; i < sheets.length; i += 1) {
      const clone = sheets[i].cloneNode(true);
      clone.style.cssText = 'zoom:1;margin:0;box-shadow:none';
      staging.replaceChildren(clone);
      onProgress?.(i, sheets.length);
      const canvas = await window.html2canvas(clone, { scale: 2, backgroundColor: '#ffffff' });
      if (i > 0) pdf.addPage();
      pdf.addImage(canvas.toDataURL('image/jpeg', 0.95), 'JPEG', 0, 0, 210, 297);
    }
    pdf.save(`${filename}.pdf`);
  } finally {
    staging.remove();
  }
}