/* Xitorque: motion effects. No dependencies; everything degrades to a still page. */
(function () {
  'use strict';
  var doc = document;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;


  /* kinetic headline: words rise in one by one */
  [].forEach.call(doc.querySelectorAll('.split-in'), function (h) {
    var i = 0, out = [];
    [].slice.call(h.childNodes).forEach(function (n) {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { out.push(doc.createTextNode(' ')); return; }
          var s = doc.createElement('span'); s.className = 'w'; s.style.setProperty('--i', i++); s.textContent = part; out.push(s);
        });
      } else if (n.nodeType === 1) {
        var w = doc.createElement('span'); w.className = 'w'; w.style.setProperty('--i', i++); w.appendChild(n); out.push(w);
      }
    });
    h.textContent = ''; out.forEach(function (n) { h.appendChild(n); });
  });

  /* scroll progress */
  var bar = doc.createElement('div'); bar.className = 'progress'; bar.setAttribute('aria-hidden', 'true'); doc.body.appendChild(bar);
  var tick = false;
  function prog() { tick = false; var h = doc.documentElement.scrollHeight - innerHeight; bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')'; }
  addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(prog); } }, { passive: true }); prog();

  /* card spotlight follows the pointer */
  doc.addEventListener('pointermove', function (e) {
    var t = e.target.closest && e.target.closest('.card,.panel'); if (!t) return;
    var r = t.getBoundingClientRect(); t.style.setProperty('--mx', (e.clientX - r.left) + 'px'); t.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });

  /* clips: load and play only while visible; keep the still poster for reduced motion */
  var hv = doc.querySelector('.hero__video');
  if (hv && reduce) { hv.pause(); hv.removeAttribute('autoplay'); }
  var clips = [].slice.call(doc.querySelectorAll('video[data-clip]'));
  if (reduce || !('IntersectionObserver' in window)) return;
  var conn = navigator.connection; if (conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ''))) return;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (en) {
      var v = en.target;
      if (en.isIntersecting) {
        if (!v.getAttribute('src') && v.dataset.src) v.setAttribute('src', v.dataset.src);
        var p = v.play(); if (p && p.catch) p.catch(function () {});
      } else if (v.getAttribute('src')) { v.pause(); }
    });
  }, { threshold: 0.25 });
  clips.forEach(function (v) { io.observe(v); });

  /* hero video: pause when off screen or reduced motion */
  if (hv && 'IntersectionObserver' in window) new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { var p = hv.play(); if (p && p.catch) p.catch(function () {}); } else hv.pause(); }); }).observe(hv);
})();
