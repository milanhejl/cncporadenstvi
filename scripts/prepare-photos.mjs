import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

// Run locally only when replacing the private originals.
await mkdir('src/assets', { recursive: true });
await sharp('materials/gefrorene_wand-cnc-1151344_1920.jpg')
  .extract({ left: 0, top: 552, width: 1920, height: 888 })
  .webp({ quality: 94 }).toFile('src/assets/frezovani.webp');
await sharp('materials/felixdesignstudio-metal-4749540_1920.jpg')
  .webp({ quality: 94 }).toFile('src/assets/soustruzeni.webp');
