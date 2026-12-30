// Shim for import.meta.url in CJS context
export const importMetaUrl = typeof __filename !== 'undefined' 
  ? require('url').pathToFileURL(__filename).href 
  : import.meta.url;
