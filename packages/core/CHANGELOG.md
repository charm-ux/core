# CHARM-UX Core Changelog

## 1.0.0

### Major Changes

- ecd1b36: Release @charm-ux/core v1.0.0, the first stable release of accessible, headless web components, utilities, and styles for building design systems.

### Patch Changes

- 5b27b8a: Restore visible keyboard focus for accordion items, range inputs, and invalid input, select, and text area controls.
- 5d0a1cf: Exclude inert elements and their flat-tree descendants from popup focus-trap endpoints, including content assigned to inert slots or shadow wrappers.
- 7dff2a4: Restore CSS reset protection against flashes of undefined custom elements, with a 200 ms fallback that keeps content accessible when components fail to load.
- dbb40be: Make Select inherit `line-height` instead of a hardcoded `1` so user text-spacing overrides (WCAG 1.4.12) apply. The open native option list is not affected.

## 0.5.2

### Patch Changes

- e390066: Improved input accessibility (label and description associations) and refreshed the overflow component documentation and stories. Covers changes merged in #18, #20, and #21 that were missing changesets.

## 0.5.1

### Patch Changes

- 6961f49: Fix select rendering for grouped options

## 0.5.0

### Minor Changes

- ffaebc5: Fix dark mode styling for alert, divider, and radio group components
  - Add --alert-bg-color and --alert-fg-color token support to alert component
  - Replace hardcoded black color with inherit and add --divider-fg-color token to divider component
  - Override inherited form-control background and height in radio group to prevent light gray background in dark mode

- f6fa462: Updated script for theming (applying dark theme css class)

## 0.4.0

### Minor Changes

- c93e169: [RadioGroup] Support removal of disabled prop without losing which individual radios were previously disabled

## 0.3.0

### Minor Changes

- de1129c: Add tooltip component with customizable positioning options:
  - Support for top, bottom, left, right positions
  - Auto-positioning when near viewport edges
  - Customizable offset and padding

  ```

  ## Tips

  1. **Be descriptive:** Write clear summaries that will appear in CHANGELOGs
  2. **Use present tense:** "Add tooltip" not "Added tooltip"
  3. **List key features:** Use bullet points for multiple changes
  4. **Reference issues:** Mention related issue numbers if applicable
  5. **Think about users:** Write for people who will read the CHANGELOG

  ## Skipping Changeset Requirements

  Add one of these labels to your PR to skip the changeset check:

  - `no-changeset` - For documentation, tests, or tooling changes
  - `dependencies` - For dependency update PRs

  ## Troubleshooting

  ### "No changeset found" error on PR

  **Solution:** Run `pnpm changeset` and commit the generated file, or add a `no-changeset` label.

  ### Changeset asks about wrong packages

  **Solution:** Use space bar to deselect/select packages. Only select packages with actual changes.

  ### Need to change a submitted changeset

  **Solution:** Edit the `.changeset/*.md` file directly or delete it and run `pnpm changeset` again.

  ### Multiple changesets in one PR

  **Totally fine!** You can run `pnpm changeset` multiple times if you want to document different types of changes separately.

  ## Release Process (Automated)

  1. **Make changes** → Create PR with changeset
  2. **PR merged** → GitHub Actions creates "Version Packages" PR
  3. **Review versions** → Check the automated PR for correct versions/changelogs
  4. **Merge version PR** → Packages are automatically published to npm
  5. **Done!** → New versions are available, CHANGELOGs are updated

  ## Additional Resources

  - [Full CONTRIBUTING guide](./CONTRIBUTING.md)
  - [Official Changesets docs](https://github.com/changesets/changesets)
  - [Semantic Versioning](https://semver.org/)
  ```

- de1129c: [Menu] Keyboard navigation / focus and state fixes
- de1129c: [Tooltip] Fix issue with fixed placement popup and tooltip open state falling out of sync

### Patch Changes

- de1129c: Added missing README for core package

## 0.2.1

### Patch Changes

- fdd4082: Added missing README for core package

## 0.2.0

### Minor Changes

- c700977: Add tooltip component with customizable positioning options:
  - Support for top, bottom, left, right positions
  - Auto-positioning when near viewport edges
  - Customizable offset and padding

  ```

  ## Tips

  1. **Be descriptive:** Write clear summaries that will appear in CHANGELOGs
  2. **Use present tense:** "Add tooltip" not "Added tooltip"
  3. **List key features:** Use bullet points for multiple changes
  4. **Reference issues:** Mention related issue numbers if applicable
  5. **Think about users:** Write for people who will read the CHANGELOG

  ## Skipping Changeset Requirements

  Add one of these labels to your PR to skip the changeset check:

  - `no-changeset` - For documentation, tests, or tooling changes
  - `dependencies` - For dependency update PRs

  ## Troubleshooting

  ### "No changeset found" error on PR

  **Solution:** Run `pnpm changeset` and commit the generated file, or add a `no-changeset` label.

  ### Changeset asks about wrong packages

  **Solution:** Use space bar to deselect/select packages. Only select packages with actual changes.

  ### Need to change a submitted changeset

  **Solution:** Edit the `.changeset/*.md` file directly or delete it and run `pnpm changeset` again.

  ### Multiple changesets in one PR

  **Totally fine!** You can run `pnpm changeset` multiple times if you want to document different types of changes separately.

  ## Release Process (Automated)

  1. **Make changes** → Create PR with changeset
  2. **PR merged** → GitHub Actions creates "Version Packages" PR
  3. **Review versions** → Check the automated PR for correct versions/changelogs
  4. **Merge version PR** → Packages are automatically published to npm
  5. **Done!** → New versions are available, CHANGELOGs are updated

  ## Additional Resources

  - [Full CONTRIBUTING guide](./CONTRIBUTING.md)
  - [Official Changesets docs](https://github.com/changesets/changesets)
  - [Semantic Versioning](https://semver.org/)
  ```

- 2115492: initial release

## 0.0.0

- Initial commit
