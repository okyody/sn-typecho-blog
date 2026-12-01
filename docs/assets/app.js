(function () {
  var root = document.documentElement;
  if (localStorage.getItem('sn-typecho-theme') === 'dark') root.classList.add('dark');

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

  var form = document.querySelector('[data-search-form]');
  var input = document.querySelector('[data-search-input]');
  if (form && input) {
    form.addEventListener('submit', function (event) { event.preventDefault(); });
    input.addEventListener('input', function () {
      var q = input.value.trim().toLowerCase();
      document.querySelectorAll('[data-search-item]').forEach(function (item) {
        item.style.display = item.textContent.toLowerCase().includes(q) ? '' : 'none';
      });
    });
  }
})();
