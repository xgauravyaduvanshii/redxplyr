# Contributing

Thanks for helping improve redxplyr.

## Project

- Website: https://redxplyr.flyingdarkdev.com
- Repository: https://github.com/xgauravyaduvanshii/redxplyr
- Contact: xgauravyaduvanshii@gmail.com

## Local Setup

```bash
pnpm install
pnpm --dir demo install --ignore-workspace
pnpm start
```

The demo should open at `http://localhost:3000`.

## Before Opening A Pull Request

Run:

```bash
pnpm run build
pnpm run lint
```

Keep changes scoped and include a short explanation of what changed, why it changed and how it was tested.

## Notes For Contributors

redxplyr keeps the original Plyr playback internals. Avoid renaming internal `plyr__*` CSS hooks or `data-plyr-*` attributes unless you are also updating every matching selector and runtime lookup.
