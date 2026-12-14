// Filter the example spreadsheet by status.
(function () {
  var buttons = document.querySelectorAll('.chip[data-filter]');
  var rows = document.querySelectorAll('#sample tbody tr');
  var count = document.getElementById('count');
  if (!buttons.length || !rows.length) return;

  function apply(filter) {
    var shown = 0;
    rows.forEach(function (row) {
      var match = filter === 'all' || row.dataset.status === filter;
      row.hidden = !match;
      if (match) shown += 1;
    });
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.filter === filter));
    });
    if (count) count.textContent = 'Showing ' + shown + ' of ' + rows.length + ' example records';
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { apply(b.dataset.filter); });
  });
})();
