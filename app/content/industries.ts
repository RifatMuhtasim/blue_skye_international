/** Industry pages at /industries/<slug>: how the services fit together for one type of business. */
import { stock, type SiteImage } from './stockImages'
import type { GuideSlug, IndustrySlug } from './paths'
import type { Faq } from './services'

export type Industry = {
  slug: IndustrySlug
  /** Mid-sentence, e.g. "for restaurants". */
  noun: string
  seoTitle: string
  seoDescription: string
  h1: string
  summary: string
  intro: string[]
  image: SiteImage
  /** What matters for each service in this trade. `service` is a slug from services.ts. */
  needs: { service: string; title: string; text: string; ask: string }[]
  /** Where trading day pressure comes from, shown as a timeline. */
  dayTitle: string
  day: { title: string; text: string }[]
  faqs: Faq[]
  guides: GuideSlug[]
}

export const industries: Industry[] = [
  {
    slug: 'restaurants',
    noun: 'restaurants',
    seoTitle: 'Restaurant Utilities & Phone Systems UK | Blue Skye',
    seoDescription:
      'Restaurant utilities, phone systems, broadband and table payments for UK restaurants, arranged by one team. See what to look for and get a free quote.',
    h1: 'Restaurant utilities, phone systems and payments from one team',
    summary: 'We help UK restaurants and cafés compare utilities, table payments, till systems and broadband, so you can look after your guests.',
    intro: [
      'A restaurant depends on systems that guests never see. The kitchen needs gas and power, orders need to reach the pass, and the bill needs to be paid without a queue at the till. When each comes from a different supplier, you end up chasing them between services.',
      'We work with Indian, Turkish, Italian, Chinese and many other restaurants. Tell us how your restaurant runs and we’ll look at the pieces together, or just the one that’s causing trouble.',
    ],
    image: stock.restaurants,
    needs: [
      { service: 'business-utilities', title: 'Gas and electricity for a commercial kitchen', text: 'Cooking, hot water, refrigeration and extraction all add up. We compare contracts using your actual usage and explain the unit rate, standing charge and end date.', ask: 'Does the contract suit both lunch and late evening use?' },
      { service: 'card-machines', title: 'Card machines for table service', text: 'Portable machines let guests pay where they’re sitting. Check Wi-Fi coverage at the furthest table, or choose a machine that can also use mobile data.', ask: 'How many machines do we need on a full Saturday night?' },
      { service: 'epos-systems', title: 'EPOS from table to kitchen', text: 'Look for table plans, course-by-course ordering, easy bill splitting and kitchen printing, then ask for a demonstration using your own menu.', ask: 'Can staff split a bill in a few taps?' },
      { service: 'telephone-broadband', title: 'Bookings, broadband and guest Wi-Fi', text: 'Keep guest Wi-Fi separate from your payments and tills, and make sure booking calls are answered or diverted when the team is busy.', ask: 'What happens to card payments if the internet drops?' },
      { service: 'website-design', title: 'A website that fills tables', text: 'Guests look for the menu, location, opening hours and a way to book. Those should be the easiest things to find on a phone.', ask: 'Can we update our menu and prices quickly?' },
      { service: 'social-media-management', title: 'Social media for regulars and new guests', text: 'Show dishes, events and seasonal menus on a steady schedule, so people think of you when they’re choosing where to eat.', ask: 'Who answers messages and booking questions?' },
    ],
    dayTitle: 'Where the pressure builds in a restaurant day',
    day: [
      { title: 'Morning prep', text: 'Ovens, hot water and refrigeration draw power long before the first guest arrives.' },
      { title: 'Service', text: 'Orders, payments, music and guest Wi-Fi all compete for one broadband connection.' },
      { title: 'Close', text: 'Reports, tips and cash-up are quicker when the till and card machine agree.' },
    ],
    faqs: [
      { question: 'Can you review everything for my restaurant at once?', answer: 'Yes. Send us a recent energy bill and card statement, and tell us which phone, broadband and till systems you use. We’ll look at them together and you can go ahead with as many or as few as you like.' },
      { question: 'Which card machine is best for a restaurant?', answer: 'Most table-service restaurants need portable machines that work over Wi-Fi, ideally with mobile data as a back-up. A countertop machine can be enough if guests pay at the till.' },
      { question: 'I’m taking over a restaurant. Where should I start?', answer: 'Start with meter readings and a change of tenancy for the gas, electricity and water on the day you take over. Then order broadband, as your card machines and EPOS may depend on it.' },
    ],
    guides: ['card-machine-fees', 'deemed-rates-business-energy', 'pstn-switch-off'],
  },
  {
    slug: 'takeaways',
    noun: 'takeaways',
    seoTitle: 'Takeaway Utilities, Phones & Payments UK | Blue Skye',
    seoDescription:
      'Takeaway utilities, phone lines, tills and card payments for UK pizza, kebab and fish and chip shops. See what to look for and get a free quote.',
    h1: 'Takeaway utilities, phone lines and payments from one team',
    summary: 'For takeaways, pizza shops, kebab shops and fish and chip shops that need orders, payments and phones to work at the busiest time of the week.',
    intro: [
      'A takeaway makes much of its money in a few hours. If the phone rings out, the till freezes or the driver’s card machine has no signal at 8pm on a Friday, those orders don’t come back.',
      'We help you put together a set-up that copes with the rush: phone orders, walk-ins and deliveries going to one kitchen, and energy contracts that take your cooking equipment and evening hours into account.',
    ],
    image: stock.takeaways,
    needs: [
      { service: 'epos-systems', title: 'A takeaway till system that keeps up', text: 'Speed matters most. Look for clear menu buttons, toppings and meal deals that don’t need workarounds, and tickets that print in the kitchen straight away.', ask: 'How many taps does our most popular order take?' },
      { service: 'card-machines', title: 'Card machines for the counter and the doorstep', text: 'Drivers need a machine with its own mobile data. Pay by link is a good alternative, because the order is paid for before it leaves the shop.', ask: 'Will it get a signal across our delivery area?' },
      { service: 'telephone-broadband', title: 'Phone lines for order-heavy evenings', text: 'Ask how many calls you can take at once and whether customers hear a queue message instead of an engaged tone.', ask: 'Will caller ID still work with our till?' },
      { service: 'business-utilities', title: 'Energy for ovens, fryers and grills', text: 'Most of your usage falls in the evening. We compare contracts against how you really trade, and keep an eye on your end date.', ask: 'What will the total cost be over a year?' },
      { service: 'website-design', title: 'A website you control', text: 'Your own site shows your full menu, prices, delivery area and phone number, so customers can come to you directly.', ask: 'Can we change prices without waiting for someone?' },
      { service: 'change-of-tenancy', title: 'Taking over an existing takeaway', text: 'Register with the suppliers from day one, so you don’t pay for the last owner’s gas or stay on default rates.', ask: 'Who supplies the gas, electricity and water now?' },
    ],
    dayTitle: 'What a Friday night asks of your systems',
    day: [
      { title: 'Before 5pm', text: 'Fryers and ovens heat up, and the till, printer and card machines should be tested and charged.' },
      { title: 'The rush', text: 'Phone, walk-in and online orders arrive together and need to reach the kitchen in the right order.' },
      { title: 'Last orders', text: 'Drivers return, payments are matched to orders, and the day’s best sellers are ready to view.' },
    ],
    faqs: [
      { question: 'What is the best EPOS system for a takeaway?', answer: 'The best one is quick with your own menu. Ask for a demonstration of your three most common orders, including extras and a meal deal, and check how phone, counter and online orders reach the kitchen.' },
      { question: 'Can delivery drivers take card payments?', answer: 'Yes. A mobile card machine with a SIM works on the doorstep wherever there’s a signal. You can also send a payment link, so the customer pays before the driver sets off.' },
      { question: 'Do you work with pizza, kebab and fish and chip shops?', answer: 'Yes. We work with all types of takeaway across the UK, including pizza and kebab shops, fish and chip shops, and Indian and Chinese takeaways.' },
    ],
    guides: ['opening-a-takeaway-checklist', 'card-machine-fees', 'pstn-switch-off'],
  },
  {
    slug: 'convenience-stores',
    noun: 'convenience stores',
    seoTitle: 'Convenience Store EPOS, Energy & Card Machines | Blue Skye',
    seoDescription:
      'EPOS, electricity, card machines and broadband for UK convenience stores, supermarkets and off-licences. Know what to compare and get a free quote.',
    h1: 'Convenience store EPOS, energy and card machines',
    summary: 'For corner shops, off-licences, newsagents and independent supermarkets that open long hours and work on tight margins.',
    intro: [
      'A convenience store never fully switches off. Fridges and freezers run all night, customers expect to pay by card for a pint of milk, and thousands of product lines need the right price on the shelf and at the till.',
      'On small sales and tight margins, details matter: a few pence per card transaction, a missed renewal date or a price that wasn’t updated. We help you find and compare those costs.',
    ],
    image: stock.supermarkets,
    needs: [
      { service: 'business-utilities', title: 'Electricity for fridges and freezers', text: 'Refrigeration is typically a store’s largest use of electricity and it runs all day and night, so the unit rate matters. Send us a bill and we’ll compare contracts on your real usage.', ask: 'When does our contract end, and what happens next?' },
      { service: 'epos-systems', title: 'Retail EPOS with barcode scanning', text: 'Look for fast scanning, simple price changes, stock alerts and promotions. For age-restricted products, ask whether the till can prompt staff to check ID.', ask: 'How long does it take to change 50 prices?' },
      { service: 'card-machines', title: 'Card fees on small baskets', text: 'With a small average sale, fixed pence-per-transaction fees can cost more than the percentage rate. Compare both.', ask: 'What will a £4 card sale cost us in total?' },
      { service: 'telephone-broadband', title: 'Broadband for tills, CCTV and services', text: 'Your card machine, EPOS, CCTV and parcel or bill payment terminals may share a connection. List them before you switch.', ask: 'Is there a back-up if the line goes down?' },
      { service: 'change-of-tenancy', title: 'Taking over a shop', text: 'With fridges running from day one, a default energy tariff quickly gets expensive. Take readings and register straight away.', ask: 'Do we have photos of every meter?' },
      { service: 'social-media-management', title: 'Letting the neighbourhood know', text: 'New lines, offers, opening hours over holidays and services such as parcel collection are all worth sharing locally.', ask: 'What do people nearby not know we offer?' },
    ],
    dayTitle: 'Small costs that add up in a shop',
    day: [
      { title: 'Overnight', text: 'Chillers and freezers keep running while you’re closed, so every unit of electricity counts.' },
      { title: 'All day', text: 'Hundreds of small card payments each carry a fee, often including a fixed charge in pence.' },
      { title: 'Every week', text: 'Price changes, promotions and reordering take hours without a till that tracks stock.' },
    ],
    faqs: [
      { question: 'What EPOS system does a convenience store need?', answer: 'Look for barcode scanning, quick price updates, stock control, promotions and a linked card machine. If you have more than one shop, ask whether you can manage them together.' },
      { question: 'Why do card fees feel so high in a small shop?', answer: 'Small sales make fixed fees more noticeable. A 3p authorisation fee on a £3 sale is 1% before the percentage rate is added. Our card fee calculator shows the effect for your average sale.' },
      { question: 'Can you help if I run more than one shop?', answer: 'Yes. We can review energy, payments and broadband across several sites, with one point of contact for all of them.' },
    ],
    guides: ['card-machine-fees', 'vat-on-business-energy', 'deemed-rates-business-energy'],
  },
]

export const getIndustry = (slug: string | undefined) => industries.find((i) => i.slug === slug)
