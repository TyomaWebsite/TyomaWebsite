(() => {
  const examples = {
    app: ['Тёма, открой калькулятор.', 'Открываю калькулятор.'],
    volume: ['Тёма, сделай звук тише.', 'Уменьшаю громкость.'],
    remind: ['Тёма, напомни сделать перерыв через час.', 'Хорошо, напомню через час.']
  };
  document.querySelectorAll('[data-demo]').forEach(button => {
    button.addEventListener('click', () => {
      const [command, answer] = examples[button.dataset.demo];
      document.getElementById('demo-command').textContent = command;
      document.getElementById('demo-answer').textContent = answer;
      document.querySelectorAll('[data-demo]').forEach(item => {
        item.classList.toggle('selected', item === button);
        item.setAttribute('aria-pressed', String(item === button));
      });
    });
  });
  const menu = document.querySelector('.menu-toggle');
  const sidebar = document.querySelector('.sidebar');
  const closeMenu = () => { sidebar.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); };
  menu.addEventListener('click', () => {
    const expanded = sidebar.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(expanded));
    menu.setAttribute('aria-label', expanded ? 'Закрыть меню' : 'Открыть меню');
  });
  document.querySelectorAll('.side-nav a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  document.addEventListener('click', event => {
    if (!sidebar.contains(event.target) && !menu.contains(event.target)) closeMenu();
  });
  const sections = [...document.querySelectorAll('main > section[id]')];
  const links = [...document.querySelectorAll('.side-nav a, .toc nav a')];
  const updateSection = () => {
    let active = sections[0].id;
    for (const section of sections) if (section.getBoundingClientRect().top <= 155) active = section.id;
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) active = sections.at(-1).id;
    links.forEach(link => {
      const selected = link.getAttribute('href') === '#' + active;
      link.classList.toggle('active', selected);
      if (selected) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  window.addEventListener('scroll', updateSection, {passive: true});
  updateSection();
  const dialog = document.getElementById('download-dialog');
  const configuredUrl = (window.TEMA_CONFIG?.downloadUrl || '').trim();
  let downloadUrl = null;
  try {
    const parsed = new URL(configuredUrl);
    if (parsed.protocol === 'https:') downloadUrl = parsed.href;
  } catch { /* An empty link intentionally shows the publication notice. */ }
  document.querySelectorAll('.download-button').forEach(button => {
    button.addEventListener('click', () => {
      if (downloadUrl) {
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.click();
      } else dialog.showModal();
    });
  });
  document.querySelectorAll('.dialog-close, .dialog-ok').forEach(button => button.addEventListener('click', () => dialog.close()));
  dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
})();
