// Link preview picture of each open case study: its card image on the site's background, 1200x630.
// Built from the same file as the card, so it never goes out of date.
import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import { caseStudies } from '../../data/caseStudies';

export const getStaticPaths = () =>
  caseStudies.filter((c) => c.status === 'published' && c.heroImage).map((c) => ({ params: { slug: c.slug }, props: { image: c.cardImage ?? c.heroImage } }));

export const GET: APIRoute = async ({ props }) => {
  const { src, width, height } = props.image;
  // Diagrams and screenshots stay whole, because cropping cuts their text. Tall pictures are photos: crop them.
  const fit = width / height < 1.2 ? 'cover' : 'contain';
  const body = await sharp(await readFile(join(process.cwd(), 'src/assets', src)))
    .flatten({ background: '#faf9f5' })
    .resize(1200, 630, { fit, background: '#faf9f5' })
    .jpeg({ quality: 85 })
    .toBuffer();
  return new Response(new Uint8Array(body), { headers: { 'Content-Type': 'image/jpeg' } });
};
