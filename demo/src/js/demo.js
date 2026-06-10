// ==========================================================================
// redxplyr demo
// This code powers https://redxplyr.flyingdarkdev.com
// Please see README.md or github.com/xgauravyaduvanshii/redxplyr
// ==========================================================================

import Plyr from '../../../src/js/plyr';
import sources from './sources';

import 'custom-event-polyfill';
import 'url-polyfill';

const commonConfig = {
  iconUrl: 'dist/demo.svg',
  debug: true,
  keyboard: {
    global: true,
  },
  tooltips: {
    controls: true,
  },
  captions: {
    active: true,
  },
  fullscreen: {
    iosNative: true,
  },
  playsinline: true,
  vimeo: {
    // Prevent Vimeo blocking redxplyr.flyingdarkdev.com demo site
    referrerPolicy: 'no-referrer',
  },
};

(() => {
  document.addEventListener('DOMContentLoaded', () => {
    const selector = '#player';

    // Setup type toggle
    const buttons = document.querySelectorAll('[data-source]');
    const types = Object.keys(sources);
    const historySupport = Boolean(window.history && window.history.pushState);
    let currentType = window.location.hash.substring(1);
    const hasInitialType = Boolean(currentType);
    // If there's no current type set, use the resilient streaming demo.
    if (!hasInitialType) currentType = 'mux';

    // Setup the player as video by default
    const player = new Plyr(selector, {
      ...commonConfig,
      ...sources[currentType],
    });

    // Expose for tinkering in the console
    window.player = player;

    function togglePlayerVisibility(player, show) {
      if (player?.elements?.container) {
        player.elements.container.hidden = !show;
        if (player.media) {
          player.media.hidden = !show;
          if (!show) player.pause();
        }
      }
    }
    function showHlsPlayer() {
      togglePlayerVisibility(window.player, false);
      togglePlayerVisibility(window.playerHls, true);
    }
    function showMainPlayer() {
      togglePlayerVisibility(window.player, true);
      togglePlayerVisibility(window.playerHls, false);
    }

    function render(type) {
      // Remove active classes
      Array.from(buttons).forEach(button => button.classList.toggle('active', false));

      // Set active on parent
      document.querySelector(`[data-source="${type}"]`).classList.toggle('active', true);

      // Show cite
      Array.from(document.querySelectorAll('.plyr__cite')).forEach((cite) => {
        cite.hidden = true;
      });

      document.querySelector(`.plyr__cite--${type}`).hidden = false;

      if (type === 'mux') {
        showHlsPlayer();
      }
      else {
        showMainPlayer();
      }
    }

    // Set a new source
    function setSource(type, init) {
      // Bail if new type isn't known, it's the current type, or current type is empty (video is default) and new type is video
      if (!types.includes(type) || (!init && type === currentType) || (!currentType.length && type === 'mux')) {
        return;
      }

      const sourceConfig = sources[type];
      const hlsSource = sourceConfig.hlsSource;
      if (hlsSource) {
        const playerHls = new Plyr('#player-hls', { ...commonConfig, ...sourceConfig });
        window.playerHls = playerHls;
        const video = playerHls.media;
        if (Hls.isSupported()) {
          const hls = new Hls();
          hls.loadSource(hlsSource);
          hls.attachMedia(video);
        }
        else if (video.canPlayType('application/vnd.apple.mpegurl')) {
          video.src = hlsSource;
        }
      }
      else {
        window.playerHls?.destroy();
        player.source = sourceConfig;
      }
      // Set the current type for next time
      currentType = type;
      render(type);
    }

    // Bind to each button
    Array.from(buttons).forEach((button) => {
      button.addEventListener('click', () => {
        const type = button.getAttribute('data-source');
        setSource(type);

        if (historySupport) {
          window.history.pushState({ type }, '', `#${type}`);
        }
      });
    });

    // List for backwards/forwards
    window.addEventListener('popstate', (event) => {
      if (event.state && Object.keys(event.state).includes('type')) {
        setSource(event.state.type);
      }
    });

    // Replace current history state
    if (historySupport && types.includes(currentType)) {
      window.history.replaceState({ type: currentType }, '', hasInitialType ? `#${currentType}` : '');
    }

    // If it's not video, load the source
    if (currentType !== 'video') {
      setSource(currentType, true);
    }

    render(currentType);
  });
})();
