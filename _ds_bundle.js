/* @ds-bundle: {"format":3,"namespace":"KaryonBioDesignSystem_f96a4b","components":[{"name":"ClosingSlide","sourcePath":"slides/ClosingSlide.jsx"},{"name":"ContentSlide","sourcePath":"slides/ContentSlide.jsx"},{"name":"QuoteSlide","sourcePath":"slides/QuoteSlide.jsx"},{"name":"SectionSlide","sourcePath":"slides/SectionSlide.jsx"},{"name":"Slide","sourcePath":"slides/Slide.jsx"},{"name":"TitleSlide","sourcePath":"slides/TitleSlide.jsx"},{"name":"Button","sourcePath":"ui_kits/karyon-website/Button.jsx"},{"name":"CtaBanner","sourcePath":"ui_kits/karyon-website/CtaBanner.jsx"},{"name":"FeatureGrid","sourcePath":"ui_kits/karyon-website/FeatureGrid.jsx"},{"name":"Footer","sourcePath":"ui_kits/karyon-website/Footer.jsx"},{"name":"Hero","sourcePath":"ui_kits/karyon-website/Hero.jsx"},{"name":"NavBar","sourcePath":"ui_kits/karyon-website/NavBar.jsx"},{"name":"PlatformSection","sourcePath":"ui_kits/karyon-website/PlatformSection.jsx"},{"name":"Composer","sourcePath":"ui_kits/livaid/Composer.jsx"},{"name":"Mascot","sourcePath":"ui_kits/livaid/Mascot.jsx"},{"name":"SendIcon","sourcePath":"ui_kits/livaid/Mascot.jsx"},{"name":"Message","sourcePath":"ui_kits/livaid/Message.jsx"},{"name":"Greeting","sourcePath":"ui_kits/livaid/Message.jsx"},{"name":"TypingDots","sourcePath":"ui_kits/livaid/Message.jsx"},{"name":"Sidebar","sourcePath":"ui_kits/livaid/Sidebar.jsx"}],"sourceHashes":{"export/karyon-bio-site/karyon-site/site.js":"9392d16daed4","karyon-site/site.js":"c5641fd33283","livertwin-site/site.js":"cd1df77f8dea","slides/ClosingSlide.jsx":"db17a5ed7a85","slides/ContentSlide.jsx":"0b5bc42e6d15","slides/QuoteSlide.jsx":"f5cbb125b9ff","slides/SectionSlide.jsx":"276f0a9064a6","slides/Slide.jsx":"992e7f79ee16","slides/TitleSlide.jsx":"2b5889118660","ui_kits/karyon-website/Button.jsx":"5c41090a3974","ui_kits/karyon-website/CtaBanner.jsx":"e437134b16bb","ui_kits/karyon-website/FeatureGrid.jsx":"3b89a258d454","ui_kits/karyon-website/Footer.jsx":"03f87951eef5","ui_kits/karyon-website/Hero.jsx":"9530902def2a","ui_kits/karyon-website/NavBar.jsx":"08fa63febabc","ui_kits/karyon-website/PlatformSection.jsx":"80b117acc452","ui_kits/livaid/Composer.jsx":"8e90aaa8557a","ui_kits/livaid/Mascot.jsx":"3ea289e8f665","ui_kits/livaid/Message.jsx":"fff29420f06c","ui_kits/livaid/Sidebar.jsx":"47112e01aeb7"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.KaryonBioDesignSystem_f96a4b = window.KaryonBioDesignSystem_f96a4b || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// export/karyon-bio-site/karyon-site/site.js
try { (() => {
// LiverTwin multi-page shared scripts
(function () {
  var dropdown = document.getElementById('techDropdown');
  var trigger = document.getElementById('techDropdownTrigger');
  if (dropdown && trigger) {
    trigger.addEventListener('click', function (e) {
      e.stopPropagation();
      var ab = document.getElementById('aboutDropdown');
      if (ab) ab.classList.remove('open');
      dropdown.classList.toggle('open');
      if (!dropdown.classList.contains('open')) {
        var sub = document.getElementById('nvidiaSubItem');
        if (sub) sub.classList.remove('open');
      }
    });
    document.addEventListener('click', function () {
      dropdown.classList.remove('open');
      var sub = document.getElementById('nvidiaSubItem');
      if (sub) sub.classList.remove('open');
    });
  }
  var aboutDropdown = document.getElementById('aboutDropdown');
  var aboutTrigger = document.getElementById('aboutDropdownTrigger');
  if (aboutDropdown && aboutTrigger) {
    aboutTrigger.addEventListener('click', function (e) {
      e.stopPropagation();
      var td = document.getElementById('techDropdown');
      if (td) td.classList.remove('open');
      var sub = document.getElementById('nvidiaSubItem');
      if (sub) sub.classList.remove('open');
      aboutDropdown.classList.toggle('open');
    });
    document.addEventListener('click', function () {
      aboutDropdown.classList.remove('open');
    });
  }
  var nvidiaSubItem = document.getElementById('nvidiaSubItem');
  var nvidiaSubTrigger = document.getElementById('nvidiaSubTrigger');
  if (nvidiaSubItem && nvidiaSubTrigger) {
    nvidiaSubTrigger.addEventListener('click', function (e) {
      e.stopPropagation();
      nvidiaSubItem.classList.toggle('open');
    });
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
  if (cta) inner.insertBefore(btn, cta);else inner.appendChild(btn);
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    links.classList.toggle('open');
    btn.classList.toggle('open');
  });
  // close when a real link is tapped
  links.querySelectorAll('a[href]').forEach(function (a) {
    a.addEventListener('click', function () {
      links.classList.remove('open');
      btn.classList.remove('open');
    });
  });
})();
// active nav link
(function () {
  var here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a[href]').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === here) a.classList.add('active');
  });
  var techPages = ['livertwin.html', 'performance.html', 'carepathway.html', 'technology.html'];
  if (techPages.indexOf(here) !== -1) {
    var t = document.getElementById('techDropdownTrigger');
    if (t) t.classList.add('active');
  }
  var aboutPages = ['about-karyon.html', 'team.html'];
  if (aboutPages.indexOf(here) !== -1) {
    var a = document.getElementById('aboutDropdownTrigger');
    if (a) a.classList.add('active');
  }
})();
// perf bars
(function () {
  const fills = document.querySelectorAll('.perf-bar .fill');
  if (!fills.length) return;
  fills.forEach(f => f.style.width = '0%');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const f = e.target;
        requestAnimationFrame(() => {
          f.style.width = f.dataset.w + '%';
        });
        io.unobserve(f);
      }
    });
  }, {
    threshold: 0.3
  });
  fills.forEach(f => io.observe(f));
})();
// dot matrix
(function () {
  const host = document.getElementById('dotMatrix');
  if (!host) return;
  const total = 120,
    diagnosed = Math.round(total * 0.06);
  for (let i = 0; i < total; i++) {
    const d = document.createElement('div');
    d.className = 'd ' + (i < diagnosed ? 'diag' : 'hidden');
    host.appendChild(d);
  }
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
      if (on) {
        p.removeAttribute('hidden');
      } else {
        p.setAttribute('hidden', '');
      }
    });
  }
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      activate(t.dataset.tab);
    });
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
  overlay.innerHTML = '<div class="contact-modal">' + '<button class="cm-close" type="button" aria-label="Close">&times;</button>' + '<div class="cm-head">' + '<div class="cm-eyebrow">Let\'s collaborate</div>' + '<h3 class="cm-title" id="cmTitle">Tell us about your work.</h3>' + '<p class="cm-sub">Health systems, investigators, and partners — leave your details and a short note. We\'ll get back to you personally.</p>' + '</div>' + '<form novalidate>' + '<div class="cm-row">' + '<div class="cm-field">' + '<label for="cmName">Name <span class="req">*</span></label>' + '<input id="cmName" name="name" type="text" autocomplete="name" placeholder="Dr. Jane Doe" required>' + '</div>' + '<div class="cm-field">' + '<label for="cmOrg">Organization</label>' + '<input id="cmOrg" name="org" type="text" autocomplete="organization" placeholder="Institution / company">' + '</div>' + '</div>' + '<div class="cm-field">' + '<label for="cmEmail">Email <span class="req">*</span></label>' + '<input id="cmEmail" name="email" type="email" autocomplete="email" placeholder="you@institution.org" required>' + '</div>' + '<div class="cm-field">' + '<label for="cmMsg">Message <span class="req">*</span></label>' + '<textarea id="cmMsg" name="message" placeholder="How would you like to work with Karyon?" required></textarea>' + '</div>' + '<div class="cm-actions">' + '<button class="cm-submit" type="submit">Send message</button>' + '<span class="cm-note">Goes straight to our partnerships team at ' + INBOX + '.</span>' + '</div>' + '</form>' + '<div class="cm-success">' + '<div class="cm-check">&#10003;</div>' + '<h4>Message ready to send.</h4>' + '<p>Your email draft has opened — just hit send. Prefer to write directly? Reach us anytime at ' + INBOX + '.</p>' + '</div>' + '</div>';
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
    setTimeout(function () {
      var f = overlay.querySelector('#cmName');
      if (f) f.focus();
    }, 80);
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
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) close();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.classList.contains('open')) close();
  });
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
    window.location.href = 'mailto:' + INBOX + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    modal.classList.add('is-sent');
  });
})();

// Shared site footer — single source of truth for ALL pages.
// Edit the markup here once; every page that includes site.js updates automatically.
(function () {
  var mailIcon = '<svg class="cb-mail" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5" stroke="currentColor" stroke-width="2"/><path d="M3 6l9 6 9-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Contact us</span>';
  var FOOTER_HTML = '<div class="wrap">' + '<div style="max-width: 70ch; margin-left: auto; margin-right: auto; text-align: center;">' + '<p class="eyebrow" style="color: oklch(0.65 0.03 250);">Partner with Karyon Bio</p>' + '<h2>The technology is ready. The need is urgent. <em>The time is now.</em></h2>' + '<p style="color: oklch(0.78 0.01 250); font-size: 17px; max-width: 56ch; margin-left: auto; margin-right: auto;">' + 'We\'re inviting health systems, investigators, and strategic partners to help validate LiverTwin ' + 'in their populations and embed the standard of care for liver disease at scale.' + '</p>' + '</div>' + '<div class="cta-grid">' + '<div class="cta">' + '<div class="l">For health systems</div>' + '<h5>Run a validation site.</h5>' + '<p>Partner with us to validate LiverTwin in your population. We handle the integration; you define the clinical workflow and co-author the real-world evidence.</p>' + '<a class="go" href="mailto:partnerships@karyon.bio">Become a validation site →</a>' + '</div>' + '<div class="cta">' + '<div class="l">For clinicians &amp; investigators</div>' + '<h5>Shape the standard of care.</h5>' + '<p>Join as a principal investigator or clinical advisor. Help define the triage thresholds and contribute to the evidence base that will set the new bar in hepatology.</p>' + '<a class="go" href="mailto:partnerships@karyon.bio">Join the clinical advisory →</a>' + '</div>' + '<div class="cta">' + '<div class="l">For investors &amp; strategics</div>' + '<h5>The metabolic platform.</h5>' + '<p>A capital-efficient path from liver fibrosis to the full metabolic digital twin — with regulatory, clinical, and commercial motion already underway.</p>' + '<a class="go" href="mailto:partnerships@karyon.bio">Request data room →</a>' + '</div>' + '</div>' + '<div class="colophon">' + '<div>' + '<div class="brandline"><img src="../assets/logos/karyon-horizontal.png" alt="Karyon Bio" class="footer-logo"></div>' + '<p class="tagline">Agentic AI for liver disease.</p>' + '<a href="https://www.linkedin.com/company/karyon-bio/" target="_blank" rel="noopener" class="linkedin"><span class="li-circle"><svg viewBox="0 0 24 24" fill="#0a1b3d" xmlns="http://www.w3.org/2000/svg"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.49 6S0 4.88 0 3.5 1.11 1 2.49 1s2.49 1.12 2.49 2.5zM0.24 8h4.5v14H0.24V8zm7.5 0h4.31v1.91h.06c.6-1.14 2.07-2.34 4.26-2.34 4.56 0 5.4 3 5.4 6.9V22h-4.5v-6.62c0-1.58-.03-3.6-2.2-3.6-2.2 0-2.54 1.72-2.54 3.49V22h-4.5V8z"/></svg></span>LinkedIn</a>' + '</div>' + '<div>' + '<div class="col-head">US Office</div>' + '<address>855 Maude Ave<br>Mountain View, CA 94043</address>' + '<a href="mailto:rashmi@karyon.bio" class="footer-contact-btn">' + mailIcon + '</a>' + '</div>' + '<div>' + '<div class="col-head">India Office</div>' + '<address>13th Cross Rd, Indiranagar<br>Bengaluru 560038</address>' + '<a href="mailto:lakshmi.balasubramanian@karyon.bio" class="footer-contact-btn">' + mailIcon + '</a>' + '</div>' + '<div>' + '<div class="col-head">Saudi Arabia Office</div>' + '<address>King Fahd Rd<br>Riyadh 12211</address>' + '<a href="mailto:maytha.alshammari@karyon.bio" class="footer-contact-btn">' + mailIcon + '</a>' + '</div>' + '</div>' + '<div class="legal">' + '<span>© 2026 Karyon Bio. All rights reserved.</span>' + '<span>LiverTwin™ is a registered trademark of Karyon Bio.</span>' + '</div>' + '</div>';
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
      open({
        wistia: wistia,
        url: url
      });
    });
  });
  modal.querySelectorAll('[data-video-close]').forEach(function (el) {
    el.addEventListener('click', close);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) close();
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "export/karyon-bio-site/karyon-site/site.js", error: String((e && e.message) || e) }); }

// karyon-site/site.js
try { (() => {
// LiverTwin multi-page shared scripts
(function () {
  var dropdown = document.getElementById('techDropdown');
  var trigger = document.getElementById('techDropdownTrigger');
  if (dropdown && trigger) {
    trigger.addEventListener('click', function (e) {
      e.stopPropagation();
      var ab = document.getElementById('aboutDropdown');
      if (ab) ab.classList.remove('open');
      dropdown.classList.toggle('open');
      if (!dropdown.classList.contains('open')) {
        var sub = document.getElementById('nvidiaSubItem');
        if (sub) sub.classList.remove('open');
      }
    });
    document.addEventListener('click', function () {
      dropdown.classList.remove('open');
      var sub = document.getElementById('nvidiaSubItem');
      if (sub) sub.classList.remove('open');
    });
  }
  var aboutDropdown = document.getElementById('aboutDropdown');
  var aboutTrigger = document.getElementById('aboutDropdownTrigger');
  if (aboutDropdown && aboutTrigger) {
    aboutTrigger.addEventListener('click', function (e) {
      e.stopPropagation();
      var td = document.getElementById('techDropdown');
      if (td) td.classList.remove('open');
      var sub = document.getElementById('nvidiaSubItem');
      if (sub) sub.classList.remove('open');
      aboutDropdown.classList.toggle('open');
    });
    document.addEventListener('click', function () {
      aboutDropdown.classList.remove('open');
    });
  }
  var nvidiaSubItem = document.getElementById('nvidiaSubItem');
  var nvidiaSubTrigger = document.getElementById('nvidiaSubTrigger');
  if (nvidiaSubItem && nvidiaSubTrigger) {
    nvidiaSubTrigger.addEventListener('click', function (e) {
      e.stopPropagation();
      nvidiaSubItem.classList.toggle('open');
    });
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
  if (cta) inner.insertBefore(btn, cta);else inner.appendChild(btn);
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    links.classList.toggle('open');
    btn.classList.toggle('open');
  });
  // close when a real link is tapped
  links.querySelectorAll('a[href]').forEach(function (a) {
    a.addEventListener('click', function () {
      links.classList.remove('open');
      btn.classList.remove('open');
    });
  });
})();
// active nav link
(function () {
  var here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a[href]').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === here) a.classList.add('active');
  });
  var techPages = ['livertwin.html', 'performance.html', 'carepathway.html', 'technology.html'];
  if (techPages.indexOf(here) !== -1) {
    var t = document.getElementById('techDropdownTrigger');
    if (t) t.classList.add('active');
  }
  var aboutPages = ['about-karyon.html', 'team.html'];
  if (aboutPages.indexOf(here) !== -1) {
    var a = document.getElementById('aboutDropdownTrigger');
    if (a) a.classList.add('active');
  }
})();
// perf bars
(function () {
  const fills = document.querySelectorAll('.perf-bar .fill');
  if (!fills.length) return;
  fills.forEach(f => f.style.width = '0%');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const f = e.target;
        requestAnimationFrame(() => {
          f.style.width = f.dataset.w + '%';
        });
        io.unobserve(f);
      }
    });
  }, {
    threshold: 0.3
  });
  fills.forEach(f => io.observe(f));
})();
// dot matrix
(function () {
  const host = document.getElementById('dotMatrix');
  if (!host) return;
  const total = 120,
    diagnosed = Math.round(total * 0.06);
  for (let i = 0; i < total; i++) {
    const d = document.createElement('div');
    d.className = 'd ' + (i < diagnosed ? 'diag' : 'hidden');
    host.appendChild(d);
  }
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
      if (on) {
        p.removeAttribute('hidden');
      } else {
        p.setAttribute('hidden', '');
      }
    });
  }
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      activate(t.dataset.tab);
    });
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
  overlay.innerHTML = '<div class="contact-modal">' + '<button class="cm-close" type="button" aria-label="Close">&times;</button>' + '<div class="cm-head">' + '<div class="cm-eyebrow">Let\'s collaborate</div>' + '<h3 class="cm-title" id="cmTitle">Tell us about your work.</h3>' + '<p class="cm-sub">Health systems, investigators, and partners — leave your details and a short note. We\'ll get back to you personally.</p>' + '</div>' + '<form novalidate>' + '<div class="cm-row">' + '<div class="cm-field">' + '<label for="cmName">Name <span class="req">*</span></label>' + '<input id="cmName" name="name" type="text" autocomplete="name" placeholder="Dr. Jane Doe" required>' + '</div>' + '<div class="cm-field">' + '<label for="cmOrg">Organization</label>' + '<input id="cmOrg" name="org" type="text" autocomplete="organization" placeholder="Institution / company">' + '</div>' + '</div>' + '<div class="cm-field">' + '<label for="cmEmail">Email <span class="req">*</span></label>' + '<input id="cmEmail" name="email" type="email" autocomplete="email" placeholder="you@institution.org" required>' + '</div>' + '<div class="cm-field">' + '<label for="cmMsg">Message <span class="req">*</span></label>' + '<textarea id="cmMsg" name="message" placeholder="How would you like to work with Karyon?" required></textarea>' + '</div>' + '<div class="cm-actions">' + '<button class="cm-submit" type="submit">Send message</button>' + '<span class="cm-note">Goes straight to our partnerships team at ' + INBOX + '.</span>' + '</div>' + '</form>' + '<div class="cm-success">' + '<div class="cm-check">&#10003;</div>' + '<h4>Message ready to send.</h4>' + '<p>Your email draft has opened — just hit send. Prefer to write directly? Reach us anytime at ' + INBOX + '.</p>' + '</div>' + '</div>';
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
    setTimeout(function () {
      var f = overlay.querySelector('#cmName');
      if (f) f.focus();
    }, 80);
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
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) close();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.classList.contains('open')) close();
  });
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
    window.location.href = 'mailto:' + INBOX + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    modal.classList.add('is-sent');
  });
})();

// Shared site footer — single source of truth for ALL pages.
// Edit the markup here once; every page that includes site.js updates automatically.
(function () {
  var mailIcon = '<svg class="cb-mail" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5" stroke="currentColor" stroke-width="2"/><path d="M3 6l9 6 9-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Contact us</span>';
  var FOOTER_HTML = '<div class="wrap">' + '<div style="max-width: 70ch; margin-left: auto; margin-right: auto; text-align: center;">' + '<p class="eyebrow" style="color: oklch(0.65 0.03 250);">Partner with Karyon Bio</p>' + '<h2>The technology is ready. The need is urgent. <em>The time is now.</em></h2>' + '<p style="color: oklch(0.78 0.01 250); font-size: 17px; max-width: 56ch; margin-left: auto; margin-right: auto;">' + 'We\'re inviting health systems, investigators, and strategic partners to help validate LiverTwin ' + 'in their populations and embed the standard of care for liver disease at scale.' + '</p>' + '</div>' + '<div class="cta-grid">' + '<div class="cta">' + '<div class="l">For health systems</div>' + '<h5>Run a validation site.</h5>' + '<p>Partner with us to validate LiverTwin in your population. We handle the integration; you define the clinical workflow and co-author the real-world evidence.</p>' + '<a class="go" href="mailto:partnerships@karyon.bio">Become a validation site →</a>' + '</div>' + '<div class="cta">' + '<div class="l">For clinicians &amp; investigators</div>' + '<h5>Shape the standard of care.</h5>' + '<p>Join as a principal investigator or clinical advisor. Help define the triage thresholds and contribute to the evidence base that will set the new bar in hepatology.</p>' + '<a class="go" href="mailto:partnerships@karyon.bio">Join the clinical advisory →</a>' + '</div>' + '<div class="cta">' + '<div class="l">For investors &amp; strategics</div>' + '<h5>The metabolic platform.</h5>' + '<p>A capital-efficient path from liver fibrosis to the full metabolic digital twin — with regulatory, clinical, and commercial motion already underway.</p>' + '<a class="go" href="mailto:partnerships@karyon.bio">Request data room →</a>' + '</div>' + '</div>' + '<div class="colophon">' + '<div>' + '<div class="brandline"><img src="../assets/logos/karyon-horizontal.png" alt="Karyon Bio" class="footer-logo"></div>' + '<p class="tagline">Agentic AI for liver disease.</p>' + '<a href="https://www.linkedin.com/company/karyon-bio/" target="_blank" rel="noopener" class="linkedin"><span class="li-circle"><svg viewBox="0 0 24 24" fill="#0a1b3d" xmlns="http://www.w3.org/2000/svg"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.49 6S0 4.88 0 3.5 1.11 1 2.49 1s2.49 1.12 2.49 2.5zM0.24 8h4.5v14H0.24V8zm7.5 0h4.31v1.91h.06c.6-1.14 2.07-2.34 4.26-2.34 4.56 0 5.4 3 5.4 6.9V22h-4.5v-6.62c0-1.58-.03-3.6-2.2-3.6-2.2 0-2.54 1.72-2.54 3.49V22h-4.5V8z"/></svg></span>LinkedIn</a>' + '</div>' + '<div>' + '<div class="col-head">US Office</div>' + '<address>855 Maude Ave<br>Mountain View, CA 94043</address>' + '<a href="mailto:srinivas@karyon.bio" class="footer-contact-btn">' + mailIcon + '</a>' + '</div>' + '<div>' + '<div class="col-head">India Office</div>' + '<address>13th Cross Rd, Indiranagar<br>Bengaluru 560038</address>' + '<a href="mailto:lakshmi.balasubramanian@karyon.bio" class="footer-contact-btn">' + mailIcon + '</a>' + '</div>' + '<div>' + '<div class="col-head">Saudi Arabia Office</div>' + '<address>King Fahd Rd<br>Riyadh 12211</address>' + '<a href="mailto:maytha.alshammari@karyon.bio" class="footer-contact-btn">' + mailIcon + '</a>' + '</div>' + '</div>' + '<div class="legal">' + '<span>© 2026 Karyon Bio. All rights reserved.</span>' + '<span>LiverTwin™ is a registered trademark of Karyon Bio.</span>' + '</div>' + '</div>';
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
      open({
        wistia: wistia,
        url: url
      });
    });
  });
  modal.querySelectorAll('[data-video-close]').forEach(function (el) {
    el.addEventListener('click', close);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) close();
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "karyon-site/site.js", error: String((e && e.message) || e) }); }

// livertwin-site/site.js
try { (() => {
// LiverTwin multi-page shared scripts
(function () {
  var dropdown = document.getElementById('techDropdown');
  var trigger = document.getElementById('techDropdownTrigger');
  if (dropdown && trigger) {
    trigger.addEventListener('click', function (e) {
      e.stopPropagation();
      dropdown.classList.toggle('open');
      if (!dropdown.classList.contains('open')) {
        var sub = document.getElementById('nvidiaSubItem');
        if (sub) sub.classList.remove('open');
      }
    });
    document.addEventListener('click', function () {
      dropdown.classList.remove('open');
      var sub = document.getElementById('nvidiaSubItem');
      if (sub) sub.classList.remove('open');
    });
  }
  var nvidiaSubItem = document.getElementById('nvidiaSubItem');
  var nvidiaSubTrigger = document.getElementById('nvidiaSubTrigger');
  if (nvidiaSubItem && nvidiaSubTrigger) {
    nvidiaSubTrigger.addEventListener('click', function (e) {
      e.stopPropagation();
      nvidiaSubItem.classList.toggle('open');
    });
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
  if (cta) inner.insertBefore(btn, cta);else inner.appendChild(btn);
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    links.classList.toggle('open');
    btn.classList.toggle('open');
  });
  // close when a real link is tapped
  links.querySelectorAll('a[href]').forEach(function (a) {
    a.addEventListener('click', function () {
      links.classList.remove('open');
      btn.classList.remove('open');
    });
  });
})();
// active nav link
(function () {
  var here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a[href]').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === here) a.classList.add('active');
  });
  var techPages = ['livertwin.html', 'performance.html', 'carepathway.html', 'technology.html'];
  if (techPages.indexOf(here) !== -1) {
    var t = document.getElementById('techDropdownTrigger');
    if (t) t.classList.add('active');
  }
})();
// perf bars
(function () {
  const fills = document.querySelectorAll('.perf-bar .fill');
  if (!fills.length) return;
  fills.forEach(f => f.style.width = '0%');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const f = e.target;
        requestAnimationFrame(() => {
          f.style.width = f.dataset.w + '%';
        });
        io.unobserve(f);
      }
    });
  }, {
    threshold: 0.3
  });
  fills.forEach(f => io.observe(f));
})();
// dot matrix
(function () {
  const host = document.getElementById('dotMatrix');
  if (!host) return;
  const total = 120,
    diagnosed = Math.round(total * 0.06);
  for (let i = 0; i < total; i++) {
    const d = document.createElement('div');
    d.className = 'd ' + (i < diagnosed ? 'diag' : 'hidden');
    host.appendChild(d);
  }
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "livertwin-site/site.js", error: String((e && e.message) || e) }); }

// slides/Slide.jsx
try { (() => {
/* Shared slide frame — 1280×720 */
function Slide({
  children,
  bg = '#fff',
  label
}) {
  return /*#__PURE__*/React.createElement("div", {
    "data-screen-label": label,
    style: {
      width: 1280,
      height: 720,
      position: 'relative',
      overflow: 'hidden',
      background: bg,
      fontFamily: 'var(--font-sans)',
      flex: '0 0 auto'
    }
  }, children);
}
Object.assign(__ds_scope, { Slide });
})(); } catch (e) { __ds_ns.__errors.push({ path: "slides/Slide.jsx", error: String((e && e.message) || e) }); }

