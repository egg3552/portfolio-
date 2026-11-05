import { copyFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Next.js's Windows export passes backslashes to a filename encoder that
// replaces only forward slashes. Publish the dotted names the router requests.
// Linux exports already use those names and need no changes.
export async function normalizeStaticExportSegments(outputDirectory) {
  const root = path.resolve(outputDirectory);
  let copied = 0;

  async function visit(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const source = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        await visit(source);
      } else if (entry.isFile() && entry.name.endsWith('.txt')) {
        const parts = path.relative(root, source).split(path.sep);
        const segmentStart = parts.findIndex((part) => part.startsWith('__next.'));
        if (segmentStart < 0 || segmentStart === parts.length - 1) continue;
        const destination = path.join(
          root,
          ...parts.slice(0, segmentStart),
          parts.slice(segmentStart).join('.'),
        );
        await copyFile(source, destination);
        copied++;
      }
    }
  }

  await visit(root);
  return copied;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const count = await normalizeStaticExportSegments('out');
  console.log(`Static export: normalized ${count} navigation payload filenames.`);
}
