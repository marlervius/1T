(() => {
  try {
    const lagret = localStorage.getItem('matematikkverksted-tema-v1');
    const tema = lagret === 'dark' || lagret === 'light'
      ? lagret
      : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = tema;
    if (lagret === 'dark' || lagret === 'light') {
      document.documentElement.dataset.themeChoice = lagret;
    }
  } catch {
    // Faller tilbake på CSS prefers-color-scheme dersom lagring ikke er tilgjengelig.
  }
})();
