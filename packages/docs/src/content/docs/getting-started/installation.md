---
title: Installation
---

## Prerequisites

- Install a supported [Node.js LTS release](https://nodejs.org) and a package manager such as npm.

### Install component library

The component library is available as `@charm-ux/core` on the [public npm registry](https://www.npmjs.com/package/@charm-ux/core). No private feed access or authentication is required.

To install the components from the package registry, run the following command (or use your preferred package manager):

```sh
npm install @charm-ux/core
```

### Include the theme

The library theme is a CSS stylesheet that provides default custom properties and styles for the components.

To use the theme, you must include the theme stylesheet:

```html
<link rel="stylesheet" href="./node_modules/@charm-ux/core/dist/themes/charm/theme.css" />
```

Review [full theme documentation](/theming) for more details on customizing the theme, as well as additional stylesheets you may want to include like a reset and dark mode.

Depending on your build process and any bundler you may be using, you may need to copy the CSS file to a location that your build process can access. For example, you may need to copy the CSS file to a public directory and update the href path in the link tag.

### Use the components

Finally, import the components you want to use, and place the tag for the component in your application.

```html
<!-- import '@charm-ux/core/dist/components/button/index.js'; -->

<ch-button>My button</ch-button>
```
