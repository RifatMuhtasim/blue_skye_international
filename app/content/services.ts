import { stock, type SiteImage } from './stockImages'

import type { IconKey } from '../components/Icon'

export type IconName = IconKey

export type Faq = { question: string; answer: string }

export type Service = {
  slug: string
  name: string
  /** Short label for cards, menus and checkboxes. */
  shortName: string
  primary: boolean
  icon: IconName
  image: SiteImage
  /** <title>, max 60 characters including the brand suffix. */
  seoTitle: string
  /** Meta description, max 155 characters. */
  seoDescription: string
  h1: string
  /** One-sentence card summary. */
  summary: string
  intro: string[]
  benefits: { title: string; text: string }[]
  whoFor: string[]
  includes: string[]
  faqs: Faq[]
  /** Short label line shown above the hero heading. */
  tagline: string
  /** The phrase customers search for, for use mid-heading (see SEO_KEYWORDS.md). */
  keyphrase: string
  /** Buying-guide heading. */
  guideTitle: string
  /** Advice for each type of business, targeting specific searches such as "EPOS system for takeaway". */
  sectors: { icon: IconKey; title: string; text: string; link?: { to: string; label: string } }[]
  /** Three short selling points shown in the hero. */
  highlights: string[]
  /** What we can arrange — product/option cards. */
  options: { icon: IconKey; title: string; text: string }[]
  /** Service-specific "how it works" steps. */
  steps: { title: string; text: string }[]
  /** "What to consider" guidance, shown as an accordion. */
  considerations: { title: string; text: string }[]
  related: string[]
}

