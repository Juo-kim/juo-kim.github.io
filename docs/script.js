(() => {
  const tools = document.querySelector('.publication-tools');
  const search = document.querySelector('#paper-search');
  const topic = document.querySelector('#topic-filter');
  const papers = [...document.querySelectorAll('.paper')];
  const buttons = [...document.querySelectorAll('[data-filter]')];
  const count = document.querySelector('#result-count');
  const empty = document.querySelector('#empty-state');
  const more = document.querySelector('.more-papers');
  const showAll = document.querySelector('#show-all-papers');
  const ko = document.documentElement.lang === 'ko';
  let filter = 'all';
  let expanded = false;
  const normalize = text => text.normalize('NFKC').toLocaleLowerCase();
  const entries = papers.map(paper => ({ paper, text: normalize(paper.textContent) }));
  function update() {
    const terms = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
    let visible = 0;
    let matched = 0;
    const limit = !expanded && filter === 'all' && topic.value === 'all' && !terms.length ? 5 : Infinity;
    for (const {paper, text} of entries) {
      const kind = filter === 'all' || paper.dataset.kind === filter || (filter === 'first' && paper.dataset.first === 'true');
      const matchTopic = topic.value === 'all' || paper.dataset.topic.split(' ').includes(topic.value);
      const match = kind && matchTopic && terms.every(term => text.includes(term));
      if (match) matched++;
      const show = match && visible < limit;
      paper.hidden = !show;
      if (show) visible++;
    }
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
    count.textContent = ko ? `${visible}편 / 전체 ${papers.length}편` : `${visible} of ${papers.length} works`;
    empty.hidden = visible !== 0;
    more.hidden = matched <= visible;
  }
  function reset() { filter = 'all'; search.value = ''; topic.value = 'all'; expanded = false; update(); }
  function revealHash() {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const target = document.getElementById(id);
    if (!target) return;
    if (target.classList.contains('paper') && target.hidden) {
      filter = 'all'; search.value = ''; topic.value = 'all'; expanded = true; update();
    }
    const details = target.closest('details');
    if (details) details.open = true;
    if (details || target.classList.contains('paper')) requestAnimationFrame(() => target.scrollIntoView({block:'start'}));
  }
  buttons.forEach(button => button.addEventListener('click', () => { filter = button.dataset.filter; update(); }));
  search.addEventListener('input', update);
  topic.addEventListener('change', update);
  document.querySelector('#reset-filters').addEventListener('click', () => { reset(); search.focus(); });
  showAll.addEventListener('click', () => {
    const firstHidden = papers.find(paper => paper.hidden);
    expanded = true; update();
    if (firstHidden) { firstHidden.tabIndex = -1; firstHidden.focus({preventScroll:true}); firstHidden.scrollIntoView({block:'start'}); }
  });
  window.addEventListener('hashchange', revealHash);
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (link && link.hash === location.hash) revealHash();
  });
  const language = document.querySelector('.language');
  language.addEventListener('click', () => { language.hash = location.hash; });
  tools.hidden = false;
  update();
  revealHash();
})();