// slides/ClosingSlide.jsx
try { (() => {
/* ClosingSlide — dark, thank you + contact */
function ClosingSlide() {
  return /*#__PURE__*/React.createElement(__ds_scope.Slide, {
    bg: "var(--surface-deep)",
    label: "Closing"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../assets/patterns/node-pattern-1.png",
    alt: "",
    style: {
      position: 'absolute',
      left: -70,
      bottom: -90,
      width: 520,
      opacity: .14
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 96,
      top: '50%',
      transform: 'translateY(-50%)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 76,
      letterSpacing: '-.02em',
      color: '#fff'
    }
  }, "Let\u2019s build the", /*#__PURE__*/React.createElement("br", null), "future of ", /*#__PURE__*/React.createElement("span", {
    className: "k-text-gradient"
  }, "liver care"), "."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 40,
      display: 'flex',
      gap: 48,
      fontSize: 17,
      color: 'rgba(255,255,255,.8)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: '.14em',
      textTransform: 'uppercase',
      color: 'var(--k-green)',
      marginBottom: 8
    }
  }, "Contact"), "srinivas@karyon.bio", /*#__PURE__*/React.createElement("br", null), "www.karyon.bio"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: '.14em',
      textTransform: 'uppercase',
      color: 'var(--k-green)',
      marginBottom: 8
    }
  }, "Location"), "855 Maude Ave", /*#__PURE__*/React.createElement("br", null), "Mountain View, CA 94043"))), /*#__PURE__*/React.createElement("img", {
    src: "../assets/logos/karyon-white.png",
    alt: "Karyon.Bio",
    style: {
      position: 'absolute',
      right: 80,
      bottom: 64,
      height: 40
    }
  }));
}
Object.assign(__ds_scope, { ClosingSlide });
})(); } catch (e) { __ds_ns.__errors.push({ path: "slides/ClosingSlide.jsx", error: String((e && e.message) || e) }); }

