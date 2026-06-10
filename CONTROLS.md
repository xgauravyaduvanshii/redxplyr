# Controls

redxplyr uses the same control model as the Plyr core. You can pass an array, an HTML element, an HTML string, `false`, or a function to the `controls` option.

```js
const player = new RedxPlyr('#player', {
  controls: [
    'play-large',
    'restart',
    'rewind',
    'play',
    'fast-forward',
    'progress',
    'current-time',
    'duration',
    'mute',
    'volume',
    'captions',
    'settings',
    'pip',
    'airplay',
    'download',
    'fullscreen',
  ],
});
```

## Internationalization

```js
const player = new RedxPlyr('#player', {
  i18n: {
    play: 'Play',
    pause: 'Pause',
    mute: 'Mute',
    unmute: 'Unmute',
    captions: 'Captions',
    settings: 'Settings',
    speed: 'Speed',
    quality: 'Quality',
    enterFullscreen: 'Enter fullscreen',
    exitFullscreen: 'Exit fullscreen',
  },
});
```

## Custom HTML

If you provide custom controls, keep the selector contract aligned with the `selectors` option. The internal classes still use the `plyr__*` naming from the playback core.
