/**
 * The day/night switch in the top bar. Until it is used, the site follows the device.
 *
 * Dependencies:
 *  - Theme (${JS_ROOT}/theme.js)
 */

const toggle = document.getElementById('mode-toggle');

function syncState() {
  toggle.setAttribute('aria-checked', Theme.isDark);
}

export function modeWatcher() {
  if (!toggle || !Theme.isToggleable) {
    return;
  }

  syncState();

  toggle.addEventListener('click', () => {
    Theme.update(Theme.isDark ? Theme.Mode.LIGHT : Theme.Mode.DARK);
  });

  // Also covers the device switching between light and dark
  window.addEventListener('message', (event) => {
    if (event.source === window && event.data?.id === Theme.eventId) {
      syncState();
    }
  });
}
