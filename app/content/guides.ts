/**
 * Guides at /guides/<slug>. Names, summaries and related services are in links.ts.
 * Only imported by the guide route's loader and build scripts, so the text is not in the browser bundle.
 *
 * Text can contain links written as [label](/path) or [label](https://…).
 * Every factual claim about tax, energy or licensing must be backed by a page in `sources`.
 * When you re-check a guide, change `updated`: it shows on the page, in the schema and in the sitemap.
 */
import type { GuideSlug } from './paths'
import type { Faq } from './services'

export type Block = string | { list: string[] } | { steps: string[] } | { table: { caption: string; head: string[]; rows: string[][] } }

export type Guide = {
  slug: GuideSlug
  seoTitle: string
  seoDescription: string
  h1: string
  /** Direct answer to the main question, shown first. */
  answer: string
  /** ISO dates. */
  published: string
  updated: string
  tool?: 'vat' | 'card-fees'
  sections: { id: string; heading: string; body: Block[] }[]
  faqs: Faq[]
  sources: { label: string; url: string }[]
  /** Service pre-selected in the closing quote form. */
  quoteService: string
}

export const guides: Guide[] = [
  {
    slug: 'vat-on-business-energy',
    seoTitle: 'VAT on Business Energy 2026–27: 0%, 5% or 20%? | Blue Skye',
    seoDescription:
      'Most UK businesses pay 20% VAT on energy, but low users can pay 5%, or 0% on electricity until 30 June 2027. Check your bill with our free VAT checker.',
    h1: 'VAT on business energy: do you pay 0%, 5% or 20%?',
    answer:
      'Most businesses pay 20% VAT on gas and electricity. If a site uses an average of 33 kWh of electricity a day or less, it qualifies for a lower rate: 0% in England, Scotland and Wales from 1 October 2026 to 30 June 2027, and normally 5%. For gas, the limit is 145 kWh a day and the lower rate is 5%.',
    published: '2026-12-30',
    updated: '2026-12-30',
    tool: 'vat',
    sections: [
      {
        id: 'rates',
        heading: 'Business energy VAT rates in 2026 and 2027',
        body: [
          'The rate depends on how much energy you use at each premises, not on the size of your company. HMRC calls the low-use limit “de minimis”.',
          {
            table: {
              caption: 'VAT rates on business energy, 1 October 2026 to 30 June 2027',
              head: ['Supply', 'Average use', 'Great Britain', 'Northern Ireland'],
              rows: [
                ['Electricity', '33 kWh a day or less', '0%', '5%'],
                ['Electricity', 'More than 33 kWh a day', '20%', '20%'],
                ['Gas', '145 kWh a day or less', '5%', '5%'],
                ['Gas', 'More than 145 kWh a day', '20%', '20%'],
              ],
            },
          },
          'The monthly equivalents are 1,000 kWh of electricity and 4,397 kWh of gas. The 0% rate was first announced to run until 31 March 2027 and was then extended to 30 June 2027, so older articles may show the wrong end date.',
        ],
      },
      {
        id: 'who-qualifies',
        heading: 'Which businesses are likely to qualify?',
        body: [
          'Small offices, salons and shops without refrigeration often use little enough electricity to qualify. Restaurants, takeaways and convenience stores usually don’t, because ovens, extraction, fridges and freezers push them over 33 kWh a day.',
          'It is still worth checking each bill. The limit is based on average use over the billing period, so a business can fall below it at quiet times of year, and gas and electricity are tested separately.',
          'You may also pay the lower rate if at least 60% of the energy is used for a qualifying purpose, such as living accommodation. If less than 60% is, the bill is split between the two rates. This can matter if you live above your restaurant or shop on the same meter.',
        ],
      },
      {
        id: 'what-to-do',
        heading: 'What to do if you are paying too much VAT',
        body: [
          {
            steps: [
              'Find the kWh used and the number of days covered on your latest bill.',
              'Divide the kWh by the days, or use the checker above.',
              'If the result is within the limit and you’re being charged 20%, contact your supplier and ask them to review the VAT rate.',
              'If you qualify because part of the building is used as a home, ask your supplier for a VAT declaration form.',
            ],
          },
          'If your business is VAT registered, you can usually reclaim the VAT you pay on business energy, so the biggest benefit is for businesses that are not registered. Your accountant can confirm your position.',
        ],
      },
      {
        id: 'ccl',
        heading: 'What about the Climate Change Levy?',
        body: [
          'The Climate Change Levy (CCL) is a separate charge on business energy bills. The main rate for gas and electricity is 0.801p per kWh from 1 April 2026, rising to 0.827p per kWh from 1 April 2027. Supplies within the same low-use limits are excluded, so a business that qualifies for the lower VAT rate shouldn’t normally pay CCL on that supply either.',
          'VAT and CCL are only part of the bill. Your unit rate and standing charge usually make a bigger difference, so it’s worth [reviewing your business energy contract](/services/business-utilities) at the same time.',
        ],
      },
    ],
    faqs: [
      { question: 'How much VAT do businesses pay on electricity?', answer: 'The standard rate is 20%. Sites that average 33 kWh a day or less pay a lower rate: 0% in Great Britain from 1 October 2026 to 30 June 2027, and 5% in Northern Ireland.' },
      { question: 'Does the 0% rate apply to gas?', answer: 'No. The temporary 0% rate is for electricity only. Businesses that use 145 kWh of gas a day or less pay 5% VAT on gas.' },
      { question: 'Do I need to apply for the lower rate?', answer: 'Low-use businesses don’t need a certificate, and suppliers should apply the rate from your meter readings. Check your bill, and ask your supplier to review it if the rate looks wrong.' },
    ],
    sources: [
      { label: 'HMRC: VAT Notice 701/19, fuel and power', url: 'https://www.gov.uk/guidance/vat-on-fuel-and-power-notice-70119' },
      { label: 'HMRC: VFUP2310, supplies deemed to be for domestic use', url: 'https://www.gov.uk/hmrc-internal-manuals/vat-fuel-and-power/vfup2310' },
      { label: 'HMRC: Climate Change Levy rates', url: 'https://www.gov.uk/guidance/climate-change-levy-rates' },
    ],
    quoteService: 'business-utilities',
  },
  {
    slug: 'card-machine-fees',
    seoTitle: 'Card Machine Fees UK Explained + Calculator | Blue Skye',
    seoDescription:
      'What does a card machine really cost? Rental, transaction rates, authorisation fees, PCI and MMSC explained, with a free calculator for your business.',
    h1: 'Card machine fees explained: what will you really pay?',
    answer:
      'A card machine usually costs a monthly rental plus a percentage of every sale. Many contracts also add an authorisation fee of a few pence per transaction, a monthly PCI compliance charge and a minimum monthly service charge. To compare quotes fairly, add everything up and work it out as a percentage of your card takings.',
    published: '2026-12-30',
    updated: '2026-12-30',
    tool: 'card-fees',
    sections: [
      {
        id: 'fees',
        heading: 'The fees you may see on a card machine quote',
        body: [
          {
            table: {
              caption: 'Common UK card machine fees and what they mean',
              head: ['Fee', 'What it is', 'What to ask'],
              rows: [
                ['Terminal rental', 'A monthly charge for the card machine', 'Does the price rise after an introductory period?'],
                ['Transaction rate', 'A percentage of each sale, often different for debit and credit cards', 'What is the rate for business, premium and overseas cards?'],
                ['Authorisation fee', 'A few pence each time a card is checked', 'Is it charged on every transaction, including declined ones?'],
                ['PCI compliance', 'A charge linked to card data security rules', 'Is there a penalty if I don’t complete the annual form?'],
                ['MMSC', 'Minimum monthly service charge: the least you pay in transaction fees each month', 'What happens in a quiet month?'],
                ['Set-up and exit fees', 'One-off charges at the start or end', 'What would it cost to leave early?'],
              ],
            },
          },
          'Our own [card machine price list](/services/card-machines) shows the rental, rates and fees for each plan, so you can put those figures straight into the calculator.',
        ],
      },
      {
        id: 'average-sale',
        heading: 'Why your average sale matters',
        body: [
          'Fixed fees hurt small sales most. A 3p authorisation fee is 1% of a £3 coffee but only 0.06% of a £50 restaurant bill. If you take lots of small payments, a low authorisation fee can matter more than a low percentage rate.',
          'A restaurant with fewer, larger bills should usually look hardest at the percentage rates, especially for credit cards.',
        ],
      },
      {
        id: 'mmsc',
        heading: 'What is an MMSC?',
        body: [
          'MMSC stands for minimum monthly service charge. If your percentage fees come to less than the minimum, you pay the minimum instead. If they come to more, the MMSC makes no difference.',
          'For example, with a £10 MMSC and a 0.5% rate, you reach the minimum at £2,000 of card sales a month. Seasonal and very small businesses should check this carefully.',
        ],
      },
      {
        id: 'compare',
        heading: 'How to compare card machine quotes',
        body: [
          {
            steps: [
              'Find your monthly card takings and average sale on a recent statement.',
              'Ask each provider for every fee in writing, including those that start later.',
              'Work out the total monthly cost and divide it by your card takings.',
              'Multiply by the full contract length, allowing for any price rise after an introductory offer.',
              'Check how quickly money reaches your account and what it costs to leave.',
            ],
          },
          'The Payment Systems Regulator requires the largest card payment firms to give business customers a summary box of their fees and an online quotation tool. Those firms must also limit the initial term of card terminal contracts to 18 months for businesses taking up to £10 million a year by card. Not every provider is covered, so always ask how long you’re committed for.',
          'If you also need a till, compare a combined [EPOS system with a linked card machine](/services/epos-systems). One contract can be simpler, but make sure you know what happens to both if you want to change one.',
        ],
      },
    ],
    faqs: [
      { question: 'How much does a card machine cost per month in the UK?', answer: 'It depends on the terminal, your card takings and the contract. Add the rental, transaction fees, authorisation fees and any monthly charges, then compare that total as a percentage of your takings. Our calculator does this for you.' },
      { question: 'Can I get a card machine with no monthly fee?', answer: 'Yes. Some providers sell you a card reader and charge only a transaction rate. That can suit very low or irregular takings, but the rate is usually higher, so a rental plan can cost less as your sales grow.' },
      { question: 'What does PCI compliance mean?', answer: 'It means following the payment card industry’s security standard for protecting customers’ card details. It applies to businesses that accept card payments, and many providers charge a monthly fee for helping you with it.' },
    ],
    sources: [
      { label: 'PCI Security Standards Council: resources for merchants', url: 'https://www.pcisecuritystandards.org/merchants/' },
      { label: 'Payment Systems Regulator: rules to help businesses compare card services', url: 'https://www.psr.org.uk/news-and-updates/latest-news/news/psr-finalises-plans-to-help-businesses-save-money-on-card-services/' },
      { label: 'Payment Systems Regulator: Specific Direction 16 on terminal contracts (PDF)', url: 'https://www.psr.org.uk/media/i0uh0b5m/sd16-limiting-the-length-of-initial-terms-varied-may-2024.pdf' },
    ],
    quoteService: 'card-machines',
  },
  {
    slug: 'deemed-rates-business-energy',
    seoTitle: 'Business Energy Deemed Rates Explained (UK) | Blue Skye',
    seoDescription:
      'What are deemed and out-of-contract energy rates, why do they cost more, and how do you get off them? A plain-English guide for UK small businesses.',
    h1: 'Business energy deemed rates: what they are and how to get off them',
    answer:
      'Deemed rates are the default prices a supplier charges when a business uses gas or electricity without agreeing a contract, most often after moving into new premises. They are usually higher than contract rates. To get off them, tell the supplier you have moved in, give a meter reading and agree a contract with them or another supplier.',
    published: '2026-12-30',
    updated: '2026-12-30',
    sections: [
      {
        id: 'difference',
        heading: 'Deemed, out-of-contract and rollover: what is the difference?',
        body: [
          {
            table: {
              caption: 'Default business energy contracts compared',
              head: ['Type', 'When it happens', 'What to do'],
              rows: [
                ['Deemed', 'You move into premises and use energy without arranging a contract, or your supplier goes out of business', 'Agree a contract as soon as you can'],
                ['Out-of-contract', 'Your fixed contract ends and you haven’t agreed a new one', 'Agree a renewal or switch'],
                ['Rollover', 'Your contract renews automatically for a new fixed term, usually 12 months', 'Check your terms and give notice in time'],
              ],
            },
          },
          'Ofgem says deemed and out-of-contract rates are usually more expensive than negotiated ones. There is no price cap on business energy, so it pays to act quickly.',
        ],
      },
      {
        id: 'how-to-tell',
        heading: 'How to tell if you are on deemed rates',
        body: [
          {
            list: [
              'Your bill is addressed to “The Occupier” or a previous business.',
              'The tariff name includes “deemed”, “variable”, “standard” or “out of contract”.',
              'You can’t find a contract, or its end date has passed.',
              'You took over the premises and never contacted the energy supplier.',
            ],
          },
          'If you’re not sure, call the supplier on the bill and ask for your contract type and end date.',
        ],
      },
      {
        id: 'get-off',
        heading: 'How to move off deemed rates',
        body: [
          {
            steps: [
              'Photograph your gas and electricity meters, showing the serial number and reading.',
              'Tell the current supplier the date you took over. This is called a [change of tenancy](/services/change-of-tenancy). They may ask for your lease, sale documents or title deeds.',
              'Collect quotes from the current supplier and others, using your annual usage in kWh.',
              'Compare the total yearly cost: unit rate, standing charge, contract length and any broker fee.',
              'Agree a contract and keep a copy, with the end date in your calendar.',
            ],
          },
          'Take your time over the final step. Ofgem warns that there is no cooling-off period once a business agrees an energy contract.',
        ],
      },
      {
        id: 'brokers',
        heading: 'Using an energy broker: what to check',
        body: [
          'A broker can compare contracts for you, but their service is paid for somehow. Ofgem says some charge an upfront fee, while most are paid commission by the supplier. Ask any broker, including us, how they are paid and whether it is included in your price.',
          'A broker who is paid by a supplier must belong to an approved redress scheme, which can look at a complaint if you can’t resolve it directly.',
        ],
      },
    ],
    faqs: [
      { question: 'Can I leave a deemed contract?', answer: 'Yes. Ofgem’s rules say a supplier can’t charge a termination fee, ask for notice or block a switch because of debt while you’re on a deemed contract. You still owe for the energy you’ve used. Out-of-contract and rollover terms can be different, so check those before you switch.' },
      { question: 'Will my energy be cut off if I have no contract?', answer: 'Your supply normally continues, but you must pay for what you use. That’s why the supplier charges deemed rates until you agree a contract.' },
      { question: 'Do I have to pay the previous tenant’s energy bill?', answer: 'You are only responsible for energy used from the day you took over. Meter photos and proof of your start date help show which usage is yours.' },
    ],
    sources: [
      { label: 'Ofgem: get a business energy contract', url: 'https://www.ofgem.gov.uk/information-consumers/get-business-energy-contract' },
      { label: 'Ofgem: change of tenancy for businesses', url: 'https://www.ofgem.gov.uk/guidance/change-tenancy-businesses' },
      { label: 'Ofgem: understand energy contracts for businesses', url: 'https://www.ofgem.gov.uk/consumers/business-gas-and-electricity-guide/understand-energy-contracts-businesses' },
      { label: 'Citizens Advice: energy supply when you move business premises', url: 'https://www.citizensadvice.org.uk/consumer/energy/energy-supply/your-small-businesss-energy-supply/dealing-with-your-energy-supply-when-you-move-business-premises/' },
    ],
    quoteService: 'business-utilities',
  },
  {
    slug: 'pstn-switch-off',
    seoTitle: 'PSTN Switch-Off 2027: Small Business Checklist | Blue Skye',
    seoDescription:
      'The UK landline network is being retired by January 2027. Check your phones, card machine, alarm and broadband with our checklist for small businesses.',
    h1: 'PSTN switch-off: a checklist for restaurants, takeaways and shops',
    answer:
      'The PSTN, the UK’s old analogue phone network, is being retired by the telecoms industry by January 2027. Phone lines are moving to digital services that run over broadband. Check everything that uses your landline, including your card machine and alarm, and ask your phone provider when your line will move.',
    published: '2026-12-30',
    updated: '2026-12-30',
    sections: [
      {
        id: 'affected',
        heading: 'What could stop working?',
        body: [
          'Phones are only part of it. Your phone provider doesn’t know what else is plugged into your line, so the government advises businesses to check for themselves.',
          {
            table: {
              caption: 'Equipment to check before your line goes digital',
              head: ['Equipment', 'Is it affected?', 'Who to ask'],
              rows: [
                ['Card machine', 'Only if it dials out over a phone line. Wi-Fi, broadband and SIM machines don’t use the PSTN.', 'Your card machine provider'],
                ['Burglar or fire alarm', 'Often, if it calls a monitoring centre by phone line', 'Your alarm company'],
                ['Till or EPOS', 'Possibly, for caller ID or an older back-up connection', 'Your EPOS supplier'],
                ['Broadband', 'Some older services are supplied along with a phone line', 'Your broadband provider'],
                ['Fax, door entry, lift phone', 'Often', 'The manufacturer or installer'],
              ],
            },
          },
        ],
      },
      {
        id: 'checklist',
        heading: 'Five steps to get your business ready',
        body: [
          {
            steps: [
              'List every phone line on your bills, including any that nobody answers.',
              'Follow each line to see what is plugged in: phones, alarm, card machine, till or fax.',
              'Ask your phone provider for your switch date and what they will replace the line with.',
              'Ask each equipment supplier whether their device works on a digital line.',
              'Test everything after the move: ring in, ring out, take a card payment and test the alarm.',
            ],
          },
          'Don’t cancel your old line before your number has moved. Cancelling first can mean losing the number your customers know.',
        ],
      },
      {
        id: 'takeaways',
        heading: 'What takeaways should watch for',
        body: [
          'If you take orders by phone, ask how many calls can come in at once and what happens when you’re busy. If your till shows a customer’s number or past orders when they ring, ask both your phone and EPOS suppliers to confirm that caller ID will still work.',
          'Digital phones need power and broadband. In a power cut or internet fault they stop working unless you have a back-up, such as calls diverting to a mobile. Agree that plan before a busy Friday night, not during one.',
        ],
      },
      {
        id: 'options',
        heading: 'What are the alternatives to a landline?',
        body: [
          {
            list: [
              '**Digital voice line:** a like-for-like replacement, usually with your existing number and handset plugged into your router.',
              '**VoIP phone system:** calls over the internet with features such as call queues, menus and answering on a mobile.',
              '**Mobile or SIM-based line:** useful where broadband is poor, or as a back-up.',
            ],
          },
          'We can review your set-up and arrange [business broadband and phone lines](/services/telephone-broadband) together, or help you replace an older [card machine](/services/card-machines).',
        ],
      },
    ],
    faqs: [
      { question: 'What is the PSTN switch-off date?', answer: 'The telecoms industry’s deadline is January 2027. Providers move customers in stages, and some lines may be handled differently, so check your own date with your provider.' },
      { question: 'Can I keep my business phone number?', answer: 'Usually, yes. Ask your provider to transfer, or “port”, the number, and don’t cancel the old line until the transfer is complete.' },
      { question: 'Do I need full fibre broadband?', answer: 'Not necessarily. You need a reliable broadband connection for digital calls. Full fibre is a good option where it’s available, but it isn’t the only one.' },
    ],
    sources: [
      { label: 'GOV.UK: moving landlines to digital technologies', url: 'https://www.gov.uk/guidance/moving-landlines-to-digital-technologies' },
      { label: 'GOV.UK: UK transition from analogue to digital landlines', url: 'https://www.gov.uk/guidance/uk-transition-from-analogue-to-digital-landlines' },
    ],
    quoteService: 'telephone-broadband',
  },
  {
    slug: 'opening-a-takeaway-checklist',
    seoTitle: 'How to Open a Takeaway in the UK: Checklist | Blue Skye',
    seoDescription:
      'Opening a takeaway or taking one over? A step-by-step UK checklist covering registration, licences, energy, water, phones, card machines and EPOS.',
    h1: 'How to open a takeaway in the UK: a step-by-step checklist',
    answer:
      'To open a takeaway in the UK you must register the food business with your local council at least 28 days before you start trading. You also need suitable premises and planning permission, food safety procedures, any licences you need, and working gas, electricity, water, broadband and card payments before opening day.',
    published: '2026-12-30',
    updated: '2026-12-30',
    sections: [
      {
        id: 'before-you-sign',
        heading: '1. Before you sign the lease',
        body: [
          {
            list: [
              'Check with the council that the premises can be used as a hot food takeaway. Changing the use can need planning permission.',
              'Ask whether the gas and electricity supplies are big enough for your ovens, fryers and extraction.',
              'Find out who supplies the energy, water, phone and broadband, and whether anything is owed.',
              'Ask for gas and electrical safety certificates.',
              'Have a solicitor check the lease, including opening hours and responsibility for repairs.',
            ],
          },
        ],
      },
      {
        id: 'legal',
        heading: '2. Registration, licences and food safety',
        body: [
          'You must [register your food business](https://www.food.gov.uk/register-a-food-business) with the council at least 28 days before trading. It’s free and can’t be refused. This applies when you take over an existing takeaway too.',
          {
            list: [
              'Put written food safety procedures in place, based on HACCP. Many small businesses use the Food Standards Agency’s Safer Food, Better Business pack.',
              'Prepare allergen information for everything you sell.',
              'In England and Wales, check whether you need a licence to sell hot food or drink between 11pm and 5am.',
              'In England, arrange separate food waste and recycling collections. Businesses with fewer than 10 full-time equivalent staff have until 31 March 2027.',
              'Arrange insurance, including employers’ liability if you have staff.',
            ],
          },
          'Rules vary in Scotland, Wales and Northern Ireland, so check with your local council.',
        ],
      },
      {
        id: 'utilities',
        heading: '3. Gas, electricity and water',
        body: [
          'Photograph the meters on the day you get the keys and tell each supplier that you’ve taken over. This is a [business change of tenancy](/services/change-of-tenancy). Until you agree a contract, you’ll probably pay higher [deemed rates](/guides/deemed-rates-business-energy).',
          'Cooking equipment makes energy one of your bigger running costs, so compare [business energy quotes](/services/business-utilities) before you open, not after the first bill.',
        ],
      },
      {
        id: 'technology',
        heading: '4. Phone, broadband, card machine and EPOS',
        body: [
          'Order broadband first, as installation can take the longest and your other systems may depend on it.',
          {
            list: [
              '**Phone line:** choose a digital line and check the number can move with you. See our [PSTN switch-off checklist](/guides/pstn-switch-off).',
              '**Card machines:** plan for the counter and for delivery drivers. Compare the full cost with our [card machine fees guide](/guides/card-machine-fees).',
              '**EPOS:** set up your menu, options and kitchen printer early enough for staff to practise. See [EPOS systems for takeaways](/services/epos-systems).',
              '**Website:** publish your menu, address, opening hours and phone number before launch. See [takeaway website design](/services/website-design).',
            ],
          },
        ],
      },
      {
        id: 'timeline',
        heading: 'Suggested timeline',
        body: [
          {
            table: {
              caption: 'When to arrange each part of a takeaway opening',
              head: ['When', 'What to arrange'],
              rows: [
                ['8–12 weeks before', 'Lease checks, planning, energy capacity, broadband order'],
                ['4–8 weeks before', 'Food registration (at least 28 days before trading), licences, insurance, card machine application'],
                ['2–4 weeks before', 'EPOS menu set-up, website, staff training, waste collection'],
                ['Day you get the keys', 'Meter photos and change of tenancy for gas, electricity and water'],
                ['Final week', 'Test orders, payments, phone lines and kitchen printing together'],
              ],
            },
          },
          'These are our suggested timings, apart from the 28-day registration rule. Some steps, planning permission especially, can take longer.',
        ],
      },
    ],
    faqs: [
      { question: 'Do I need to register if I’m taking over an existing takeaway?', answer: 'Yes. The registration belongs to the business operator, so you must register with the council yourself at least 28 days before you start trading.' },
      { question: 'How much does it cost to open a takeaway in the UK?', answer: 'It varies widely with the premises, the equipment you inherit and the building work needed. Get quotes for the lease, kitchen, extraction, utilities and technology, and keep money aside for the first few months of bills.' },
      { question: 'Do I need a licence to open late?', answer: 'In England and Wales, selling hot food or hot drinks to the public between 11pm and 5am counts as late night refreshment, which normally needs a licence. Ask your local council.' },
    ],
    sources: [
      { label: 'GOV.UK: starting a food business', url: 'https://www.gov.uk/guidance/starting-a-food-business' },
      { label: 'GOV.UK: alcohol licensing and late night refreshment', url: 'https://www.gov.uk/guidance/alcohol-licensing' },
      { label: 'GOV.UK: workplace recycling in England', url: 'https://www.gov.uk/guidance/simpler-recycling-workplace-recycling-in-england' },
      { label: 'Ofgem: change of tenancy for businesses', url: 'https://www.ofgem.gov.uk/guidance/change-tenancy-businesses' },
    ],
    quoteService: 'change-of-tenancy',
  },
]

export const getGuide = (slug: string | undefined) => guides.find((g) => g.slug === slug)