// slides/ContentSlide.jsx
try { (() => {
/* ContentSlide — white, title + icon feature rows, node corner accent */
function ContentSlide() {
  const rows = [{
    icon: 'shield-alert.png',
    h: 'Early Detection',
    p: 'Surface liver-disease risk earlier from multimodal patient data.'
  }, {
    icon: 'data-pie.png',
    h: 'Accurate Prognosis',
    p: 'Predict progression with omics-trained precision models.'
  }, {
    icon: 'health-heart.png',
    h: 'Personalized Care',
    p: 'Tailor treatment to each patient\u2019s unique clinical profile.'
  }];
  return /*#__PURE__*/React.createElement(__ds_scope.Slide, {
    bg: "var(--surface-2)",
    label: "Content"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../assets/patterns/corner.png",
    alt: "",
    style: {
      position: 'absolute',
      right: 0,
      top: 0,
      width: 240,
      opacity: .9
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 96,
      top: 88
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "k-overline",
    style: {
      fontSize: 14
    }
  }, "The Platform"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: '12px 0 0',
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 46,
      letterSpacing: '-.02em',
      color: 'var(--fg-1)'
    }
  }, "Precision at every stage")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 96,
      top: 250,
      right: 96,
      display: 'flex',
      flexDirection: 'column',
      gap: 26
    }
  }, rows.map(r => /*#__PURE__*/React.createElement("div", {
    key: r.h,
    style: {
      display: 'flex',
      gap: 24,
      alignItems: 'center',
      background: '#fff',
      border: '1px solid var(--border-1)',
      borderRadius: 18,
      padding: '26px 30px',
      boxShadow: 'var(--shadow-sm)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: '../assets/icons/' + r.icon,
    alt: "",
    style: {
      width: 58,
      height: 58,
      flex: '0 0 auto'
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: '0 0 6px',
      fontSize: 24,
      fontWeight: 700,
      color: 'var(--fg-1)'
    }
  }, r.h), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 17,
      lineHeight: 1.45,
      color: 'var(--fg-2)'
    }
  }, r.p))))), /*#__PURE__*/React.createElement("img", {
    src: "../assets/logos/karyon-horizontal.png",
    alt: "",
    style: {
      position: 'absolute',
      left: 96,
      bottom: 40,
      height: 26,
      opacity: .85
    }
  }));
}
Object.assign(__ds_scope, { ContentSlide });
})(); } catch (e) { __ds_ns.__errors.push({ path: "slides/ContentSlide.jsx", error: String((e && e.message) || e) }); }

