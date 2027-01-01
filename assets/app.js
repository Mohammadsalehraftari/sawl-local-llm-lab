(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const root = document.documentElement;
  const toast = $('#toast');
  let toastTimer;
  const labels = {
    fa: { copied: 'کد کپی شد', fallback: 'کد انتخاب شد؛ Ctrl+C را بزن', noResults: 'نتیجه‌ای پیدا نشد', searchHint: 'جست‌وجو در راهنما…', searchLabel: 'جست‌وجو در راهنما', menu: 'باز کردن فهرست', theme: 'تغییر پوسته' },
    en: { copied: 'Code copied', fallback: 'Code selected; press Ctrl+C', noResults: 'No results found', searchHint: 'Search the guide…', searchLabel: 'Search the guide', menu: 'Open navigation', theme: 'Toggle theme' }
  };
  function notify(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 1600);
  }
  function setLanguage(lang) {
    const next = lang === 'en' ? 'en' : 'fa';
    root.dataset.lang = next;
    root.lang = next;
    root.dir = next === 'fa' ? 'rtl' : 'ltr';
    localStorage.setItem('sawl-lab-language', next);
    $('#siteSearch').placeholder = labels[next].searchHint;
    $('#siteSearch').setAttribute('aria-label', labels[next].searchLabel);
    $('#menuToggle').setAttribute('aria-label', labels[next].menu);
    $('#themeToggle').setAttribute('aria-label', labels[next].theme);
    $$('.copy-btn').forEach(button => { button.textContent = next === 'fa' ? 'کپی' : 'Copy'; });
    $('#searchResults').hidden = true;
    $('#searchResults').innerHTML = '';
    $('#siteSearch').value = '';
  }
  setLanguage(localStorage.getItem('sawl-lab-language') || 'fa');
  $('#languageToggle').addEventListener('click', () => setLanguage(root.dataset.lang === 'fa' ? 'en' : 'fa'));

  // Copy every command/example block.
  $$('.copy-btn').forEach((button) => {
    button.addEventListener('click', async () => {
      const code = $('code', button.closest('.code-card'));
      if (!code) return;
      try {
        await navigator.clipboard.writeText(code.innerText);
        notify(labels[root.dataset.lang].copied);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(code);
        const selection = window.getSelection();
        selection.removeAllRanges(); selection.addRange(range);
        notify(labels[root.dataset.lang].fallback);
      }
    });
  });

  // Theme preference.
  const savedTheme = localStorage.getItem('sawl-lab-theme');
  if (savedTheme === 'light') document.body.classList.add('light');
  $('#themeToggle').addEventListener('click', () => {
    document.body.classList.toggle('light');
    localStorage.setItem('sawl-lab-theme', document.body.classList.contains('light') ? 'light' : 'dark');
  });

  // Progress checklist: initial completed stages reflect the user's current setup.
  const checks = $$('[data-progress]');
  function updateProgress() {
    const done = checks.filter(item => item.checked).length;
    $('#progressLabel').textContent = `${done} / ${checks.length}`;
    $('#progressBar').style.width = `${(done / checks.length) * 100}%`;
  }
  checks.forEach(item => {
    const key = `sawl-lab-progress-${item.dataset.progress}`;
    const saved = localStorage.getItem(key);
    if (saved !== null) item.checked = saved === 'true';
    item.addEventListener('change', () => { localStorage.setItem(key, String(item.checked)); updateProgress(); });
  });
  updateProgress();

  // Mobile sidebar.
  const sidebar = $('#sidebar');
  const menuToggle = $('#menuToggle');
  menuToggle.addEventListener('click', () => {
    const open = sidebar.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  $$('.nav-link').forEach(link => link.addEventListener('click', () => {
    sidebar.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false');
  }));
  document.addEventListener('click', event => {
    if (window.innerWidth <= 820 && sidebar.classList.contains('open') && !sidebar.contains(event.target) && !menuToggle.contains(event.target)) {
      sidebar.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // Search only visible-language text.
  const search = $('#siteSearch');
  const results = $('#searchResults');
  const sections = $$('.doc-section[id]');
  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }
  search.addEventListener('input', () => {
    const query = search.value.trim().toLocaleLowerCase(root.lang);
    if (!query) { results.hidden = true; results.innerHTML = ''; return; }
    const matches = sections.map(section => {
      const heading = $('h2', section)?.innerText || section.id;
      return { section, heading, text: section.innerText.toLocaleLowerCase(root.lang) };
    }).filter(item => item.text.includes(query)).slice(0, 8);
    results.innerHTML = matches.length
      ? matches.map(({section, heading}) => `<a class="search-result" href="#${section.id}">${escapeHTML(heading)}<small>${escapeHTML(section.id)}</small></a>`).join('')
      : `<div class="search-result">${labels[root.dataset.lang].noResults}</div>`;
    results.hidden = false;
    $$('.search-result a', results).forEach(link => link.addEventListener('click', () => { results.hidden = true; search.value = ''; }));
    $$('a.search-result', results).forEach(link => link.addEventListener('click', () => { results.hidden = true; search.value = ''; }));
  });
  document.addEventListener('keydown', event => {
    if (event.key === '/' && document.activeElement !== search && !['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) {
      event.preventDefault(); search.focus();
    }
    if (event.key === 'Escape') { results.hidden = true; search.blur(); sidebar.classList.remove('open'); }
  });

  // Active section marker.
  if ('IntersectionObserver' in window) {
    const links = $$('.nav-link');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) links.forEach(link => link.classList.toggle('active', link.hash === `#${entry.target.id}`));
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    sections.forEach(section => observer.observe(section));
  }
  $('#year').textContent = new Date().getFullYear();
})();
