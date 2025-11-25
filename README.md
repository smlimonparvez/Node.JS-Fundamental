# Node.js: Globals, Module System, and IIFE

Short README describing how Node.js handles globals, the module systems you will encounter, and how IIFE (and Node’s internal module wrapper) relate to scope.

## Overview
- Node.js isolates files as modules. Top-level variables are file-scoped (not global).
- Two primary module systems:
    - CommonJS (require/module.exports) — default for many Node projects.
    - ES Modules (import/export) — standardized JS modules; opt-in via `type: "module"` or `.mjs`.
- IIFE: Immediately Invoked Function Expressions create local scope and are conceptually similar to Node’s internal wrapper.

## Globals
Common built-ins available in Node:
- global (globalThis alias)
- console, process, Buffer, setTimeout, setImmediate, clearTimeout, clearImmediate
- __filename, __dirname (CommonJS only)
Notes:
- Attaching properties to `global` makes them truly global, but doing so is discouraged.
- For ES modules, use `globalThis` and `import.meta.url` instead of `__dirname`/`__filename`.

Example:
```js
// Not recommended
global.myValue = 42;
console.log(global.myValue); // 42
```

## CommonJS (CJS)
- Syntax: `const x = require('./x')` and `module.exports = ...` or `exports.foo = ...`
- Each file is wrapped by Node as:
    (function (exports, require, module, __filename, __dirname) { /* file code */ })
- Modules are cached after first load (`require.cache`).

Example:
```js
// add.js
module.exports = function add(a, b) { return a + b; }

// index.js
const add = require('./add');
console.log(add(1, 2)); // 3
```

Tips:
- Use `module.exports =` to replace the exported value. `exports` is a shorthand reference to `module.exports`.
- To clear cache for development: `delete require.cache[require.resolve('./add')]`

## ES Modules (ESM)
- Syntax: `import { foo } from './mod.js'` and `export function foo(){}`.
- Enable by `"type": "module"` in package.json or use `.mjs` extension.
- No `__dirname`/`__filename`. Use:
```js
import { fileURLToPath } from 'url';
import { dirname } from 'path';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
```
- ESM has different resolution and live bindings semantics.

Example:
```js
// math.js
export const pi = 3.14;
export function sum(a, b) { return a + b; }

// index.mjs
import { sum } from './math.js';
console.log(sum(2, 3)); // 5
```

## IIFE and Module Wrapper
- IIFE pattern:
```js
const module = (function() {
    const secret = 1;
    return { getSecret() { return secret; } };
})();
```
- Node’s module wrapper provides similar isolation automatically, so explicitly using IIFEs inside modules is rarely necessary.
- IIFEs are still useful for isolating logic in non-module environments or for immediate initialization.
In Node.js, every CommonJS module is automatically wrapped in an Immediately Invoked Function Expression (IIFE) before execution. Node.js injects five specific arguments into this wrapper function to provide module-specific scope and functionality without polluting the global scope. 

The five arguments passed to the Node.js module wrapper IIFE are: 

**exports:** A reference to module.exports. This object is used to export variables, functions, and objects from the current module so they can be used by other modules.
**require:** A function used to import modules, files, and JSON data.
**module:** A reference to the current module object itself. It has an exports property which is the actual value returned by require() calls for this module.
**__filename:** The absolute filename of the current module file being executed.
**__dirname:** The absolute directory path of the current module's folder. 

This module wrapper function ensures that top-level variables declared within a module remain local to that module, making Node.js's module system effective for encapsulation. 

## Module Caching & Circular Dependencies
- Modules are cached by resolved filename. Requiring the same module returns the cached exports.
- Circular dependencies: modules receive a partially initialized `exports` object; design modules to avoid relying on full initialization during circular loads.

## Best Practices
- Prefer file-level exports (CJS or ESM) over attaching to `global`.
- Use ESM for newer projects and interoperability with modern tooling.
- Keep modules single-responsibility; avoid deep circular dependencies.
- Do not rely on `require` side effects; export explicit APIs.

## Troubleshooting
- "Cannot use import statement outside a module" — ensure `"type": "module"` or use `.mjs`.
- `__dirname` undefined in ESM — compute from `import.meta.url`.
- Unexpected values when re-requiring — check `require.cache`.

## Further Reading
- Node.js official docs: Modules, Globals, ES Modules
- ECMAScript module specification and examples
