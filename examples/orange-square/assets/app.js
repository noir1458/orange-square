(() => {
  'use strict';
  const root = document.documentElement;
  const status = document.querySelector('[data-palette-status]');
  const themeButton = document.querySelector('[data-theme-toggle]');
  function announce(el, message) { if (el) el.textContent = message; }
  function updateTheme() {
    const dark = root.dataset.theme === 'dark';
    if (themeButton) {
      themeButton.setAttribute('aria-label', dark ? '밝은 테마로 전환' : '어두운 테마로 전환');
      themeButton.setAttribute('aria-pressed', String(dark));
      themeButton.querySelector('[data-theme-label]').textContent = dark ? '밝게' : '어둡게';
      themeButton.querySelector('.theme-icon').textContent = dark ? '☀' : '☾';
    }
    const vars = getComputedStyle(root);
    document.querySelectorAll('[data-token]').forEach(el => {
      const role = el.dataset.token;
      const value = vars.getPropertyValue('--color-' + role).trim();
      const code = el.querySelector('.swatch-value');
      if (code) code.textContent = value.toUpperCase();
      el.dataset.value = value;
      el.setAttribute('aria-label', el.dataset.label + ' ' + value + ' 복사');
    });
  }
  updateTheme();
  themeButton?.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('orange-square-theme', root.dataset.theme); } catch {}
    updateTheme();
  });
  async function copy(text, target, successText) {
    try {
      await navigator.clipboard.writeText(text);
      announce(target, successText);
    } catch {
      announce(target, '자동 복사를 사용할 수 없어요. 아래 값을 선택해 복사해 주세요: ' + text);
    }
  }
  document.querySelectorAll('[data-token]').forEach(el => el.addEventListener('click', () => copy(el.dataset.value, status, el.dataset.label + ' ' + el.dataset.value.toUpperCase() + ' 복사 완료')));
  document.querySelectorAll('[data-copy-code]').forEach(button => button.addEventListener('click', () => {
    const block = button.closest('.code-block');
    copy(block.querySelector('code').textContent, block.querySelector('[role=status]'), '복사 완료');
  }));

  const search = document.querySelector('[data-search]');
  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const posts = [...document.querySelectorAll('[data-post]')];
  let category = 'all';
  function filterPosts() {
    const query = search?.value.trim().toLocaleLowerCase('ko-KR') || '';
    let count = 0;
    posts.forEach(post => {
      const match = (category === 'all' || post.dataset.category === category) && (!query || post.textContent.toLocaleLowerCase('ko-KR').includes(query));
      post.hidden = !match;
      if (match) count++;
    });
    announce(document.querySelector('[data-search-summary]'), `디자인 문서 ${count}개${query ? ' · 검색: ' + search.value.trim() : ''}`);
    const empty = document.querySelector('[data-empty]');
    if (empty) empty.hidden = count > 0;
  }
  filterButtons.forEach(button => button.addEventListener('click', () => {
    category = button.dataset.filter;
    filterButtons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    filterPosts();
  }));
  search?.addEventListener('input', filterPosts);
  document.querySelector('[data-reset-search]')?.addEventListener('click', () => {
    search.value = ''; category = 'all';
    filterButtons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === 'all')));
    filterPosts(); search.focus();
  });
  if (posts.length) filterPosts();

  const form = document.querySelector('[data-demo-form]');
  if (form) {
    const name = form.querySelector('[name=displayName]');
    const error = document.querySelector('[data-name-error]');
    const formStatus = document.querySelector('[data-form-status]');
    const previewName = document.querySelector('[data-preview-name]');
    const previewTag = document.querySelector('[data-preview-tag]');
    function preview() {
      previewName.textContent = name.value.trim() || '기본 컴포넌트';
      previewTag.hidden = !form.querySelector('[name=notice]').checked;
    }
    try {
      const saved = JSON.parse(localStorage.getItem('orange-square-component-settings-v2') || 'null');
      if (saved && typeof saved.displayName === 'string') {
        name.value = saved.displayName;
        if (['color','layout'].includes(saved.category)) form.querySelector('[name=category]').value = saved.category;
        if (['global','local'].includes(saved.visibility)) form.querySelector(`[name=visibility][value="${saved.visibility}"]`).checked = true;
        form.querySelector('[name=notice]').checked = Boolean(saved.notice);
      }
    } catch {}
    preview();
    form.addEventListener('input', () => {
      preview();
      if (name.value.trim()) { name.removeAttribute('aria-invalid'); error.hidden = true; name.setAttribute('aria-describedby', 'name-help'); }
      announce(formStatus, '');
    });
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!name.value.trim()) {
        name.setAttribute('aria-invalid','true'); name.setAttribute('aria-describedby','name-help name-error'); error.hidden = false; name.focus();
        announce(formStatus,''); return;
      }
      const data = Object.fromEntries(new FormData(form)); data.notice = Boolean(form.querySelector('[name=notice]').checked);
      try {
        localStorage.setItem('orange-square-component-settings-v2', JSON.stringify(data));
        announce(formStatus, '✓ 이 브라우저에 저장했어요. 새로고침해도 유지돼요.');
      } catch { announce(formStatus, '미리보기에 적용했어요. 이 브라우저에서는 저장을 사용할 수 없어요.'); }
    });
    form.addEventListener('reset', () => {
      try { localStorage.removeItem('orange-square-component-settings-v2'); } catch {}
      setTimeout(() => { name.removeAttribute('aria-invalid'); name.setAttribute('aria-describedby','name-help'); error.hidden = true; preview(); announce(formStatus,'데모 입력을 초기화했어요.'); }, 0);
    });
  }
  document.querySelector('[data-demo-action]')?.addEventListener('click', () => announce(document.querySelector('[data-action-status]'), '✓ 버튼이 동작했어요. 폼에서도 저장을 시험해 보세요.'));
})();
