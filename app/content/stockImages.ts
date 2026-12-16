/**
 * SITE PHOTOGRAPHY.
 *
 * Every content photo on the site is defined here so it can be swapped in one place.
 * An entry is either:
 *  - a local photo from app/media/bsi_image (`picture`), processed by vite-imagetools
 *    into responsive AVIF/WebP/JPEG, or
 *  - a TEMPORARY Unsplash stock photo (`id`), kept only where Blue Skye has not yet
 *    supplied a suitable image. `id` is the part after "photo-" in an
 *    images.unsplash.com URL.
 *
 * Focal points (CSS object-position) for local photos, used when a slot crops the photo:
 *  - `position`: landscape and square slots (most bsi_image artwork keeps its subject on
 *    the right, so this is usually anchored right),
 *  - `portraitPosition`: portrait slots (aspect < 1), where far less width survives,
 *  - `mobilePosition`: phones (below the `sm` breakpoint), e.g. the full-height home hero.
 */
import about from '../media/bsi_image/about.png?w=480;768;1080;1440&format=avif;webp;jpg&as=picture'
import allBusiness from '../media/bsi_image/all_business.jpeg?w=480;768;1007&format=avif;webp;jpg&as=picture'
import businessUtility from '../media/bsi_image/business_utility.jpeg?w=480;768;1080;1440&format=avif;webp;jpg&as=picture'
import cardMachine from '../media/bsi_image/card_machine.jpeg?w=480;768;1080;1440&format=avif;webp;jpg&as=picture'
import changeOfTenancy from '../media/bsi_image/change_of_tenancy.jpeg?w=480;768;1080;1440&format=avif;webp;jpg&as=picture'
import customerSupport from '../media/bsi_image/customer_support.jpeg?w=480;768;1080;1440&format=avif;webp;jpg&as=picture'
import customerSupportWide from '../media/bsi_image/customer_support2.jpeg?w=480;768;1080;1440&format=avif;webp;jpg&as=picture'
import epos from '../media/bsi_image/epos.jpeg?w=480;768;1080;1440&format=avif;webp;jpg&as=picture'
import homepage from '../media/bsi_image/homepage.jpeg?w=480;768;1080;1440&format=avif;webp;jpg&as=picture'
import pizzaAndKebab from '../media/bsi_image/pizza_and_kebab.jpeg?w=480;768;1024&format=avif;webp;jpg&as=picture'
import preferACall from '../media/bsi_image/prefer_a_call.jpeg?w=480;768;1080;1440&format=avif;webp;jpg&as=picture'
import restaurant from '../media/bsi_image/restaurent_home.jpeg?w=480;768;1024&format=avif;webp;jpg&as=picture'
import socialMedia from '../media/bsi_image/social_media_management.jpeg?w=480;768;1080;1440&format=avif;webp;jpg&as=picture'
import supermarket from '../media/bsi_image/supermarket.jpeg?w=480;768;1024&format=avif;webp;jpg&as=picture'
import takeaways from '../media/bsi_image/takeways_home.jpeg?w=480;768;1024&format=avif;webp;jpg&as=picture'
import telephoneBroadband from '../media/bsi_image/telephone_and_broadband.jpeg?w=480;768;1080;1440&format=avif;webp;jpg&as=picture'
import website from '../media/bsi_image/website.jpeg?w=480;768;1080;1440&format=avif;webp;jpg&as=picture'
import type { Picture } from '../lib/picture'

export type StockImage = { id: string; alt: string }
export type LocalPhoto = { picture: Picture; alt: string; position?: string; portraitPosition?: string; mobilePosition?: string }
export type SiteImage = StockImage | LocalPhoto

export const isLocalPhoto = (image: SiteImage): image is LocalPhoto => 'picture' in image

export const stock = {
  hero: {
    picture: homepage,
    alt: 'An evening restaurant dining room overlaid with glowing icons for gas, electricity, Wi-Fi, payments, business deals and telephone',
    mobilePosition: '85% center',
  },
  utilities: {
    picture: businessUtility,
    alt: 'A city skyline at dusk with icons for gas, electricity, broadband, payments, business deals and telephone',
    position: '100% center',
  },
  tenancy: {
    picture: changeOfTenancy,
    alt: 'Two people shaking hands over a desk with house keys and a contract, beside icons for electricity, gas, water, broadband and phone',
    position: '0% center',
    portraitPosition: '70% center',
  },
  cardMachines: {
    picture: cardMachine,
    alt: 'A card machine showing a contactless symbol on a café counter, with icons for restaurant, takeaway, retail and hospitality businesses',
    position: '100% center',
  },
  broadband: {
    picture: telephoneBroadband,
    alt: 'A business desk phone beside a telephone and broadband contract being signed, with a phone mast and city skyline behind',
    position: '100% center',
    portraitPosition: '90% center',
  },
  epos: {
    picture: epos,
    alt: 'A touchscreen EPOS till and card machine on a shop counter while an EPOS contract is signed',
    position: '100% center',
  },
  website: {
    picture: website,
    alt: 'A laptop showing “Website Solutions” surrounded by icons for custom software, cloud solutions, cyber security and business automation',
    position: '100% center',
  },
  social: {
    picture: socialMedia,
    alt: 'A laptop and phone showing social media performance charts, with Facebook, Instagram, LinkedIn, YouTube, X and TikTok logos',
    position: '100% center',
  },
  about: {
    picture: about,
    alt: 'Four smiling colleagues gathered around a laptop on a desk in a bright, modern office',
    position: 'center',
  },
  consultation: {
    picture: customerSupport,
    alt: 'A desk with a headset, laptop and Customer Support mug, with icons for friendly assistance and quick response',
    position: '100% center',
    portraitPosition: '92% center',
  },
  consultationWide: {
    picture: customerSupportWide,
    alt: 'A laptop, coffee mug and headset on an office desk with phone, WhatsApp and email icons',
    position: '70% center',
  },
  call: {
    picture: preferACall,
    alt: 'A laptop and headset on an office desk with phone, WhatsApp and email icons',
    position: '100% center',
  },
  restaurants: {
    picture: restaurant,
    alt: 'A busy restaurant terrace with diners under umbrellas and a sign reading “Restaurant — Indian, Turkish, Italian, Chinese and more”',
    position: 'center 22%',
  },
  takeaways: {
    picture: takeaways,
    alt: 'A wooden takeaway kiosk with a “Takeaways” sign and menu boards for pizza, burgers, sandwiches and pasta',
  },
  pizzaKebab: {
    picture: pizzaAndKebab,
    alt: 'A Pizza & Kebab Express shopfront at night with illuminated signs and collection offers in the windows',
  },
  supermarkets: {
    picture: supermarket,
    alt: 'A supermarket entrance at dusk with shoppers inside and “Half Price” offers in the windows',
  },
  allBusinesses: {
    picture: allBusiness,
    alt: 'A high street with a shop, salon, workshop and office, under icons for retail, restaurants, takeaways, supermarkets and other businesses',
    position: 'center 70%',
  },
} satisfies Record<string, SiteImage>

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
