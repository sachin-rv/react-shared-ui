# Shop Shared UI

A shared React component library for the Shop micro frontend applications.

The package provides reusable `Button`, `Card`, and `Loader` components plus the package styles. It is built with React, TypeScript, Vite, and Sass.

## Requirements

- React 18 or React 19
- React DOM 18 or React DOM 19

## Installation

Install the package as a local tarball:

```bash
npm install ./shop-shared-ui-1.0.0.tgz
```

For a published package, install it by package name:

```bash
npm install @shop/shared-ui
```

## Usage

Import the components and package stylesheet:

```tsx
import '@shop/shared-ui/style.css';
import { Button, Card, Loader } from '@shop/shared-ui';

export function CheckoutPreview() {
  return (
    <Card className="checkout-card">
      <Loader />
      <Button variant="primary" size="large" type="submit">
        Continue
      </Button>
    </Card>
  );
}
```

## Components

### Button

Renders a themed button.

```tsx
<Button
  variant="danger"
  size="small"
  type="button"
  disabled={false}
  className="custom-button"
  onClick={() => console.log('Clicked')}
>
  Delete
</Button>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `React.ReactNode` | Required | Button content |
| `variant` | `'primary' \| 'secondary' \| 'danger'` | `'primary'` | Visual style |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Button size |
| `disabled` | `boolean` | `false` | Disables the button |
| `onClick` | `() => void` | `undefined` | Click handler |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Native button type |
| `className` | `string` | `''` | Additional CSS classes |

### Card

Renders a container for grouped content.

```tsx
<Card className="settings-card">
  <h2>Settings</h2>
</Card>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `React.ReactNode` | Required | Card content |
| `className` | `string` | `''` | Additional CSS classes |

### Loader

Renders the shared loading indicator.

```tsx
<Loader />
```

The loader has no configurable props.

## Development

### Initial setup

From the repository root, install dependencies from the lockfile:

```bash
npm ci
```

The project uses npm scripts for development and package validation.

### Run locally

Start the Vite development server:

```bash
npm run dev
```

Vite prints the local URL in the terminal. Use `npm run preview` to preview a completed build instead.

### Project structure

```text
src/
  components/
    Button/     # Button component and styles
    Card/       # Card component and styles
    Loader/     # Loader component
  styles/       # Shared Sass variables
  index.ts      # Public package exports
dist/           # Generated package output
```

Add new public components under `src/components` and export them from `src/components/index.ts`.

### Validate changes

Run linting and a production build:

```bash
npm run lint
npm run build
```

The build runs TypeScript declaration generation and then creates the Vite library bundle.

### Build and package locally

Build the package and create an installable tarball:

```bash
npm run build
npm pack
```

This creates `shop-shared-ui-1.0.0.tgz`, containing the files from `dist/`.

In another application, install the tarball by relative or absolute path:

```bash
npm install ../shared-ui/shop-shared-ui-1.0.0.tgz
```

Repeat `npm run build` and `npm pack`, then reinstall the tarball after making package changes.

## Package Output

The build creates the following package entry points:

- `@shop/shared-ui` - JavaScript bundle and TypeScript declarations
- `@shop/shared-ui/style.css` - compiled component styles
