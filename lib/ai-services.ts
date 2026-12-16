export const aiServicesPath = '/services/ai-services'

export const aiServices = [
  {
    slug: 'product-catalog-cleanup',
    title: 'AI Product Catalog Cleanup & Migration',
    headline: 'Product catalog cleanup for Shopify & WooCommerce',
    desc: 'Turn supplier spreadsheets and store exports into consistent product listings. Review a 10-product sample before moving the rest of your catalog.',
    inputLabel: 'Supplier row',
    input: 'LP-204 · cotton lawn · navy · 42 in',
    outputLabel: 'Import-ready listing',
    output: 'Navy Cotton Lawn · SKU LP-204 · Width 42 inches. Product image missing, flagged for review.',
    scope: 'We map variants and attributes, draft descriptions from the supplied facts, and check SKUs, prices and stock against the source file before import.',
    cta: 'Request a 10-product sample',
  },
  {
    slug: 'customer-support',
    title: 'AI Customer Support for Online Stores',
    headline: 'Customer support chatbots for online stores',
    desc: 'Give shoppers answers about delivery, sizing and returns on your website or WhatsApp, using the policies and product information your team approves.',
    inputLabel: 'The Kapra support chatbot',
    input: 'We built a chatbot for The Kapra using questions and answers written by the store team. Shoppers can use it to find an answer while browsing fabrics.',
    outputLabel: 'Order status lookup',
    output: 'When a shopper asks about an order, the chatbot can fetch its current status from the store.',
    scope: 'Start with one channel and your most common questions. We test responses with your staff and can connect verified order lookup for tracking inquiries.',
    cta: 'Discuss store support',
  },
  {
    slug: 'order-warehouse-monitoring',
    title: 'AI Order & Warehouse Monitoring',
    headline: 'Order and warehouse monitoring for ecommerce',
    desc: 'Compare paid orders with warehouse acknowledgments and courier updates. Give operations staff a short list of the orders that need attention.',
    inputLabel: 'Order check',
    input: 'An order is paid. Its expected warehouse acknowledgment is overdue.',
    outputLabel: 'Staff report',
    output: 'The report identifies the order, the missing acknowledgment and the last successful update so staff can check the handoff before resending.',
    scope: 'We agree the expected statuses and dispatch windows with your team. Integration rules detect mismatches. AI summarizes the exceptions for review.',
    cta: 'Discuss order monitoring',
  },
  {
    slug: 'wordpress-lead-qualification',
    title: 'AI Lead Qualification for WordPress',
    headline: 'AI lead qualification for WordPress forms',
    desc: 'Build a guided inquiry on your WordPress site that asks follow-up questions for each service and sends your team a concise summary.',
    inputLabel: 'Visitor inquiry',
    input: 'We want to move our online store to Shopify.',
    outputLabel: 'Sales brief',
    output: 'The form asks about the current platform, product count and launch date. The brief includes the answers and highlights any details still needed.',
    scope: 'We map your services and qualifying questions, connect email or your CRM, and keep the original inquiry alongside the summary.',
    cta: 'Discuss lead qualification',
  },
]

export const aiServiceCards = aiServices.map(({ slug, title, desc }) => ({
  title, desc, href: aiServicesPath + '/' + slug,
}))
