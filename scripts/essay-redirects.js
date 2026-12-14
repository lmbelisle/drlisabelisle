import { readFile, readdir, writeFile } from 'node:fs/promises';

// Run from the publish root after generating the essays. Netlify reads
// _redirects first, so leave all existing routes to netlify.toml.
export async function writeEssayRedirects() {
  const config = await readFile('netlify.toml', 'utf8');
  const sources = new Set();
  for (const block of config.split(/^\s*\[\[redirects\]\].*$/m).slice(1)) {
    const source = block.match(/^\s*from\s*=\s*["']([^"']+)["']/m);
    if (!source) throw new Error('Cannot identify redirect source in netlify.toml');
    sources.add(source[1]);
  }

  const rules = [];
  const files = await readdir('writing', { withFileTypes: true });
  for (const file of files) {
    if (!file.isFile() || !file.name.endsWith('.html')) continue;
    // Only accept literal slug characters, never Netlify patterns.
    if (!/^[a-z0-9_-]+\.html$/i.test(file.name)) {
      throw new Error('Unexpected essay filename: ' + file.name);
    }
    const path = '/writing/' + file.name.slice(0, -5);
    if (!sources.has(path)) rules.push(path + ' ' + path + '.html 301!');
  }
  await writeFile('_redirects', rules.sort().map(rule => rule + '\n').join(''));
}
