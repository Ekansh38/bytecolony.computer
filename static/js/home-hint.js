// A one-time pointer at the [=] and [:] buttons on a first visit to the
// homepage. Both open something worth finding (the settings panel and the
// terminal) and neither says so, so a curved arrow and a short line point
// at them once. It goes away on any click or key and does not come back.
(function () {
  var KEY = 'bc-home-hint-seen';
  try { if (localStorage.getItem(KEY)) return; } catch (e) {}

  var a = document.getElementById('d-settings-btn');
  var b = document.getElementById('term-btn');
  if (!a || !b) return;

  var hint = document.createElement('div');
  hint.className = 'home-hint';
  hint.setAttribute('aria-hidden', 'true');
  hint.innerHTML =
    '<svg viewBox="0 0 60 64" width="44" height="47">' +
      '<path class="hh-shaft" d="M8 60 C 8 34, 22 18, 46 10" />' +
      '<path class="hh-head" d="M34 6 L 47 9.5 L 39 20" />' +
    '</svg>' +
    '<span class="hh-text">try clicking these?</span>';
  document.body.appendChild(hint);

  function place() {
    var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
    var mid = (Math.min(ra.left, rb.left) + Math.max(ra.right, rb.right)) / 2;
    var bottom = Math.max(ra.bottom, rb.bottom) + window.scrollY;
    hint.style.top = (bottom + 4) + 'px';
    // the svg's right edge lands 8px past the gap's centre, which puts
    // the arrow tip, drawn a little in from that edge, right under the gap
    hint.style.left = (mid + window.scrollX - 46 + 8) + 'px';
  }
  place();
  window.addEventListener('resize', place);

  try { localStorage.setItem(KEY, '1'); } catch (e) {}
  requestAnimationFrame(function () { hint.classList.add('show'); });

  function dismiss() {
    hint.classList.remove('show');
    hint.classList.add('gone');
    window.removeEventListener('resize', place);
    document.removeEventListener('click', dismiss, true);
    document.removeEventListener('keydown', dismiss, true);
    setTimeout(function () { if (hint.parentNode) hint.parentNode.removeChild(hint); }, 400);
  }
  // capture phase, so a click on the buttons still does its job as well
  document.addEventListener('click', dismiss, true);
  document.addEventListener('keydown', dismiss, true);
})();
