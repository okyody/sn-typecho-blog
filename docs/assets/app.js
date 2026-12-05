(function () {
  var root = document.documentElement;
  var savedTheme = localStorage.getItem('sn-typecho-theme');
  if (savedTheme === 'dark' || (!savedTheme && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)) root.classList.add('dark');

  var toggle = document.querySelector('[data-theme-toggle]');
  if (toggle) {
    toggle.textContent = root.classList.contains('dark') ? '日间' : '夜间';
    toggle.addEventListener('click', function () {
      var dark = root.classList.toggle('dark');
      localStorage.setItem('sn-typecho-theme', dark ? 'dark' : 'light');
      toggle.textContent = dark ? '日间' : '夜间';
    });
  }

  var backTop = document.querySelector('[data-back-top]');
  if (backTop) backTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  function escapeHtml(value) {
    return String(value || '').replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  var activeCategory = 'all';
  var searchInput = document.querySelector('[data-search-input]');
  var searchForm = document.querySelector('[data-search-form]');
  function filterPosts() {
    var q = searchInput ? searchInput.value.trim().toLowerCase() : '';
    document.querySelectorAll('[data-search-item]').forEach(function (item) {
      var categoryOk = activeCategory === 'all' || item.getAttribute('data-category') === activeCategory;
      var searchOk = !q || item.textContent.toLowerCase().includes(q);
      item.style.display = categoryOk && searchOk ? '' : 'none';
    });
  }
  if (searchForm) searchForm.addEventListener('submit', function (event) { event.preventDefault(); });
  if (searchInput) searchInput.addEventListener('input', filterPosts);
  document.querySelectorAll('[data-category-filter]').forEach(function (button) {
    button.addEventListener('click', function () {
      document.querySelectorAll('[data-category-filter]').forEach(function (b) { b.classList.remove('active'); });
      button.classList.add('active');
      activeCategory = button.getAttribute('data-category-filter');
      filterPosts();
    });
  });
  document.querySelectorAll('[data-view]').forEach(function (button) {
    button.addEventListener('click', function () {
      document.querySelectorAll('[data-view]').forEach(function (b) { b.classList.remove('active'); });
      button.classList.add('active');
      var list = document.querySelector('[data-post-list]');
      if (list) list.className = 'post-list view-' + button.getAttribute('data-view');
    });
  });

  document.querySelectorAll('[data-keyword]').forEach(function (button) {
    button.addEventListener('click', function () {
      if (searchInput) { searchInput.value = button.getAttribute('data-keyword'); filterPosts(); searchInput.focus(); }
    });
  });
  document.querySelectorAll('[data-sort]').forEach(function (button) {
    button.addEventListener('click', function () {
      document.querySelectorAll('[data-sort]').forEach(function (b) { b.classList.remove('active'); });
      button.classList.add('active');
      var list = document.querySelector('[data-post-list]');
      if (!list) return;
      var key = button.getAttribute('data-sort');
      var items = Array.prototype.slice.call(list.querySelectorAll('[data-search-item]'));
      items.sort(function (a, b) {
        if (key === 'date') return String(b.getAttribute('data-date') || '').localeCompare(String(a.getAttribute('data-date') || ''));
        return Number(b.getAttribute('data-' + key) || 0) - Number(a.getAttribute('data-' + key) || 0);
      });
      items.forEach(function (item) { list.appendChild(item); });
    });
  });

  var loadMore = document.querySelector('[data-load-more]');
  if (loadMore) loadMore.addEventListener('click', function () { loadMore.textContent = '已经显示全部文章'; loadMore.disabled = true; });

  var lightbox = document.querySelector('[data-lightbox-box]');
  function openLightbox(title, imageUrl) {
    if (!lightbox) return;
    var titleNode = lightbox.querySelector('[data-lightbox-title]');
    var art = lightbox.querySelector('.lightbox-art');
    if (titleNode) titleNode.textContent = title || '图片预览';
    if (art) art.style.backgroundImage = imageUrl ? 'url("' + imageUrl + '")' : '';
    if (art) art.style.backgroundSize = 'cover';
    if (art) art.style.backgroundPosition = 'center';
    lightbox.hidden = false;
  }
  document.querySelectorAll('[data-lightbox]').forEach(function (node) {
    if (node.tagName === 'A') return;
    node.addEventListener('click', function () { openLightbox(node.getAttribute('data-lightbox')); });
  });
  var lightboxClose = document.querySelector('[data-lightbox-close]');
  if (lightboxClose) lightboxClose.addEventListener('click', function () { lightbox.hidden = true; });
  if (lightbox) lightbox.addEventListener('click', function (event) { if (event.target === lightbox) lightbox.hidden = true; });


  document.querySelectorAll('img:not([loading])').forEach(function (img, index) { img.loading = index === 0 ? 'eager' : 'lazy'; img.decoding = 'async'; });
  document.querySelectorAll('a[href^="http"]').forEach(function (link) { if (link.hostname !== window.location.hostname) { link.rel = 'noopener noreferrer'; } });
  var nav = document.querySelector('.sample-nav nav');
  if (nav && !nav.querySelector('a[href$="tech.html"]')) {
    var techLink = document.createElement('a');
    techLink.href = window.location.pathname.indexOf('/posts/') >= 0 ? '../tech.html' : 'tech.html';
    techLink.textContent = '技术';
    var aboutLink = nav.querySelector('a[href$="about.html"]');
    nav.insertBefore(techLink, aboutLink || null);
  }
  var postCount = document.querySelectorAll('[data-search-item]').length;
  document.querySelectorAll('[data-stat-posts]').forEach(function (node) { if (postCount) node.textContent = String(postCount); });
  document.addEventListener('keydown', function (event) {
    if (event.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { var input = document.querySelector('[data-search-input]'); if (input) { event.preventDefault(); input.focus(); } }
  });
  var articleBody = document.querySelector('.article-body');
  if (articleBody) {
    var progress = document.createElement('div');
    progress.className = 'reading-progress';
    document.body.appendChild(progress);
    var updateProgress = function () { var max = document.documentElement.scrollHeight - window.innerHeight; progress.style.width = (max > 0 ? Math.min(100, window.scrollY / max * 100) : 0) + '%'; };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
    var headings = articleBody.querySelectorAll('h2, h3');
    if (headings.length > 1) {
      var toc = document.createElement('nav');
      toc.className = 'article-toc';
      toc.setAttribute('aria-label', '文章目录');
      toc.innerHTML = '<strong>文章目录</strong>';
      headings.forEach(function (heading, index) {
        if (!heading.id) heading.id = 'section-' + (index + 1);
        var link = document.createElement('a');
        link.href = '#' + heading.id;
        link.textContent = heading.textContent;
        toc.appendChild(link);
      });
      articleBody.insertBefore(toc, articleBody.firstChild);
    }
    articleBody.querySelectorAll('pre').forEach(function (pre) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'copy-code';
      button.textContent = '复制';
      button.addEventListener('click', function () { if (navigator.clipboard) navigator.clipboard.writeText(pre.innerText).then(function () { button.textContent = '已复制'; }); });
      pre.appendChild(button);
    });
  }


  var basePrefix = window.location.pathname.indexOf('/posts/') >= 0 ? '../' : '';
  if ('serviceWorker' in navigator && /^https?:$/.test(window.location.protocol)) {
    navigator.serviceWorker.register(basePrefix + 'sw.js').catch(function () {});
  }
  var paletteItems = [];
  var paletteIndex = 0;
  var palette = document.createElement('div');
  palette.className = 'command-palette';
  palette.hidden = true;
  palette.innerHTML = '<div class="command-box" role="dialog" aria-modal="true" aria-label="全站搜索"><input type="search" placeholder="搜索文章、技术页或工具" autocomplete="off"><div class="command-results"></div></div>';
  document.body.appendChild(palette);
  var paletteInput = palette.querySelector('input');
  var paletteResults = palette.querySelector('.command-results');
  function renderPalette() {
    var q = paletteInput.value.trim().toLowerCase();
    var matches = paletteItems.filter(function (item) { return !q || (item.title + ' ' + item.category + ' ' + item.excerpt + ' ' + item.keywords).toLowerCase().includes(q); }).slice(0, 8);
    paletteIndex = Math.min(paletteIndex, Math.max(0, matches.length - 1));
    paletteResults.innerHTML = matches.length ? matches.map(function (item, index) {
      return '<a class="command-result' + (index === paletteIndex ? ' active' : '') + '" href="' + escapeHtml(basePrefix + item.url) + '"><strong>' + escapeHtml(item.title) + '</strong><span>' + escapeHtml(item.category + ' · ' + item.date + ' · 约 ' + item.readingMinutes + ' 分钟') + '</span></a>';
    }).join('') : '<div class="command-empty">没有匹配结果</div>';
    paletteResults.querySelectorAll('.command-result').forEach(function (node, index) { node.addEventListener('mouseenter', function () { paletteIndex = index; renderPalette(); }); });
  }
  function openPalette() {
    palette.hidden = false;
    paletteInput.focus();
    if (!paletteItems.length) {
      fetch(basePrefix + 'assets/search-index.json').then(function (response) { return response.json(); }).then(function (data) { paletteItems = data.items || []; renderPalette(); }).catch(function () { paletteResults.innerHTML = '<div class="command-empty">搜索索引加载失败</div>'; });
    } else renderPalette();
  }
  function closePalette() { palette.hidden = true; }
  paletteInput.addEventListener('input', function () { paletteIndex = 0; renderPalette(); });
  palette.addEventListener('click', function (event) { if (event.target === palette) closePalette(); });
  document.addEventListener('keydown', function (event) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); openPalette(); }
    if (palette.hidden) return;
    var links = paletteResults.querySelectorAll('.command-result');
    if (event.key === 'Escape') closePalette();
    if (event.key === 'ArrowDown') { event.preventDefault(); paletteIndex = Math.min(links.length - 1, paletteIndex + 1); renderPalette(); }
    if (event.key === 'ArrowUp') { event.preventDefault(); paletteIndex = Math.max(0, paletteIndex - 1); renderPalette(); }
    if (event.key === 'Enter' && links[paletteIndex]) { event.preventDefault(); window.location.href = links[paletteIndex].href; }
  });
  var headerNav = document.querySelector('.sample-nav');
  if (headerNav) {
    var trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'command-trigger';
    trigger.textContent = '搜索 ⌘K';
    trigger.addEventListener('click', openPalette);
    headerNav.appendChild(trigger);
  }
  document.querySelectorAll('[data-arch-node]').forEach(function (button) {
    button.addEventListener('click', function () {
      document.querySelectorAll('[data-arch-node]').forEach(function (node) { node.classList.remove('active'); });
      button.classList.add('active');
      var detail = document.querySelector('[data-arch-detail]');
      if (detail) detail.innerHTML = '<h3>' + escapeHtml(button.getAttribute('data-title')) + '</h3><p>' + escapeHtml(button.getAttribute('data-body')) + '</p>';
    });
  });
  if (articleBody) {
    var tools = document.createElement('div');
    tools.className = 'article-tools';
    tools.innerHTML = '<button type="button" data-copy-link>复制链接</button><button type="button" data-open-search>全站搜索</button>';
    var titleNode = document.querySelector('.article-card h1');
    if (titleNode) titleNode.insertAdjacentElement('afterend', tools);
    tools.querySelector('[data-copy-link]').addEventListener('click', function () { if (navigator.clipboard) navigator.clipboard.writeText(window.location.href); });
    tools.querySelector('[data-open-search]').addEventListener('click', openPalette);
    articleBody.querySelectorAll('pre').forEach(function (pre) {
      var code = pre.querySelector('code');
      if (code && code.className) pre.setAttribute('data-language', code.className.replace('language-', ''));
    });
  }


  document.querySelectorAll('[data-open-palette]').forEach(function (button) { button.addEventListener('click', openPalette); });
  var sysNotes = {
    source: '文章 HTML 保存标题、日期、分类、摘要与正文，是静态站的事实源。',
    build: '构建脚本从 HTML 元信息生成 search-index.json、RSS 与 sitemap，避免手工同步三份数据。',
    validate: '校验脚本检查链接、图片说明、元信息、索引结构和脚本语法，失败时给出文件位置。',
    pages: '同一篇文章发布到 GitHub Pages 与 Typecho；一侧失败时保留已备内容，补发缺失站点。'
  };
  document.querySelectorAll('[data-sys-view]').forEach(function (button) {
    button.addEventListener('click', function () {
      var key = button.getAttribute('data-sys-view');
      document.querySelectorAll('[data-sys-view]').forEach(function (node) { node.classList.toggle('active', node === button); });
      document.querySelectorAll('[data-sys-node]').forEach(function (node) { node.classList.toggle('active', node.getAttribute('data-sys-node') === key || (key === 'pages' && node.getAttribute('data-sys-node') === 'typecho')); });
      var note = document.querySelector('[data-sys-note]');
      if (note) note.textContent = sysNotes[key] || '';
    });
  });
  function clamp(value, min, max) { return Math.max(min, Math.min(max, value)); }
  document.querySelectorAll('[data-simulator]').forEach(function (sim) {
    var posts = sim.querySelector('[data-sim-posts]');
    var image = sim.querySelector('[data-sim-image]');
    var strict = sim.querySelector('[data-sim-strict]');
    function updateSim() {
      var p = Number(posts.value), img = Number(image.value), st = Number(strict.value);
      sim.querySelector('[data-sim-posts-out]').textContent = p;
      sim.querySelector('[data-sim-image-out]').textContent = img;
      sim.querySelector('[data-sim-strict-out]').textContent = st;
      var indexKb = p * 2.4 + st * 1.8;
      var buildSec = p * 0.08 + img / 180 + st * 0.35;
      var cacheHit = clamp(62 + st * 4 - img / 80, 20, 98);
      var quality = clamp(70 + st * 6 - Math.max(0, img - 300) / 50, 35, 99);
      sim.querySelector('[data-sim-index]').textContent = indexKb.toFixed(1) + ' KB';
      sim.querySelector('[data-sim-build]').textContent = buildSec.toFixed(1) + ' s';
      sim.querySelector('[data-sim-cache]').textContent = Math.round(cacheHit) + '%';
      sim.querySelector('[data-sim-quality]').textContent = Math.round(quality) + ' / 100';
      sim.querySelector('[data-sim-index-bar]').style.width = clamp(indexKb / 4, 4, 100) + '%';
      sim.querySelector('[data-sim-build-bar]').style.width = clamp(buildSec * 4, 4, 100) + '%';
      sim.querySelector('[data-sim-cache-bar]').style.width = cacheHit + '%';
      sim.querySelector('[data-sim-quality-bar]').style.width = quality + '%';
    }
    [posts, image, strict].forEach(function (input) { input.addEventListener('input', updateSim); });
    updateSim();
  });
  function loadIndexItems() {
    if (paletteItems.length) return Promise.resolve(paletteItems);
    return fetch(basePrefix + 'assets/search-index.json').then(function (response) { return response.json(); }).then(function (data) { paletteItems = data.items || []; return paletteItems; });
  }
  loadIndexItems().then(function (items) {
    var totalMinutes = items.filter(function (item) { return item.type === 'post'; }).reduce(function (sum, item) { return sum + Number(item.readingMinutes || 0); }, 0);
    document.querySelectorAll('[data-stat-minutes]').forEach(function (node) { node.textContent = totalMinutes || '—'; });
    document.querySelectorAll('[data-search-item]').forEach(function (card) {
      var link = card.querySelector('a[href*="posts/"]');
      if (!link) return;
      var href = link.getAttribute('href');
      var item = items.find(function (entry) { return href.indexOf(entry.url) >= 0; });
      var slot = card.querySelector('[data-reading-slot]');
      if (item && slot) slot.textContent = '约 ' + item.readingMinutes + ' 分钟';
    });
    var query = document.querySelector('[data-index-query]');
    var results = document.querySelector('[data-index-results]');
    if (query && results) {
      var renderIndex = function () {
        var q = query.value.trim().toLowerCase();
        var matches = items.filter(function (item) { return !q || (item.title + ' ' + item.category + ' ' + item.excerpt + ' ' + item.keywords).toLowerCase().includes(q); }).slice(0, 5);
        results.innerHTML = matches.length ? matches.map(function (item) { return '<a class="index-result" href="' + escapeHtml(basePrefix + item.url) + '"><strong>' + escapeHtml(item.title) + '</strong><span>' + escapeHtml(item.category + ' · ' + item.date + ' · 约 ' + item.readingMinutes + ' 分钟') + '</span></a>'; }).join('') : '<p>没有匹配结果</p>';
      };
      query.addEventListener('input', renderIndex);
      renderIndex();
    }
    if (articleBody) {
      var current = items.find(function (item) { return window.location.pathname.endsWith('/' + item.url); });
      var info = document.querySelector('.article-info');
      if (current && info && !document.querySelector('.article-meta-panel')) {
        var panel = document.createElement('div');
        panel.className = 'article-meta-panel';
        var sourceCount = articleBody.querySelectorAll('a[href^="http"]').length;
        var headingCount = articleBody.querySelectorAll('h2, h3').length;
        panel.innerHTML = '<span>约 ' + current.readingMinutes + ' 分钟</span><span>' + escapeHtml(current.category) + '</span><span>' + headingCount + ' 个小节</span><span>' + sourceCount + ' 个外部来源</span>';
        info.insertAdjacentElement('afterend', panel);
      }
    }
  }).catch(function () {});
  document.querySelectorAll('[data-cache-mode]').forEach(function (button) {
    button.addEventListener('click', function () {
      document.querySelectorAll('[data-cache-mode]').forEach(function (node) { node.classList.toggle('active', node === button); });
      var steps = document.querySelector('[data-cache-steps]');
      if (!steps) return;
      steps.innerHTML = button.getAttribute('data-cache-mode') === 'cache' ? '<li>请求页面</li><li>先读缓存</li><li>立即显示旧版</li><li>后台再更新</li>' : '<li>请求页面</li><li>先问网络</li><li>成功后更新缓存</li><li>失败时读缓存</li>';
    });
  });
  if (articleBody && 'IntersectionObserver' in window) {
    var tocLinks = {};
    document.querySelectorAll('.article-toc a').forEach(function (link) { tocLinks[link.getAttribute('href').slice(1)] = link; });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          document.querySelectorAll('.article-toc a.active').forEach(function (link) { link.classList.remove('active'); });
          if (tocLinks[entry.target.id]) tocLinks[entry.target.id].classList.add('active');
        }
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    articleBody.querySelectorAll('h2, h3').forEach(function (heading) { observer.observe(heading); });
  }

  var titleInput = document.querySelector('[data-editor-title]');
  if (!titleInput) return;

  var categoryInput = document.querySelector('[data-editor-category]');
  var tagsInput = document.querySelector('[data-editor-tags]');
  var summaryInput = document.querySelector('[data-editor-summary]');
  var contentInput = document.querySelector('[data-editor-content]');
  var dropzone = document.querySelector('[data-dropzone]');
  var imageInput = document.querySelector('[data-image-input]');
  var imageGrid = document.querySelector('[data-image-grid]');
  var previewTitle = document.querySelector('[data-preview-title]');
  var previewCategory = document.querySelector('[data-preview-category]');
  var previewSummary = document.querySelector('[data-preview-summary]');
  var previewBody = document.querySelector('[data-preview-body]');
  var previewTags = document.querySelector('[data-preview-tags]');
  var previewCover = document.querySelector('[data-preview-cover]');
  var previewStatus = document.querySelector('[data-preview-status]');
  var uploadLog = document.querySelector('[data-upload-log]');
  var images = [];
  var coverId = null;

  function imageUrl(image, forExport) {
    if (!image) return '';
    if (image.remoteUrl) return image.remoteUrl;
    return forExport ? (image.dataUrl || image.objectUrl) : image.objectUrl;
  }
  function findImage(id) { return images.find(function (image) { return image.id === id; }); }
  function renderInline(text, forExport) {
    return escapeHtml(text).replace(/!\[([^\]]*)\]\(sn-image:([^)]+)\)/g, function (_, alt, id) {
      var image = findImage(id);
      return image ? '<img src="' + escapeHtml(imageUrl(image, forExport)) + '" alt="' + escapeHtml(alt || image.name) + '">' : '';
    }).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/`([^`]+)`/g, '<code>$1</code>');
  }
  function renderMarkdown(text, forExport) {
    var lines = String(text || '').split(/\n/);
    var html = [];
    var inList = false;
    lines.forEach(function (line) {
      var trimmed = line.trim();
      if (!trimmed) { if (inList) { html.push('</ul>'); inList = false; } return; }
      if (trimmed.indexOf('### ') === 0) { if (inList) { html.push('</ul>'); inList = false; } html.push('<h3>' + renderInline(trimmed.slice(4), forExport) + '</h3>'); return; }
      if (trimmed.indexOf('## ') === 0) { if (inList) { html.push('</ul>'); inList = false; } html.push('<h2>' + renderInline(trimmed.slice(3), forExport) + '</h2>'); return; }
      if (trimmed.indexOf('- ') === 0) { if (!inList) { html.push('<ul>'); inList = true; } html.push('<li>' + renderInline(trimmed.slice(2), forExport) + '</li>'); return; }
      if (inList) { html.push('</ul>'); inList = false; }
      html.push('<p>' + renderInline(trimmed, forExport) + '</p>');
    });
    if (inList) html.push('</ul>');
    return html.join('\n');
  }
  function updatePreview() {
    previewTitle.textContent = titleInput.value || '未命名文章';
    previewCategory.textContent = categoryInput.value || '未分类';
    previewSummary.textContent = summaryInput.value || '';
    previewBody.innerHTML = renderMarkdown(contentInput.value, false);
    previewTags.innerHTML = tagsInput.value.split(',').map(function (tag) { return tag.trim(); }).filter(Boolean).map(function (tag) { return '<a href="archive.html">' + escapeHtml(tag) + '</a>'; }).join('');
    var cover = findImage(coverId) || images[0];
    if (cover) {
      previewCover.className = 'preview-cover';
      previewCover.style.backgroundImage = 'url("' + imageUrl(cover, false) + '")';
      previewStatus.textContent = cover.remoteUrl ? '已传到 GitHub' : '本地即时预览';
    } else {
      previewCover.className = 'preview-cover cover-a';
      previewCover.style.backgroundImage = '';
      previewStatus.textContent = '本地预览';
    }
    previewBody.querySelectorAll('img').forEach(function (img) { img.addEventListener('click', function () { openLightbox(img.alt, img.src); }); });
  }
  function insertAtCursor(text) {
    var start = contentInput.selectionStart || contentInput.value.length;
    var end = contentInput.selectionEnd || contentInput.value.length;
    contentInput.value = contentInput.value.slice(0, start) + text + contentInput.value.slice(end);
    contentInput.focus();
    contentInput.selectionStart = contentInput.selectionEnd = start + text.length;
  }
  function renderImages() {
    imageGrid.innerHTML = images.map(function (image) {
      var status = image.remoteUrl ? '已上传' : (image.dataUrl ? '可上传' : '读取中');
      return '<div class="image-item"><img src="' + escapeHtml(image.objectUrl) + '" alt="' + escapeHtml(image.name) + '"><div><strong>' + escapeHtml(image.name) + '</strong><br>' + status + '<br><button type="button" data-cover-image="' + image.id + '">设为封面</button><button type="button" data-insert-image="' + image.id + '">插入</button><button type="button" data-remove-image="' + image.id + '">移除</button></div></div>';
    }).join('');
    imageGrid.querySelectorAll('[data-cover-image]').forEach(function (button) { button.addEventListener('click', function () { coverId = button.getAttribute('data-cover-image'); updatePreview(); }); });
    imageGrid.querySelectorAll('[data-insert-image]').forEach(function (button) { button.addEventListener('click', function () { var image = findImage(button.getAttribute('data-insert-image')); if (image) { insertAtCursor('\n![' + image.name + '](sn-image:' + image.id + ')\n'); updatePreview(); } }); });
    imageGrid.querySelectorAll('[data-remove-image]').forEach(function (button) { button.addEventListener('click', function () { var id = button.getAttribute('data-remove-image'); images = images.filter(function (image) { return image.id !== id; }); if (coverId === id) coverId = images[0] ? images[0].id : null; renderImages(); updatePreview(); }); });
  }
  function addFiles(fileList) {
    Array.prototype.slice.call(fileList || []).forEach(function (file) {
      if (!file.type || file.type.indexOf('image/') !== 0) return;
      if (file.size > 10 * 1024 * 1024) { uploadLog.textContent = file.name + ' 超过 10MB，已跳过。'; return; }
      var image = { id: 'img' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8), name: file.name, size: file.size, type: file.type, objectUrl: URL.createObjectURL(file), dataUrl: '', remoteUrl: '' };
      images.push(image);
      if (!coverId) coverId = image.id;
      insertAtCursor('\n![' + file.name + '](sn-image:' + image.id + ')\n');
      var reader = new FileReader();
      reader.onload = function () { image.dataUrl = reader.result; renderImages(); updatePreview(); };
      reader.readAsDataURL(file);
    });
    renderImages();
    updatePreview();
  }
  if (imageInput) imageInput.addEventListener('change', function () { addFiles(imageInput.files); imageInput.value = ''; });
  if (dropzone) {
    ['dragenter', 'dragover'].forEach(function (eventName) { dropzone.addEventListener(eventName, function (event) { event.preventDefault(); dropzone.classList.add('dragging'); }); });
    ['dragleave', 'drop'].forEach(function (eventName) { dropzone.addEventListener(eventName, function (event) { event.preventDefault(); dropzone.classList.remove('dragging'); }); });
    dropzone.addEventListener('drop', function (event) { addFiles(event.dataTransfer.files); });
  }
  document.addEventListener('paste', function (event) {
    var files = [];
    Array.prototype.slice.call(event.clipboardData ? event.clipboardData.items : []).forEach(function (item) { if (item.kind === 'file') files.push(item.getAsFile()); });
    if (files.length) { event.preventDefault(); addFiles(files); }
  });
  [titleInput, categoryInput, tagsInput, summaryInput, contentInput].forEach(function (input) { input.addEventListener('input', updatePreview); });

  function buildArticleHtml() {
    var title = titleInput.value || '未命名文章';
    var cover = findImage(coverId) || images[0];
    var coverHtml = cover ? '<img class="article-cover" src="' + escapeHtml(imageUrl(cover, true)) + '" alt="' + escapeHtml(title) + '">' : '';
    return '<!doctype html>\n<html lang="zh-CN">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>' + escapeHtml(title) + ' · TheOne 的blog</title>\n<link rel="stylesheet" href="../assets/style.css">\n</head>\n<body>\n<main class="page-wrap"><article class="card article-card">' + coverHtml + '<div class="post-meta"><span>' + escapeHtml(categoryInput.value) + '</span></div><h1>' + escapeHtml(title) + '</h1><div class="article-body">' + renderMarkdown(contentInput.value, true) + '</div></article></main>\n</body>\n</html>';
  }
  var copyButton = document.querySelector('[data-copy-html]');
  if (copyButton) copyButton.addEventListener('click', function () {
    var html = buildArticleHtml();
    if (navigator.clipboard) navigator.clipboard.writeText(html).then(function () { uploadLog.textContent = '文章 HTML 已复制。'; });
    else uploadLog.textContent = '当前浏览器不支持自动复制，请使用导出文章。';
  });
  var downloadButton = document.querySelector('[data-download-html]');
  if (downloadButton) downloadButton.addEventListener('click', function () {
    var blob = new Blob([buildArticleHtml()], { type: 'text/html;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = (titleInput.value || 'article').replace(/[\\/:*?"<>|]/g, '-') + '.html';
    link.click();
    URL.revokeObjectURL(url);
  });

  function safeFileName(name) {
    var ext = (name.split('.').pop() || 'png').toLowerCase().replace(/[^a-z0-9]/g, '') || 'png';
    return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8) + '.' + ext;
  }
  function encodePath(path) { return path.split('/').map(encodeURIComponent).join('/'); }
  async function uploadOne(image, owner, repo, branch, prefix, token) {
    if (!image.dataUrl) throw new Error(image.name + ' 还在读取中');
    var now = new Date();
    var folder = String(now.getFullYear()) + String(now.getMonth() + 1).padStart(2, '0') + String(now.getDate()).padStart(2, '0');
    var path = prefix.replace(/\/$/, '') + '/' + folder + '/' + safeFileName(image.name);
    var response = await fetch('https://api.github.com/repos/' + encodeURIComponent(owner) + '/' + encodeURIComponent(repo) + '/contents/' + encodePath(path), {
      method: 'PUT',
      headers: { 'Accept': 'application/vnd.github+json', 'Authorization': 'Bearer ' + token, 'X-GitHub-Api-Version': '2022-11-28', 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'Upload article image ' + image.name, content: image.dataUrl.split(',')[1], branch: branch })
    });
    var data = await response.json().catch(function () { return {}; });
    if (!response.ok) throw new Error(data.message || ('GitHub 上传失败：' + response.status));
    image.remoteUrl = 'https://raw.githubusercontent.com/' + owner + '/' + repo + '/' + branch + '/' + path;
    image.pagesUrl = path.indexOf('docs/') === 0 ? 'https://' + owner + '.github.io/' + repo + '/' + path.slice(5) : image.remoteUrl;
    return image;
  }
  var uploadButton = document.querySelector('[data-upload-github]');
  if (uploadButton) uploadButton.addEventListener('click', async function () {
    var owner = document.querySelector('[data-gh-owner]').value.trim();
    var repo = document.querySelector('[data-gh-repo]').value.trim();
    var branch = document.querySelector('[data-gh-branch]').value.trim() || 'main';
    var prefix = document.querySelector('[data-gh-path]').value.trim() || 'docs/assets/uploads';
    var token = document.querySelector('[data-gh-token]').value.trim();
    if (!token) { uploadLog.textContent = '请先填入只限本仓库 Contents 写入的细粒度令牌。'; return; }
    var pending = images.filter(function (image) { return !image.remoteUrl; });
    if (!pending.length) { uploadLog.textContent = '没有待上传图片。'; return; }
    uploadButton.disabled = true;
    try {
      for (var i = 0; i < pending.length; i++) {
        uploadLog.textContent = '正在上传 ' + pending[i].name + '...';
        await uploadOne(pending[i], owner, repo, branch, prefix, token);
        renderImages(); updatePreview();
      }
      uploadLog.textContent = '上传完成。预览已切换到 GitHub Raw 地址，Pages 地址会在构建后可用。';
    } catch (error) {
      uploadLog.textContent = error.message || '上传失败，请检查令牌权限。';
    } finally {
      uploadButton.disabled = false;
    }
  });

  updatePreview();
})();
