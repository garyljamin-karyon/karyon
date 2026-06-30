// LiverTwin multi-page shared scripts
(function () {
  var dropdown = document.getElementById('techDropdown');
  var trigger = document.getElementById('techDropdownTrigger');
  if (dropdown && trigger) {
    trigger.addEventListener('click', function (e) {
      e.stopPropagation();
      var ab = document.getElementById('aboutDropdown'); if (ab) ab.classList.remove('open');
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
  var aboutDropdown = document.getElementById('aboutDropdown');
  var aboutTrigger = document.getElementById('aboutDropdownTrigger');
  if (aboutDropdown && aboutTrigger) {
    aboutTrigger.addEventListener('click', function (e) {
      e.stopPropagation();
      var td = document.getElementById('techDropdown'); if (td) td.classList.remove('open');
      var sub = document.getElementById('nvidiaSubItem'); if (sub) sub.classList.remove('open');
      aboutDropdown.classList.toggle('open');
    });
    document.addEventListener('click', function () {
      aboutDropdown.classList.remove('open');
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
  var aboutPages = ['about-karyon.html','team.html'];
  if (aboutPages.indexOf(here) !== -1) {
    var a = document.getElementById('aboutDropdownTrigger'); if (a) a.classList.add('active');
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
// team department tabs
(function () {
  var tabs = document.querySelectorAll('.team-tab');
  if (!tabs.length) return;
  var panels = document.querySelectorAll('.team-panel');
  function activate(name) {
    tabs.forEach(function (t) {
      var on = t.dataset.tab === name;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    panels.forEach(function (p) {
      var on = p.dataset.panel === name;
      p.classList.toggle('active', on);
      if (on) { p.removeAttribute('hidden'); } else { p.setAttribute('hidden', ''); }
    });
  }
  tabs.forEach(function (t) {
    t.addEventListener('click', function () { activate(t.dataset.tab); });
  });
})();
// Contact modal — "Let's Collaborate" pop-up form
(function () {
  var INBOX = 'rashmi@karyon.bio';

  var overlay = document.createElement('div');
  overlay.className = 'contact-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-labelledby', 'cmTitle');
  overlay.innerHTML =
    '<div class="contact-modal">' +
      '<button class="cm-close" type="button" aria-label="Close">&times;</button>' +
      '<div class="cm-head">' +
        '<div class="cm-eyebrow">Let\'s collaborate</div>' +
        '<h3 class="cm-title" id="cmTitle">Tell us about your work.</h3>' +
        '<p class="cm-sub">Health systems, investigators, and partners — leave your details and a short note. We\'ll get back to you personally.</p>' +
      '</div>' +
      '<form novalidate>' +
        '<div class="cm-row">' +
          '<div class="cm-field">' +
            '<label for="cmName">Name <span class="req">*</span></label>' +
            '<input id="cmName" name="name" type="text" autocomplete="name" placeholder="Dr. Jane Doe" required>' +
          '</div>' +
          '<div class="cm-field">' +
            '<label for="cmOrg">Organization</label>' +
            '<input id="cmOrg" name="org" type="text" autocomplete="organization" placeholder="Institution / company">' +
          '</div>' +
        '</div>' +
        '<div class="cm-field">' +
          '<label for="cmEmail">Email <span class="req">*</span></label>' +
          '<input id="cmEmail" name="email" type="email" autocomplete="email" placeholder="you@institution.org" required>' +
        '</div>' +
        '<div class="cm-field">' +
          '<label for="cmMsg">Message <span class="req">*</span></label>' +
          '<textarea id="cmMsg" name="message" placeholder="How would you like to work with Karyon?" required></textarea>' +
        '</div>' +
        '<div class="cm-actions">' +
          '<button class="cm-submit" type="submit">Send message</button>' +
          '<span class="cm-note">Goes straight to our partnerships team at ' + INBOX + '.</span>' +
        '</div>' +
      '</form>' +
      '<div class="cm-success">' +
        '<div class="cm-check">&#10003;</div>' +
        '<h4>Message ready to send.</h4>' +
        '<p>Your email draft has opened — just hit send. Prefer to write directly? Reach us anytime at ' + INBOX + '.</p>' +
      '</div>' +
    '</div>';
  document.body.appendChild(overlay);

  var modal = overlay.querySelector('.contact-modal');
  var form = overlay.querySelector('form');
  var lastFocus = null;

  function open(e) {
    if (e) e.preventDefault();
    lastFocus = document.activeElement;
    modal.classList.remove('is-sent');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(function () { var f = overlay.querySelector('#cmName'); if (f) f.focus(); }, 80);
  }
  function close() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  // Intercept every "Let's Collaborate" CTA across the site
  document.querySelectorAll('.nav-cta').forEach(function (btn) {
    btn.addEventListener('click', open);
  });

  overlay.querySelector('.cm-close').addEventListener('click', close);
  overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && overlay.classList.contains('open')) close(); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.name.value.trim();
    var email = form.email.value.trim();
    var msg = form.message.value.trim();
    if (!name || !email || !msg) {
      [form.name, form.email, form.message].forEach(function (el) {
        el.style.borderColor = el.value.trim() ? '' : 'var(--danger)';
      });
      return;
    }
    var org = form.org.value.trim();
    var subject = 'Collaboration enquiry — ' + name + (org ? ' (' + org + ')' : '');
    var body = msg + '\n\n— ' + name + (org ? '\n' + org : '') + '\n' + email;
    window.location.href = 'mailto:' + INBOX +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
    modal.classList.add('is-sent');
  });
})();

// Shared site footer — single source of truth for ALL pages.
// Edit the markup here once; every page that includes site.js updates automatically.
(function () {
  var mailIcon = '<svg class="cb-mail" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5" stroke="currentColor" stroke-width="2"/><path d="M3 6l9 6 9-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Contact us</span>';

  var FOOTER_HTML =
    '<div class="wrap">' +
      '<div style="max-width: 70ch; margin-left: auto; margin-right: auto; text-align: center;">' +
        '<p class="eyebrow" style="color: oklch(0.65 0.03 250);">Partner with Karyon Bio</p>' +
        '<h2>The technology is ready. The need is urgent. <em>The time is now.</em></h2>' +
        '<p style="color: oklch(0.78 0.01 250); font-size: 17px; max-width: 56ch; margin-left: auto; margin-right: auto;">' +
          'We\'re inviting health systems, investigators, and strategic partners to help validate LiverTwin ' +
          'in their populations and embed the standard of care for liver disease at scale.' +
        '</p>' +
      '</div>' +
      '<div class="cta-grid">' +
        '<div class="cta">' +
          '<div class="l">For health systems</div>' +
          '<h5>Run a validation site.</h5>' +
          '<p>Partner with us to validate LiverTwin in your population. We handle the integration; you define the clinical workflow and co-author the real-world evidence.</p>' +
          '<a class="go" href="mailto:partnerships@karyon.bio">Become a validation site →</a>' +
        '</div>' +
        '<div class="cta">' +
          '<div class="l">For clinicians &amp; investigators</div>' +
          '<h5>Shape the standard of care.</h5>' +
          '<p>Join as a principal investigator or clinical advisor. Help define the triage thresholds and contribute to the evidence base that will set the new bar in hepatology.</p>' +
          '<a class="go" href="mailto:partnerships@karyon.bio">Join the clinical advisory →</a>' +
        '</div>' +
        '<div class="cta">' +
          '<div class="l">For investors &amp; strategics</div>' +
          '<h5>The metabolic platform.</h5>' +
          '<p>A capital-efficient path from liver fibrosis to the full metabolic digital twin — with regulatory, clinical, and commercial motion already underway.</p>' +
          '<a class="go" href="mailto:partnerships@karyon.bio">Request data room →</a>' +
        '</div>' +
      '</div>' +
      '<div class="colophon">' +
        '<div>' +
          '<div class="brandline"><img src="../assets/logos/karyon-horizontal.png" alt="Karyon Bio" class="footer-logo"></div>' +
          '<p class="tagline">Agentic AI for liver disease.</p>' +
          '<a href="https://www.linkedin.com/company/karyon-bio/" target="_blank" rel="noopener" class="linkedin"><span class="li-circle"><svg viewBox="0 0 24 24" fill="#0a1b3d" xmlns="http://www.w3.org/2000/svg"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.49 6S0 4.88 0 3.5 1.11 1 2.49 1s2.49 1.12 2.49 2.5zM0.24 8h4.5v14H0.24V8zm7.5 0h4.31v1.91h.06c.6-1.14 2.07-2.34 4.26-2.34 4.56 0 5.4 3 5.4 6.9V22h-4.5v-6.62c0-1.58-.03-3.6-2.2-3.6-2.2 0-2.54 1.72-2.54 3.49V22h-4.5V8z"/></svg></span>LinkedIn</a>' +
        '</div>' +
        '<div>' +
          '<div class="col-head">US Office</div>' +
          '<address>855 Maude Ave<br>Mountain View, CA 94043</address>' +
          '<a href="mailto:srinivas@karyon.bio" class="footer-contact-btn">' + mailIcon + '</a>' +
        '</div>' +
        '<div>' +
          '<div class="col-head">India Office</div>' +
          '<address>13th Cross Rd, Indiranagar<br>Bengaluru 560038</address>' +
          '<a href="mailto:lakshmi.balasubramanian@karyon.bio" class="footer-contact-btn">' + mailIcon + '</a>' +
        '</div>' +
        '<div>' +
          '<div class="col-head">Saudi Arabia Office</div>' +
          '<address>King Fahd Rd<br>Riyadh 12211</address>' +
          '<a href="mailto:maytha.alshammari@karyon.bio" class="footer-contact-btn">' + mailIcon + '</a>' +
        '</div>' +
      '</div>' +
      '<div class="legal">' +
        '<span>© 2026 Karyon Bio. All rights reserved.</span>' +
        '<span>LiverTwin™ is a registered trademark of Karyon Bio.</span>' +
      '</div>' +
    '</div>';

  var footer = document.querySelector('footer');
  if (footer) footer.innerHTML = FOOTER_HTML;
})();

// Video modal — opens demo videos in an on-page lightbox (Wistia player web component)
(function () {
  var modal = document.getElementById('videoModal');
  if (!modal) return;
  var frame = document.getElementById('videoModalFrame');

  function open(opts) {
    if (opts.wistia) {
      frame.innerHTML = '<wistia-player media-id="' + opts.wistia + '" aspect="1.7777777777777777"></wistia-player>';
    } else if (opts.url) {
      frame.innerHTML = '<iframe src="' + opts.url + '" title="Demo video" allow="autoplay; fullscreen" allowfullscreen frameborder="0"></iframe>';
    }
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    frame.innerHTML = '';
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.js-video').forEach(function (el) {
    el.addEventListener('click', function (e) {
      var wistia = el.getAttribute('data-wistia');
      var url = el.getAttribute('data-video');
      if (!wistia && !url) return;
      e.preventDefault();
      open({ wistia: wistia, url: url });
    });
  });
  modal.querySelectorAll('[data-video-close]').forEach(function (el) {
    el.addEventListener('click', close);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) close();
  });
})();
