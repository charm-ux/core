---
title: Installation
---

## Prerequisites

- A supported [Node.js LTS release](https://nodejs.org) and a package manager such as npm.
- A client-side web application. Charm provides web components that can be used with plain HTML, JavaScript, TypeScript, or a framework.

## Install the component library

Install `@charm-ux/core` from [public npm](https://www.npmjs.com/package/@charm-ux/core). From your application's directory, run:

```sh
npm install @charm-ux/core
```

Or use your preferred package manager:

```sh
pnpm add @charm-ux/core
# or
yarn add @charm-ux/core
```

## Include the theme

The theme stylesheet provides shared CSS custom properties and default styles for the components.

Include it in your HTML document's `<head>` if your server exposes this path:

```html
<link rel="stylesheet" href="./node_modules/@charm-ux/core/dist/themes/charm/theme.css" />
```

Otherwise, copy the stylesheet into your publicly served assets and update `href`. Refresh the copy when upgrading the package.

If your build tool supports CSS imports, you can instead add this to your application's JavaScript entry file:

```javascript
import '@charm-ux/core/dist/themes/charm/theme.css';
```

## Use the components

Add this import to your application's client-side JavaScript or TypeScript entry point:

```javascript
import '@charm-ux/core/dist/components/button/index.js';
```

The component's `index.js` module registers the `<ch-button>` custom element with the browser.

Import a registration module for each component you use.

After registration, use the component's tag in your application's markup:

```html
<ch-button>My button</ch-button>
```

Continue with the [Usage guide](./usage.md) for attributes, properties, slots, events, methods, and [CSS customization](./usage.md#css-custom-properties).
