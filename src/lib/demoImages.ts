const COL = ['#DCE8E2', '#F7D4CB', '#FBE3A4', '#CFE0E6', '#D5E6C8', '#E4DAF0'];
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
// Placeholder artwork used only in demo mode (no Google Maps key).
export function demoImage(label: string, i: number) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400"><rect width="600" height="400" fill="${COL[i % COL.length]}"/><circle cx="${420 + (i % 4) * 20}" cy="120" r="90" fill="#fff" opacity=".55"/><rect y="290" width="600" height="110" fill="#16343B" opacity=".12"/><text x="32" y="360" font-family="sans-serif" font-size="26" fill="#16343B">${esc(label)}</text></svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}
