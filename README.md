# TapTo

A fun and interactive way to randomly choose someone from a group of people.

Everyone puts a finger on the screen of the same phone. After a few seconds TapTo picks one finger at random and fills the screen with its colour.

**Live:** https://code.simonebaldini.dev/tapto-react/

## How it works

1. Open the app and tap **Tap to start**. This tap also enables sound (see [Audio](#audio)).
2. Two or more people put a finger on the screen. Each finger gets its own coloured circle.
3. Keep the fingers still for **2 seconds**: a ring fills up around each finger as a countdown. When it is full, one finger is chosen at random, with a sound, an animation and a short vibration (on Android; iOS does not support vibration).
4. Adding or lifting a finger starts a new round and restarts the countdown. Moving fingers does not.

On the first visit an animated hint shows where to tap. On iPhone and iPad a dialog explains how to add the app to the home screen.

## Tech stack

- [React 19](https://react.dev) with the [React Compiler](https://react.dev/learn/react-compiler)
- [TypeScript](https://www.typescriptlang.org)
- [Vite 8](https://vite.dev)
- [Sass](https://sass-lang.com)
- [ESLint](https://eslint.org) with `typescript-eslint` and the React Hooks rules

## Getting started

Requirements: Node.js `^20.19.0 || >=22.12.0` (required by Vite) and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev
```

TapTo is driven by multi-touch, so a desktop browser is of little use. To try it on a phone on the same network:

```bash
pnpm dev --host
```

Then open the `Network` URL that Vite prints.

### Scripts

| Command             | Description                                        |
| ------------------- | -------------------------------------------------- |
| `pnpm dev`          | Starts the development server                      |
| `pnpm build`        | Type-checks the project and builds it into `dist/` |
| `pnpm preview`      | Serves the production build locally                |
| `pnpm lint`         | Runs ESLint                                        |
| `pnpm lint:fix`     | Runs ESLint and fixes what it can                  |
| `pnpm format`       | Formats every file with Prettier                   |
| `pnpm format:check` | Checks formatting without changing files           |

Code is formatted with [Prettier](https://prettier.io) and linted with ESLint (`eslint-config-prettier` turns off the ESLint rules that would conflict). In VS Code, install the recommended extensions to format and fix on save.

## Configuration

Environment variables are read from `.env` files (see `.env.dist` for the list):

| Variable               | Description                                                                                      |
| ---------------------- | ------------------------------------------------------------------------------------------------ |
| `VITE_APP_CONFIG_BASE` | Public path the app is served from, e.g. `/tapto-react/`. Leave it empty to serve from the root. |

`.env.production` sets the base path used for the live deploy.

## Project structure

```
src/
├── main.tsx                 # Entry point
├── App.tsx                  # Composes the screen: overlay, hint, fingers, install dialog
├── components/
│   ├── Finger/              # A finger's circle and the "chosen" animation
│   ├── Hint/                # Animated hint shown on the first visit
│   └── StartOverlay/        # "Tap to start" screen
├── hooks/
│   ├── useTouches.ts        # Tracks the fingers on the screen
│   └── useChooser.ts        # Countdown, random choice, round reset
└── lib/
    ├── haptics.ts           # Vibration, where supported
    └── sounds.ts            # Sound playback and audio unlock
public/                      # Icons, sounds, web manifest, Open Graph image
```

`useTouches` turns touch events into a plain list of `{ id, x, y }` points. `useChooser` receives that list and returns the id of the chosen finger, or `null`. Neither hook knows about the UI, so the round logic can be tested or changed on its own.

## Audio

Browsers only allow sound after a _user activation_. A `touchend` or a `click` counts as one, but a `touchstart` does not. Safari also requires each audio element to be played once inside such an event before it can play later, for example from a timer.

For this reason the app opens with the start overlay: its tap calls `unlockAudio()` (in `src/lib/sounds.ts`), and from then on every sound can play.

## Deployment

```bash
pnpm build
```

Upload the contents of `dist/` to any static host. If the app is not served from the domain root, set `VITE_APP_CONFIG_BASE` to the matching path before building.
