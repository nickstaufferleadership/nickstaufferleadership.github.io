// Optional enhancement: adds a "Copy card" button. The page works fully without it.
(function () {
  var button = document.getElementById('copy-card');
  var status = document.getElementById('copy-status');
  var list = document.getElementById('handoff-prompts');
  if (!button || !status || !list || !navigator.clipboard || !window.isSecureContext) return;

  function cardText() {
    var lines = ['SHIFT HANDOFF CARD', 'One card per open issue.', ''];
    var items = list.querySelectorAll('.prompt');
    for (var i = 0; i < items.length; i++) {
      var q = items[i].querySelector('.prompt__q').textContent.trim();
      var hint = items[i].querySelector('.prompt__hint').textContent.trim();
      lines.push((i + 1) + '. ' + q.toUpperCase(), '   ' + hint, '   ', '');
    }
    lines.push('Local quality and safety rules take precedence over this card.');
    lines.push('Source: Frontline Leadership Toolkit by Nick Stauffer, nickstauffer.co');
    return lines.join('\n').replace(/\u2019/g, "'");
  }

  button.hidden = false;
  button.addEventListener('click', function () {
    navigator.clipboard.writeText(cardText()).then(function () {
      status.textContent = 'Card copied. Paste it into a message, note or shift log.';
    }, function () {
      status.textContent = 'Copy did not work here. Use Download plain-text card instead.';
    });
  });
})();
