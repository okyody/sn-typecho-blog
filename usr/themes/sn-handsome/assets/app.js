(function () {
  var root = document.documentElement;
  var saved = localStorage.getItem('sn-handsome-theme');
  if (saved === 'dark' || (!saved && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)) root.classList.add('dark');

  var toggle = document.querySelector('[data-theme-toggle]');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var dark = root.classList.toggle('dark');
      localStorage.setItem('sn-handsome-theme', dark ? 'dark' : 'light');
      toggle.textContent = dark ? '日间' : '夜间';
    });
    toggle.textContent = root.classList.contains('dark') ? '日间' : '夜间';
  }

  var backTop = document.querySelector('[data-back-top]');
  if (backTop) {
    backTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  document.querySelectorAll('img:not([loading])').forEach(function (img, index) { img.loading = index === 0 ? 'eager' : 'lazy'; img.decoding = 'async'; });
  document.querySelectorAll('a[href^="http"]').forEach(function (link) { if (link.hostname !== window.location.hostname) link.rel = 'noopener noreferrer'; });
  var articleBody = document.querySelector('.article-body');
  if (articleBody) {
    var progress = document.createElement('div');
    progress.className = 'reading-progress';
    document.body.appendChild(progress);
    var updateProgress = function () { var max = document.documentElement.scrollHeight - window.innerHeight; progress.style.width = (max > 0 ? Math.min(100, window.scrollY / max * 100) : 0) + '%'; };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
    articleBody.querySelectorAll('pre').forEach(function (pre) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'copy-code';
      button.textContent = '复制';
      button.addEventListener('click', function () { if (navigator.clipboard) navigator.clipboard.writeText(pre.innerText).then(function () { button.textContent = '已复制'; }); });
      pre.appendChild(button);
    });
  }
  document.querySelectorAll('[data-lab-sim]').forEach(function (sim) {
    var posts = sim.querySelector('[data-lab-posts]');
    var strict = sim.querySelector('[data-lab-strict]');
    var update = function () {
      var p = Number(posts.value), st = Number(strict.value);
      sim.querySelector('[data-lab-posts-out]').textContent = p;
      sim.querySelector('[data-lab-strict-out]').textContent = st;
      sim.querySelector('[data-lab-index]').textContent = (p * 2.4 + st * 1.8).toFixed(1) + ' KB';
      sim.querySelector('[data-lab-quality]').textContent = Math.min(99, 70 + st * 6) + ' / 100';
    };
    posts.addEventListener('input', update);
    strict.addEventListener('input', update);
    update();
  });
})();
