/**
 * Swap a video's picture for its YouTube player when clicked, so a page full
 * of talks doesn't load a player for each. Without this it's a plain link.
 */

export function initVideos() {
  document.querySelectorAll('a[data-video]').forEach((link) => {
    link.addEventListener('click', (event) => {
      // leave "open in a new tab" clicks alone
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();

      const player = document.createElement('iframe');
      player.className = 'embed-video';
      player.src = `https://www.youtube.com/embed/${link.dataset.video}?autoplay=1`;
      player.title = link.getAttribute('aria-label').replace(/^Play /, '');
      player.allow = 'autoplay; encrypted-media; picture-in-picture';
      player.allowFullscreen = true;

      link.closest('li').classList.add('playing');
      link.replaceWith(player);
      player.focus();
    });
  });
}
