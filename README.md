# redxplyr

**redxplyr** is a branded, accessible media player for HTML5 video, HTML5 audio, YouTube, Vimeo and HLS playback.

It is maintained by **xgauravyaduvanshii** and published for:

- Website: [redxplyr.flyingdarkdev.com](https://redxplyr.flyingdarkdev.com)
- GitHub: [xgauravyaduvanshii/redxplyr](https://github.com/xgauravyaduvanshii/redxplyr)
- Contact: [xgauravyaduvanshii@gmail.com](mailto:xgauravyaduvanshii@gmail.com)

redxplyr keeps the proven Plyr playback core and updates the project identity, demo interface, generated assets and deployment targets for the RedxPlyr fork.

## Highlights

- HTML5 video and audio with custom controls
- YouTube and Vimeo embeds with one consistent API
- HLS demo support through `hls.js`
- Captions, keyboard shortcuts, fullscreen and Picture-in-Picture support
- Sass source files and CSS custom properties for styling
- Versioned CDN-style assets from `redxplyr.flyingdarkdev.com`
- Modern demo UI built for the RedxPlyr brand

## Quick Start

Install from the package once published:

```bash
pnpm add redxplyr
```

Use it as an ES module:

```js
import RedxPlyr from 'redxplyr';
import 'redxplyr/dist/redxplyr.css';

const player = new RedxPlyr('#player');
```

Or use the hosted files:

```html
<link rel="stylesheet" href="https://redxplyr.flyingdarkdev.com/3.8.4/redxplyr.css" />
<script src="https://redxplyr.flyingdarkdev.com/3.8.4/redxplyr.js"></script>
<script>
  const player = new RedxPlyr('#player');
</script>
```

## Markup

HTML5 video:

```html
<video id="player" playsinline controls data-poster="/static/demo/poster.jpg">
  <source src="/static/demo/video-720p.mp4" type="video/mp4" size="720" />
  <source src="/static/demo/video-1080p.mp4" type="video/mp4" size="1080" />
  <track kind="captions" label="English" src="/static/demo/captions.en.vtt" srclang="en" default />
</video>
```

HTML5 audio:

```html
<audio id="player" controls>
  <source src="/static/demo/audio.mp3" type="audio/mp3" />
</audio>
```

YouTube:

```html
<div id="player" data-plyr-provider="youtube" data-plyr-embed-id="bTqVqk7FSmY"></div>
```

Vimeo:

```html
<div id="player" data-plyr-provider="vimeo" data-plyr-embed-id="40648169"></div>
```

The internal DOM/CSS hooks still use the `plyr` and `data-plyr-*` naming expected by the playback core. The package, generated files, website, docs and deploy targets are branded as RedxPlyr.

## Development

Install dependencies:

```bash
pnpm install
pnpm --dir demo install --ignore-workspace
```

Build the library and demo:

```bash
pnpm run build
```

Run the local demo:

```bash
pnpm start
```

The dev server serves `demo/` through BrowserSync, usually at:

```text
http://localhost:3000
```

## Generated Files

The build creates:

- `dist/redxplyr.js`
- `dist/redxplyr.min.js`
- `dist/redxplyr.mjs`
- `dist/redxplyr.polyfilled.js`
- `dist/redxplyr.css`
- `dist/redxplyr.svg`
- `demo/dist/demo.js`
- `demo/dist/demo.css`

Generated `dist/`, `demo/dist/` and dependency folders are ignored by Git.

## Deployment

Deployment config lives in `deploy.json`.

Both the demo and versioned CDN-style assets are configured to use:

```text
redxplyr.flyingdarkdev.com
```

The deploy task:

```bash
pnpm run deploy
```

runs linting, prepares versioned URLs, builds assets, uploads files and opens the deployed preview. It expects the Cloudflare R2 and S3 credentials configured for this fork.

## Customizing

redxplyr exposes the same core options as Plyr. Common options:

```js
const player = new RedxPlyr('#player', {
  controls: ['play-large', 'play', 'progress', 'current-time', 'mute', 'volume', 'settings', 'fullscreen'],
  captions: { active: true },
  keyboard: { global: true },
  iconUrl: 'https://redxplyr.flyingdarkdev.com/3.8.4/redxplyr.svg',
});
```

Primary styling can be changed with CSS custom properties:

```css
:root {
  --plyr-color-main: #dc263b;
  --plyr-control-radius: 6px;
}
```

## Project Details

| Item | Value |
| --- | --- |
| Project | redxplyr |
| Author | xgauravyaduvanshii |
| Email | xgauravyaduvanshii@gmail.com |
| Website | https://redxplyr.flyingdarkdev.com |
| Repository | https://github.com/xgauravyaduvanshii/redxplyr.git |
| License | MIT |

## Credits

redxplyr is a branded fork built on top of the original Plyr project. The original MIT license and attribution are retained in `LICENSE.md`.