// slides/QuoteSlide.jsx
try { (() => {
/* QuoteSlide — image left, big pull-quote right */
function QuoteSlide() {
  return /*#__PURE__*/React.createElement(__ds_scope.Slide, {
    bg: "#fff",
    label: "Quote"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      top: 0,
      bottom: 0,
      width: 520
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../assets/imagery/lab-research.png",
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 600,
      top: 0,
      bottom: 0,
      right: 96,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 120,
      lineHeight: .8,
      color: 'var(--k-green)',
      marginBottom: 8
    }
  }, "\u201C"), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 38,
      lineHeight: 1.25,
      letterSpacing: '-.01em',
      color: 'var(--fg-1)'
    }
  }, "Through innovation and dedication, even the most challenging conditions can be met with precision and care."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 32,
      display: 'flex',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 44,
      height: 3,
      background: 'var(--grad-green-blue)',
      borderRadius: 2
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16,
      fontWeight: 700,
      color: 'var(--fg-2)'
    }
  }, "Karyon.Bio \u2014 Brand Philosophy"))));
}
Object.assign(__ds_scope, { QuoteSlide });
})(); } catch (e) { __ds_ns.__errors.push({ path: "slides/QuoteSlide.jsx", error: String((e && e.message) || e) }); }

// slides/SectionSlide.jsx
try { (() => {
/* SectionSlide — gradient band, big section number + title */
function SectionSlide() {
  return /*#__PURE__*/React.createElement(__ds_scope.Slide, {
    bg: "var(--grad-brand)",
    label: "Section"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../assets/patterns/node-pattern-1.png",
    alt: "",
    style: {
      position: 'absolute',
      right: -40,
      top: -60,
      width: 460,
      opacity: .18
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 96,
      top: '50%',
      transform: 'translateY(-50%)',
      right: 200
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 120,
      lineHeight: 1,
      color: 'rgba(255,255,255,.32)'
    }
  }, "01"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: '8px 0 0',
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 56,
      letterSpacing: '-.02em',
      color: '#fff'
    }
  }, "The Platform"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '18px 0 0',
      fontSize: 20,
      lineHeight: 1.5,
      color: 'rgba(255,255,255,.85)',
      maxWidth: 620
    }
  }, "How Karyon\u2019s multimodal AI turns complex liver data into precise, actionable care.")), /*#__PURE__*/React.createElement("img", {
    src: "../assets/logos/karyon-white.png",
    alt: "Karyon.Bio",
    style: {
      position: 'absolute',
      right: 64,
      bottom: 56,
      height: 34,
      opacity: .9
    }
  }));
}
Object.assign(__ds_scope, { SectionSlide });
})(); } catch (e) { __ds_ns.__errors.push({ path: "slides/SectionSlide.jsx", error: String((e && e.message) || e) }); }

