import { stock, type StockImage } from './stockImages'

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
  image: StockImage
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
    seoTitle: 'Business Energy UK – Gas, Electricity & Water | Blue Skye',
    seoDescription:
      'Compare business gas, electricity and water contracts from trusted UK suppliers. Tell us about your business and we’ll email you a tailored quote.',
    h1: 'Business energy and water, made simple',
    summary: 'Compare and switch to competitive gas, electricity and water contracts for your business.',
    intro: [
      'Energy and water are some of the biggest bills a business pays, and the contracts can be confusing. We compare business gas, electricity and water options from trusted UK suppliers and explain them in plain English, so you can choose with confidence.',
      'Whether your contract is coming to an end, you’ve been moved onto out-of-contract rates, or you simply want a second opinion, our friendly UK team will look at your usage and find options that suit how your business really runs.',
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
    ],
    tagline: "Gas · Electricity · Water",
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
    seoTitle: 'Change of Tenancy Business Utilities | Blue Skye',
    seoDescription:
      'Moving into new business premises? We set up or transfer your gas, electricity, water and broadband so you can open on time. Get a free quote today.',
    h1: 'Change of tenancy, sorted for you',
    summary: 'Set up or transfer utilities when you move into or take over business premises.',
    intro: [
      'Taking on a new shop, restaurant or office is exciting, but sorting out the utilities can slow you down. A change of tenancy means telling the suppliers that a new business is now responsible for the premises, taking meter readings and putting the right contracts in place.',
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
    ],
    tagline: "Moving premises · Taking over a business",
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
    seoTitle: 'Card Machines for Restaurants & Takeaways | Blue Skye',
    seoDescription:
      'Countertop, portable and mobile card machines for UK restaurants, takeaways and shops. Accept contactless, chip and PIN and mobile payments. Get a quote.',
    h1: 'Card machines that keep the queue moving',
    summary: 'Card payment terminals for the counter, the table and the delivery door.',
    intro: [
      'Customers expect to pay by card, phone or watch — wherever they are. We help you choose card machines that suit how you serve, from a countertop terminal at the till to portable machines for table service and mobile machines for deliveries.',
      'We’ll talk you through transaction fees, contract terms and settlement times in plain English, and recommend a set-up that fits your business rather than a one-size-fits-all package.',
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
        question: 'Can I keep my current card machine provider while switching utilities?',
        answer:
          'Yes. Every service is separate, so you can choose only the ones you need. We’re happy to review your card machine set-up too, but there’s no obligation.',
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
    ],
    tagline: "Countertop · Portable · Mobile",
    highlights: ["Contactless, chip and PIN and mobile wallets", "Options for counters, tables and deliveries", "Fees and contract terms explained up front"],
    options: [
      { icon: "till", title: "Countertop terminals", text: "A dependable card machine for a fixed till, connected by broadband or phone line." },
      { icon: "contactless", title: "Portable terminals", text: "Wi-Fi card machines for taking payment at the table — ideal for restaurants and cafés." },
      { icon: "truck", title: "Mobile terminals", text: "SIM-enabled card machines for doorstep deliveries, markets and events." },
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
    seoTitle: 'Business Broadband & Phone Lines UK | Blue Skye',
    seoDescription:
      'Reliable business broadband and phone lines for UK restaurants, shops and offices. Fibre and VoIP options explained simply. Request a free quote today.',
    h1: 'Business broadband and phones you can rely on',
    summary: 'Reliable business phone lines and fast internet to keep orders and payments flowing.',
    intro: [
      'When your internet drops, so do online orders, card payments and phone bookings. We help you find business broadband and phone services that match your premises, your opening hours and the way you work.',
      'With the UK’s switch from traditional landlines to digital phone lines, now is a good time to review your set-up. We’ll explain your options — from fibre broadband to internet-based (VoIP) phones — without the jargon.',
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
    ],
    tagline: "Fibre broadband · Business phone lines · VoIP",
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
      { title: "The digital phone switchover", text: "Traditional copper phone lines are being retired across the UK. Moving to a digital or VoIP service now avoids disruption later." },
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
    seoTitle: 'EPOS for Takeaways & Restaurants | Blue Skye',
    seoDescription:
      'Easy-to-use EPOS systems for UK takeaways, restaurants and retail. Take orders, manage stock and see your sales in one place. Request a tailored quote.',
    h1: 'EPOS systems built for busy counters',
    summary: 'Point-of-sale systems for restaurants, takeaways and retail.',
    intro: [
      'A good EPOS (electronic point of sale) system does much more than ring up sales. It can send orders straight to the kitchen, track stock, manage staff and show you which items sell best.',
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
    ],
    tagline: "Restaurants · Takeaways · Retail",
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
    seoTitle: 'Website Design for Small Businesses UK | Blue Skye',
    seoDescription:
      'Professional, mobile-friendly websites for UK restaurants, takeaways and small businesses — designed to help local customers find and contact you.',
    h1: 'Websites that help local customers find you',
    summary: 'Professional, mobile-friendly websites for small businesses.',
    intro: [
      'Most customers look you up online before they visit, call or order. A clear, fast website that works well on phones helps them find your menu, opening hours and contact details in seconds.',
      'We design professional websites for small businesses, set up the essentials for local search and make it easy for customers to get in touch — with straightforward pricing agreed before we start.',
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
    ],
    tagline: "Design · Build · Local search",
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
    seoTitle: 'Social Media Management for Local Businesses | Blue Skye',
    seoDescription:
      'Social media content and account management for UK restaurants, takeaways and local businesses. Stay visible to customers nearby. Request a quote.',
    h1: 'Social media that keeps you front of mind',
    summary: 'Content and account management to grow your local visibility.',
    intro: [
      'Posting regularly on social media keeps your business in front of local customers, but it’s hard to find the time when you’re running a kitchen or a shop.',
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
    ],
    tagline: "Content · Scheduling · Reporting",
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
