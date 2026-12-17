// Looks up a photo in src/assets/img/ by file name. Astro resizes and converts these at build time.
// A misspelt or missing file name stops the build with a clear error, so broken photos never go live.
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<ImageMetadata>('/src/assets/img/*', { eager: true, import: 'default' });

export function img(name: string): ImageMetadata {
  const found = files[`/src/assets/img/${name}`];
  if (!found) throw new Error(`Photo not found in src/assets/img/: ${name}`);
  return found;
}
