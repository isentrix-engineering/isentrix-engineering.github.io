// Countdown to the launch date in <time id="launch" datetime="…">. Without JavaScript the page shows the date only.
(function () {
  'use strict';

  function start() {
    var time = document.getElementById('launch');
    var box = document.getElementById('countdown');
    if (!time || !box) return;
    var target = Date.parse(time.getAttribute('datetime'));
    if (isNaN(target)) return;

    var days = document.getElementById('countdown-days');
    var hours = document.getElementById('countdown-hours');
    var minutes = document.getElementById('countdown-minutes');
    var timer = null;

    function update() {
      var left = target - Date.now();
      if (left <= 0) {
        box.hidden = true;
        document.getElementById('launch-text').textContent =
          document.documentElement.lang === 'de' ? 'Unsere Website geht online.' : 'Our website is going live.';
        if (timer) clearInterval(timer);
        return;
      }
      var m = Math.floor(left / 60000);
      days.textContent = String(Math.floor(m / 1440));
      hours.textContent = String(Math.floor(m / 60) % 24);
      minutes.textContent = String(m % 60);
      box.hidden = false;
    }

    update();
    if (!box.hidden) timer = setInterval(update, 15000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
