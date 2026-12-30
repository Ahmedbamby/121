document.querySelectorAll('[data-event]').forEach(function (link) {
  link.addEventListener('click', function () {
    if (window.ttq && typeof window.ttq.track === 'function') {
      window.ttq.track(link.getAttribute('data-event'));
    }
  });
});
