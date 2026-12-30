# SEO keyword map (UK)

Researched 30 December 2026. Sources: `SEO Keyword Research.xlsx`, UK Google autocomplete, search results for the
main terms, and the titles and headings of competitor pages (Utility Bidder, Love Energy Savings, Clear Business,
Epos Now, Square, Paymentsense, Vodafone, XLN, DotGO, ChefOnline, Energyplus).

**Limits:** no paid SEO tool was available, so there are no search volumes or difficulty scores here. Difficulty is
a judgement based on who already ranks. The search tool used is US-based, so exact UK positions will differ. Replace
these judgements with real data from Search Console once the site has 4–12 weeks of impressions.

## Strategy

The domain is new and has little authority, so it is unlikely to outrank national comparison sites for one- and
two-word terms. Each page therefore targets **service + type of business** or **service + problem**, and mentions the
broad term naturally. One main keyword per page, so pages don't compete with each other.

| Page | Main keyword | Supporting keywords | Difficulty |
| --- | --- | --- | --- |
| `/` | business utilities + card machines, Blue Skye International | business energy, broadband, restaurants, takeaways, shops | Brand: low. "Business utilities": medium–high |
| `/services/business-utilities` | business energy for restaurants / takeaways | business gas, electricity and water quotes, renewal quote, out-of-contract rates, convenience stores | Medium |
| `/services/change-of-tenancy` | business change of tenancy | change of occupier, deemed contract, documents needed, taking over a restaurant or shop | Medium |
| `/services/card-machines` | card machine rental for restaurants / takeaways | PDQ machine, countertop, portable, mobile, delivery drivers, pay by link | Medium–high |
| `/services/telephone-broadband` | business broadband and phone lines | VoIP for small business, PSTN switch-off, landline switch-off, keep business number | High; PSTN questions medium |
| `/services/epos-systems` | EPOS system for takeaway / restaurant | till system, convenience store EPOS, EPOS cost, kitchen printing | Medium–high |
| `/services/website-design` | restaurant and takeaway website design | small business website design, local SEO, menu pages | Medium |
| `/services/social-media-management` | social media management for restaurants | takeaways, local businesses, content plan, post design | Medium |
| `/industries/restaurants` | restaurant utilities, restaurant phone system | table payments, booking calls, guest Wi-Fi | Low–medium |
| `/industries/takeaways` | takeaway utilities, takeaway phone lines | driver card payments, pizza / kebab / fish and chip shops | Low–medium |
| `/industries/convenience-stores` | convenience store EPOS | fridge and freezer electricity, card fees on small sales | Medium |
| `/guides/card-machine-fees` | card machine fees UK, how much does a card machine cost | MMSC, PCI compliance fee, authorisation fee, calculator | Medium–high |
| `/guides/vat-on-business-energy` | VAT on business energy / electricity | 0% VAT 2026–27, 5% rate, 33 kWh, Climate Change Levy | Medium |
| `/guides/deemed-rates-business-energy` | business energy deemed rates | out-of-contract rates, rollover contract | Medium |
| `/guides/pstn-switch-off` | PSTN switch-off small business checklist | card machine, alarm, keep business number | Medium |
| `/guides/opening-a-takeaway-checklist` | how to open a takeaway UK | food business registration, taking over a takeaway | Medium |
| `/services`, `/guides`, `/faq`, `/about`, `/contact` | Support pages | Brand and question searches | Low |

**Avoiding overlap:** industry pages target the whole set-up for one trade. `/services/epos-systems`,
`/services/card-machines` and `/services/business-utilities` keep the single-service searches ("takeaway EPOS",
"restaurant energy"), and industry pages link to them. There are only three industry pages, each with its own content.
Don't add near-identical pages for every town or cuisine: Google treats those as doorway pages.

## Too hard to target directly for now

| Keyword | Who holds it |
| --- | --- |
| compare business electricity / gas prices, business energy comparison | MoneySuperMarket, Compare the Market, Uswitch, NerdWallet, money.co.uk |
| card machine, card machine for small business | Worldpay, SumUp, money.co.uk, Startups.co.uk, Mobile Transaction |
| EPOS system, takeaway EPOS system | Epos Now, Square, Lightspeed |
| business broadband, business broadband deals | BT, Vodafone, Virgin Media and comparison sites |

## Spreadsheet keywords deliberately not used

| Keywords | Why |
| --- | --- |
| British Gas / EDF / E.ON / BT / Sky / EE contact number, Barclaycard, Worldpay, EVO, Paymentsense | People searching these want that company. Using them could look like impersonation, and the brief rules out naming payment providers in copy |
| Cheapest gas / electricity / water / website, best price | "Cheapest" and "best" claims need proof under the CAP Code, and the brief forbids them |
| Automatic card shuffle and deal machine, cash machine, post maker, job post, Skyline, Blue Sky | Different meaning or a different business |
| EPOS contact number, gas contact energy | Support searches for other companies |

## Guides that need re-checking

Update the text and the `updated` date in `app/content/guides.ts` (it feeds the page, the schema and the sitemap).

| When | What |
| --- | --- |
| End of January 2027 | PSTN switch-off: reword once the deadline has passed |
| 31 March 2027 | Takeaway checklist: micro-business recycling deadline |
| 1 April 2027 | VAT guide: Climate Change Levy rate changes to 0.827p per kWh |
| 30 June 2027 | VAT guide **and checker** (`app/components/GuideTools.tsx`): 0% electricity rate ends |

## Keeping it working

- `npm run check:seo` fails if a page's main keyword is missing from its title, H1 or description.
- Titles and copy live in `app/content/services.ts`. Keep one main keyword per page.
- Review Search Console monthly: improve pages in positions 8–20 first, then add pages for searches with impressions
  but no dedicated page.
