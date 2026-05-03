# goit-advancedjs-hw-05

Homework for Topic 9: Introduction to TypeScript.

## What was done

- Created a TypeScript project.
- Configured `tsconfig.json`.
- Added `rootDir` and `outDir`.
- Enabled source maps for browser debugging.
- Added simple TypeScript modules in the `src` folder.
- Configured npm scripts for building, watching, and running the project.

## Project structure

```text
src/
  index.ts
  concatenation.ts
dist/
  index.js
  index.js.map
  concatenation.js
  concatenation.js.map
index.html
tsconfig.json
package.json
Scripts
npm run build
npm run watch
npm start
Debugging

Source maps are enabled in tsconfig.json:

"sourceMap": true

This allows debugging TypeScript files directly in browser DevTools.
```
