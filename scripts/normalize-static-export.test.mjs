import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { normalizeStaticExportSegments } from './normalize-static-export.mjs';

test('exports nested Windows payloads at the URLs requested by the router', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'ma-export-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const route = path.join(root, 'services', 'web-app-development');
  const segments = path.join(route, '__next.services', '$d$slug');
  await mkdir(segments, { recursive: true });
  await writeFile(path.join(segments, '__PAGE__.txt'), 'page payload');
  await writeFile(path.join(route, '__next.services', '$d$slug.txt'), 'layout payload');
  await writeFile(path.join(route, 'index.html'), '<main>Unchanged</main>');

  assert.equal(await normalizeStaticExportSegments(root), 2);
  assert.equal(await readFile(path.join(route, '__next.services.$d$slug.__PAGE__.txt'), 'utf8'), 'page payload');
  assert.equal(await readFile(path.join(route, '__next.services.$d$slug.txt'), 'utf8'), 'layout payload');
  assert.equal(await readFile(path.join(route, 'index.html'), 'utf8'), '<main>Unchanged</main>');
  await normalizeStaticExportSegments(root);
  assert.equal(await readFile(path.join(route, '__next.services.$d$slug.__PAGE__.txt'), 'utf8'), 'page payload');
});

test('leaves Linux exports and unrelated nested files unchanged', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'ma-export-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(path.join(root, 'unrelated'), { recursive: true });
  await writeFile(path.join(root, '__next.services.__PAGE__.txt'), 'already correct');
  await writeFile(path.join(root, 'unrelated', 'notes.txt'), 'notes');

  assert.equal(await normalizeStaticExportSegments(root), 0);
  assert.equal(await readFile(path.join(root, '__next.services.__PAGE__.txt'), 'utf8'), 'already correct');
  assert.equal(await readFile(path.join(root, 'unrelated', 'notes.txt'), 'utf8'), 'notes');
});
