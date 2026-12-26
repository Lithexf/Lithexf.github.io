(function () {
  'use strict';

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === 'string') node.textContent = text;
    return node;
  }

  /* ---- Theme toggle ---- */
  var themeBtn = document.getElementById('theme-toggle');
  var themeLabel = themeBtn ? themeBtn.querySelector('.theme-label') : null;

  function applyTheme(theme, persist) {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeLabel) {
      themeLabel.textContent = theme === 'dark' ? 'Light' : 'Dark';
    }
    if (persist) {
      try {
        localStorage.setItem('lithexf-theme', theme);
      } catch (e) {}
    }
  }

  var initialTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  applyTheme(initialTheme, false);

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme') || 'dark';
      applyTheme(current === 'dark' ? 'light' : 'dark', true);
    });
  }

  /* ---- Lightbox ---- */
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxCaption = document.getElementById('lightbox-caption');
  var lightboxClose = document.getElementById('lightbox-close');
  var lightboxBackdrop = lightbox ? lightbox.querySelector('.lightbox-backdrop') : null;

  function openLightbox(src, alt, caption) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || '';
    if (lightboxCaption) lightboxCaption.textContent = caption || alt || '';
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    lightboxImg.src = '';
    document.body.style.overflow = '';
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
  });

  /* ---- Render featured projects ---- */
  function buildScreenshotPanel(project) {
    var media = el('div', 'project-media');
    var activeIdx = 0;

    var frame = el('div', 'shot-frame');
    frame.setAttribute('role', 'button');
    frame.setAttribute('tabindex', '0');
    frame.setAttribute('aria-label', 'Open full-size screenshot for ' + project.name);

    var img = el('img', 'shot-img');
    img.loading = 'lazy';
    frame.appendChild(img);

    var tabsBar = el('div', 'shot-tabs');
    var tabGroup = el('div', 'shot-tab-group');
    var buttons = [];

    function selectShot(index) {
      activeIdx = index;
      var shot = project.screenshots[index];
      img.src = shot.src;
      img.alt = shot.alt || project.name;
      buttons.forEach(function (b, idx) {
        b.classList.toggle('is-active', idx === index);
        b.setAttribute('aria-pressed', idx === index ? 'true' : 'false');
      });
    }

    project.screenshots.forEach(function (shot, idx) {
      var btn = el('button', 'shot-tab', shot.label);
      btn.type = 'button';
      btn.addEventListener('click', function () {
        selectShot(idx);
      });
      buttons.push(btn);
      tabGroup.appendChild(btn);
    });

    function triggerZoom() {
      var shot = project.screenshots[activeIdx];
      openLightbox(shot.src, shot.alt, project.name + ' — ' + shot.label);
    }

    frame.addEventListener('click', triggerZoom);
    frame.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerZoom();
      }
    });

    tabsBar.appendChild(tabGroup);
    tabsBar.appendChild(el('span', 'shot-hint', 'Click image to zoom'));

    media.appendChild(frame);
    media.appendChild(tabsBar);
    selectShot(0);
    return media;
  }

  function buildPipelinePanel(project) {
    var media = el('div', 'project-media');
    var box = el('div', 'pipeline-box');

    var header = el('div', 'pipeline-header');
    header.appendChild(el('span', '', project.pipeline.title));
    if (project.pipeline.badge) {
      header.appendChild(el('span', '', project.pipeline.badge));
    }
    box.appendChild(header);

    var list = el('ol', 'pipeline-steps');
    project.pipeline.steps.forEach(function (step, idx) {
      var li = el('li', 'pipeline-step');
      li.appendChild(el('span', 'step-num', String(idx + 1)));
      var textWrap = el('div', '');
      textWrap.appendChild(el('span', 'step-title', step.title));
      textWrap.appendChild(el('span', 'step-detail', step.detail));
      li.appendChild(textWrap);
      list.appendChild(li);
    });

    box.appendChild(list);
    media.appendChild(box);
    return media;
  }

  function renderProjects() {
    var listEl = document.getElementById('project-list');
    var countEl = document.getElementById('project-count');
    var projects = Array.isArray(window.LITHEXF_PROJECTS) ? window.LITHEXF_PROJECTS : [];

    if (countEl) {
      countEl.textContent = projects.length + (projects.length === 1 ? ' project' : ' projects');
    }
    if (!listEl) return;

    projects.forEach(function (project) {
      var card = el('article', 'project-card');
      card.id = project.id || '';

      var body = el('div', 'project-body');

      var meta = el('div', 'project-meta');
      if (project.category) {
        meta.appendChild(el('span', 'project-category', project.category));
      }
      if (project.status) {
        var status = el('span', 'project-status');
        status.appendChild(el('span', 'status-dot'));
        status.appendChild(document.createTextNode(project.status));
        meta.appendChild(status);
      }
      body.appendChild(meta);

      body.appendChild(el('h3', 'project-title', project.name));
      if (project.tagline) {
        body.appendChild(el('p', 'project-tagline', project.tagline));
      }
      if (project.summary) {
        body.appendChild(el('p', 'project-summary', project.summary));
      }

      if (Array.isArray(project.highlights) && project.highlights.length > 0) {
        var ul = el('ul', 'project-highlights');
        project.highlights.forEach(function (item) {
          ul.appendChild(el('li', '', item));
        });
        body.appendChild(ul);
      }

      if (Array.isArray(project.tags) && project.tags.length > 0) {
        var tags = el('div', 'tag-row');
        project.tags.forEach(function (t) {
          tags.appendChild(el('span', 'tag', t));
        });
        body.appendChild(tags);
      }

      var links = el('div', 'project-links');
      if (project.repoUrl) {
        var repoBtn = el('a', 'btn btn-primary btn-sm', 'View on GitHub');
        repoBtn.href = project.repoUrl;
        repoBtn.target = '_blank';
        repoBtn.rel = 'noopener noreferrer';
        links.appendChild(repoBtn);
      }
      if (project.secondaryLink && project.secondaryLink.url) {
        var secBtn = el('a', 'btn btn-secondary btn-sm', project.secondaryLink.label);
        secBtn.href = project.secondaryLink.url;
        secBtn.target = '_blank';
        secBtn.rel = 'noopener noreferrer';
        links.appendChild(secBtn);
      }
      body.appendChild(links);
      card.appendChild(body);

      if (Array.isArray(project.screenshots) && project.screenshots.length > 0) {
        card.appendChild(buildScreenshotPanel(project));
      } else if (project.pipeline && Array.isArray(project.pipeline.steps)) {
        card.appendChild(buildPipelinePanel(project));
      }

      listEl.appendChild(card);
    });
  }

  /* ---- Plain-text (.txt) translation reader with in-memory + sessionStorage cache ---- */
  var readerModal = document.getElementById('text-reader');
  var readerTitle = document.getElementById('reader-title');
  var readerMeta = document.getElementById('reader-meta');
  var readerBody = document.getElementById('reader-body');
  var readerRaw = document.getElementById('reader-raw');
  var readerClose = document.getElementById('reader-close');
  var readerFontDec = document.getElementById('reader-font-dec');
  var readerFontInc = document.getElementById('reader-font-inc');
  var readerBackdrop = readerModal ? readerModal.querySelector('.lightbox-backdrop') : null;
  var txtMemCache = Object.create(null);
  var readerFontPx = 16;

  function setReaderFont(px) {
    readerFontPx = Math.max(13, Math.min(24, px));
    if (readerBody) readerBody.style.fontSize = readerFontPx + 'px';
  }

  function closeTextReader() {
    if (!readerModal || readerModal.hidden) return;
    readerModal.hidden = true;
    document.body.style.overflow = '';
  }

  function loadTextFile(filePath, callback) {
    if (Object.prototype.hasOwnProperty.call(txtMemCache, filePath)) {
      callback(null, txtMemCache[filePath], true);
      return;
    }
    var storageKey = 'lithexf-txt-cache:' + filePath;
    try {
      var cached = sessionStorage.getItem(storageKey);
      if (typeof cached === 'string') {
        txtMemCache[filePath] = cached;
        callback(null, cached, true);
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
        callback(null, text, false);
      })
      .catch(function (err) {
        callback(err, '', false);
      });
  }

  function openTextReader(item) {
    if (!readerModal || !readerBody) return;
    if (readerTitle) readerTitle.textContent = item.title || 'Translation';
    if (readerMeta) readerMeta.textContent = item.source || item.file || '';
    if (readerRaw && item.file) {
      readerRaw.href = item.file;
      readerRaw.hidden = false;
    } else if (readerRaw) {
      readerRaw.hidden = true;
    }
    setReaderFont(readerFontPx);
    readerBody.textContent = 'Loading text...';
    readerModal.hidden = false;
    document.body.style.overflow = 'hidden';

    loadTextFile(item.file, function (err, text) {
      if (!readerBody) return;
      if (err) {
        readerBody.textContent = 'Could not load ' + item.file + ' (' + err.message + ').';
      } else {
        readerBody.textContent = text;
      }
    });
  }

  if (readerClose) readerClose.addEventListener('click', closeTextReader);
  if (readerBackdrop) readerBackdrop.addEventListener('click', closeTextReader);
  if (readerFontDec) readerFontDec.addEventListener('click', function () { setReaderFont(readerFontPx - 1); });
  if (readerFontInc) readerFontInc.addEventListener('click', function () { setReaderFont(readerFontPx + 1); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeTextReader();
  });

  function renderTranslations() {
    var container = document.getElementById('translations-list');
    var countEl = document.getElementById('translations-count');
    var tocNav = document.getElementById('translations-toc');
    var tocCount = document.getElementById('toc-count');
    var tocDetails = document.getElementById('toc-details');
    var searchInput = document.getElementById('translations-search');
    var searchClear = document.getElementById('translations-search-clear');
    if (!container) return;

    var allItems = Array.isArray(window.LITHEXF_TRANSLATIONS) ? window.LITHEXF_TRANSLATIONS : [];

    if (tocDetails && window.matchMedia && window.matchMedia('(max-width: 860px)').matches) {
      tocDetails.open = false;
    }

    function entryAnchorId(item, idx) {
      return 'entry-' + (item.id || String(idx + 1));
    }

    function matchesQuery(item, tokens) {
      if (tokens.length === 0) return true;
      var haystack = [
        item.title,
        item.source,
        item.kind,
        item.date,
        item.quote,
        item.note,
        item.id
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      for (var i = 0; i < tokens.length; i++) {
        if (haystack.indexOf(tokens[i]) === -1) return false;
      }
      return true;
    }

    function highlightCard(anchorId) {
      var target = document.getElementById(anchorId);
      if (!target) return;
      target.classList.remove('is-highlighted');
      void target.offsetWidth;
      target.classList.add('is-highlighted');
      window.setTimeout(function () {
        target.classList.remove('is-highlighted');
      }, 1500);
    }

    function draw(rawQuery) {
      var q = (rawQuery || '').trim();
      var tokens = q ? q.toLowerCase().split(/\s+/).filter(Boolean) : [];
      var filtered = allItems.filter(function (item) {
        return matchesQuery(item, tokens);
      });

      if (searchClear) {
        searchClear.hidden = q.length === 0;
      }

      if (countEl) {
        if (allItems.length === 0) {
          countEl.textContent = 'Coming soon';
        } else if (tokens.length > 0) {
          countEl.textContent = filtered.length + ' of ' + allItems.length;
        } else {
          countEl.textContent = allItems.length + (allItems.length === 1 ? ' entry' : ' entries');
        }
      }

      if (tocCount) {
        tocCount.textContent = filtered.length > 0 ? String(filtered.length) : '0';
      }

      /* Render sidebar Table of Contents */
      if (tocNav) {
        tocNav.textContent = '';
        if (filtered.length === 0) {
          tocNav.appendChild(
            el('p', 'toc-empty', allItems.length === 0 ? 'No entries yet.' : 'No matching entries.')
          );
        } else {
          var ol = el('ol', 'toc-list');
          filtered.forEach(function (item, idx) {
            var li = el('li', 'toc-item');
            var anchorId = entryAnchorId(item, idx);

            var link = el('a', 'toc-link');
            link.href = '#' + anchorId;
            var numStr = (idx + 1) < 10 ? '0' + (idx + 1) : String(idx + 1);
            link.appendChild(el('span', 'toc-num', numStr));
            link.appendChild(el('span', 'toc-text', item.title || 'Untitled'));
            link.addEventListener('click', function () {
              highlightCard(anchorId);
            });
            li.appendChild(link);

            if (item.file && item.id) {
              var openLink = el('a', 'toc-read-icon', '↗');
              openLink.href = 'read.html?id=' + encodeURIComponent(item.id);
              openLink.title = 'Open reader: ' + (item.title || 'Translation');
              openLink.setAttribute('aria-label', 'Open reader for ' + (item.title || 'Translation'));
              li.appendChild(openLink);
            }

            ol.appendChild(li);
          });
          tocNav.appendChild(ol);
        }
      }

      /* Render translation cards */
      container.textContent = '';
      if (allItems.length === 0) {
        var box = el('div', 'empty-state');
        box.appendChild(el('h3', 'empty-title', 'Nothing published here yet'));
        box.appendChild(
          el(
            'p',
            'empty-desc',
            'Plain-text (.txt) translated works, chapters, excerpts, and quotes will appear here as they are added to translations/texts/.'
          )
        );
        var back = el('a', 'btn btn-secondary btn-sm', '← Back to Projects');
        back.href = '../#projects';
        box.appendChild(back);
        container.appendChild(box);
        return;
      }

      if (filtered.length === 0) {
        var noRes = el('div', 'empty-state');
        noRes.appendChild(el('h3', 'empty-title', 'No matching translations'));
        noRes.appendChild(el('p', 'empty-desc', 'No entries matched "' + q + '".'));
        var resetBtn = el('button', 'btn btn-secondary btn-sm', 'Clear search');
        resetBtn.type = 'button';
        resetBtn.addEventListener('click', function () {
          if (searchInput) {
            searchInput.value = '';
            searchInput.focus();
          }
          draw('');
        });
        noRes.appendChild(resetBtn);
        container.appendChild(noRes);
        return;
      }

      var grid = el('div', 'translations-grid');
      filtered.forEach(function (item, idx) {
        var card = el('article', 'translation-card');
        card.id = entryAnchorId(item, idx);

        var meta = el('div', 'project-meta');
        if (item.kind) meta.appendChild(el('span', 'project-category', item.kind));
        if (item.date) {
          var st = el('span', 'project-status');
          st.textContent = item.date;
          meta.appendChild(st);
        }
        card.appendChild(meta);
        card.appendChild(el('h3', 'project-title', item.title || 'Untitled'));
        if (item.source) card.appendChild(el('p', 'project-tagline', item.source));
        if (item.quote) {
          var bq = el('blockquote', 'translation-quote', item.quote);
          card.appendChild(bq);
        }
        if (item.note) card.appendChild(el('p', 'project-summary', item.note));
        if (item.file || item.url) {
          var links = el('div', 'project-links');
          if (item.file && item.id) {
            var pageBtn = el('a', 'btn btn-primary btn-sm', item.linkLabel || 'Read');
            pageBtn.href = 'read.html?id=' + encodeURIComponent(item.id);
            links.appendChild(pageBtn);

            var dlBtn = el('a', 'btn btn-secondary btn-sm', 'Download .txt');
            dlBtn.href = item.file;
            dlBtn.setAttribute('download', '');
            links.appendChild(dlBtn);
          } else if (item.file) {
            var readBtn = el('button', 'btn btn-primary btn-sm', item.linkLabel || 'Read');
            readBtn.type = 'button';
            readBtn.addEventListener('click', function () {
              openTextReader(item);
            });
            links.appendChild(readBtn);

            var dlBtn2 = el('a', 'btn btn-secondary btn-sm', 'Download .txt');
            dlBtn2.href = item.file;
            dlBtn2.setAttribute('download', '');
            links.appendChild(dlBtn2);
          } else if (item.url) {
            var btn = el('a', 'btn btn-primary btn-sm', item.linkLabel || 'Read');
            btn.href = item.url;
            if (/^https?:\/\//.test(item.url)) {
              btn.target = '_blank';
              btn.rel = 'noopener noreferrer';
            }
            links.appendChild(btn);
          }
          if (item.originalPostUrl) {
            var origBtn = el('a', 'btn btn-secondary btn-sm', 'Original Post (X)');
            origBtn.href = item.originalPostUrl;
            origBtn.target = '_blank';
            origBtn.rel = 'noopener noreferrer';
            links.appendChild(origBtn);
          }
          card.appendChild(links);
        }
        grid.appendChild(card);
      });
      container.appendChild(grid);
    }

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        draw(searchInput.value);
      });
      searchInput.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && searchInput.value) {
          searchInput.value = '';
          draw('');
        }
      });
    }

    if (searchClear && searchInput) {
      searchClear.addEventListener('click', function () {
        searchInput.value = '';
        searchInput.focus();
        draw('');
      });
    }

    document.addEventListener('keydown', function (e) {
      if (
        e.key === '/' &&
        searchInput &&
        document.activeElement !== searchInput &&
        !/INPUT|TEXTAREA|SELECT/.test((document.activeElement && document.activeElement.tagName) || '')
      ) {
        e.preventDefault();
        searchInput.focus();
      }
    });

    draw('');
  }

  function renderReaderPage() {
    var contentEl = document.getElementById('page-content');
    if (!contentEl) return;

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
    var metaRow = document.getElementById('page-meta-row');
    var dlLink = document.getElementById('page-download-txt');
    var postLink = document.getElementById('page-source-post');
    var scansWrap = document.getElementById('page-scans-wrap');
    var scansList = document.getElementById('page-scans-list');

    if (!item) {
      if (titleEl) titleEl.textContent = 'Translation not found';
      contentEl.textContent = '';
      contentEl.appendChild(el('p', 'reader-loading', 'The requested translation entry could not be found.'));
      return;
    }

    document.title = item.title + ' — Lithexf';
    if (titleEl) titleEl.textContent = item.title;
    if (sourceEl) sourceEl.textContent = item.source || '';

    if (metaRow) {
      metaRow.textContent = '';
      if (item.kind) metaRow.appendChild(el('span', 'project-category', item.kind));
      if (item.date) {
        var st = el('span', 'project-status');
        st.textContent = item.date;
        metaRow.appendChild(st);
      }
    }

    if (dlLink && item.file) {
      dlLink.href = item.file;
      dlLink.hidden = false;
    }
    if (postLink && item.originalPostUrl) {
      postLink.href = item.originalPostUrl;
      postLink.hidden = false;
    }

    /* Reader typography preferences (persisted in localStorage) */
    var fontBtn = document.getElementById('page-font-style');
    var decBtn = document.getElementById('page-font-dec');
    var incBtn = document.getElementById('page-font-inc');
    var fontScale = 0;
    var useSerif = true;

    try {
      var savedSerif = localStorage.getItem('lithexf-reader-serif');
      if (savedSerif === 'false') useSerif = false;
      var savedScale = parseInt(localStorage.getItem('lithexf-reader-scale') || '0', 10);
      if (!isNaN(savedScale) && savedScale >= -3 && savedScale <= 6) fontScale = savedScale;
    } catch (e) {}

    function applyReaderPrefs(persist) {
      contentEl.classList.toggle('is-serif', useSerif);
      if (fontBtn) fontBtn.textContent = useSerif ? 'Sans' : 'Serif';
      if (fontScale === 0) {
        contentEl.style.fontSize = '';
      } else {
        contentEl.style.fontSize = (17 + fontScale) + 'px';
      }
      if (persist) {
        try {
          localStorage.setItem('lithexf-reader-serif', String(useSerif));
          localStorage.setItem('lithexf-reader-scale', String(fontScale));
        } catch (e) {}
      }
    }

    applyReaderPrefs(false);
    if (fontBtn) {
      fontBtn.addEventListener('click', function () {
        useSerif = !useSerif;
        applyReaderPrefs(true);
      });
    }
    if (decBtn) {
      decBtn.addEventListener('click', function () {
        fontScale = Math.max(-3, fontScale - 1);
        applyReaderPrefs(true);
      });
    }
    if (incBtn) {
      incBtn.addEventListener('click', function () {
        fontScale = Math.min(6, fontScale + 1);
        applyReaderPrefs(true);
      });
    }

    /* Render cached plain-text (.txt) into responsive semantic paragraphs */
    loadTextFile(item.file, function (err, text) {
      contentEl.textContent = '';
      if (err) {
        contentEl.appendChild(
          el('p', 'reader-loading', 'Could not load ' + item.file + ' (' + err.message + ').')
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
          var fig = el('figure', 'reader-inline-figure');
          var im = el('img', 'reader-inline-img');
          im.loading = 'lazy';
          im.src = imgMatch[1].trim();
          im.alt = imgMatch[2] ? imgMatch[2].trim() : item.title;
          fig.appendChild(im);
          if (imgMatch[2]) {
            fig.appendChild(el('figcaption', 'reader-inline-caption', imgMatch[2].trim()));
          }
          contentEl.appendChild(fig);
          return;
        }

        if (clean === '***' || clean === '---') {
          var brk = el('div', 'reader-scene-break', '*  *  *');
          brk.setAttribute('aria-hidden', 'true');
          contentEl.appendChild(brk);
          return;
        }

        if (idx === 0 && clean.length < 110 && !/[.!?]$/.test(clean)) {
          contentEl.appendChild(el('h2', 'reader-doc-heading', clean));
        } else if (idx === blocks.length - 1 && clean.length < 90 && /\d{4}/.test(clean)) {
          contentEl.appendChild(el('p', 'reader-doc-signature', clean));
        } else {
          contentEl.appendChild(el('p', '', clean));
        }
      });
    });

    /* Prev / Next chapter navigation */
    var chapterNav = document.getElementById('page-chapter-nav');
    if (chapterNav && itemIndex >= 0 && items.length > 1) {
      var prevItem = itemIndex > 0 ? items[itemIndex - 1] : null;
      var nextItem = itemIndex + 1 < items.length ? items[itemIndex + 1] : null;
      if (prevItem || nextItem) {
        chapterNav.hidden = false;
        if (prevItem) {
          var prevLink = el('a', 'btn btn-secondary btn-sm reader-nav-prev', '← ' + prevItem.title);
          prevLink.href = 'read.html?id=' + encodeURIComponent(prevItem.id);
          chapterNav.appendChild(prevLink);
        }
        if (nextItem) {
          var nextLink = el('a', 'btn btn-primary btn-sm reader-nav-next', nextItem.title + ' →');
          nextLink.href = 'read.html?id=' + encodeURIComponent(nextItem.id);
          chapterNav.appendChild(nextLink);
        }
      }
    }

    /* Lazy-load saved original page scans only if user opens the disclosure */
    if (scansWrap && scansList && Array.isArray(item.pageImages) && item.pageImages.length > 0) {
      scansWrap.hidden = false;
      var scansLoaded = false;
      scansWrap.addEventListener('toggle', function () {
        if (!scansWrap.open || scansLoaded) return;
        scansLoaded = true;
        item.pageImages.forEach(function (imgInfo) {
          var fig = el('figure', 'reader-scan-figure');
          fig.appendChild(el('figcaption', '', imgInfo.label || 'Page'));
          var im = el('img', '');
          im.loading = 'lazy';
          im.src = imgInfo.src;
          im.alt = item.title + ' — ' + (imgInfo.label || 'Page');
          fig.appendChild(im);
          scansList.appendChild(fig);
        });
      });
    }
  }

  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  renderProjects();
  renderTranslations();
  renderReaderPage();
})();