export const services: Service[] = [
  {
    slug: 'business-utilities',
    name: 'Business Utilities — Gas, Electricity & Water',
    shortName: 'Business Utilities',
    primary: true,
    icon: 'bolt',
    image: stock.utilities,
    seoTitle: 'Business Energy for Restaurants & Takeaways | Blue Skye',
    seoDescription:
      'Compare business gas, electricity and water contracts for UK restaurants, takeaways and shops. Clear rates, switching handled and a free tailored quote.',
    h1: 'Business energy for restaurants, takeaways and shops',
    summary: 'Compare business gas, electricity and water contracts from trusted UK suppliers, and let us handle the switch.',
    intro: [
      'Energy and water are some of the biggest bills a restaurant, takeaway or shop pays, and the contracts can be confusing. We compare business gas, business electricity and business water quotes from trusted UK suppliers and explain them in plain English, so you can choose with confidence.',
      'Whether you need a business energy renewal quote, you’ve been moved onto out-of-contract rates, or you simply want a second opinion, our friendly UK team will look at your usage and find options that suit how your business really runs.',
    ],
    benefits: [
      { title: 'Competitive rates', text: 'We search contracts from trusted suppliers to find competitive options for your usage and budget.' },
      { title: 'Plain-English advice', text: 'No jargon. We explain unit rates, standing charges and contract terms clearly before you decide.' },
      { title: 'We handle the switch', text: 'Once you’re happy, we deal with the paperwork and liaise with suppliers for you.' },
      { title: 'Renewal reminders', text: 'We keep an eye on your contract end date so you’re not rolled onto expensive default rates.' },
    ],
    whoFor: [
      'Restaurants and takeaways with high kitchen energy use',
      'Supermarkets and convenience stores running chillers and freezers',
      'Offices, salons, workshops and other small businesses',
      'Businesses with multiple sites who want one point of contact',
    ],
    includes: ['Business electricity', 'Business gas', 'Business water', 'Contract renewals', 'Multi-site accounts'],
    faqs: [
      {
        question: 'Can I switch business energy supplier before my contract ends?',
        answer:
          'Many business contracts have a renewal window, often in the months before the end date. Send us your contract details or a recent bill and we’ll check when you can switch and whether any exit fees apply.',
      },
      {
        question: 'Will my supply be interrupted when I switch?',
        answer:
          'No. Switching supplier is a change of billing and account only — your gas, electricity and water keep flowing through the same pipes and cables.',
      },
      {
        question: 'What do I need to get an energy quote?',
        answer:
          'A recent bill is the quickest way, as it shows your meter details and usage. If you don’t have one, your business name, postcode and an idea of your monthly spend is enough to get started.',
      },
      {
        question: "Do you work with business water as well as energy?",
        answer: "Yes. We can help with business water and wastewater alongside your gas and electricity, so all your utilities are reviewed together.",
      },
      {
        question: "What are out-of-contract energy rates?",
        answer: "They are the default rates a supplier charges when your fixed contract has ended and you haven’t agreed a new one. They are usually higher than contracted rates, so it’s worth reviewing your options before your end date.",
      },
      {
        question: "Is there a price cap on business energy?",
        answer: "No. Ofgem’s energy price cap covers homes, not business contracts. That makes it more important to compare unit rates, standing charges and contract length before you sign.",
      },
      {
        question: "Can my business switch water supplier?",
        answer: "Most businesses in England can choose which company bills them for water and wastewater, and Scotland has an open market too. In Wales, only very large users can switch. Send us your postcode and a recent bill and we’ll tell you what’s possible.",
      },
    ],
    tagline: "Gas · Electricity · Water",
    keyphrase: "business energy",
    guideTitle: "How to compare business energy contracts",
    sectors: [
      { icon: "store", title: "Business energy for restaurants", text: "Kitchens use gas for cooking and hot water, and electricity for refrigeration, extraction and lighting. We look at both alongside your opening hours, so your contract fits the way your restaurant trades.", link: { to: "/services/change-of-tenancy", label: "Taking over a restaurant?" } },
      { icon: "flame", title: "Business energy for takeaways, pizza and kebab shops", text: "Ovens, fryers and grills work hardest in the evening. We check how each contract prices the hours you’re busiest, and explain the unit rate and standing charge together.", link: { to: "/services/epos-systems", label: "See takeaway EPOS systems" } },
      { icon: "layers", title: "Business electricity for convenience stores and supermarkets", text: "Fridges and freezers run day and night, so electricity is often the bigger bill. We compare business electricity contracts against your real usage, for one shop or several." },
      { icon: "users", title: "Business energy for cafés, salons and offices", text: "If you use less energy, the daily standing charge makes up more of your bill. We help you compare the total yearly cost, not just the headline unit rate." },
    ],
    highlights: ["Contracts from trusted UK suppliers", "Every rate and charge explained clearly", "We handle the switch and paperwork"],
    options: [
      { icon: "bolt", title: "Business electricity", text: "Fixed and flexible electricity contracts for shops, kitchens, offices and multi-site businesses." },
      { icon: "flame", title: "Business gas", text: "Gas contracts for cooking, heating and hot water, matched to your seasonal usage." },
      { icon: "droplet", title: "Business water", text: "Water and wastewater services for businesses in England, with clear billing." },
      { icon: "file", title: "Renewals and reviews", text: "We track your contract end date so you can review your options before it renews." },
    ],
    steps: [
      { title: "Share a recent bill", text: "Upload a bill or tell us your usage, meter details and contract end date." },
      { title: "We compare suppliers", text: "We look at contracts from trusted suppliers that suit how and when you use energy." },
      { title: "You choose, we switch", text: "Pick the option you’re happy with and we handle the switch with your old and new supplier." },
    ],
    considerations: [
      { title: "Fixed or flexible pricing", text: "A fixed contract keeps your unit rates the same for the length of the term, which makes budgeting easier. Flexible options can move with the market. We explain the pros and cons for your business." },
      { title: "Unit rates and standing charges", text: "Your bill is made up of a price per unit of energy and a daily standing charge. A low unit rate with a high standing charge may not suit a business with low usage, so we look at both together." },
      { title: "Contract length and renewal window", text: "Business contracts usually run for one to five years. Many let you agree a new deal in the months before your contract ends — missing that window can mean higher out-of-contract rates." },
      { title: "Your opening hours", text: "Kitchens, chillers and late-night trading all affect when you use energy. Some contracts price day and night usage differently, so your hours matter." },
    ],
    related: ['change-of-tenancy', 'telephone-broadband', 'card-machines'],
  },
  {
    slug: 'change-of-tenancy',
    name: 'Change of Tenancy',
    shortName: 'Change of Tenancy',
    primary: true,
    icon: 'key',
    image: stock.tenancy,
    seoTitle: 'Business Change of Tenancy: Gas & Electricity | Blue Skye',
    seoDescription:
      'Moving into business premises? We handle your change of tenancy for gas, electricity and water, and help you avoid costly deemed rates. Free quote.',
    h1: 'Business change of tenancy, sorted for you',
    summary: 'We set up or transfer the gas, electricity and water when you move into or take over business premises.',
    intro: [
      'Taking over a shop, restaurant or office is exciting, but sorting out the utilities can slow you down. A business change of tenancy (also called a change of occupier) means telling the gas, electricity and water suppliers that a new business is now responsible for the premises, giving them meter readings and putting the right contracts in place.',
      'We take care of it from start to finish. We’ll identify the current suppliers, register your business as the new occupier and help you avoid being left on costly deemed or out-of-contract rates — so you can focus on opening your doors.',
    ],
    benefits: [
      { title: 'One call does it all', text: 'Gas, electricity, water, phone and broadband arranged together, with one friendly contact.' },
      { title: 'Avoid deemed rates', text: 'We help you get onto a proper contract quickly instead of the supplier’s default rates.' },
      { title: 'Meter readings handled', text: 'We tell you exactly which readings to take and when, and pass them to the suppliers.' },
      { title: 'Ready for opening day', text: 'We plan around your move-in date so everything is in place when you need it.' },
    ],
    whoFor: [
      'New restaurant and takeaway owners taking over premises',
      'Businesses relocating to a new unit or shop',
      'Buyers taking over an existing business',
      'Landlords and managing agents between tenants',
    ],
    includes: ['Supplier identification', 'New occupier registration', 'Meter reading guidance', 'New contracts', 'Phone and broadband set-up'],
    faqs: [
      {
        question: 'What is a change of tenancy?',
        answer:
          'It’s the process of telling utility suppliers that a new business is responsible for a property’s gas, electricity and water. It makes sure you only pay for what you use from the day you move in.',
      },
      {
        question: 'When should I contact you about a move?',
        answer:
          'As early as you can — ideally a few weeks before your move-in date. If you’ve already moved in, get in touch straight away and we’ll help you get things sorted.',
      },
      {
        question: 'Do I need the previous tenant’s details?',
        answer:
          'It helps but isn’t essential. The property address, your move-in date and opening meter readings are usually enough for us to get started.',
      },
      {
        question: "Can you help if I’ve already moved in?",
        answer: "Yes. Get in touch as soon as you can and we’ll register you with the suppliers and help you get onto a suitable contract.",
      },
      {
        question: "What documents do I need for a business change of tenancy?",
        answer: "Suppliers usually ask for proof that you’ve taken over the premises, such as a tenancy or lease agreement, property sale documents or title deeds, along with the date you moved in and your meter readings.",
      },
      {
        question: "What is a deemed contract?",
        answer: "If you use gas or electricity at new premises without agreeing a contract, the current supplier puts you on a deemed contract. Deemed rates can cost a lot more than an agreed tariff, so arrange a contract as soon as you can.",
      },
      {
        question: "Do I have to stay with the previous tenant’s supplier?",
        answer: "No. You need to tell the current supplier that you’ve moved in, but you can then agree a contract with them or move to a different supplier.",
      },
    ],
    tagline: "Moving premises · Taking over a business",
    keyphrase: "change of tenancy",
    guideTitle: "What to know before a business change of tenancy",
    sectors: [
      { icon: "store", title: "Taking over a restaurant or takeaway", text: "Before you get the keys, find out who supplies the gas, electricity and water, and whether the supply suits your kitchen equipment. We contact the suppliers and arrange contracts from your start date.", link: { to: "/services/business-utilities", label: "Compare restaurant energy" } },
      { icon: "key", title: "Taking over a shop or convenience store", text: "Fridges and freezers start using electricity from day one. Photograph the meters on the day you take over, so your first bill starts from the right reading." },
      { icon: "truck", title: "Moving your business to new premises", text: "You’ll need to close the account at your old address as well as open one at the new address. We help you manage both, with final and opening meter readings.", link: { to: "/services/telephone-broadband", label: "Move your phone and broadband" } },
      { icon: "file", title: "Landlords and managing agents", text: "When a unit is empty between tenants, the utility bills usually become your responsibility. We help you record the changeover dates and readings clearly." },
    ],
    highlights: ["Suppliers identified and notified for you", "Help avoiding costly default rates", "Utilities, phone and broadband in one plan"],
    options: [
      { icon: "key", title: "New occupier set-up", text: "We register your business as the new occupier with the current gas, electricity and water suppliers." },
      { icon: "file", title: "Meter readings", text: "We tell you which readings to take on move-in day and pass them on, so you only pay for what you use." },
      { icon: "bolt", title: "New energy contracts", text: "We help you move onto a suitable business contract instead of the supplier’s deemed rates." },
      { icon: "wifi", title: "Phone and broadband", text: "We arrange your phone lines and broadband so you can take orders and payments from day one." },
    ],
    steps: [
      { title: "Tell us your move-in date", text: "Share the property address, your move-in date and the services you need." },
      { title: "We contact the suppliers", text: "We identify the current suppliers and register your business as the new occupier." },
      { title: "You’re ready to open", text: "We confirm your contracts and set-up dates, so everything is in place when you open." },
    ],
    considerations: [
      { title: "Deemed and out-of-contract rates", text: "When you move into premises without a contract, suppliers often apply deemed rates, which are usually higher. Arranging a contract early helps you avoid them." },
      { title: "Opening meter readings", text: "Taking clear, dated meter readings on the day you take over the premises protects you from paying for the previous occupier’s usage." },
      { title: "Timing your services", text: "Broadband and phone lines can take time to install. Planning ahead means you can take card payments and orders from opening day." },
      { title: "Existing debts at the property", text: "You are not responsible for a previous occupier’s unpaid bills. Registering as the new occupier promptly helps make that clear to suppliers." },
    ],
    related: ['business-utilities', 'telephone-broadband', 'epos-systems'],
  },
  {
    slug: 'card-machines',
    name: 'Card Machines',
    shortName: 'Card Machines',
    primary: true,
    icon: 'card',
    image: stock.cardMachines,
    seoTitle: 'Card Machine Rental for Restaurants & Takeaways | Blue Skye',
    seoDescription:
      'Rent a countertop, portable or mobile card machine for your UK restaurant, takeaway or shop. Compare monthly rental, card rates and fees side by side.',
    h1: 'Card machines for restaurants, takeaways and shops',
    summary: 'Card machine rental for the counter, the table and the delivery door, with every rate and fee shown up front.',
    intro: [
      'Customers expect to pay by card, phone or watch, wherever they are. We help you choose the right card machine (also called a PDQ machine or card terminal) for how you serve, from a countertop card machine at the till to portable machines for table service and mobile machines for delivery drivers.',
      'We’ll talk you through transaction fees, contract terms and settlement times in plain English, and recommend a card machine rental plan that fits your business rather than a one-size-fits-all package.',
    ],
    benefits: [
      { title: 'Every way to pay', text: 'Accept contactless, chip and PIN, and mobile wallet payments.' },
      { title: 'Built for hospitality', text: 'Portable machines for table service and mobile terminals for doorstep deliveries.' },
      { title: 'Clear, honest pricing', text: 'We explain every fee up front, so there are no surprises on your statement.' },
      { title: 'Works with your till', text: 'Options that connect to your EPOS system to reduce keying errors.' },
    ],
    whoFor: [
      'Restaurants offering table service',
      'Takeaways, pizza and kebab shops taking delivery payments',
      'Supermarkets and convenience stores with busy tills',
      'Market traders and mobile businesses',
    ],
    includes: ['Countertop terminals', 'Portable terminals', 'Mobile terminals', 'EPOS integration', 'Set-up support'],
    faqs: [
      {
        question: 'Which type of card machine do I need?',
        answer:
          'Countertop machines suit a fixed till, portable machines connect over Wi-Fi for table service, and mobile machines use a SIM for deliveries and events. We’ll recommend the right mix for you.',
      },
      {
        question: 'How much does card machine rental cost?',
        answer:
          'You normally pay a monthly rental, a percentage of each transaction and, on some plans, an authorisation fee or a monthly service charge. Introductory rentals can rise later in the contract, so compare the total cost. Our price list on this page shows every rental, rate and fee.',
      },
      {
        question: 'How quickly can I get a card machine?',
        answer:
          'It depends on the provider and the checks they need to carry out. We’ll give you a clear timescale with your quote.',
      },
      {
        question: "Do card machines work with my EPOS system?",
        answer: "Many card machines can link to an EPOS system so totals are sent across automatically. Tell us which till you use and we’ll check compatibility.",
      },
      {
        question: "What is a PDQ machine?",
        answer: "PDQ is another name for a card machine or card payment terminal. It stands for “process data quickly”. PDQ machine, card terminal and chip and PIN machine all mean the same thing.",
      },
      {
        question: "What is the best card machine for a takeaway?",
        answer: "Most takeaways need a countertop card machine for collections and a mobile one with a SIM for delivery drivers. If you also take phone orders, pay by link lets customers pay before the food leaves the shop.",
      },
    ],
    tagline: "Countertop · Portable · Mobile",
    keyphrase: "card machines",
    guideTitle: "How to compare card machine rental",
    sectors: [
      { icon: "contactless", title: "Card machines for restaurants", text: "Portable card machines let guests pay at the table by contactless, chip and PIN or phone, so staff spend less time walking to the till.", link: { to: "/services/epos-systems", label: "See restaurant EPOS systems" } },
      { icon: "truck", title: "Card machines for takeaways and delivery drivers", text: "Use a countertop machine for collections and a mobile card machine with its own data connection for payments at the customer’s door.", link: { to: "/services/epos-systems", label: "See takeaway EPOS systems" } },
      { icon: "till", title: "Card machines for shops and convenience stores", text: "A countertop card machine keeps the queue moving at a fixed till. Linking it to your EPOS sends the total across, so staff don’t have to key it in." },
      { icon: "phone", title: "Card payments for phone and online orders", text: "Pay by link and online checkout let customers pay before you prepare the order, by text, email or WhatsApp.", link: { to: "/services/website-design", label: "See website design" } },
    ],
    highlights: ["Contactless, chip and PIN and mobile wallets", "Options for counters, tables and deliveries", "Fees and contract terms explained up front"],
    options: [
      { icon: "till", title: "Countertop card machines", text: "A dependable countertop card machine for a fixed till, connected to your broadband." },
      { icon: "contactless", title: "Portable card machines", text: "Wi-Fi card machines for taking payment at the table — ideal for restaurants and cafés." },
      { icon: "truck", title: "Mobile card machines", text: "SIM-enabled card machines for doorstep deliveries, markets and events." },
      { icon: "tablet", title: "EPOS-linked payments", text: "Card machines that connect to your till system, so the amount is sent across automatically." },
    ],
    steps: [
      { title: "Tell us how you take payments", text: "Let us know where you serve customers, your typical card takings and any current provider." },
      { title: "We recommend a set-up", text: "We suggest the right mix of machines and explain fees, contract terms and settlement times." },
      { title: "Up and running", text: "Once you’re happy, we help with set-up so you can start accepting payments." },
    ],
    considerations: [
      { title: "Transaction fees", text: "Card payment costs are usually a percentage of each transaction, sometimes with a small fixed fee. Your card mix and average sale value affect which pricing suits you best." },
      { title: "Terminal rental or purchase", text: "Some providers rent the terminal monthly, others let you buy it outright. We compare the total cost over the term, not just the headline price." },
      { title: "Contract length and exit terms", text: "Check how long you’re committed for and what it costs to leave early. We make these terms clear before you sign." },
      { title: "Settlement times", text: "Settlement is how quickly card takings reach your bank account. Faster settlement can help with cash flow for busy hospitality businesses." },
    ],
    related: ['epos-systems', 'telephone-broadband', 'business-utilities'],
  },
  {
    slug: 'telephone-broadband',
    name: 'Telephone & Broadband',
    shortName: 'Phone & Broadband',
    primary: true,
    icon: 'wifi',
    image: stock.broadband,
    seoTitle: 'Business Broadband & VoIP Phone Lines UK | Blue Skye',
    seoDescription:
      'Business broadband and phone lines for UK restaurants, takeaways and shops. Get ready for the PSTN switch-off and keep your number. Free quote.',
    h1: 'Business broadband and phone lines you can rely on',
    summary: 'Business fibre broadband and digital phone lines that keep orders, bookings and card payments flowing.',
    intro: [
      'When your internet drops, so do online orders, card payments and phone bookings. We help you find business broadband and phone services that match your premises, your opening hours and the way you work.',
      'The UK’s old analogue phone network (the PSTN) is being retired, with an industry deadline of January 2027. If your phones, alarm or card machine still use a traditional landline, now is the time to act. We’ll explain your options, from business fibre broadband to internet-based (VoIP) phones, without the jargon.',
    ],
    benefits: [
      { title: 'Business-grade connections', text: 'Broadband options chosen for reliability, not just headline speeds.' },
      { title: 'Ready for the digital switch', text: 'Move to internet-based phone lines and keep your existing number where possible.' },
      { title: 'Bundle and simplify', text: 'Combine phone, broadband and other services with one point of contact.' },
      { title: 'Help when you need it', text: 'Speak to a real person in our UK team if something isn’t right.' },
    ],
    whoFor: [
      'Takeaways relying on online orders and delivery apps',
      'Restaurants taking phone bookings',
      'Shops running card machines and EPOS over Wi-Fi',
      'Offices and home-based businesses',
    ],
    includes: ['Fibre broadband', 'Business phone lines', 'VoIP / digital phones', 'Number porting', 'Wi-Fi advice'],
    faqs: [
      {
        question: 'Can I keep my business phone number?',
        answer:
          'In most cases, yes. Number porting lets you keep your existing number when you move provider or switch to a digital phone line.',
      },
      {
        question: 'What is VoIP?',
        answer:
          'VoIP stands for Voice over Internet Protocol. It means your phone calls travel over your internet connection instead of a traditional copper line.',
      },
      {
        question: 'How long does a broadband installation take?',
        answer:
          'Timescales depend on your address and what’s already installed. We’ll confirm the expected installation date with your quote.',
      },
      {
        question: "Will my card machine work with my new broadband?",
        answer: "Countertop and portable card machines often rely on your broadband or Wi-Fi. We take your card machines into account when recommending a connection.",
      },
      {
        question: "When is the PSTN switch-off?",
        answer: "The telecoms industry’s deadline for retiring the analogue phone network, the PSTN, is January 2027. Your provider sets the exact date for your line, so contact them, or ask us to review your options, as early as you can.",
      },
      {
        question: "What does the landline switch-off mean for my business?",
        answer: "Phone calls move from the old copper network to your broadband connection. As well as phones, check alarms, card machines, door entry systems and fax machines that use your landline, as some may need upgrading.",
      },
    ],
    tagline: "Fibre broadband · Business phone lines · VoIP",
    keyphrase: "business broadband",
    guideTitle: "How to compare business broadband and phone deals",
    sectors: [
      { icon: "store", title: "Broadband for restaurants and cafés", text: "Bookings, card payments, music and guest Wi-Fi all share one connection. We help you choose a service that copes at your busiest times and keep guest Wi-Fi separate from your payments.", link: { to: "/services/card-machines", label: "See card machines for restaurants" } },
      { icon: "phone", title: "Broadband and phone lines for takeaways", text: "Missed calls are missed orders. We look at your phone line and broadband together, so phone orders, online orders and your card machine all keep working." },
      { icon: "till", title: "Broadband for shops and convenience stores", text: "Your EPOS, card machine, alarm and CCTV may all rely on your connection. We check what’s plugged into your line before you change anything.", link: { to: "/services/epos-systems", label: "See retail EPOS systems" } },
      { icon: "headset", title: "VoIP for small businesses and offices", text: "VoIP phones work over your broadband, so you can answer business calls at your desk or on your mobile, and usually keep your existing number." },
    ],
    highlights: ["Connections chosen for reliability", "Help moving to digital phone lines", "Keep your existing number where possible"],
    options: [
      { icon: "router", title: "Business fibre broadband", text: "Fast, reliable broadband for orders, card payments, music and guest Wi-Fi." },
      { icon: "phone", title: "Business phone lines", text: "Phone lines for bookings and orders, with call features that suit your business." },
      { icon: "headset", title: "VoIP and digital phones", text: "Internet-based calling, ready for the UK’s switch away from traditional landlines." },
      { icon: "wifi", title: "Wi-Fi coverage advice", text: "Guidance on routers and coverage so card machines and tablets stay connected." },
    ],
    steps: [
      { title: "Tell us about your premises", text: "Share your address, current provider and how your business uses phone and internet." },
      { title: "We check what’s available", text: "We check the services available at your address and recommend options that fit." },
      { title: "Installation arranged", text: "We arrange installation and number porting, and confirm your go-live date." },
    ],
    considerations: [
      { title: "Availability at your address", text: "Broadband speeds and technologies vary by location. We check what your premises can actually receive before recommending anything." },
      { title: "Reliability and support", text: "For a business, a dependable connection and responsive support matter as much as headline speed. We look at both." },
      { title: "The PSTN switch-off", text: "The analogue phone network (PSTN) is being retired, with an industry deadline of January 2027. Check everything plugged into your landline, including alarms, card machines, door entry and fax machines, because older equipment may need replacing or an adaptor." },
      { title: "Keeping your number", text: "Your phone number is part of your business. Number porting usually lets you keep it when you change provider." },
    ],
    related: ['card-machines', 'epos-systems', 'business-utilities'],
  },
  {
    slug: 'epos-systems',
    name: 'EPOS Systems',
    shortName: 'EPOS Systems',
    primary: false,
    icon: 'till',
    image: stock.epos,
    seoTitle: 'EPOS Systems for Takeaways & Restaurants | Blue Skye',
    seoDescription:
      'EPOS and till systems for UK takeaways, restaurants and shops. Compare packages with card machines, kitchen printing and stock control, priced clearly.',
    h1: 'EPOS systems for takeaways, restaurants and shops',
    summary: 'Touchscreen till systems that take orders, link to your card machine and track your sales and stock.',
    intro: [
      'A good EPOS (electronic point of sale) system does much more than a basic till. It can send orders straight to the kitchen, track stock, manage staff and show you which items sell best.',
      'We’ll help you choose an EPOS set-up that suits your menu or product range, connects with your card machines and is simple enough for every member of staff to use on a busy Friday night.',
    ],
    benefits: [
      { title: 'Faster service', text: 'Take orders quickly and send them straight to the kitchen or bar.' },
      { title: 'Know your numbers', text: 'Clear sales and stock reports to help you plan and reduce waste.' },
      { title: 'Connected payments', text: 'Link your EPOS and card machines so totals go across automatically.' },
      { title: 'Training included', text: 'We help you and your team get comfortable with the new system.' },
    ],
    whoFor: ['Takeaways and fast-food shops', 'Restaurants and cafés', 'Supermarkets and convenience stores', 'Retail shops'],
    includes: ['Touchscreen tills', 'Kitchen order screens and printers', 'Stock management', 'Sales reporting', 'Card machine integration'],
    faqs: [
      {
        question: 'Can EPOS work with my online orders?',
        answer:
          'Many EPOS systems can bring online and delivery orders into one screen. Tell us which platforms you use and we’ll recommend compatible options.',
      },
      {
        question: 'Is EPOS only for large businesses?',
        answer: 'Not at all. There are simple, affordable set-ups for single-till takeaways and small shops.',
      },
      {
        question: "How much does an EPOS system cost?",
        answer: "Most EPOS packages combine a monthly rental with card transaction fees, and some add a one-off set-up fee. The price depends on the hardware, the software and the contract length. You can compare our packages, with their fees, on this page.",
      },
      {
        question: "What is the difference between a till and an EPOS system?",
        answer: "A basic till records sales and holds cash. An EPOS system also manages your menu or products, tracks stock, sends orders to the kitchen, connects to your card machine and reports on what sells.",
      },
      {
        question: "What should a takeaway EPOS system include?",
        answer: "Look for fast order entry, a kitchen printer or screen, a linked card machine and clear sales reports. If you use delivery platforms, ask whether their orders can appear on the same screen.",
      },
    ],
    tagline: "Restaurants · Takeaways · Retail",
    keyphrase: "EPOS systems",
    guideTitle: "How to compare EPOS systems",
    sectors: [
      { icon: "store", title: "EPOS systems for restaurants", text: "Take orders at the table, send them straight to the kitchen and settle the bill without retyping it. Reports show which dishes and which hours earn the most.", link: { to: "/services/card-machines", label: "See portable card machines" } },
      { icon: "flame", title: "EPOS systems for takeaways, pizza and kebab shops", text: "A takeaway till system needs to be quick on a Friday night. Clear menu buttons, options and extras, and kitchen printing help staff take orders accurately.", link: { to: "/services/card-machines", label: "See takeaway card machines" } },
      { icon: "layers", title: "EPOS systems for convenience stores and retail", text: "Barcode scanning, stock control and a customer-facing screen help you serve faster and see what needs reordering." },
      { icon: "users", title: "EPOS systems for cafés and small businesses", text: "A single terminal that takes orders and payments can be enough for a small counter, and you can add more devices as you grow." },
    ],
    highlights: ["Faster orders from till to kitchen", "Clear sales and stock reporting", "Connects with your card machines"],
    options: [
      { icon: "tablet", title: "Touchscreen tills", text: "Easy-to-use tills that staff can learn quickly, even on busy shifts." },
      { icon: "monitor", title: "Kitchen screens and printers", text: "Send orders straight to the kitchen to reduce mistakes and waiting times." },
      { icon: "chart", title: "Sales and stock reporting", text: "See your best sellers, busiest hours and stock levels in one place." },
      { icon: "card", title: "Integrated payments", text: "Link your EPOS and card machines so totals go across automatically." },
    ],
    steps: [
      { title: "Tell us how you trade", text: "Share your menu or product range, number of tills and how you take orders." },
      { title: "We recommend a system", text: "We suggest an EPOS set-up that fits your business and explain all costs." },
      { title: "Set-up and training", text: "We help you get set up and make sure your team is comfortable using it." },
    ],
    considerations: [
      { title: "Hardware and software costs", text: "EPOS can involve up-front hardware and a monthly software fee. We show you the full picture so there are no surprises." },
      { title: "Online and delivery orders", text: "If you take orders online or through delivery platforms, choose a system that can bring them into one screen." },
      { title: "Ease of use", text: "A system your team finds simple to use speeds up service and reduces errors." },
    ],
    related: ['card-machines', 'telephone-broadband', 'website-design'],
  },
  {
    slug: 'website-design',
    name: 'Website Design',
    shortName: 'Website Design',
    primary: false,
    icon: 'globe',
    image: stock.website,
    seoTitle: 'Restaurant & Takeaway Website Design UK | Blue Skye',
    seoDescription:
      'Website design for UK restaurants, takeaways and small businesses. Mobile-friendly sites with menu pages and local SEO essentials. Get a free quote.',
    h1: 'Website design for restaurants, takeaways and small businesses',
    summary: 'Professional, mobile-friendly websites that help local customers find your menu, call you and visit.',
    intro: [
      'Most customers look you up online before they visit, call or order. A clear, fast website that works well on phones helps them find your menu, opening hours and contact details in seconds.',
      'We design professional websites for restaurants, takeaways and small businesses, set up the essentials for local SEO and make it easy for customers to get in touch — with straightforward pricing agreed before we start.',
    ],
    benefits: [
      { title: 'Mobile-first design', text: 'Looks great and loads quickly on the phones your customers use.' },
      { title: 'Found locally', text: 'Built with search engine basics so people nearby can find you.' },
      { title: 'Easy to contact', text: 'Click-to-call, maps, menus and contact forms where customers expect them.' },
      { title: 'Ongoing support', text: 'Help with updates when your menu, prices or opening hours change.' },
    ],
    whoFor: ['Restaurants and takeaways wanting an online menu', 'New businesses that need a web presence', 'Businesses with an outdated website'],
    includes: ['Custom design', 'Mobile-friendly build', 'Search engine basics', 'Contact forms', 'Domain and hosting advice'],
    faqs: [
      {
        question: 'How long does it take to build a website?',
        answer: 'It depends on the size of the site and how quickly content is ready. We’ll agree a timeline with you before we start.',
      },
      {
        question: "What should a restaurant or takeaway website include?",
        answer: "An up-to-date menu, opening hours, address and map, a tap-to-call button and good photos. Menus should be real web pages rather than only a PDF, so they are easy to read on a phone and search engines can understand them.",
      },
      {
        question: "Do I need a website if I already use delivery apps or Facebook?",
        answer: "It helps. Your own website is the one place online you control. It gives customers your menu, prices and phone number directly, and gives search engines a clear source of information about your business.",
      },
      {
        question: "Will my website appear on Google?",
        answer: "We build in local SEO essentials such as clear page titles, fast loading and consistent business details, which help Google understand your site. Nobody can guarantee a particular position, and new websites usually take time to build visibility.",
      },
    ],
    tagline: "Design · Build · Local search",
    keyphrase: "website design",
    guideTitle: "How to choose a small business web designer",
    sectors: [
      { icon: "store", title: "Restaurant website design", text: "Show your menu, photos, opening hours and location clearly, with a tap-to-call button for bookings. Everything is designed for customers choosing where to eat on their phone.", link: { to: "/services/social-media-management", label: "See social media for restaurants" } },
      { icon: "flame", title: "Takeaway website design", text: "Give customers your full menu, prices, delivery area and phone number in one place, on a website your business controls.", link: { to: "/services/epos-systems", label: "See takeaway EPOS systems" } },
      { icon: "layers", title: "Website design for shops", text: "Tell local customers what you sell, when you’re open and how to find you, with clear pages for your main products and services." },
      { icon: "users", title: "Website design for small businesses", text: "For salons, trades, offices and local services, we build clear service pages that answer customers’ questions and make it easy to enquire." },
    ],
    highlights: ["Mobile-first, fast-loading websites", "Built with local search essentials", "Straightforward pricing agreed up front"],
    options: [
      { icon: "pen", title: "Website design", text: "A professional design that reflects your brand and makes it easy for customers to act." },
      { icon: "globe", title: "Local search set-up", text: "The essentials that help nearby customers find you on search engines and maps." },
      { icon: "file", title: "Menus and service pages", text: "Clear, easy-to-update pages for your menu, services, prices and opening hours." },
      { icon: "headset", title: "Ongoing support", text: "Help with updates when your menu, offers or opening hours change." },
    ],
    steps: [
      { title: "Tell us your goals", text: "Share what your business does, who your customers are and what you want the site to do." },
      { title: "We design and build", text: "We create your design, gather your content and build a fast, mobile-friendly site." },
      { title: "Launch and support", text: "We launch your website and help with updates afterwards." },
    ],
    considerations: [
      { title: "Mobile experience", text: "Most local customers search on their phones, so your site needs to be fast and easy to use on a small screen." },
      { title: "Ownership of your domain", text: "Make sure your business owns its domain name, so you stay in control of your website." },
      { title: "Keeping it up to date", text: "Out-of-date menus or opening hours frustrate customers. Plan how updates will be made." },
    ],
    related: ['social-media-management', 'epos-systems', 'telephone-broadband'],
  },
  {
    slug: 'social-media-management',
    name: 'Social Media Management',
    shortName: 'Social Media',
    primary: false,
    icon: 'megaphone',
    image: stock.social,
    seoTitle: 'Social Media Management for Restaurants | Blue Skye',
    seoDescription:
      'Social media management for UK restaurants, takeaways and local shops. Monthly content plans, post design, publishing and clear reports. Get a quote.',
    h1: 'Social media management for restaurants and local businesses',
    summary: 'Monthly content plans, post design and publishing that keep local customers coming back to your pages.',
    intro: [
      'Posting regularly on Facebook, Instagram and other channels keeps your business in front of local customers, but it’s hard to find the time when you’re running a kitchen or a shop. Our social media management service does it for you.',
      'We plan, create and publish content for your accounts, reply to messages where agreed, and share simple monthly updates so you can see what’s working.',
    ],
    benefits: [
      { title: 'Consistent posting', text: 'A regular content plan so your accounts never go quiet.' },
      { title: 'Local focus', text: 'Content aimed at customers in your area, featuring your offers and dishes.' },
      { title: 'Less of your time', text: 'We handle the planning and posting so you can run your business.' },
      { title: 'Clear reporting', text: 'Simple monthly summaries in plain English.' },
    ],
    whoFor: ['Restaurants and takeaways promoting offers', 'New businesses building an audience', 'Owners too busy to post regularly'],
    includes: ['Content planning', 'Post design and captions', 'Scheduling and publishing', 'Monthly reporting'],
    faqs: [
      {
        question: 'Which social media platforms do you manage?',
        answer: 'We’ll recommend the platforms your customers use most and agree which accounts we look after before we begin.',
      },
      {
        question: "What does a social media management service include?",
        answer: "Ours covers a monthly content plan, post design and captions, scheduling and publishing, and a simple monthly report. We can also reply to messages where agreed.",
      },
      {
        question: "What should a restaurant post on social media?",
        answer: "Dishes and specials, offers, behind-the-scenes photos, opening hours over holidays and local events all work well. A mix of regular posts is better than advertising in every one.",
      },
      {
        question: "How much does social media management cost?",
        answer: "It depends on how many accounts you have and how often you want to post. Tell us what you need and we’ll email you a tailored quote.",
      },
    ],
    tagline: "Content · Scheduling · Reporting",
    keyphrase: "social media management",
    guideTitle: "How to choose a social media management service",
    sectors: [
      { icon: "store", title: "Social media management for restaurants", text: "Regular posts featuring your dishes, specials, events and seasonal menus, with your location and booking details easy to find.", link: { to: "/services/website-design", label: "See restaurant website design" } },
      { icon: "flame", title: "Social media management for takeaways", text: "Offers, new menu items and late-opening reminders, timed for when people nearby are deciding what to eat." },
      { icon: "layers", title: "Social media for shops and convenience stores", text: "Show new stock, promotions and services such as parcel collection, so local customers know what they can get on their doorstep." },
      { icon: "users", title: "Social media for new and small businesses", text: "We help you set up consistent profiles, agree your tone of voice and plan content you’re happy to put your name to.", link: { to: "/services/website-design", label: "See small business websites" } },
    ],
    highlights: ["A consistent, planned posting schedule", "Content aimed at local customers", "Simple monthly reporting"],
    options: [
      { icon: "calendar", title: "Content planning", text: "A monthly plan of posts built around your offers, seasons and events." },
      { icon: "pen", title: "Post design and captions", text: "On-brand graphics and captions written in your business’s voice." },
      { icon: "megaphone", title: "Publishing and scheduling", text: "We publish posts at the times your customers are most likely to see them." },
      { icon: "chart", title: "Monthly reporting", text: "A simple summary of what’s working and what we’ll focus on next." },
    ],
    steps: [
      { title: "Tell us about your audience", text: "Share your business goals, your customers and the accounts you use today." },
      { title: "We plan your content", text: "We create a content plan and agree it with you before anything is posted." },
      { title: "We post and report", text: "We publish your content and send you a clear monthly update." },
    ],
    considerations: [
      { title: "Choosing the right platforms", text: "It’s better to be active on the platforms your customers use than to spread yourself thin across all of them." },
      { title: "Consistency", text: "Regular posting keeps your business visible. A plan makes consistency much easier." },
      { title: "Your brand voice", text: "Content should sound like your business. We agree tone and style with you first." },
    ],
    related: ['website-design', 'epos-systems', 'card-machines'],
  },
]

export const primaryServices = services.filter((s) => s.primary)
export const secondaryServices = services.filter((s) => !s.primary)
export const getService = (slug: string | undefined) => services.find((s) => s.slug === slug)
export const servicePath = (slug: string) => `/services/${slug}`

/** Service name for use mid-sentence: lower case, keeping acronyms such as EPOS. */
export const serviceNoun = (s: Service) =>
  s.shortName
    .split(' ')
    .map((w) => (w.length > 1 && w === w.toUpperCase() ? w : w.toLowerCase()))
    .join(' ')
