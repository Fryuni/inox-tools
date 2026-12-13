# @inox-tools/sitemap-ext

## 0.11.1

### Patch Changes

- cc135d3: Update dependencies for Astro 7.5 and Vite 8.4. Restore nested component responses and headers in Cut Short with Astro's extracted runtime, and support Starlight 0.42 and 0.43 in Star Warp.
- Updated dependencies [cc135d3]
  - @inox-tools/route-config@0.1.1

## 0.11.0

### Minor Changes

- 410697a: Require Astro 7 and Vite 8, dropping support for Astro 6 and Vite 7.

  All Inox Tools integrations now require Astro `^7` in their peer dependencies. Integrations that peer-depend on Vite now require Vite `^8`, matching the Vite version bundled by Astro 7. Additionally, `@inox-tools/star-warp` now requires Starlight `^0.41`.

  To migrate, upgrade your project to Astro 7 (see the [Astro 7 upgrade guide](https://docs.astro.build/en/guides/upgrade-to/v7/)), which brings Vite 8 along. Starlight users must upgrade to `@astrojs/starlight` `^0.41`. No API changes were made to the integrations themselves; projects already on Astro 7 and Vite 8 can upgrade without code changes.

### Patch Changes

- Updated dependencies [410697a]
  - @inox-tools/route-config@0.1.0

## 0.10.1

### Patch Changes

- 6674224: Adds support for Astro 7 and Vite 8 while retaining support for previously compatible versions. `@inox-tools/star-warp` also adds support for Starlight 0.41.
- Updated dependencies [6674224]
  - @inox-tools/route-config@0.0.3

## 0.10.0

### Minor Changes

- 74ad4e5: Simplifies internals

### Patch Changes

- 025bb4d: Fix SSR route-config callback loading during pure server builds so sitemap-ext can include URLs when Astro skips the static generation hook.
- Updated dependencies [74ad4e5]
- Updated dependencies [025bb4d]
  - @inox-tools/route-config@0.0.1

## 0.9.1

### Patch Changes

- 4e209b6: Fixes the options type to correctly allow passing some `@astrojs/sitemap` options

## 0.9.0

### Minor Changes

- 8e64582: Bump Astro support to v6

### Patch Changes

- Updated dependencies [8e64582]
  - @inox-tools/aik-route-config@1.0.0

## 0.8.0

### Minor Changes

- 771ef53: Updated dependencies

### Patch Changes

- Updated dependencies [771ef53]
  - @inox-tools/aik-route-config@0.12.0

## 0.7.1

### Patch Changes

- 4a1a305: Fixes types to align with the official sitemap integration options

## 0.7.0

### Minor Changes

- 3048d13: Updated dependencies

### Patch Changes

- Updated dependencies [3048d13]
  - @inox-tools/aik-route-config@0.11.0

## 0.6.0

### Minor Changes

- cbae8d9: Updated dependencies

### Patch Changes

- d54e0bf: Fixes sitemap being ignored when used with Vercel adapter.
- Updated dependencies [cbae8d9]
  - @inox-tools/aik-route-config@0.10.0

## 0.5.2

### Patch Changes

- @inox-tools/aik-route-config@0.9.2

## 0.5.1

### Patch Changes

- @inox-tools/aik-route-config@0.9.1

## 0.5.0

### Minor Changes

- 5392c77: Bump Astro version

### Patch Changes

- Updated dependencies [5392c77]
  - @inox-tools/aik-route-config@0.9.0

## 0.4.2

### Patch Changes

- @inox-tools/aik-route-config@0.8.2

## 0.4.1

### Patch Changes

- 0dcdeaa: Bump Astro Integration Kit
- Updated dependencies [0dcdeaa]
  - @inox-tools/aik-route-config@0.8.1

## 0.4.0

### Minor Changes

- Minimal bump to sync inter-dependencies to Astro 5 and Vite 6

### Patch Changes

- Updated dependencies
  - @inox-tools/aik-route-config@0.8.0

## 0.3.6

### Patch Changes

- @inox-tools/aik-route-config@0.7.5

## 0.3.6-beta.0

### Patch Changes

- @inox-tools/aik-route-config@0.7.5-beta.0

## 0.3.5

### Patch Changes

- @inox-tools/aik-route-config@0.7.4

## 0.3.4

### Patch Changes

- @inox-tools/aik-route-config@0.7.3

## 0.3.3

### Patch Changes

- Updated dependencies [8400096]
  - @inox-tools/aik-route-config@0.7.2

## 0.3.2

### Patch Changes

- 255d6ba: Relax peer dependency restriction on Astro
- Updated dependencies [255d6ba]
  - @inox-tools/aik-route-config@0.7.1

## 0.3.1

### Patch Changes

- Updated dependencies [03369f7]
  - @inox-tools/aik-route-config@0.7.0

## 0.3.0

### Minor Changes

- 0f6cde2: Bump Astro version to 4.12

## 0.2.15

### Patch Changes

- f4c2ddb: Migrate to pnpm catalogs for consistency across packages
- Updated dependencies [f4c2ddb]
  - @inox-tools/aik-route-config@0.6.2

## 0.2.14

### Patch Changes

- @inox-tools/aik-route-config@0.6.1

## 0.2.13

### Patch Changes

- ebc7aa3: Bump Astro Integration Kit version
- 3d4e6df: Fixes integration reference name
- Updated dependencies [ebc7aa3]
  - @inox-tools/aik-route-config@0.6.0

## 0.2.12

### Patch Changes

- Updated dependencies [204b0ad]
  - @inox-tools/aik-route-config@0.5.3

## 0.2.11

### Patch Changes

- @inox-tools/aik-route-config@0.5.2

## 0.2.10

### Patch Changes

- Updated dependencies [8f3f236]
  - @inox-tools/aik-route-config@0.5.1

## 0.2.9

### Patch Changes

- b6d23ab: Updates the minimum supported version of Astro Integration Kit to `0.13.0`
- Updated dependencies [b6d23ab]
  - @inox-tools/aik-route-config@0.5.0

## 0.2.8

### Patch Changes

- 8a4ed54: Bump all dependencies
- Updated dependencies [8a4ed54]
- Updated dependencies [8a4ed54]
  - @inox-tools/aik-route-config@0.4.2

## 0.2.7

### Patch Changes

- Updated dependencies [f36933d]
  - @inox-tools/aik-route-config@0.4.1

## 0.2.6

### Patch Changes

- Updated dependencies [49a8d88]
  - @inox-tools/aik-route-config@0.4.0

## 0.2.5

### Patch Changes

- f28ad0a: Fixes package name in error message

## 0.2.4

### Patch Changes

- 7e3a1c0: Fixes generation of dynamic SSR URLs to behave the same as the official sitemap integration regarding `trailingSlash` configuration

## 0.2.3

### Patch Changes

- a1c57c9: Fixes bug causing duplicated SSR entries with static paths on the sitemap
- 520e3bb: Fixes handling of projects with a base with a trailing slash
- Updated dependencies [1a47034]
  - @inox-tools/aik-route-config@0.3.1

## 0.2.2

### Patch Changes

- a81f657: Update to AIK 0.8
- Updated dependencies [a81f657]
  - @inox-tools/aik-route-config@0.3.0

## 0.2.1

### Patch Changes

- 0944d7c: Distribute with AIK as a dependency instead of bundled

## 0.2.0

### Minor Changes

- a41cf48: Distribute built package

## 0.1.2

### Patch Changes

- Updated dependencies [479abed]
- Updated dependencies [479abed]
- Updated dependencies [479abed]
- Updated dependencies [479abed]
  - @inox-tools/aik-route-config@0.1.1

## 0.1.1

### Patch Changes

- df67d8d: Fixes handling of external sitemap entries being dropped when SSR routes add their own entries

## 0.1.0

### Minor Changes

- 370c7c2: Add support for more flexible per-route API

### Patch Changes

- 8e8defe: Update dependencies
- ada0969: First implementation
- 370c7c2: Update READMEs
- Updated dependencies [370c7c2]
- Updated dependencies [8e8defe]
- Updated dependencies [370c7c2]
- Updated dependencies [370c7c2]
- Updated dependencies [370c7c2]
  - @inox-tools/aik-route-config@0.1.0

## 0.1.0-alpha.3

### Patch Changes

- Updated dependencies [e89d717]
  - @inox-tools/aik-route-config@0.1.0-alpha.3

## 0.1.0-alpha.2

### Patch Changes

- Updated dependencies [4439bf6]
  - @inox-tools/aik-route-config@0.1.0-alpha.2

## 0.1.0-alpha.1

### Patch Changes

- Update READMEs
- Updated dependencies
  - @inox-tools/aik-route-config@0.1.0-alpha.1

## 0.1.0-alpha.0

### Minor Changes

- 16e420f: Add support for more flexible per-route API

### Patch Changes

- ada0969: First implementation
- Updated dependencies [bcb30dc]
  - @inox-tools/aik-route-config@0.1.0-alpha.0