// slides/TitleSlide.jsx
try { (() => {
/* TitleSlide — deep navy with node pattern, white logo + big title */
function TitleSlide() {
  return /*#__PURE__*/React.createElement(__ds_scope.Slide, {
    bg: "var(--grad-deep)",
    label: "Title"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../assets/patterns/node-pattern-1.png",
    alt: "",
    style: {
      position: 'absolute',
      right: -60,
      bottom: -80,
      width: 560,
      opacity: .16
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 96,
      top: 92
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../assets/logos/karyon-white.png",
    alt: "Karyon.Bio",
    style: {
      height: 52
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 96,
      top: 300,
      right: 420
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      letterSpacing: '.18em',
      textTransform: 'uppercase',
      color: 'var(--k-green)',
      marginBottom: 22
    }
  }, "Corporate Overview \xB7 2024"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 72,
      lineHeight: 1.04,
      letterSpacing: '-.02em',
      color: '#fff'
    }
  }, "Innovating the Future of ", /*#__PURE__*/React.createElement("span", {
    className: "k-text-gradient"
  }, "Liver Care"), " with AI")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 96,
      bottom: 70,
      fontSize: 16,
      color: 'rgba(255,255,255,.6)',
      fontWeight: 500
    }
  }, "www.karyon.bio"));
}
Object.assign(__ds_scope, { TitleSlide });
})(); } catch (e) { __ds_ns.__errors.push({ path: "slides/TitleSlide.jsx", error: String((e && e.message) || e) }); }

