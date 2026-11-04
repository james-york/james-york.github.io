(function () {
  var $root = document.getElementsByClassName('root')[0];
  if (window.hasEvent('touchstart')) {
    $root.dataset.isTouch = true;
    document.addEventListener('touchstart', function(){}, false);
  }

  var STORAGE_KEY = 'llp-theme';
  var toggles = document.querySelectorAll('.js-theme-toggle');

  function syncThemeUI(theme) {
    var label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    for (var i = 0; i < toggles.length; i++) {
      toggles[i].setAttribute('aria-label', label);
      toggles[i].setAttribute('title', label);
      toggles[i].setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    }
    var discordFrames = document.querySelectorAll('iframe[src*="discordapp.com/widget"], iframe[src*="discord.com/widget"]');
    for (var j = 0; j < discordFrames.length; j++) {
      var src = discordFrames[j].getAttribute('src');
      var updated = src.replace(/([?&])theme=(dark|light)/, '$1theme=' + theme);
      if (updated !== src) {
        discordFrames[j].setAttribute('src', updated);
      }
    }
  }

  var currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
  syncThemeUI(currentTheme);

  for (var i = 0; i < toggles.length; i++) {
    toggles[i].addEventListener('click', function () {
      var active = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      var next = active === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (e) {}
      syncThemeUI(next);
    });
  }
})();
