(function() {
  'use strict';
  function fmtBytes(bytes) {
    if (!bytes || bytes < 0) return '0 B';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1048576).toFixed(2) + ' MB';
  }
  function getEls() {
    return {
      overlay: document.getElementById('ox-loader-overlay'),
      ring: document.getElementById('ox-loader-ring'),
      title: document.getElementById('ox-loader-title'),
      sub: document.getElementById('ox-loader-sub'),
      bar: document.getElementById('ox-loader-bar-fill'),
      bytes: document.getElementById('ox-loader-bytes'),
      pct: document.getElementById('ox-loader-pct'),
      s1: document.getElementById('ox-step-1'),
      s2: document.getElementById('ox-step-2'),
      s3: document.getElementById('ox-step-3'),
    };
  }
  function setSteps(els, activeStep) {
    [els.s1, els.s2, els.s3].forEach(function(el, i) {
      if (!el) return;
      var idx = i + 1;
      el.classList.remove('active', 'done');
      if (idx < activeStep) el.classList.add('done');
      else if (idx === activeStep) el.classList.add('active');
    });
  }
  window.OryvexLoader = {
    start: function(label) {
      var els = getEls();
      if (!els.overlay) return;
      els.overlay.classList.add('active');
      els.ring.className = 'ox-loader-ring';
      els.title.textContent = 'Fetching Extension Package';
      els.sub.textContent = label || 'Connecting to Oryvex Proxy...';
      els.bar.className = 'ox-loader-bar-fill indeterminate';
      els.bar.style.width = '38%';
      els.bytes.textContent = 'Authenticating with Oryvex Edge Relay...';
      els.pct.textContent = '...';
      setSteps(els, 1);
    },
    progress: function(loaded, total) {
      var els = getEls();
      if (!els.overlay || !els.overlay.classList.contains('active')) return;
      setSteps(els, 2);
      if (total && total > 0) {
        var pct = Math.min(100, Math.round((loaded / total) * 100));
        els.bar.className = 'ox-loader-bar-fill';
        els.bar.style.width = Math.max(6, pct) + '%';
        els.bytes.textContent = fmtBytes(loaded) + ' / ' + fmtBytes(total);
        els.pct.textContent = pct + '%';
      } else {
        els.bar.className = 'ox-loader-bar-fill indeterminate';
        els.bytes.textContent = fmtBytes(loaded) + ' downloaded';
        els.pct.textContent = 'Streaming';
      }
    },
    unpacking: function() {
      var els = getEls();
      if (!els.overlay || !els.overlay.classList.contains('active')) return;
      els.title.textContent = 'Unpacking CRX Archive';
      els.bar.className = 'ox-loader-bar-fill';
      els.bar.style.width = '92%';
      els.pct.textContent = '92%';
      setSteps(els, 3);
    },
    done: function() {
      var els = getEls();
      if (!els.overlay) return;
      els.ring.className = 'ox-loader-ring done';
      els.bar.className = 'ox-loader-bar-fill';
      els.bar.style.width = '100%';
      els.pct.textContent = '100%';
      setSteps(els, 4);
      setTimeout(function() { els.overlay.classList.remove('active'); }, 260);
    },
    fail: function() {
      var els = getEls();
      if (!els.overlay) return;
      els.overlay.classList.remove('active');
    }
  };
})();
