(() => {
  const key = 'portfolio-theme';
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  let choice;

  try {
    choice = localStorage.getItem(key);
  } catch {
    // The theme still works on this page without storage.
  }

  function applyTheme() {
    root.dataset.theme = choice === 'light' || choice === 'dark'
      ? choice
      : system.matches ? 'dark' : 'light';
    document.querySelector('.theme-toggle')?.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
  }

  applyTheme();
  system.addEventListener('change', applyTheme);

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.theme-toggle');
    if (!button) return;
    applyTheme();
    button.hidden = false;
    button.addEventListener('click', () => {
      choice = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      try {
        localStorage.setItem(key, choice);
      } catch {
        // Keep the selection for this page.
      }
    });

    const reveal = new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
    document.querySelectorAll('.reveal').forEach(section => reveal.observe(section));
  });
})();
