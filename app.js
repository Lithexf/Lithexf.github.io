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
    if (!container) return;

    var items = Array.isArray(window.LITHEXF_TRANSLATIONS) ? window.LITHEXF_TRANSLATIONS : [];
    if (countEl) {
      countEl.textContent = items.length === 0
        ? 'Coming soon'
        : items.length + (items.length === 1 ? ' entry' : ' entries');
    }

    if (items.length === 0) {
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

    var grid = el('div', 'translations-grid');
    items.forEach(function (item) {
      var card = el('article', 'translation-card');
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
        if (item.file) {
          var readBtn = el('button', 'btn btn-primary btn-sm', item.linkLabel || 'Read');
          readBtn.type = 'button';
          readBtn.addEventListener('click', function () {
            openTextReader(item);
          });
          links.appendChild(readBtn);

          var dlBtn = el('a', 'btn btn-secondary btn-sm', 'Download .txt');
          dlBtn.href = item.file;
          dlBtn.setAttribute('download', '');
          links.appendChild(dlBtn);
        } else if (item.url) {
          var btn = el('a', 'btn btn-primary btn-sm', item.linkLabel || 'Read');
          btn.href = item.url;
          if (/^https?:\/\//.test(item.url)) {
            btn.target = '_blank';
            btn.rel = 'noopener noreferrer';
          }
          links.appendChild(btn);
        }
        card.appendChild(links);
      }
      grid.appendChild(card);
    });
    container.appendChild(grid);
  }

  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  renderProjects();
  renderTranslations();
})();
