import { cp, readFile, rm, writeFile } from 'node:fs/promises';

const source = new URL('../frontend/', import.meta.url);
const output = new URL('../dist/', import.meta.url);
const index = new URL('index.html', output);

await rm(output, { recursive: true, force: true });
await cp(source, output, { recursive: true });
const html = await readFile(index, 'utf8');
await writeFile(index, html.replace('</head>', '  <meta name="studytrack-demo" content="enabled">\n</head>'));
