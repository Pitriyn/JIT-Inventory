/**
 * build-iisnode.mjs
 * 
 * Builds the Express server into a single CommonJS bundle 
 * compatible with iisnode on SmarterASP.NET.
 * 
 * Usage: node build-iisnode.mjs
 */
import { build } from "esbuild";
import { readFileSync, writeFileSync, mkdirSync } from "fs";

// Read package.json to get external dependencies that should be kept external
const pkg = JSON.parse(readFileSync("./package.json", "utf-8"));

// These packages MUST be external (they have native bindings or special loading)
const externalPackages = [
  ...Object.keys(pkg.dependencies || {}),
];

// Create a shim file for import.meta.url
mkdirSync("./src/__shims__", { recursive: true });
writeFileSync("./src/__shims__/import-meta-url.ts", 
  `// Shim for import.meta.url in CJS context
export const importMetaUrl = typeof __filename !== 'undefined' 
  ? require('url').pathToFileURL(__filename).href 
  : import.meta.url;
`);

// Plugin to replace import.meta.url with __filename equivalent
const importMetaPlugin = {
  name: 'import-meta-url',
  setup(build) {
    build.onResolve({ filter: /^import-meta-url$/ }, () => ({
      path: 'import-meta-url',
      namespace: 'import-meta',
    }));
    build.onLoad({ filter: /.*/, namespace: 'import-meta' }, () => ({
      contents: `export default require('url').pathToFileURL(__filename).href;`,
      loader: 'js',
    }));
  },
};

await build({
  entryPoints: ["./src/index.ts"],
  bundle: true,
  platform: "node",
  target: "node18",
  format: "cjs",               // CommonJS for iisnode compatibility
  outfile: "./dist-iisnode/index.js",
  external: externalPackages,
  sourcemap: true,
  minify: false,                // Keep readable for debugging
  banner: {
    js: [
      `// Built for iisnode (CommonJS) - ${new Date().toISOString()}`,
      `// Load .env from server directory`,
      `const __dotenvPath = require('path');`,
      `require('dotenv').config({ path: __dotenvPath.resolve(__dirname, '.env') });`,
      `if (!process.env.DATABASE_URL) { require('dotenv').config({ path: __dotenvPath.resolve(__dirname, '../.env') }); }`,
      ``
    ].join('\n'),
  },
});

console.log("✅ iisnode build complete -> dist-iisnode/index.js");