// ui_kits/karyon-website/Button.jsx
try { (() => {
/* Shared Button — Karyon website */
function Button({
  variant = 'primary',
  children,
  onClick,
  size = 'md'
}) {
  const base = {
    fontFamily: 'var(--font-sans)',
    fontWeight: 700,
    cursor: 'pointer',
    border: 'none',
    borderRadius: '999px',
    transition: 'transform .18s, box-shadow .18s, filter .18s',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    whiteSpace: 'nowrap',
    fontSize: size === 'lg' ? '16px' : '14.5px',
    padding: size === 'lg' ? '15px 30px' : '12px 24px'
  };
  const variants = {
    primary: {
      background: 'var(--grad-brand)',
      color: '#fff',
      boxShadow: 'var(--shadow-brand)'
    },
    green: {
      background: 'var(--k-green)',
      color: '#063d28',
      boxShadow: 'var(--shadow-green)'
    },
    outline: {
      background: 'rgba(255,255,255,.0)',
      color: 'var(--k-royal)',
      boxShadow: 'inset 0 0 0 1.5px var(--k-royal)'
    },
    onDark: {
      background: '#fff',
      color: 'var(--k-navy)',
      boxShadow: 'var(--shadow-sm)'
    },
    ghostDark: {
      background: 'rgba(255,255,255,.08)',
      color: '#fff',
      boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.35)'
    }
  };
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      ...base,
      ...variants[variant],
      transform: hover ? 'translateY(-2px)' : 'none',
      filter: hover ? 'brightness(1.05)' : 'none'
    }
  }, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/karyon-website/Button.jsx", error: String((e && e.message) || e) }); }

// ui_kits/karyon-website/CtaBanner.jsx
try { (() => {
/* CtaBanner — gradient call-to-action band */
function CtaBanner() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--surface-2)',
      padding: '20px 32px 88px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      position: 'relative',
      overflow: 'hidden',
      background: 'var(--grad-brand)',
      borderRadius: 28,
      padding: '60px 56px',
      boxShadow: 'var(--shadow-brand)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/patterns/node-pattern-1.png",
    alt: "",
    style: {
      position: 'absolute',
      right: -20,
      top: -30,
      width: 280,
      opacity: .18
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      maxWidth: 640
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: '0 0 14px',
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 36,
      letterSpacing: '-.02em',
      color: '#fff'
    }
  }, "Ready to transform liver care?"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '0 0 28px',
      fontSize: 17,
      lineHeight: 1.6,
      color: 'rgba(255,255,255,.9)'
    }
  }, "Partner with Karyon.Bio to bring precision diagnostics and personalized treatment to your patients."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "onDark",
    size: "lg"
  }, "Request a Demo"), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "ghostDark",
    size: "lg"
  }, "Contact Us")))));
}
Object.assign(__ds_scope, { CtaBanner });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/karyon-website/CtaBanner.jsx", error: String((e && e.message) || e) }); }

// ui_kits/karyon-website/FeatureGrid.jsx
try { (() => {
/* FeatureGrid — capability cards using bespoke gradient icons */
function FeatureGrid() {
  const features = [{
    icon: 'shield-alert.png',
    title: 'Early Detection',
    body: 'Identify liver disease risk earlier with AI analysis of multimodal patient data.'
  }, {
    icon: 'data-pie.png',
    title: 'Accurate Prognosis',
    body: 'Predict disease progression with precision models trained on omics data.'
  }, {
    icon: 'health-heart.png',
    title: 'Personalized Care',
    body: 'Treatment strategies tailored to each patient\u2019s unique clinical profile.'
  }, {
    icon: 'growth.png',
    title: 'Better Outcomes',
    body: 'Turn complex medical challenges into measurable paths to recovery.'
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--surface-2)',
      padding: '88px 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      maxWidth: 640,
      margin: '0 auto 52px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "k-overline"
  }, "The Karyon Platform"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: '12px 0 14px',
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 40,
      letterSpacing: '-.02em',
      color: 'var(--fg-1)'
    }
  }, "Precision at every stage of care"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 17,
      lineHeight: 1.6,
      color: 'var(--fg-2)'
    }
  }, "From the first signal to a personalized plan, our AI integrates seamlessly into the most complex medical challenges.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 22
    }
  }, features.map(f => /*#__PURE__*/React.createElement("article", {
    key: f.title,
    style: {
      background: '#fff',
      border: '1px solid var(--border-1)',
      borderRadius: 18,
      padding: 26,
      boxShadow: 'var(--shadow-sm)',
      transition: 'transform .2s, box-shadow .2s'
    },
    onMouseEnter: e => {
      e.currentTarget.style.transform = 'translateY(-4px)';
      e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = 'none';
      e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: '../../assets/icons/' + f.icon,
    alt: "",
    style: {
      width: 48,
      height: 48
    }
  }), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: '16px 0 8px',
      fontSize: 18,
      fontWeight: 700,
      color: 'var(--fg-1)'
    }
  }, f.title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 14,
      lineHeight: 1.55,
      color: 'var(--fg-2)'
    }
  }, f.body))))));
}
Object.assign(__ds_scope, { FeatureGrid });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/karyon-website/FeatureGrid.jsx", error: String((e && e.message) || e) }); }

