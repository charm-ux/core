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

The library theme is a CSS stylesheet that provides default custom properties and styles for the components.

To use the theme, you must include the theme stylesheet:

```html
<link rel="stylesheet" href="./node_modules/@charm-ux/core/dist/themes/charm/theme.css" />
```

Depending on your build process and any bundler you may be using, you may need to copy the CSS file to a location that your build process can access. For example, you may need to copy the CSS file to a public directory and update the href path in the link tag.

See [CSS custom properties in the Usage guide](../usage/#css-custom-properties) for basic customization.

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

Continue with the [Usage guide](../usage/) for attributes, properties, slots, events, methods, and [CSS customization](../usage/#css-custom-properties).
