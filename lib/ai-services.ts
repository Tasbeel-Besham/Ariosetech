export const aiServicesPath = '/services/ai-services'

/**
 * AI service offerings.
 *
 * `delivered` records whether this has actually shipped for a live store. It
 * drives the "Client project" vs "Example" label on the page, and it is the
 * reason the lead-qualification entry carries no track-record line: writing
 * one would claim delivery that has not happened.
 *
 * Prices are "from" figures sitting alongside the ladder on /services
 * (WordPress $799, Shopify $999, WooCommerce $1,299).
 */
export type AiService = {
  slug: string
  title: string
  headline: string
  desc: string
  /** "From $X" — shown on the directory card and the page. */
  price: string
  /** One line on how the price is scoped. */
  priceNote: string
  /** Has this shipped for a live store? Governs every claim on the page. */
  delivered: boolean
  /** Honest one-liner about real work done. Omitted when `delivered` is false. */
  track?: string
  inputLabel: string
  input: string
  outputLabel: string
  output: string
  scope: string
  cta: string
  /** Short comma-separated list for the directory card. */
  features: string
  included: string[]
  forWho: string[]
  steps: { title: string; desc: string }[]
  needFromYou: string[]
  faqs: { q: string; a: string }[]
}

export const aiServices: AiService[] = [
  {
    slug: 'product-catalog-cleanup',
    title: 'AI Product Catalog Cleanup & Migration',
    headline: 'Product catalog cleanup for Shopify & WooCommerce',
    desc: 'Turn supplier spreadsheets and store exports into consistent product listings. Review a 10-product sample before moving the rest of your catalog.',
    price: 'From $399',
    priceNote: 'Scoped by catalogue size and how many supplier formats are involved. The 10-product sample is free.',
    delivered: true,
    track: 'We have run this on live fabric and apparel catalogues, where a single style can turn into dozens of variants.',
    inputLabel: 'Supplier row',
    input: 'LP-204 · cotton lawn · navy · 42 in',
    outputLabel: 'Import-ready listing',
    output: 'Navy Cotton Lawn · SKU LP-204 · Width 42 inches. Product image missing, flagged for review.',
    scope: 'We map variants and attributes, draft descriptions from the supplied facts, and check SKUs, prices and stock against the source file before import.',
    cta: 'Request a 10-product sample',
    features: 'Variant mapping,Attribute cleanup,Import-ready CSV,Free 10-product sample',
    included: [
      'A column-by-column map from your supplier file to your store’s product fields',
      'Variants and attributes normalised into one taxonomy, so colour and size filters actually return results',
      'Product titles and descriptions drafted from the facts in your source file — nothing invented',
      'Missing images, prices, SKUs and stock flagged as a list for your team rather than guessed at',
      'An import-ready CSV for Shopify or WooCommerce, tested against a staging import',
      'A free 10-product sample you sign off before the rest of the catalogue runs',
    ],
    forWho: [
      'Stores moving off spreadsheets onto a real catalogue for the first time',
      'Wholesalers receiving supplier files in a different format every month',
      'Anyone replatforming between Shopify and WooCommerce',
      'Catalogues where a colour or size filter silently returns nothing',
    ],
    steps: [
      { title: 'Send a sample', desc: 'A supplier file or a store export, however messy. No cleanup needed on your side first.' },
      { title: 'Agree the mapping', desc: 'We show you exactly which column becomes which product field, and how variants will be grouped.' },
      { title: 'Review 10 products', desc: 'You see finished listings before anything else runs. Wording, attributes and structure all get changed at this stage, not after.' },
      { title: 'Full run and import', desc: 'The rest of the catalogue, plus a list of every row that needs a human decision.' },
    ],
    needFromYou: [
      'Your supplier spreadsheet or store export (CSV or XLSX)',
      'One example of how you want a finished listing to read',
      'Who signs off on product wording',
    ],
    faqs: [
      {
        q: 'How large a catalogue can you handle?',
        a: 'From a few hundred rows to several thousand. Larger catalogues are split into batches so you review as they go, instead of waiting for one import at the end and finding a systematic problem across every product.',
      },
      {
        q: 'Will the AI invent product details?',
        a: 'No. Descriptions are drafted only from facts present in your source file. Anything missing — an image, a price, a fabric width — is flagged for a person to fill in. A product listing that invents a measurement causes returns, so the rule is to flag rather than guess.',
      },
      {
        q: 'Can you handle fabric and apparel attributes?',
        a: 'Yes. Width, composition, GSM, drop and colour families are the attributes we deal with most, because that is the kind of catalogue we work in. Size and colour multiplying into hundreds of variants is the normal case here, not an edge case.',
      },
      {
        q: 'Do I have to change platform to use this?',
        a: 'No. Most of this work is cleaning a catalogue that stays exactly where it is. Migration is one reason to do it, not a requirement.',
      },
      {
        q: 'What happens when my supplier changes their format?',
        a: 'The mapping is written down and reusable, so a format change means adjusting the map rather than starting again. If you receive files from several suppliers, each gets its own map.',
      },
    ],
  },
  {
    slug: 'customer-support',
    title: 'AI Customer Support for Online Stores',
    headline: 'Customer support chatbots for online stores',
    desc: 'Give shoppers answers about delivery, sizing and returns on your website or WhatsApp, using the policies and product information your team approves.',
    price: 'From $699',
    priceNote: 'Covers one channel and your approved question set. Order-status lookup depends on what your store exposes.',
    delivered: true,
    track: 'Built and running on The Kapra, using questions and answers written by the store team.',
    inputLabel: 'The Kapra support chatbot',
    input: 'We built a chatbot for The Kapra using questions and answers written by the store team. Shoppers can use it to find an answer while browsing fabrics.',
    outputLabel: 'Order status lookup',
    output: 'When a shopper asks about an order, the chatbot can fetch its current status from the store.',
    scope: 'Start with one channel and your most common questions. We test responses with your staff and can connect verified order lookup for tracking inquiries.',
    cta: 'Discuss store support',
    features: 'Approved answers only,WhatsApp or website,Order status lookup,Human handoff',
    included: [
      'A question set built from what customers actually ask you, not a generic template',
      'Answers written or approved by your team, in your wording',
      'One channel to start — your website or WhatsApp',
      'Order-status lookup, so "where is my order" is answered rather than escalated',
      'A clear handoff to a person whenever the question falls outside the approved set',
      'Staff testing before launch, and a review of unanswered questions after',
    ],
    forWho: [
      'Stores answering the same delivery, sizing and returns questions every day',
      'WhatsApp-first businesses, where most enquiries never reach the website',
      'Teams losing evening and weekend enquiries because nobody is on the other end',
      'Anyone whose support load spikes during sale periods',
    ],
    steps: [
      { title: 'Collect the real questions', desc: 'We go through your WhatsApp history and inbox to find what people genuinely ask, in the words they use.' },
      { title: 'Write approved answers', desc: 'Your team writes or signs off every answer. Policies on delivery, returns and sizing get stated once, properly.' },
      { title: 'Connect order lookup', desc: 'Where your store allows it, the bot checks a real order status instead of repeating a generic timeline.' },
      { title: 'Staff testing', desc: 'Your team tries to break it before customers do. Answers get corrected while it costs nothing.' },
      { title: 'Launch on one channel', desc: 'One channel live, watched for a fortnight, then extended if it is earning its place.' },
    ],
    needFromYou: [
      'Your most common customer questions, or access to where they arrive',
      'Delivery, returns and sizing policies as you want them stated',
      'Store admin access, if you want order-status lookup',
      'One person who can approve wording',
    ],
    faqs: [
      {
        q: 'Will it make up answers about my products?',
        a: 'It answers from the set your team approved. When a question falls outside that, it says so and offers a person instead of guessing. A chatbot that invents a returns window creates a dispute you then have to honour, so it is built to decline rather than improvise.',
      },
      {
        q: 'Does it work on WhatsApp?',
        a: 'Yes, and for most stores in Pakistan and the UAE that is the channel worth starting with, because it is where customers already message you. The website widget and WhatsApp use the same approved answers.',
      },
      {
        q: 'What happens when it cannot answer?',
        a: 'It hands over to a person and passes along what the customer already said, so they are not asked to repeat themselves. Unanswered questions are collected and become the next round of approved answers.',
      },
      {
        q: 'Can it tell a customer where their order is?',
        a: 'Yes, where your store exposes order data. The bot looks up the current status rather than quoting a general delivery estimate, which is the question that otherwise occupies most of a support inbox.',
      },
      {
        q: 'How long until it is live?',
        a: 'Usually one to two weeks for a single channel. Most of that time is collecting and approving answers, which depends on your team rather than on us.',
      },
    ],
  },
  {
    slug: 'order-warehouse-monitoring',
    title: 'AI Order & Warehouse Monitoring',
    headline: 'Order and warehouse monitoring for ecommerce',
    desc: 'Compare paid orders with warehouse acknowledgments and courier updates. Give operations staff a short list of the orders that need attention.',
    price: 'From $899',
    priceNote: 'Depends on how many systems have to be connected and how your dispatch windows differ by channel.',
    delivered: true,
    track: 'Built for live stores where fulfilment runs through a third party and problems used to surface only when a customer complained.',
    inputLabel: 'Order check',
    input: 'An order is paid. Its expected warehouse acknowledgment is overdue.',
    outputLabel: 'Staff report',
    output: 'The report identifies the order, the missing acknowledgment and the last successful update so staff can check the handoff before resending.',
    scope: 'We agree the expected statuses and dispatch windows with your team. Integration rules detect mismatches. AI summarizes the exceptions for review.',
    cta: 'Discuss order monitoring',
    features: 'Missed dispatch alerts,Stalled courier detection,Daily exception list,COD workflows',
    included: [
      'Paid orders compared against warehouse acknowledgements on your agreed schedule',
      'Overdue dispatches surfaced before the customer notices',
      'Courier tracking that has stopped updating flagged as a separate case',
      'A short daily exception list, ordered by how long each order has been stuck',
      'Dispatch windows set per channel, so marketplace and own-store orders are judged by their own rules',
      'Delivery by email or WhatsApp, to whoever actually acts on it',
    ],
    forWho: [
      'Stores where fulfilment runs through a third-party warehouse',
      'Cash-on-delivery businesses, where a stalled order is a stalled payment',
      'Operations teams who currently find out from the customer',
      'Anyone running more than one sales channel with different dispatch promises',
    ],
    steps: [
      { title: 'Agree what normal looks like', desc: 'Expected statuses and dispatch windows, per channel. This is the step that decides whether the alerts are useful or noise.' },
      { title: 'Connect the data', desc: 'Store orders and courier updates. No change to your warehouse system is required.' },
      { title: 'Rules detect the mismatches', desc: 'Deterministic checks, not a model deciding what counts as late. The rules are yours and you can see them.' },
      { title: 'AI writes the summary', desc: 'The exceptions get turned into plain sentences a person can act on, rather than a dump of order IDs.' },
      { title: 'Staff get a short list', desc: 'Short enough to actually be read each morning. If it grows long, the thresholds were wrong and we tune them.' },
    ],
    needFromYou: [
      'Store admin or API access for order data',
      'Courier account or tracking feed',
      'Your expected dispatch window for each channel',
      'Who should receive the daily list, and where',
    ],
    faqs: [
      {
        q: 'Does this replace my warehouse system?',
        a: 'No. It watches the handoffs between the systems you already run and reports where one did not hear from another. Nothing about your fulfilment process changes.',
      },
      {
        q: 'What counts as an exception?',
        a: 'You decide, and that conversation happens before anything is built. A dispatch window that is right for your own store is usually wrong for a marketplace, so the thresholds are set per channel rather than globally.',
      },
      {
        q: 'Why does the AI part matter if the checks are rules?',
        a: 'The detection is deterministic on purpose — you want "late" to mean the same thing every day. The AI turns the result into a readable summary, which is what makes the list get read instead of ignored.',
      },
      {
        q: 'Is this useful for cash-on-delivery?',
        a: 'Particularly so. With COD a stuck order is unrecognised revenue as well as an unhappy customer, and the gap between "paid" and "dispatched" is where orders quietly go missing.',
      },
      {
        q: 'How do we receive the report?',
        a: 'Email or WhatsApp, once a day at a time you choose. It goes to the person who acts on it, not to a shared inbox nobody opens.',
      },
    ],
  },
  {
    slug: 'wordpress-lead-qualification',
    title: 'AI Lead Qualification for WordPress',
    headline: 'AI lead qualification for WordPress forms',
    desc: 'Build a guided inquiry on your WordPress site that asks follow-up questions for each service and sends your team a concise summary.',
    price: 'From $499',
    priceNote: 'Depends on how many services need their own question path and whether a CRM is connected.',
    // Not yet shipped for a client. No `track` line: the page describes what
    // gets built, and the panel is labelled "Example" rather than
    // "Client project", so nothing on it claims delivery that has not happened.
    delivered: false,
    inputLabel: 'Visitor inquiry',
    input: 'We want to move our online store to Shopify.',
    outputLabel: 'Sales brief',
    output: 'The form asks about the current platform, product count and launch date. The brief includes the answers and highlights any details still needed.',
    scope: 'We map your services and qualifying questions, connect email or your CRM, and keep the original inquiry alongside the summary.',
    cta: 'Discuss lead qualification',
    features: 'Branching questions,Sales-ready brief,CRM or email,Works with your form plugin',
    included: [
      'A guided inquiry that branches by the service the visitor picked',
      'The follow-up questions your sales team always ends up asking anyway',
      'A short brief sent to sales, with the gaps named rather than left blank',
      'The visitor’s original wording kept alongside the summary',
      'Connection to email or your CRM',
      'Works alongside your existing form plugin rather than replacing it',
    ],
    forWho: [
      'Agencies and service businesses receiving vague "I need a website" enquiries',
      'Teams where the first sales call is spent gathering basics',
      'WordPress sites on Contact Form 7, WPForms or Gravity Forms',
      'Anyone quoting blind because the enquiry never said budget, platform or timeline',
    ],
    steps: [
      { title: 'Map your services', desc: 'Which services you sell, and what genuinely separates a good fit from a bad one.' },
      { title: 'Write the qualifying questions', desc: 'Taken from what your sales team already asks on every first call.' },
      { title: 'Build the branching form', desc: 'Each service gets its own short path, so nobody answers questions that do not apply to them.' },
      { title: 'Connect email or CRM', desc: 'The brief lands where your team already works.' },
      { title: 'Test with real enquiries', desc: 'Run it alongside your current form first and compare what comes through.' },
    ],
    needFromYou: [
      'Your service list',
      'The questions your sales team asks on a first call',
      'WordPress admin access',
      'Where briefs should be sent',
    ],
    faqs: [
      {
        q: 'Which form plugins does this work with?',
        a: 'Contact Form 7, WPForms and Gravity Forms are the common ones. The qualifying layer sits alongside your existing form, so submissions keep arriving where they already do.',
      },
      {
        q: 'Does the visitor know they are answering an AI?',
        a: 'The form asks plain questions and does not pretend to be a person. Pretending tends to be noticed, and it costs more trust than it ever gains.',
      },
      {
        q: 'What if someone abandons halfway?',
        a: 'Partial answers are kept and sent. A half-finished enquiry with a name and a platform is still a lead worth calling, and far better than losing it entirely.',
      },
      {
        q: 'Will it disqualify people automatically?',
        a: 'No. It summarises and flags what is missing; your team decides who is worth pursuing. Automatic rejection throws away leads that a short conversation would have rescued.',
      },
    ],
  },
]

export const aiServiceCards = aiServices.map(({ slug, title, desc, price, features }, i) => ({
  num: String(i + 1).padStart(2, '0'),
  title, desc, price, features,
  href: aiServicesPath + '/' + slug,
}))
