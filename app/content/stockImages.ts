/**
 * TEMPORARY STOCK PHOTOGRAPHY (Unsplash).
 *
 * Every stock image on the site is defined here so they can be swapped for
 * Blue Skye's own photography in one place. To replace one, either:
 *  - change `id` to another Unsplash photo id, or
 *  - put a local file in app/media and update the component that uses it to
 *    render <LocalImage> instead (see README.md).
 *
 * `id` is the part after "photo-" in an images.unsplash.com URL.
 */
export type StockImage = { id: string; alt: string }

export const stock = {
  hero: {
    id: '1552566626-52f8b828add9',
    alt: 'A busy, warmly lit restaurant dining room with tables and an open kitchen counter',
  },
  utilities: {
    id: '1473341304170-971dccb5ac1e',
    alt: 'Electricity pylons and power lines silhouetted against an orange sunset',
  },
  tenancy: {
    id: '1560518883-ce09059eeffa',
    alt: 'A set of keys on a key ring beside a small model building',
  },
  cardMachines: {
    id: '1556742049-0cfed4f6a45d',
    alt: 'A smiling shop owner taking a contactless phone payment at the counter',
  },
  broadband: {
    id: '1544197150-b99a580bb7a8',
    alt: 'Close-up of blue network cables plugged into a broadband patch panel',
  },
  epos: {
    id: '1556740738-b6a63e27c4df',
    alt: 'A café owner using a tablet point-of-sale system at the counter',
  },
  website: {
    id: '1460925895917-afdab827c52f',
    alt: 'A laptop on a desk showing a website analytics dashboard with charts',
  },
  social: {
    id: '1586953208448-b95a79798f07',
    alt: 'A smartphone showing a social media feed, lying on a white desk',
  },
  about: {
    id: '1600880292203-757bb62b4baf',
    alt: 'Two colleagues celebrating with a high five at a desk covered in paperwork',
  },
  consultation: {
    id: '1551836022-d5d88e9218df',
    alt: 'Two business people talking across a table with a laptop during a consultation',
  },
  contact: {
    id: '1534536281715-e28d76689b4d',
    alt: 'A classic black telephone against a dark blue wall',
  },
  restaurants: {
    id: '1555396273-367ea4eb4db5',
    alt: 'A bright, modern restaurant interior with wooden tables and chairs',
  },
  takeaways: {
    id: '1513104890138-7c749659a591',
    alt: 'A freshly baked pizza with cherry tomatoes on a wooden board',
  },
  pizzaKebab: {
    id: '1565299624946-b28f40a0ae38',
    alt: 'A sliced pizza topped with peppers and herbs on a serving board',
  },
  supermarkets: {
    id: '1534723452862-4c874018d66d',
    alt: 'A neatly stocked supermarket aisle with shelves of groceries',
  },
  allBusinesses: {
    id: '1556761175-5973dc0f32e7',
    alt: 'A team of people in an open-plan office listening to a colleague present',
  },
} satisfies Record<string, StockImage>

/** Build an Unsplash CDN URL in a given format and width. */
export function stockUrl(id: string, width: number, format: 'avif' | 'webp' | 'jpg', aspect?: number, quality = 70) {
  const params = new URLSearchParams({
    w: String(width),
    q: String(quality),
    fm: format,
    fit: 'crop',
    auto: 'compress',
  })
  if (aspect) params.set('h', String(Math.round(width / aspect)))
  return `https://images.unsplash.com/photo-${id}?${params.toString()}`
}
