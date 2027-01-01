// Circular menu: delegated events, so it works in React and in plain HTML.
(function () {
  function set(dial, open) {
    dial.toggleAttribute('data-open', open)
    dial.querySelector('.dga-toggle').setAttribute('aria-expanded', String(open))
  }
  function closeAll(except) {
    document.querySelectorAll('.dga-dial[data-open]').forEach(function (d) { if (d !== except) set(d, false) })
  }
  document.addEventListener('click', function (e) {
    var orb = e.target.closest('.dga-bubble')
    var dial = orb && orb.closest('.dga-dial')
    closeAll(dial)
    if (dial) set(dial, orb.classList.contains('dga-toggle') && !dial.hasAttribute('data-open'))
  })
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return
    var dial = document.querySelector('.dga-dial[data-open]')
    if (dial) { set(dial, false); dial.querySelector('.dga-toggle').focus() }
  })
  window.addEventListener('pageshow', function () { closeAll() })
})()
