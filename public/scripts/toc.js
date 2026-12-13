document.addEventListener('DOMContentLoaded', function () {
  var articleContent = document.getElementById('article-content');
  if (!articleContent) return;

  wrapSections(articleContent);
  hideDuplicatedHeroImage(articleContent);
  insertReadingDivider(articleContent);
});

function wrapSections(articleContent) {
  if (articleContent.querySelector('.post-section')) return;

  var children = Array.from(articleContent.children);
  var fragment = document.createDocumentFragment();
  var currentSection = null;

  children.forEach(function (child) {
    if (child.tagName === 'H2') {
      currentSection = document.createElement('section');
      currentSection.className = 'post-section';
      fragment.appendChild(currentSection);
      currentSection.appendChild(child);
      return;
    }

    if (currentSection) {
      currentSection.appendChild(child);
      return;
    }

    fragment.appendChild(child);
  });

  articleContent.innerHTML = '';
  articleContent.appendChild(fragment);
}

function hideDuplicatedHeroImage(articleContent) {
  var heroSource = articleContent.dataset.heroSource;
  if (!heroSource) return;

  var duplicate = articleContent.querySelector('img[src="' + heroSource + '"]');
  if (duplicate) {
    duplicate.closest('p') ? (duplicate.closest('p').style.display = 'none') : (duplicate.style.display = 'none');
  }
}

function insertReadingDivider(articleContent) {
  var sections = articleContent.querySelectorAll('.post-section');
  if (sections.length < 4 || articleContent.querySelector('.post-contents')) return;

  var headings = Array.from(sections)
    .map(function (section) {
      return section.querySelector('h2[id]');
    })
    .filter(Boolean);
  if (headings.length < 4) return;

  var visibleCount = 3;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  var nav = document.createElement('nav');
  nav.className = 'post-contents';
  nav.setAttribute('aria-label', 'In this post');

  var label = document.createElement('p');
  label.className = 'post-contents__label';
  label.textContent = 'In this post · ' + headings.length + ' sections';
  nav.appendChild(label);

  var list = document.createElement('ol');
  list.className = 'post-contents__list';

  headings.forEach(function (heading, index) {
    var item = document.createElement('li');
    if (index >= visibleCount) item.hidden = true;

    var link = document.createElement('a');
    link.href = '#' + heading.id;

    var number = document.createElement('span');
    number.className = 'post-contents__number';
    number.setAttribute('aria-hidden', 'true');
    number.textContent = String(index + 1).padStart(2, '0');

    var title = document.createElement('span');
    title.textContent = heading.textContent.trim();

    link.append(number, title);
    link.addEventListener('click', function (event) {
      event.preventDefault();
      heading.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(null, '', '#' + heading.id);
    });

    item.appendChild(link);
    list.appendChild(item);
  });
  nav.appendChild(list);

  if (visibleCount < headings.length) {
    var more = document.createElement('button');
    more.type = 'button';
    more.className = 'post-contents__more';
    more.textContent = '+' + (headings.length - visibleCount) + ' more';
    more.setAttribute('aria-label', 'Show all ' + headings.length + ' sections');
    more.addEventListener('click', function () {
      // Prefer opening the floating section navigator; expand inline if nothing handles it.
      var handled = !document.dispatchEvent(new CustomEvent('section-navigator:open', { cancelable: true }));
      if (handled) return;
      list.querySelectorAll('li[hidden]').forEach(function (item) {
        item.hidden = false;
      });
      more.remove();
    });
    nav.appendChild(more);
  }

  sections[0].before(nav);
}
