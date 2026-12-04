(function () {
  function init() {
    var box = document.getElementById('gotop');
    if (!box || box.getAttribute('data-bt') === '1') return;
    box.setAttribute('data-bt', '1');
    var btn = document.getElementById('roll_top') || box;
    function onScroll() {
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      if (y > 300) { box.className = 'show'; } else { box.className = ''; }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    btn.addEventListener('click', function () {
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      if (y > 0) { window.scrollTo({ top: 0, behavior: 'smooth' }); }
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else { init(); }
})();
