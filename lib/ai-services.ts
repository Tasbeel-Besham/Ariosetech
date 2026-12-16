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
  /** `sub` is the short phase label the site's process section renders under the title. */
  steps: { title: string; sub: string; desc: string }[]
  needFromYou: string[]
  faqs: { q: string; a: string }[]
}

export const aiServices: AiService[] = [
  {
    slug: 'product-catalog-cleanup',
    title: 'AI Product Catalog Cleanup & Migration',
    headline: 'Product catalog cleanup for Shopify & WooCommerce',
    desc: 'Turn supplier spreadsheets and store exports into consistent product listings. Review a 10-product sample before moving the rest of your catalog.',
    price: 'From $449',
    priceNote: 'Scoped by catalogue size and how many supplier formats are involved. The 10-product sample is free.',
    delivered: true,
    track: 'Built for The Kapra, whose fabric catalogue turns a single style into dozens of colour and width variants.',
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
      { title: 'Send a sample', sub: 'Your file', desc: 'A supplier file or a store export, however messy. No cleanup needed on your side first.' },
      { title: 'Agree the mapping', sub: 'Mapping', desc: 'We show you exactly which column becomes which product field, and how variants will be grouped.' },
      { title: 'Review 10 products', sub: 'Your sign-off', desc: 'You see finished listings before anything else runs. Wording, attributes and structure all get changed at this stage, not after.' },
      { title: 'Full run and import', sub: 'Full catalogue', desc: 'The rest of the catalogue, plus a list of every row that needs a human decision.' },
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
    price: 'From $1,399',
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
      { title: 'Collect the real questions', sub: 'Discovery', desc: 'We go through your WhatsApp history and inbox to find what people genuinely ask, in the words they use.' },
      { title: 'Write approved answers', sub: 'Your wording', desc: 'Your team writes or signs off every answer. Policies on delivery, returns and sizing get stated once, properly.' },
      { title: 'Connect order lookup', sub: 'Integration', desc: 'Where your store allows it, the bot checks a real order status instead of repeating a generic timeline.' },
      { title: 'Staff testing', sub: 'Testing', desc: 'Your team tries to break it before customers do. Answers get corrected while it costs nothing.' },
      { title: 'Launch on one channel', sub: 'Go live', desc: 'One channel live, watched for a fortnight, then extended if it is earning its place.' },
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
    price: 'From $1,499',
    priceNote: 'Depends on how many systems have to be connected and how your dispatch windows differ by channel.',
    delivered: true,
    track: 'Running on The Kapra and Janya, where a fulfilment problem used to surface only when a customer complained.',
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
      { title: 'Agree what normal looks like', sub: 'Thresholds', desc: 'Expected statuses and dispatch windows, per channel. This is the step that decides whether the alerts are useful or noise.' },
      { title: 'Connect the data', sub: 'Integration', desc: 'Store orders and courier updates. No change to your warehouse system is required.' },
      { title: 'Rules detect the mismatches', sub: 'Detection', desc: 'Deterministic checks, not a model deciding what counts as late. The rules are yours and you can see them.' },
      { title: 'AI writes the summary', sub: 'Summary', desc: 'The exceptions get turned into plain sentences a person can act on, rather than a dump of order IDs.' },
      { title: 'Staff get a short list', sub: 'Daily list', desc: 'Short enough to actually be read each morning. If it grows long, the thresholds were wrong and we tune them.' },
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
    price: 'From $899',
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
      { title: 'Map your services', sub: 'Service map', desc: 'Which services you sell, and what genuinely separates a good fit from a bad one.' },
      { title: 'Write the qualifying questions', sub: 'Questions', desc: 'Taken from what your sales team already asks on every first call.' },
      { title: 'Build the branching form', sub: 'Build', desc: 'Each service gets its own short path, so nobody answers questions that do not apply to them.' },
      { title: 'Connect email or CRM', sub: 'Routing', desc: 'The brief lands where your team already works.' },
      { title: 'Test with real enquiries', sub: 'Testing', desc: 'Run it alongside your current form first and compare what comes through.' },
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
  {
    slug: 'whatsapp-commerce',
    title: 'WhatsApp Order & Support Automation',
    headline: 'WhatsApp order and support automation for online stores',
    desc: 'Take orders, confirm cash-on-delivery and answer order questions on the WhatsApp Business API, connected to your Shopify or WooCommerce store.',
    price: 'From $2,199',
    priceNote: 'Covers provider setup, number migration, template approval and two flows. Meta’s conversation charges are billed to you directly.',
    delivered: false,
    inputLabel: 'Unconfirmed COD order',
    input: 'A cash-on-delivery order is placed at 2am. Nobody is in the office to call and confirm it.',
    outputLabel: 'Confirmed before dispatch',
    output: 'The customer gets an approved template message, confirms in one tap, and the order moves to dispatch. No reply within your window, and it is held rather than shipped.',
    scope: 'We set up the WhatsApp Business API through an approved provider, migrate your existing number, get your templates through Meta review, and connect order and catalogue data from your store.',
    cta: 'Discuss WhatsApp automation',
    features: 'Business API setup,COD confirmation,Order status,Template approval',
    included: [
      'WhatsApp Business API set up through an approved provider, with business verification handled',
      'Your existing WhatsApp number migrated, rather than asking customers to learn a new one',
      'Message templates written to Meta’s categories, submitted, and reworked when they are rejected',
      'Cash-on-delivery confirmation before dispatch, with a hold rule when nobody replies',
      'Order status answered from live store data instead of a generic delivery estimate',
      'Handoff to a person inside the 24-hour service window, with the conversation history attached',
    ],
    forWho: [
      'Stores where most enquiries already arrive on WhatsApp rather than the website',
      'Cash-on-delivery businesses losing margin to unconfirmed orders and returns to origin',
      'Teams running WhatsApp from a single phone that one person has to physically hold',
      'Brands in Pakistan and the UAE, where WhatsApp is the channel customers actually use',
    ],
    steps: [
      { title: 'Provider and number', sub: 'Setup', desc: 'Choose a business solution provider, verify the business with Meta, and migrate the number you already use.' },
      { title: 'Map the flows', sub: 'Flows', desc: 'Order confirmation, COD check, status lookup and escalation. Decided before anything is built, because templates are slow to change afterwards.' },
      { title: 'Templates and approval', sub: 'Meta review', desc: 'Written to Meta’s categories and submitted. Rejections are normal on the first pass and get reworked.' },
      { title: 'Connect the store', sub: 'Integration', desc: 'Catalogue and order data from Shopify or WooCommerce, so replies reflect the real order.' },
      { title: 'Pilot one flow', sub: 'Pilot', desc: 'Usually COD confirmation, because it pays for itself fastest and the result is measurable within a fortnight.' },
    ],
    needFromYou: [
      'A verified Meta Business account, or willingness to complete verification',
      'The WhatsApp number you want to use, and the phone that currently holds it',
      'Store admin or API access',
      'Who takes over an escalated chat',
    ],
    faqs: [
      {
        q: 'Can we keep our existing WhatsApp number?',
        a: 'Yes. Migrating it from the WhatsApp Business app to the API is part of the setup. One consequence to plan for: the API and the phone app cannot both own a number, so your team moves to a shared inbox rather than a handset.',
      },
      {
        q: 'What does Meta charge, and who pays it?',
        a: 'Meta prices per conversation, and the rate varies by country and by whether the conversation is service, utility or marketing. It is billed to you directly, not through us. Flows are designed to stay in the cheaper categories wherever the use case allows.',
      },
      {
        q: 'Why is cash-on-delivery confirmation the usual starting point?',
        a: 'Unconfirmed COD orders are where the money leaks — you pay to ship a parcel that comes back. Confirming before dispatch turns that into a message. It is also the easiest flow to measure, because the return rate before and after is a number you already track.',
      },
      {
        q: 'What happens after 24 hours of silence?',
        a: 'Outside the 24-hour service window you cannot send a free-form reply, only an approved template. The flows are built around that limit rather than pretending it is not there, which is the usual reason a WhatsApp build starts failing in month two.',
      },
      {
        q: 'Can it take payment inside the chat?',
        a: 'That depends on your market and provider. Where it is not available, the flow sends a checkout link and the order is still completed in your store, so you keep one source of truth for orders.',
      },
    ],
  },
  {
    slug: 'store-ai-features',
    title: 'AI Features Built Into Your Store',
    headline: 'AI search and fit guidance built into your store',
    desc: 'Natural-language catalogue search, visual “find similar” and size guidance, built into your Shopify theme or WordPress plugin rather than bolted on as a third-party app.',
    price: 'From $2,499',
    priceNote: 'Scoped per feature and by catalogue size. Built into your own theme or plugin, so there is no per-seat app fee afterwards.',
    delivered: false,
    inputLabel: 'What a shopper types',
    input: 'navy cotton lawn under 2000',
    outputLabel: 'What the catalogue returns',
    output: 'Matching fabrics by colour family, composition and price — including products whose titles never contain the word “navy”.',
    scope: 'We index your products, variants and attributes, build the feature into your storefront, and keep the index in sync as the catalogue changes.',
    cta: 'Discuss store AI features',
    features: 'Natural-language search,Find similar,Fit guidance,No per-seat fee',
    included: [
      'Natural-language catalogue search, so shoppers can describe what they want instead of guessing your filter names',
      'Visual or descriptive “find similar” across your catalogue',
      'Attribute extraction from product images — colour family, pattern, material',
      'Size and fit guidance drawn from your own size charts and returns history',
      'Built as a Shopify theme extension or a WordPress plugin, in your design, not an injected third-party widget',
      'The index reindexes automatically when products change',
    ],
    forWho: [
      'Variant-heavy catalogues where filters never quite get a shopper to the product',
      'Apparel and fabric stores, where “what goes with this” is the real question being asked',
      'Stores paying a monthly per-seat fee for an app that does one of these badly',
      'Anyone whose site search returns nothing for the words customers actually use',
    ],
    steps: [
      { title: 'Pick one feature', sub: 'Scope', desc: 'The one tied to a number you care about. Three half-built features move nothing; one good one is measurable.' },
      { title: 'Index the catalogue', sub: 'Indexing', desc: 'Embeddings across products, variants and attributes, so matching works on meaning rather than exact words.' },
      { title: 'Build into the storefront', sub: 'Build', desc: 'A theme extension or plugin in your own design, so it does not look bolted on and does not load a third-party script.' },
      { title: 'Hold a latency budget', sub: 'Performance', desc: 'Most of the work is precomputed rather than a live model call on page load, because a search that takes three seconds is a search nobody uses.' },
      { title: 'Keep it in sync', sub: 'Sync', desc: 'Product changes trigger reindexing, so the feature does not quietly drift out of date with your catalogue.' },
    ],
    needFromYou: [
      'Store admin or API access',
      'A staging theme or site to build against',
      'Size charts and returns data, if you want fit guidance',
      'Which number this feature is meant to move',
    ],
    faqs: [
      {
        q: 'Is this a third-party app?',
        a: 'No. It is built into your theme or as your own plugin. That means no per-seat subscription, no external script slowing your pages down, and your catalogue data stays in your store rather than being mirrored into someone else’s service.',
      },
      {
        q: 'Will it slow the store down?',
        a: 'The index is precomputed, so the common path is a lookup rather than a live model call while the shopper waits. We set a latency budget at the start and build to it, because search that feels slow gets abandoned regardless of how good the results are.',
      },
      {
        q: 'How does it stay current when the catalogue changes?',
        a: 'Product updates trigger reindexing through a webhook. A search index that silently falls behind the catalogue is worse than no search at all, because it confidently returns things you no longer sell.',
      },
      {
        q: 'Does it cope with variant-heavy catalogues?',
        a: 'That is the normal case here rather than an edge case. A single fabric style turning into dozens of colour and width variants is exactly where generic search apps fall over, and where attribute-level indexing earns its keep.',
      },
      {
        q: 'Does it replace our existing search?',
        a: 'It can sit alongside it. Running both and comparing what each returns for your real search terms is usually the fastest way to find out whether it is worth switching over.',
      },
    ],
  },
  {
    slug: 'back-office-automation',
    title: 'Back-Office Automation for SMEs',
    headline: 'Invoice extraction and reconciliation for growing businesses',
    desc: 'Turn supplier invoices and receipts into structured records, match payments against them, and flag what does not reconcile — with every figure traceable to its source document.',
    price: 'From $1,799',
    priceNote: 'Project setup, then an optional monthly fee for ongoing runs. Priced on document volume and how many formats are involved.',
    delivered: false,
    inputLabel: 'A supplier invoice',
    input: 'A photographed invoice, part printed and part handwritten, with the totals in a different format from last month’s.',
    outputLabel: 'A structured row',
    output: 'Supplier, date, line items, tax and total as data — with the two figures the system was not confident about flagged for a person, each linked back to the spot on the image it came from.',
    scope: 'We extract, reconcile against your records, and route anything uncertain to a human. The matching rules are agreed with you and visible, not a black box.',
    cta: 'Discuss back-office automation',
    features: 'Invoice extraction,Payment reconciliation,Audit trail,Urdu and English',
    included: [
      'Supplier invoices and receipts turned into structured rows, from photographs as well as PDFs',
      'Payments matched against invoices, with everything unmatched listed rather than quietly dropped',
      'A confidence threshold, so low-certainty figures go to a person instead of into your books',
      'An audit trail — every extracted figure links back to the document and the place on it',
      'Mixed Urdu and English documents handled',
      'Output delivered where you already work: a sheet, your ledger, or your own system',
    ],
    forWho: [
      'Businesses where someone re-types supplier invoices into a spreadsheet every week',
      'Wholesalers reconciling payments against ledgers by hand',
      'Teams who discover a stockout after they have already lost the sale',
      'SMEs who have outgrown spreadsheets but will not buy enterprise accounting software',
    ],
    steps: [
      { title: 'Collect real documents', sub: 'Your documents', desc: 'Your actual invoices, in the state they actually arrive. Clean samples produce an accuracy figure that falls apart in week one.' },
      { title: 'Extraction and a threshold', sub: 'Extraction', desc: 'We set the confidence level at which a figure stops being automatic and goes to a person. That threshold is the whole safety design.' },
      { title: 'Agree the matching rules', sub: 'Rules', desc: 'How a payment is matched to an invoice, written down and visible to you. Reconciliation you cannot inspect is reconciliation you cannot defend.' },
      { title: 'Decide where output lands', sub: 'Output', desc: 'A sheet, your ledger app, or your own system. Nothing about your accounting setup has to change.' },
      { title: 'Run alongside manual entry', sub: 'Parallel run', desc: 'For one full cycle, both run and the results are compared. You see the real error rate on your own documents before you rely on it.' },
    ],
    needFromYou: [
      'A sample of real documents, unedited',
      'How you record them today',
      'Your rules for matching a payment to an invoice',
      'Who reviews flagged items',
    ],
    faqs: [
      {
        q: 'What happens when it extracts a figure wrongly?',
        a: 'Anything below the agreed confidence threshold is flagged rather than written, and every figure links back to the exact place on the source document. A number you cannot trace back is not worth automating, because checking it by hand costs more than typing it would have.',
      },
      {
        q: 'How accurate is it?',
        a: 'That depends on your documents, and we would rather measure it than quote a number. The pilot runs on your real invoices alongside manual entry for a cycle, which gives you a true error rate instead of a figure from someone else’s paperwork.',
      },
      {
        q: 'Does it handle Urdu or mixed-language documents?',
        a: 'Yes, including invoices that mix Urdu and English on the same page, which is the common case for suppliers here and the point where most off-the-shelf tools stop being useful.',
      },
      {
        q: 'Do we have to replace our accounting system?',
        a: 'No. The output goes into whatever you already use. This sits in front of your records rather than becoming them, so there is nothing to migrate and nothing to unpick if you stop.',
      },
      {
        q: 'Where does our financial data go?',
        a: 'Documents are processed to extract the fields and the results land in your system. We will tell you exactly which third-party services are involved and what they retain before you commit, because that is a reasonable thing to want in writing.',
      },
    ],
  },
]

export const aiServiceCards = aiServices.map(({ slug, title, desc, price, features }, i) => ({
  num: String(i + 1).padStart(2, '0'),
  title, desc, price, features,
  href: aiServicesPath + '/' + slug,
}))
