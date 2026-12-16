// Draftline v1 Client Script
// Note: Loaded synchronously in <head> and injects a delayed top banner (causes intentional CLS spike)

(function () {
  // Intentional CLS defect: prepends a banner after 450ms without reserved space
  setTimeout(function () {
    if (!document.body || document.querySelector('.promo-banner')) {
      return;
    }
    var banner = document.createElement('div');
    banner.className = 'promo-banner';
    banner.innerHTML =
      'Q4 Web Launch Slot Open: Get a Technical SEO Audit included with any Website Build.' +
      ' <a href="' + resolvePackagesLink() + '">View Starter Kit</a>';
    document.body.insertBefore(banner, document.body.firstChild);
  }, 450);

  function resolvePackagesLink() {
    var path = window.location.pathname;
    if (path.indexOf('/packages/launch-kit/') !== -1 || path.indexOf('/blog/') !== -1) {
      return '../../packages/launch-kit/index.html';
    }
    if (
      path.indexOf('/services/') !== -1 ||
      path.indexOf('/about/') !== -1 ||
      path.indexOf('/faq/') !== -1
    ) {
      return '../packages/launch-kit/index.html';
    }
    return 'packages/launch-kit/index.html';
  }

  // Interactive FAQ accordion
  document.addEventListener('DOMContentLoaded', function () {
    var buttons = document.querySelectorAll('.faq-question');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.faq-item');
        if (!item) return;
        item.classList.toggle('collapsed');
      });
    });
  });
})();
