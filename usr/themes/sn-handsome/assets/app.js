(function () {
  var root = document.documentElement;
  var saved = localStorage.getItem('sn-handsome-theme');
  if (saved === 'dark') root.classList.add('dark');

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
})();
