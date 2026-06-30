// LiverTwin multi-page shared scripts
(function () {
  var dropdown = document.getElementById('techDropdown');
  var trigger = document.getElementById('techDropdownTrigger');
  if (dropdown && trigger) {
    trigger.addEventListener('click', function (e) {
      e.stopPropagation();
      dropdown.classList.toggle('open');
      if (!dropdown.classList.contains('open')) {
        var sub = document.getElementById('nvidiaSubItem'); if (sub) sub.classList.remove('open');
      }
    });
    document.addEventListener('click', function () {
      dropdown.classList.remove('open');
      var sub = document.getElementById('nvidiaSubItem'); if (sub) sub.classList.remove('open');
    });
  }
  var nvidiaSubItem = document.getElementById('nvidiaSubItem');
  var nvidiaSubTrigger = document.getElementById('nvidiaSubTrigger');
  if (nvidiaSubItem && nvidiaSubTrigger) {
    nvidiaSubTrigger.addEventListener('click', function (e) { e.stopPropagation(); nvidiaSubItem.classList.toggle('open'); });
  }
})();
// mobile hamburger toggle
(function () {
  var inner = document.querySelector('.topbar-inner');
  var links = document.querySelector('.nav-links');
  if (!inner || !links) return;
  var btn = document.createElement('button');
  btn.className = 'nav-toggle';
  btn.setAttribute('aria-label', 'Toggle navigation');
  btn.innerHTML = '<span></span><span></span><span></span>';
  // place the toggle right before the CTA (or at end)
  var cta = inner.querySelector('.nav-cta');
  if (cta) inner.insertBefore(btn, cta); else inner.appendChild(btn);
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    links.classList.toggle('open');
    btn.classList.toggle('open');
  });
  // close when a real link is tapped
  links.querySelectorAll('a[href]').forEach(function (a) {
    a.addEventListener('click', function () { links.classList.remove('open'); btn.classList.remove('open'); });
  });
})();
// active nav link
(function () {
  var here = (location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('.nav-links a[href]').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === here) a.classList.add('active');
  });
  var techPages = ['livertwin.html','performance.html','carepathway.html','technology.html'];
  if (techPages.indexOf(here) !== -1) {
    var t = document.getElementById('techDropdownTrigger'); if (t) t.classList.add('active');
  }
})();
// perf bars
(function () {
  const fills = document.querySelectorAll('.perf-bar .fill');
  if (!fills.length) return;
  fills.forEach(f => f.style.width = '0%');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { const f = e.target; requestAnimationFrame(() => { f.style.width = f.dataset.w + '%'; }); io.unobserve(f); } });
  }, { threshold: 0.3 });
  fills.forEach(f => io.observe(f));
})();
// dot matrix
(function () {
  const host = document.getElementById('dotMatrix');
  if (!host) return;
  const total = 120, diagnosed = Math.round(total * 0.06);
  for (let i = 0; i < total; i++) { const d = document.createElement('div'); d.className = 'd ' + (i < diagnosed ? 'diag' : 'hidden'); host.appendChild(d); }
})();