// ui_kits/karyon-website/Footer.jsx
try { (() => {
/* Footer — deep navy, logo + columns */
function Footer() {
  const cols = [{
    h: 'Platform',
    items: ['Diagnostics', 'Prognosis', 'Personalized Care', 'LivAid']
  }, {
    h: 'Company',
    items: ['About', 'Science', 'Team', 'Careers']
  }, {
    h: 'Resources',
    items: ['Publications', 'Press', 'Contact', 'Privacy']
  }];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--surface-deep)',
      padding: '64px 32px 36px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.4fr 1fr 1fr 1fr',
      gap: 40
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logos/karyon-white.png",
    alt: "Karyon.Bio",
    style: {
      height: 40,
      marginBottom: 18
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 13.5,
      lineHeight: 1.6,
      color: 'rgba(255,255,255,.6)',
      maxWidth: 280
    }
  }, "Innovating the Future of Liver Care with AI.", /*#__PURE__*/React.createElement("br", null), "855 Maude Ave, Mountain View, CA 94043")), cols.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.h
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: '.12em',
      textTransform: 'uppercase',
      color: 'var(--k-green)',
      marginBottom: 16
    }
  }, c.h), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      margin: 0,
      padding: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 11
    }
  }, c.items.map(i => /*#__PURE__*/React.createElement("li", {
    key: i
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      fontSize: 14,
      color: 'rgba(255,255,255,.72)',
      textDecoration: 'none'
    },
    onMouseEnter: e => e.currentTarget.style.color = '#fff',
    onMouseLeave: e => e.currentTarget.style.color = 'rgba(255,255,255,.72)'
  }, i))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 48,
      paddingTop: 24,
      borderTop: '1px solid rgba(255,255,255,.12)',
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 12.5,
      color: 'rgba(255,255,255,.5)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2024 Karyon Bio Ltd. All rights reserved."), /*#__PURE__*/React.createElement("span", null, "www.karyon.bio"))));
}
Object.assign(__ds_scope, { Footer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/karyon-website/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/karyon-website/Hero.jsx
try { (() => {
/* Hero — deep navy gradient, headline, CTA, futuristic imagery */
function Hero() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      overflow: 'hidden',
      background: 'var(--grad-deep)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/patterns/node-pattern-1.png",
    alt: "",
    style: {
      position: 'absolute',
      right: -40,
      bottom: -30,
      width: 360,
      opacity: .14,
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '92px 32px 96px',
      display: 'grid',
      gridTemplateColumns: '1.05fr .95fr',
      gap: 56,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      marginBottom: 22,
      padding: '7px 16px',
      borderRadius: 999,
      fontSize: 12.5,
      fontWeight: 700,
      letterSpacing: '.04em',
      color: '#fff',
      background: 'rgba(40,229,147,.16)',
      border: '1px solid rgba(40,229,147,.4)',
      whiteSpace: 'nowrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: 999,
      background: 'var(--k-green)'
    }
  }), "AI-POWERED LIVER CARE"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 56,
      lineHeight: 1.05,
      letterSpacing: '-.02em',
      color: '#fff'
    }
  }, "Innovating the", /*#__PURE__*/React.createElement("br", null), "Future of ", /*#__PURE__*/React.createElement("span", {
    className: "k-text-gradient"
  }, "Liver Care"), /*#__PURE__*/React.createElement("br", null), "with AI"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '24px 0 32px',
      fontSize: 18.5,
      lineHeight: 1.65,
      maxWidth: 520,
      color: 'rgba(255,255,255,.8)',
      fontWeight: 400
    }
  }, "Bridging the gap between health challenges and cutting-edge solutions \u2014 early diagnosis, accurate prognosis, and personalized treatment strategies."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "green",
    size: "lg"
  }, "Request a Demo"), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "ghostDark",
    size: "lg"
  }, "Explore the Science"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: 24,
      overflow: 'hidden',
      boxShadow: '0 30px 80px rgba(0,0,0,.45)',
      border: '1px solid rgba(255,255,255,.12)',
      aspectRatio: '1/1'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/imagery/cells-molecules.jpg",
    alt: "Liver cell research",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  })))));
}
Object.assign(__ds_scope, { Hero });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/karyon-website/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/karyon-website/NavBar.jsx
try { (() => {
/* NavBar — frosted sticky top nav over content */
function NavBar({
  onNav,
  active
}) {
  const links = ['Platform', 'Science', 'LivAid', 'Team', 'Contact'];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: 'rgba(255,255,255,.82)',
      backdropFilter: 'blur(14px)',
      borderBottom: '1px solid var(--border-1)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '0 32px',
      height: 72,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logos/karyon-horizontal.png",
    alt: "Karyon.Bio",
    style: {
      height: 34,
      cursor: 'pointer'
    },
    onClick: () => onNav && onNav('home')
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 30,
      alignItems: 'center'
    }
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    onClick: () => onNav && onNav(l),
    style: {
      fontSize: 14.5,
      fontWeight: 600,
      cursor: 'pointer',
      textDecoration: 'none',
      color: active === l ? 'var(--k-royal)' : 'var(--fg-2)',
      transition: 'color .15s'
    },
    onMouseEnter: e => e.currentTarget.style.color = 'var(--k-royal)',
    onMouseLeave: e => e.currentTarget.style.color = active === l ? 'var(--k-royal)' : 'var(--fg-2)'
  }, l)), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "primary"
  }, "Request a Demo"))));
}
Object.assign(__ds_scope, { NavBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/karyon-website/NavBar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/karyon-website/PlatformSection.jsx
try { (() => {
/* PlatformSection — multi-organ ambition + research imagery, dark band */
function PlatformSection() {
  const organs = ['Hepatology', 'Cardiology', 'Renal / CKD', 'Respiratory'];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      background: 'var(--surface-deep)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '88px 32px',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 56,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: 24,
      overflow: 'hidden',
      boxShadow: '0 24px 60px rgba(0,0,0,.4)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/imagery/scientist-screen.png",
    alt: "Researcher analyzing data",
    style: {
      width: '100%',
      display: 'block'
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "k-overline",
    style: {
      color: 'var(--k-green)'
    }
  }, "One Platform"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: '12px 0 18px',
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 38,
      letterSpacing: '-.02em',
      color: '#fff',
      lineHeight: 1.12
    }
  }, "Built for the liver.", /*#__PURE__*/React.createElement("br", null), "Designed to scale."), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '0 0 26px',
      fontSize: 16.5,
      lineHeight: 1.65,
      color: 'rgba(255,255,255,.78)'
    }
  }, "Karyon\u2019s multimodal AI core radiates across organ systems \u2014 integrating omics, imaging and clinical signals into a single, connected diagnostic intelligence."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 12,
      marginBottom: 30
    }
  }, organs.map((o, i) => /*#__PURE__*/React.createElement("span", {
    key: o,
    style: {
      fontSize: 13.5,
      fontWeight: 700,
      padding: '9px 18px',
      borderRadius: 999,
      color: i === 0 ? '#063d28' : '#fff',
      background: i === 0 ? 'var(--k-green)' : 'rgba(255,255,255,.08)',
      border: i === 0 ? 'none' : '1px solid rgba(255,255,255,.22)'
    }
  }, o, i > 0 ? '  ·  soon' : ''))), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "onDark"
  }, "See the Roadmap"))));
}
Object.assign(__ds_scope, { PlatformSection });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/karyon-website/PlatformSection.jsx", error: String((e && e.message) || e) }); }

