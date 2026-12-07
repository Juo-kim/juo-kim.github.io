(() => {
  const tools = document.querySelector('.publication-tools');
  const search = document.querySelector('#paper-search');
  const topic = document.querySelector('#topic-filter');
  const papers = [...document.querySelectorAll('.paper')];
  const groups = [...document.querySelectorAll('.publication-group')];
  const buttons = [...document.querySelectorAll('[data-filter]')];
  const count = document.querySelector('#result-count');
  const empty = document.querySelector('#empty-state');
  const ko = document.documentElement.lang === 'ko';
  let filter = 'all';
  const normalize = text => text.normalize('NFKC').toLocaleLowerCase();
  const entries = papers.map(paper => ({ paper, text: normalize(paper.textContent) }));
  function update() {
    const terms = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
    let visible = 0;
    for (const {paper, text} of entries) {
      const kind = filter === 'all' || paper.dataset.kind === filter || (filter === 'first' && paper.dataset.first === 'true');
      const matchTopic = topic.value === 'all' || paper.dataset.topic.split(' ').includes(topic.value);
      paper.hidden = !(kind && matchTopic && terms.every(term => text.includes(term)));
      if (!paper.hidden) visible++;
    }
    groups.forEach(group => { group.hidden = ![...group.querySelectorAll('.paper')].some(paper => !paper.hidden); });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
    count.textContent = ko ? `${visible}편 / 전체 ${papers.length}편` : `${visible} of ${papers.length} works`;
    empty.hidden = visible !== 0;
  }
  function reset() { filter = 'all'; search.value = ''; topic.value = 'all'; update(); }
  function revealHash() {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const target = document.getElementById(id);
    if (!target) return;
    if (target.classList.contains('paper') && target.hidden) reset();
    let node = target;
    let opened = false;
    while (node) {
      if (node.tagName === 'DETAILS') { node.open = true; opened = true; }
      node = node.parentElement;
    }
    if (opened || target.classList.contains('paper')) requestAnimationFrame(() => target.scrollIntoView({block:'start'}));
  }
  buttons.forEach(button => button.addEventListener('click', () => { filter = button.dataset.filter; update(); }));
  search.addEventListener('input', update);
  topic.addEventListener('change', update);
  document.querySelector('#reset-filters').addEventListener('click', () => { reset(); search.focus(); });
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
