function tintBrowser() {
  const t = document.documentElement.dataset.theme;
  if (t) document.querySelectorAll('meta[name="theme-color"]').forEach(m => m.content = t === 'dark' ? '#191919' : '#ffffff');
}
tintBrowser();
document.querySelector('.theme').addEventListener('click', () => {
  const root = document.documentElement;
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
  tintBrowser();
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
});
