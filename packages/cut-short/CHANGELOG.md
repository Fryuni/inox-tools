# @inox-tools/cut-short

## 3.1.0

### Minor Changes

- a6ee89b: Resolve brittle component creation wrapper with smarter codemod

### Patch Changes

- cc135d3: Update dependencies for Astro 7.5 and Vite 8.4. Restore nested component responses and headers in Cut Short with Astro's extracted runtime, and support Starlight 0.42 and 0.43 in Star Warp.

## 3.0.0

### Major Changes

- 410697a: Require Astro 7 and Vite 8, dropping support for Astro 6 and Vite 7.

  All Inox Tools integrations now require Astro `^7` in their peer dependencies. Integrations that peer-depend on Vite now require Vite `^8`, matching the Vite version bundled by Astro 7. Additionally, `@inox-tools/star-warp` now requires Starlight `^0.41`.

  To migrate, upgrade your project to Astro 7 (see the [Astro 7 upgrade guide](https://docs.astro.build/en/guides/upgrade-to/v7/)), which brings Vite 8 along. Starlight users must upgrade to `@astrojs/starlight` `^0.41`. No API changes were made to the integrations themselves; projects already on Astro 7 and Vite 8 can upgrade without code changes.

## 2.1.1

### Patch Changes

- 6674224: Adds support for Astro 7 and Vite 8 while retaining support for previously compatible versions. `@inox-tools/star-warp` also adds support for Starlight 0.41.

## 2.1.0

### Minor Changes

- 74ad4e5: Simplifies internals

## 2.0.0

### Major Changes

- 8e64582: Bump Astro support to v6

## 1.6.1

### Patch Changes

- Updated dependencies [81c15ad]
- Updated dependencies [541ae07]
  - @inox-tools/utils@1.0.0

## 1.6.0

### Minor Changes

- 771ef53: Updated dependencies

### Patch Changes

- Updated dependencies [771ef53]
  - @inox-tools/utils@0.9.0

## 1.5.1

### Patch Changes

- Updated dependencies [29e5288]
  - @inox-tools/utils@0.8.0

## 1.5.0

### Minor Changes

- 3048d13: Updated dependencies

### Patch Changes

- Updated dependencies [3048d13]
  - @inox-tools/utils@0.7.0

## 1.4.0

### Minor Changes

- cbae8d9: Updated dependencies

### Patch Changes

- Updated dependencies [cbae8d9]
  - @inox-tools/utils@0.6.0

## 1.3.1

### Patch Changes

- Updated dependencies [ed7e31e]
  - @inox-tools/utils@0.5.0

## 1.3.0

### Minor Changes

- d34bed4: Implement `cancelPrerender` function, that allows a prerendered route to be skipped dynamically.

  When skipped, the prerendered file won't be present in the final output. Requests to those paths will be handled by the hosting platform, possibly by the server if the project has server routes.

## 1.2.1

### Patch Changes

- Updated dependencies [10fe460]
- Updated dependencies [1a1687b]
  - @inox-tools/utils@0.4.0

## 1.2.0

### Minor Changes

- 5392c77: Bump Astro version

## 1.1.0

### Minor Changes

- 9a061db: Adds option to disable HTML streaming and lift its limitations

## 1.0.3

### Patch Changes

- Updated dependencies [094efca]
  - @inox-tools/utils@0.3.1

## 1.0.2

### Patch Changes

- 0dcdeaa: Bump Astro Integration Kit

## 1.0.1

### Patch Changes

- Minimal bump to sync inter-dependencies to Astro 5 and Vite 6

## 1.0.0

### Major Changes

- 21e0744: Bump support to Astro 5

### Patch Changes

- Updated dependencies [21e0744]
- Updated dependencies [21e0744]
  - @inox-tools/utils@0.3.0

## 1.0.0-beta.0

### Major Changes

- b4843b9: Bump support to Astro 5

### Patch Changes

- Updated dependencies [b4843b9]
- Updated dependencies [b4843b9]
  - @inox-tools/utils@0.3.0-beta.0

## 0.1.2

### Patch Changes

- Updated dependencies [e07b8a8]
  - @inox-tools/utils@0.2.0

## 0.1.1

### Patch Changes

- 8f04995: Add new Astro keywords

## 0.1.0

### Minor Changes

- b53264e: Implement cut-short integration

### Patch Changes

- Updated dependencies [b53264e]
  - @inox-tools/utils@0.1.4
