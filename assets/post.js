const postBody = document.querySelector('.post-body');
const toc = document.querySelector('.post-toc');
const sections = postBody.querySelectorAll('h2[id]');

if (sections.length > 1) {
  const list = document.createElement('ol');
  const details = toc.querySelector('details');
  const desktop = matchMedia('(min-width: 58rem)');

  for (const heading of sections) {
    const li = document.createElement('li');
    const link = document.createElement('a');
    link.href = '#' + encodeURIComponent(heading.id);
    link.textContent = heading.textContent;
    li.append(link);
    list.append(li);
  }

  toc.querySelector('nav').append(list);
  details.open = desktop.matches;
  desktop.addEventListener('change', ({ matches }) => { details.open = matches; });
  list.addEventListener('click', (event) => {
    if (!desktop.matches && event.target.closest('a')) details.open = false;
  });
  toc.hidden = false;
}

const tableObserver = new ResizeObserver((entries) => {
  for (const { target } of entries) {
    const scrollable = target.scrollWidth > target.clientWidth;
    if (scrollable) {
      target.tabIndex = 0;
      target.setAttribute('role', 'region');
      target.setAttribute('aria-label', '表格，可横向滚动');
    } else {
      target.removeAttribute('tabindex');
      target.removeAttribute('role');
      target.removeAttribute('aria-label');
    }
  }
});

for (const table of postBody.querySelectorAll('table')) {
  const scrollRegion = document.createElement('div');
  scrollRegion.className = 'table-scroll';
  table.before(scrollRegion);
  scrollRegion.append(table);
  tableObserver.observe(scrollRegion);
}
