(function () {
  'use strict';

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === 'string') node.textContent = text;
    return node;
  }

  /* ---- Theme toggle (follows prefers-color-scheme by default) ---- */
  var themeBtn = document.getElementById('theme-toggle');

  function effectiveTheme() {
    var attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'light' || attr === 'dark') return attr;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }

  function syncThemeButton() {
    if (!themeBtn) return;
    var current = effectiveTheme();
    themeBtn.textContent = current === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
    themeBtn.hidden = false;
  }

  if (themeBtn) {
    syncThemeButton();
    themeBtn.addEventListener('click', function () {
      var next = effectiveTheme() === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem('lithexf-theme', next);
      } catch (e) {}
      syncThemeButton();
    });

    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      if (typeof mq.addEventListener === 'function') {
        mq.addEventListener('change', syncThemeButton);
      }
    }
  }

  /* ---- Plain-text (.txt) loader with memory + sessionStorage cache ---- */
  var txtMemCache = Object.create(null);

  function loadTextFile(filePath, callback) {
    if (Object.prototype.hasOwnProperty.call(txtMemCache, filePath)) {
      callback(null, txtMemCache[filePath]);
      return;
    }
    var storageKey = 'lithexf-txt-cache:' + filePath;
    try {
      var cached = sessionStorage.getItem(storageKey);
      if (typeof cached === 'string') {
        txtMemCache[filePath] = cached;
        callback(null, cached);
        return;
      }
    } catch (e) {}

    fetch(filePath)
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.text();
      })
      .then(function (text) {
        txtMemCache[filePath] = text;
        try {
          sessionStorage.setItem(storageKey, text);
        } catch (e) {}
        callback(null, text);
      })
      .catch(function (err) {
        callback(err, '');
      });
  }

  /* ---- Translations live search & Table of Contents sync ---- */
  function initTranslationsArchive() {
    var listEl = document.getElementById('translations-list');
    var tocList = document.getElementById('translations-toc');
    var tocCount = document.getElementById('toc-count');
    var countEl = document.getElementById('translations-count');
    var searchInput = document.getElementById('translations-search');
    var searchClear = document.getElementById('translations-search-clear');
    var emptyBox = document.getElementById('translations-empty');
    var emptyText = document.getElementById('translations-empty-text');
    var emptyReset = document.getElementById('translations-empty-reset');

    if (!listEl || !searchInput) return;

    var entries = Array.prototype.slice.call(listEl.querySelectorAll('.entry'));
    var itemsMeta = entries.map(function (li) {
      var titleLink = li.querySelector('.entry-title a');
      var haystack = (
        (li.getAttribute('data-search') || '') +
        ' ' +
        (li.textContent || '')
      ).toLowerCase();
      return {
        node: li,
        id: li.id,
        title: titleLink ? titleLink.textContent.trim() : 'Untitled',
        haystack: haystack
      };
    });

    function applyFilter(rawQuery) {
      var q = (rawQuery || '').trim();
      var tokens = q ? q.toLowerCase().split(/\s+/).filter(Boolean) : [];
      var visible = [];

      itemsMeta.forEach(function (item) {
        var matched = true;
        for (var i = 0; i < tokens.length; i++) {
          if (item.haystack.indexOf(tokens[i]) === -1) {
            matched = false;
            break;
          }
        }
        item.node.hidden = !matched;
        if (matched) visible.push(item);
      });

      if (searchClear) searchClear.hidden = q.length === 0;

      if (countEl) {
        if (tokens.length > 0) {
          countEl.textContent = visible.length + ' of ' + itemsMeta.length + ' entries';
        } else {
          countEl.textContent = itemsMeta.length + (itemsMeta.length === 1 ? ' entry' : ' entries');
        }
      }

      if (tocCount) {
        tocCount.textContent = '(' + visible.length + ')';
      }

      if (tocList) {
        tocList.textContent = '';
        if (visible.length === 0) {
          var emptyLi = el('li', 'toc-empty', 'No matching entries.');
          tocList.appendChild(emptyLi);
        } else {
          visible.forEach(function (item) {
            var li = el('li', '');
            var a = el('a', '', item.title);
            a.href = '#' + item.id;
            li.appendChild(a);
            tocList.appendChild(li);
          });
        }
      }

      if (emptyBox) {
        emptyBox.hidden = visible.length > 0;
        if (emptyText && visible.length === 0) {
          emptyText.textContent = 'No entries matched "' + q + '".';
        }
      }
    }

    function clearSearch() {
      searchInput.value = '';
      applyFilter('');
      searchInput.focus();
    }

    searchInput.addEventListener('input', function () {
      applyFilter(searchInput.value);
    });

    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && searchInput.value) {
        clearSearch();
      }
    });

    if (searchClear) searchClear.addEventListener('click', clearSearch);
    if (emptyReset) emptyReset.addEventListener('click', clearSearch);

    document.addEventListener('keydown', function (e) {
      if (
        e.key === '/' &&
        document.activeElement !== searchInput &&
        !/INPUT|TEXTAREA|SELECT/.test((document.activeElement && document.activeElement.tagName) || '')
      ) {
        e.preventDefault();
        searchInput.focus();
      }
    });

    applyFilter(searchInput.value);
  }

  /* ---- Reader text-size controls (shared by static pages & read.html) ---- */
  function initReaderFontControls(contentEl) {
    var decBtn = document.getElementById('page-font-dec');
    var incBtn = document.getElementById('page-font-inc');
    var resetBtn = document.getElementById('page-font-reset');
    if (!decBtn || !incBtn || !resetBtn) return;

    var fontScale = 0;
    try {
      var savedScale = parseInt(localStorage.getItem('lithexf-reader-scale') || '0', 10);
      if (!isNaN(savedScale) && savedScale >= -3 && savedScale <= 6) {
        fontScale = savedScale;
      }
    } catch (e) {}

    function applyFontScale(persist) {
      if (fontScale === 0) {
        contentEl.style.fontSize = '';
      } else {
        contentEl.style.fontSize = (1.125 + fontScale * 0.08).toFixed(3) + 'rem';
      }
      if (persist) {
        try {
          localStorage.setItem('lithexf-reader-scale', String(fontScale));
        } catch (e) {}
      }
    }

    decBtn.hidden = false;
    incBtn.hidden = false;
    resetBtn.hidden = false;
    applyFontScale(false);

    decBtn.addEventListener('click', function () {
      fontScale = Math.max(-3, fontScale - 1);
      applyFontScale(true);
    });
    incBtn.addEventListener('click', function () {
      fontScale = Math.min(6, fontScale + 1);
      applyFontScale(true);
    });
    resetBtn.addEventListener('click', function () {
      fontScale = 0;
      applyFontScale(true);
    });
  }

  /* ---- Translation reader page (static <id>.html or legacy read.html?id=...) ---- */
  function initReaderPage() {
    var contentEl = document.getElementById('page-content');
    if (!contentEl) return;

    initReaderFontControls(contentEl);

    if (contentEl.getAttribute('data-static-rendered') === 'true') {
      return;
    }

    var items = Array.isArray(window.LITHEXF_TRANSLATIONS) ? window.LITHEXF_TRANSLATIONS : [];
    var params = new URLSearchParams(window.location.search);
    var wantedId = params.get('id');
    var item = null;
    var itemIndex = -1;

    for (var i = 0; i < items.length; i++) {
      if (items[i].id === wantedId) {
        item = items[i];
        itemIndex = i;
        break;
      }
    }
    if (!item && items.length > 0 && !wantedId) {
      item = items[0];
      itemIndex = 0;
    }

    var titleEl = document.getElementById('page-title');
    var sourceEl = document.getElementById('page-source');
    var metaLine = document.getElementById('page-meta-line');
    var dlLink = document.getElementById('page-download-txt');
    var postLink = document.getElementById('page-source-post');
    var scansWrap = document.getElementById('page-scans-wrap');
    var scansList = document.getElementById('page-scans-list');
    var chapterNav = document.getElementById('page-chapter-nav');

    if (!item) {
      if (titleEl) titleEl.textContent = 'Translation not found';
      contentEl.textContent = '';
      contentEl.appendChild(el('p', '', 'The requested translation entry could not be found.'));
      return;
    }

    document.title = item.title + ' — Lithexf';
    if (titleEl) titleEl.textContent = item.title;
    if (sourceEl) sourceEl.textContent = item.source || '';
    if (metaLine) {
      var parts = [];
      if (item.date) parts.push(item.date);
      if (item.kind) parts.push(item.kind);
      metaLine.textContent = parts.join(' · ');
    }

    if (dlLink && item.file) {
      dlLink.href = item.file;
      dlLink.hidden = false;
    }
    if (postLink && item.originalPostUrl) {
      postLink.href = item.originalPostUrl;
      postLink.textContent = item.originalPostLabel || 'Original post (X)';
      postLink.hidden = false;
    }

    /* Load cached .txt and render paragraphs + inline figures */
    contentEl.textContent = '';
    contentEl.appendChild(el('p', 'muted', 'Loading translation...'));

    loadTextFile(item.file, function (err, text) {
      contentEl.textContent = '';
      if (err) {
        contentEl.appendChild(
          el('p', '', 'Could not load ' + item.file + ' (' + err.message + ').')
        );
        return;
      }

      var blocks = text
        .replace(/\r\n/g, '\n')
        .trim()
        .split(/\n{2,}/);

      blocks.forEach(function (block, idx) {
        var clean = block.trim();
        if (!clean) return;

        var imgMatch = clean.match(/^\[IMAGE:\s*([^|\]]+?)(?:\s*\|\s*([^\]]+))?\]$/);
        if (imgMatch) {
          var fig = el('figure', '');
          var im = el('img', '');
          im.loading = 'lazy';
          im.src = imgMatch[1].trim();
          im.alt = imgMatch[2] ? imgMatch[2].trim() : item.title;
          fig.appendChild(im);
          if (imgMatch[2]) {
            fig.appendChild(el('figcaption', '', imgMatch[2].trim()));
          }
          contentEl.appendChild(fig);
          return;
        }

        if (clean === '***' || clean === '---') {
          var brk = el('p', 'reader-scene-break', '* * *');
          brk.setAttribute('aria-hidden', 'true');
          contentEl.appendChild(brk);
          return;
        }

        if (idx === 0 && clean.length < 110 && !/[.!?]$/.test(clean)) {
          contentEl.appendChild(el('h2', '', clean));
        } else if (idx === blocks.length - 1 && clean.length < 90 && /\d{4}/.test(clean)) {
          contentEl.appendChild(el('p', 'reader-signature', clean));
        } else {
          contentEl.appendChild(el('p', '', clean));
        }
      });
    });

    /* Previous / next chapter links */
    if (chapterNav && itemIndex >= 0 && items.length > 1) {
      var prevItem = itemIndex > 0 ? items[itemIndex - 1] : null;
      var nextItem = itemIndex + 1 < items.length ? items[itemIndex + 1] : null;
      if (prevItem || nextItem) {
        chapterNav.hidden = false;
        if (prevItem) {
          var prevLink = el('a', '', 'Previous: ' + prevItem.title);
          prevLink.href = encodeURIComponent(prevItem.id) + '.html';
          chapterNav.appendChild(prevLink);
        }
        if (nextItem) {
          var nextLink = el('a', '', 'Next: ' + nextItem.title);
          nextLink.href = encodeURIComponent(nextItem.id) + '.html';
          chapterNav.appendChild(nextLink);
        }
      }
    }

    /* Lazy-load original page scans only when disclosure is opened */
    if (scansWrap && scansList && Array.isArray(item.pageImages) && item.pageImages.length > 0) {
      scansWrap.hidden = false;
      var scansLoaded = false;
      scansWrap.addEventListener('toggle', function () {
        if (!scansWrap.open || scansLoaded) return;
        scansLoaded = true;
        item.pageImages.forEach(function (imgInfo) {
          var fig = el('figure', '');
          var im = el('img', '');
          im.loading = 'lazy';
          im.src = imgInfo.src;
          im.alt = item.title + ' — ' + (imgInfo.label || 'Page');
          fig.appendChild(im);
          fig.appendChild(el('figcaption', '', imgInfo.label || 'Page'));
          scansList.appendChild(fig);
        });
      });
    }
  }

  initTranslationsArchive();
  initReaderPage();
})();
