// Theme (warm ivory / cool daylight) and text-size helpers shared by both page headers.
export function setFont(n) {
  document.documentElement.style.setProperty('--base', n + 'px');
  try { localStorage.setItem('airfare-font', String(n)); } catch (e) {}
}

export function toggleTheme() {
  document.body.classList.toggle('day');
  try {
    localStorage.setItem('airfare-theme', document.body.classList.contains('day') ? 'day' : 'dark');
  } catch (e) {}
}

export function restoreSettings() {
  try {
    if (localStorage.getItem('airfare-theme') === 'day') document.body.classList.add('day');
    const storedFont = localStorage.getItem('airfare-font');
    if (storedFont) setFont(Number(storedFont));
  } catch (e) {}
}
