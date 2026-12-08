# Tailwind CSS Template

A simple, framework-less, plain-old-HTML template using Tailwind CSS. Use it as a template for a
simple landing page or as a starting point for something more.

## Development Environment

The toolchain (Node.js and Bun) is managed with [devbox](https://www.jetify.com/devbox). With
[direnv](https://direnv.net) installed, run `direnv allow` once and it will load automatically.

Install the dependencies:

```bash
bun install
```

Run the development server:

```bash
bun run dev
```

Run the tests and linter:

```bash
bun run test
bun run lint
```

## Deploy

Run `bun run build` and then copy all the files and folders from `./dist` to the webhost.

## Files

This very simple project uses [Vite](https://vite.dev) and the
[Tailwind CSS Vite plugin](https://tailwindcss.com/docs/installation/using-vite) to build and minify
the assets. It expects only three files:

- `./index.html`
- `./src/main.css`
- `./src/main.js`

Any additional files referenced within any of these will automatically get included. For more
information about the build process, see the documentation for Vite.

## Dark Mode

Tailwind's `dark:` variant is driven by a `dark` class on `<html>` (see `src/main.css`). The page
starts out following the visitor's system preference; the button in the top-right corner switches
between light and dark and remembers the choice in `localStorage`.

- An inline script in `index.html`'s `<head>` applies the theme before the first paint, so there's
  no flash of the wrong colors.
- `src/theme.js` wires up the toggle button and keeps following system changes until the visitor
  picks a theme.

See [Toggling dark mode manually](https://tailwindcss.com/docs/dark-mode#toggling-dark-mode-manually)
in the Tailwind docs for more.
