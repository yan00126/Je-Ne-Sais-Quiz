// Module hooks that let `node --test` import app files as they are: imports without an extension are found, and
// native modules (expo-*, react-native) are replaced by empty ones. For tests that need the real database code.
import { existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export async function resolve(specifier, context, next) {
  if (/^(expo|react|@expo)/.test(specifier)) return { url: 'data:text/javascript,export default {}', shortCircuit: true };
  if (specifier.startsWith('.') && context.parentURL?.startsWith('file:') && !context.parentURL.includes('/node_modules/')) {
    const base = path.resolve(path.dirname(fileURLToPath(context.parentURL)), specifier);
    for (const end of ['', '.ts', '.tsx', '/index.ts']) {
      if (existsSync(base + end) && statSync(base + end).isFile()) return { url: pathToFileURL(base + end).href, shortCircuit: true };
    }
  }
  return next(specifier, context);
}
