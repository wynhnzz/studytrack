import { resolve } from 'node:path';

export function serverConfig(root) {
  const port = Number(process.env.PORT ?? 3000);
  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    throw new Error('PORT harus berupa bilangan bulat antara 0 dan 65535.');
  }

  const secureCookie = process.env.STUDYTRACK_SECURE_COOKIE ?? '0';
  if (secureCookie !== '0' && secureCookie !== '1') {
    throw new Error('STUDYTRACK_SECURE_COOKIE harus bernilai 0 atau 1.');
  }

  return {
    host: process.env.HOST || '127.0.0.1',
    port,
    dataFile: resolve(root, process.env.STUDYTRACK_DATA || 'data/studytrack.json'),
    secureCookie: secureCookie === '1'
  };
}

export function renderIndex(html, defaultMode) {
  const mode = process.env.STUDYTRACK_FRONTEND_MODE ?? defaultMode;
  if (mode !== 'api' && mode !== 'demo') {
    throw new Error('STUDYTRACK_FRONTEND_MODE harus bernilai api atau demo.');
  }

  return html.replace(
    '<meta name="studytrack-mode" content="api">',
    `<meta name="studytrack-mode" content="${mode}">`
  );
}