// ui_kits/livaid/Mascot.jsx
try { (() => {
/* LivAid chat — shared bits: mascot avatar + send icon */
function Mascot({
  size = 40,
  glow = false
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      width: size,
      height: size,
      borderRadius: 12,
      flex: '0 0 auto',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'rgba(40,200,221,.10)',
      boxShadow: glow ? '0 0 0 3px rgba(40,229,147,.25)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logos/livaid-mascot.png",
    alt: "LivAid",
    style: {
      width: '78%',
      height: '78%',
      objectFit: 'contain'
    }
  }));
}
function SendIcon({
  color = '#fff'
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: "2.4",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 19V5M5 12l7-7 7 7"
  }));
}
Object.assign(__ds_scope, { Mascot, SendIcon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/livaid/Mascot.jsx", error: String((e && e.message) || e) }); }

// ui_kits/livaid/Composer.jsx
try { (() => {
/* Composer — input + send */
function Composer({
  onSend,
  disabled
}) {
  const [val, setVal] = React.useState('');
  const submit = () => {
    const t = val.trim();
    if (!t || disabled) return;
    onSend(t);
    setVal('');
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '16px 28px 22px',
      background: 'var(--surface-2)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 760,
      margin: '0 auto',
      display: 'flex',
      alignItems: 'flex-end',
      gap: 10,
      background: '#fff',
      border: '1px solid var(--border-2)',
      borderRadius: 16,
      padding: '8px 8px 8px 18px',
      boxShadow: 'var(--shadow-sm)'
    }
  }, /*#__PURE__*/React.createElement("textarea", {
    value: val,
    onChange: e => setVal(e.target.value),
    onKeyDown: e => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        submit();
      }
    },
    rows: 1,
    placeholder: "Ask LivAid about a patient, panel or report\u2026",
    style: {
      flex: 1,
      border: 'none',
      outline: 'none',
      resize: 'none',
      fontFamily: 'var(--font-sans)',
      fontSize: 14.5,
      lineHeight: 1.5,
      color: 'var(--fg-1)',
      background: 'transparent',
      maxHeight: 120,
      padding: '8px 0'
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: submit,
    "aria-label": "Send",
    style: {
      width: 40,
      height: 40,
      flex: '0 0 auto',
      borderRadius: 12,
      border: 'none',
      cursor: disabled ? 'default' : 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: disabled ? 'var(--gray-300)' : 'var(--grad-brand)',
      boxShadow: disabled ? 'none' : 'var(--shadow-brand)',
      transition: '.18s'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.SendIcon, null))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      fontSize: 11.5,
      color: 'var(--fg-3)',
      marginTop: 10
    }
  }, "LivAid\u2122 can make mistakes. Verify clinical decisions with a qualified professional."));
}
Object.assign(__ds_scope, { Composer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/livaid/Composer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/livaid/Message.jsx
try { (() => {
/* Message bubbles + greeting banner */
function Message({
  role,
  children
}) {
  const isUser = role === 'user';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start',
      marginBottom: 22,
      flexDirection: isUser ? 'row-reverse' : 'row'
    }
  }, isUser ? /*#__PURE__*/React.createElement("span", {
    style: {
      width: 36,
      height: 36,
      borderRadius: '50%',
      flex: '0 0 auto',
      background: 'var(--surface-3)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--fg-3)'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "19",
    height: "19",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "7",
    r: "4"
  }))) : /*#__PURE__*/React.createElement(__ds_scope.Mascot, {
    size: 36
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: '72%',
      padding: '13px 17px',
      borderRadius: 16,
      fontSize: 14.5,
      lineHeight: 1.6,
      background: isUser ? 'var(--grad-brand)' : '#fff',
      color: isUser ? '#fff' : 'var(--fg-1)',
      border: isUser ? 'none' : '1px solid var(--border-1)',
      boxShadow: isUser ? 'var(--shadow-brand)' : 'var(--shadow-xs)',
      borderTopRightRadius: isUser ? 4 : 16,
      borderTopLeftRadius: isUser ? 16 : 4
    }
  }, children));
}
function Greeting({
  text
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      margin: '8px 0 30px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 22,
      letterSpacing: '-.01em',
      color: 'var(--k-royal)',
      marginBottom: 14
    }
  }, "\u201C", text, "\u201D"), /*#__PURE__*/React.createElement(__ds_scope.Mascot, {
    size: 48,
    glow: true
  }));
}
function TypingDots() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 5,
      alignItems: 'center',
      padding: '3px 2px'
    }
  }, [0, 1, 2].map(i => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: 'var(--k-blue)',
      animation: `livaidBounce 1.2s ${i * 0.18}s infinite ease-in-out`
    }
  })));
}
Object.assign(__ds_scope, { Message, Greeting, TypingDots });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/livaid/Message.jsx", error: String((e && e.message) || e) }); }

// ui_kits/livaid/Sidebar.jsx
try { (() => {
/* Sidebar — query history, directory path, uploaded files */
function Sidebar() {
  const history = ['Liver fibrosis stage from F4-8821 panel', 'Compare ALT/AST trend over 6 months', 'MELD score interpretation for Pat_4335', 'Summarize biopsy findings'];
  const files = [{
    name: 'Pat_433577_liver_analysis_data.pdf',
    kind: 'pdf'
  }, {
    name: 'Additional_data.xls',
    kind: 'xls'
  }];
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 280,
      flex: '0 0 280px',
      background: '#fff',
      borderRight: '1px solid var(--border-1)',
      display: 'flex',
      flexDirection: 'column',
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 20px 14px',
      borderBottom: '1px solid var(--border-1)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logos/livaid-logo.png",
    alt: "LivAid",
    style: {
      height: 30
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '16px 16px 8px'
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: {
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      padding: '11px 14px',
      borderRadius: 10,
      border: 'none',
      cursor: 'pointer',
      background: 'var(--grad-brand)',
      color: '#fff',
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      fontSize: 14,
      boxShadow: 'var(--shadow-sm)'
    }
  }, "+ New Query")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 20px 6px',
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: '.1em',
      textTransform: 'uppercase',
      color: 'var(--fg-3)'
    }
  }, "Query History"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto',
      padding: '0 12px'
    }
  }, history.map((h, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      padding: '10px 12px',
      borderRadius: 8,
      fontSize: 13,
      lineHeight: 1.4,
      color: 'var(--fg-2)',
      cursor: 'pointer',
      marginBottom: 2,
      background: i === 0 ? 'rgba(40,101,221,.08)' : 'transparent',
      fontWeight: i === 0 ? 600 : 400
    },
    onMouseEnter: e => {
      if (i !== 0) e.currentTarget.style.background = 'var(--surface-3)';
    },
    onMouseLeave: e => {
      if (i !== 0) e.currentTarget.style.background = 'transparent';
    }
  }, h))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid var(--border-1)',
      padding: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '10px 12px',
      borderRadius: 8,
      background: 'var(--k-royal)',
      color: '#fff',
      fontSize: 12.5,
      fontWeight: 600,
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "15",
    height: "15",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      opacity: .9
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 20h16a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1h-7.5L10 4H4a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1Z"
  })), "Enter Directory Path"), files.map(f => /*#__PURE__*/React.createElement("div", {
    key: f.name,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '7px 4px',
      fontSize: 12.5,
      color: 'var(--fg-2)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 26,
      height: 26,
      borderRadius: 6,
      flex: '0 0 auto',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: f.kind === 'pdf' ? 'rgba(224,85,107,.14)' : 'rgba(17,158,99,.14)',
      color: f.kind === 'pdf' ? '#e0556b' : '#119e63',
      fontSize: 9,
      fontWeight: 800
    }
  }, f.kind.toUpperCase()), /*#__PURE__*/React.createElement("span", {
    style: {
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, f.name)))));
}
Object.assign(__ds_scope, { Sidebar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/livaid/Sidebar.jsx", error: String((e && e.message) || e) }); }

__ds_ns.ClosingSlide = __ds_scope.ClosingSlide;

__ds_ns.ContentSlide = __ds_scope.ContentSlide;

__ds_ns.QuoteSlide = __ds_scope.QuoteSlide;

__ds_ns.SectionSlide = __ds_scope.SectionSlide;

__ds_ns.Slide = __ds_scope.Slide;

__ds_ns.TitleSlide = __ds_scope.TitleSlide;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.CtaBanner = __ds_scope.CtaBanner;

__ds_ns.FeatureGrid = __ds_scope.FeatureGrid;

__ds_ns.Footer = __ds_scope.Footer;

__ds_ns.Hero = __ds_scope.Hero;

__ds_ns.NavBar = __ds_scope.NavBar;

__ds_ns.PlatformSection = __ds_scope.PlatformSection;

__ds_ns.Composer = __ds_scope.Composer;

__ds_ns.Mascot = __ds_scope.Mascot;

__ds_ns.SendIcon = __ds_scope.SendIcon;

__ds_ns.Message = __ds_scope.Message;

__ds_ns.Greeting = __ds_scope.Greeting;

__ds_ns.TypingDots = __ds_scope.TypingDots;

__ds_ns.Sidebar = __ds_scope.Sidebar;

})();
