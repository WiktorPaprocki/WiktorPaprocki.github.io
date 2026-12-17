/* Wiktor Paprocki, portfolio
   Two small features, no libraries:
   1. mobile menu button
   2. highlight the nav link of the section you are reading */
(function () {
  'use strict';

  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  var links = Array.prototype.slice.call(document.querySelectorAll('.site-nav a'));

  /* ---- Mobile menu ---- */
  function setMenu(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    nav.classList.toggle('is-open', open);
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    // Close after choosing a link
    links.forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });

    // Close with Escape and return focus to the button
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });

    // Reset when the window grows past the phone layout
    var mq = window.matchMedia('(min-width: 721px)');
    var onChange = function (e) { if (e.matches) setMenu(false); };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else if (mq.addListener) mq.addListener(onChange);
  }

  /* ---- Active section in the nav ---- */
  if (!('IntersectionObserver' in window)) return;

  var sections = links
    .map(function (link) {
      var id = link.getAttribute('href').slice(1);
      return document.getElementById(id);
    })
    .filter(Boolean);

  // Sub-pages (e.g. project pages) have no in-page sections to track
  if (!sections.length) return;

  function setActive(id) {
    links.forEach(function (link) {
      var on = link.getAttribute('href') === '#' + id;
      link.classList.toggle('is-active', on);
      if (on) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }

  function atBottom() {
    return window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  }

  var observer = new IntersectionObserver(function (entries) {
    // At the very bottom the short contact section always wins
    if (atBottom()) { setActive('contact'); return; }
    entries.forEach(function (entry) {
      if (entry.isIntersecting) setActive(entry.target.id);
    });
  }, { rootMargin: '-35% 0px -60% 0px', threshold: 0 });

  sections.forEach(function (section) { observer.observe(section); });

  // The contact section is short, so highlight it when the page is scrolled to the bottom
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      ticking = false;
      if (atBottom()) setActive('contact');
    });
  }, { passive: true });

  // Nothing highlighted while the hero is on screen
  var hero = document.querySelector('.hero');
  if (hero) {
    new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting && !atBottom()) setActive('');
    }, { rootMargin: '-35% 0px -60% 0px', threshold: 0 }).observe(hero);
  }
})();


/* Looping project videos: play only while visible, and respect "reduce motion" */
(function () {
  'use strict';
  var videos = Array.prototype.slice.call(document.querySelectorAll('video[loop]'));
  if (!videos.length) return;

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) {
    videos.forEach(function (v) {
      v.removeAttribute('autoplay');
      v.pause();
      v.controls = true;
    });
    return;
  }

  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var v = entry.target;
      if (entry.isIntersecting) {
        var p = v.play();
        if (p && p.catch) p.catch(function () {});
      } else {
        v.pause();
      }
    });
  }, { threshold: 0.25 });
  videos.forEach(function (v) { io.observe(v); });
})();
