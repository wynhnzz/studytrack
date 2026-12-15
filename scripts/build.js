import { cp, readFile, rm, writeFile } from 'node:fs/promises';
import { renderIndex } from '../config.js';

const source = new URL('../frontend/', import.meta.url);
const output = new URL('../dist/', import.meta.url);
const html = await readFile(new URL('index.html', source), 'utf8');
const configuredIndex = renderIndex(html, 'demo');

await rm(output, { recursive: true, force: true });
await cp(source, output, { recursive: true });
await writeFile(new URL('index.html', output), configuredIndex);
