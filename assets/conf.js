/* 易混淆字列表：即時搜尋（中英文、延伸字都比對），沒結果時顯示提示。 */
(function () {
  var q = document.getElementById('cf-q');
  if (!q) return;
  var cards = [].slice.call(document.querySelectorAll('.cf-c'));
  var secs = [].slice.call(document.querySelectorAll('.cf-sec'));
  var none = document.getElementById('cf-none');
  function run() {
    var v = q.value.trim().toLowerCase(), n = 0;
    cards.forEach(function (c) { var ok = !v || c.getAttribute('data-k').indexOf(v) > -1; c.hidden = !ok; if (ok) n++; });
    secs.forEach(function (s) { s.hidden = !s.querySelector('.cf-c:not([hidden])'); });
    none.hidden = n > 0;
  }
  q.addEventListener('input', run);
})();
