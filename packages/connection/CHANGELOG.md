# @typed-assistant/connection

## 0.0.34

### Patch Changes

- Updated dependencies
  - @typed-assistant/utils@0.0.24

## 0.0.33

### Patch Changes

- Updated dependencies
  - @typed-assistant/utils@0.0.23

## 0.0.32

### Patch Changes

- Updated dependencies
  - @typed-assistant/utils@0.0.22

## 0.0.31

### Patch Changes

- Fix security, reliability, and performance issues

  - Fix XSS: pass `escapeXML: true` to ansi-to-html `Convert` constructor
  - Fix regex injection: escape `entryFile` metacharacters before `RegExp`
  - Fix crash: wrap `.gitignore` read in try/catch with fallback warning
  - Fix error handling: normalize caught values to `Error` in `withErrorHandling` and `generateTypes`
  - Fix preinstall: wrap in async IIFE so `Promise.all` is properly awaited
  - Fix performance: replace listeners array with `Set` in `entityStore`
  - Fix WebSocket: add exponential backoff (1s→30s cap) on reconnect
  - Fix TS: import `JSX` type from react in `AppSection`

- Updated dependencies
  - @typed-assistant/utils@0.0.21

## 0.0.30

### Patch Changes

- Use provenance flag to publish to npm.
- Updated dependencies
  - @typed-assistant/utils@0.0.20

## 0.0.29

### Patch Changes

- @typed-assistant/utils@0.0.19

## 0.0.28

### Patch Changes

- Fix type for getEntities.

## 0.0.27

### Patch Changes

- Enhance type for getEntities function.
