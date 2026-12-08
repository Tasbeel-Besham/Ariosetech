'use client'
import { useState, useEffect, useRef } from 'react'
import { aiServiceCards, aiServicesPath } from '@/lib/ai-services'
import type { HeaderSettings } from '@/lib/header'
import Link from 'next/link'
import ThemeToggle from '@/components/ui/ThemeToggle'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion, useDragControls, useMotionValue, useAnimate } from 'framer-motion'
import useMeasure from 'react-use-measure'

const F = { fontFamily: 'var(--font-body)' } as const
const M = { fontFamily: 'var(--font-mono)' } as const

/* ── Inline SVGs ── */
const ChevronSVG = ({ open }: { open: boolean }) => (
  <svg width="11" height="11" viewBox="0 0 12 12" fill="none" className={`nav-chevron${open ? ' open' : ''}`}>
    <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)
const ArrowSVG = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

/* ── Data ── */
const SERVICE_TABS = [
  {
    id: 1, label: 'WordPress', href: '/services/wordpress',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    ),
    items: [
      { label: 'Website Development',   href: '/services/wordpress' },
      { label: 'Migration Services',    href: '/services/wordpress#migration' },
      { label: 'Bug & Error Fixing',    href: '/services/wordpress#bugs' },
      { label: 'Maintenance & Support', href: '/services/wordpress#maintenance' },
      { label: 'Speed Optimization',    href: '/services/wordpress#speed' },
      { label: 'Security Services',     href: '/services/wordpress#security' },
      { label: 'Virus Removal',         href: '/services/wordpress#virus-removal' },
      { label: 'Backup Solutions',      href: '/services/wordpress#backup' },
      { label: 'Website Redesign',      href: '/services/wordpress#redesign' },
      { label: 'Multilingual Websites', href: '/services/wordpress#multilingual' },
    ],
  },
  {
    id: 2, label: 'WooCommerce', href: '/services/woocommerce',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
      </svg>
    ),
    items: [
      { label: 'Store Development',        href: '/services/woocommerce' },
      { label: 'Theme Customization',      href: '/services/woocommerce#theme' },
      { label: 'Payment Gateway',          href: '/services/woocommerce#payments' },
      { label: 'Performance Optimization', href: '/services/woocommerce#performance' },
      { label: 'Maintenance & Support',    href: '/services/woocommerce#maintenance' },
      { label: 'Multi-vendor Solutions',   href: '/services/woocommerce#multivendor' },
      { label: 'Multilingual Websites',    href: '/services/woocommerce#multilingual' },
      { label: 'Migration Services',       href: '/services/woocommerce#migration' },
    ],
  },
  {
    id: 3, label: 'Shopify', href: '/services/shopify',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
      </svg>
    ),
    items: [
      { label: 'Store Development',        href: '/services/shopify' },
      { label: 'Migration Services',       href: '/services/shopify#migration' },
      { label: 'Performance Optimization', href: '/services/shopify#performance' },
      { label: 'Integration Services',     href: '/services/shopify#integrations' },
      { label: 'Maintenance & Support',    href: '/services/shopify#maintenance' },
      { label: 'Shopify Plus',             href: '/services/shopify#plus' },
      { label: 'Store Redesign',           href: '/services/shopify#redesign' },
      { label: 'App Development',          href: '/services/shopify#app-dev' },
    ],
  },
  {
    id: 4, label: 'SEO', href: '/services/seo',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
    items: [
      { label: 'Website SEO',   href: '/services/seo#website-seo' },
      { label: 'Local SEO',     href: '/services/seo#local-seo' },
      { label: 'Technical SEO', href: '/services/seo#technical-seo' },
      { label: 'SEO Content',   href: '/services/seo#seo-content' },
    ],
  },
  {
    id: 5, label: 'Automation', href: '/services/business-automation',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3"/>
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
      </svg>
    ),
    items: [
      { label: 'Order & COD Automation',      href: '/services/business-automation#order' },
      { label: 'Support Automation',          href: '/services/business-automation#support' },
      { label: 'Reporting & Reconciliation',  href: '/services/business-automation#reporting' },
      { label: 'AI Content & SEO Tools',       href: '/services/business-automation#ai-tools' },
    ],
  },
  {
    id: 6, label: 'AI Services', href: aiServicesPath,
    icon: <span aria-hidden="true">AI</span>,
    items: aiServiceCards.map(({ title, href }) => ({ label: title, href })),
  },
]

const TOOL_LINKS = [
  { label: 'WordPress Theme Detector', href: '/tools/wordpress-theme-detector', desc: 'Find any WP theme instantly' },
  { label: 'Shopify Theme Detector',   href: '/tools/shopify-theme-detector',   desc: 'Detect any Shopify theme' },
  { label: 'SEO Audit Tool',           href: '/tools/seo-audit',                desc: 'Check your on-page SEO free' },
]

type NavItem = { label: string; href: string; hasMega?: boolean; hasTools?: boolean; hasChildren?: boolean; hasIndustries?: boolean; children?: Array<{ label: string; href: string; desc?: string }>; target?: string }

const NAV_LINKS: NavItem[] = [
  { label: 'Home',      href: '/' },
  { label: 'Services',  href: '/services', hasMega: true },
  { label: 'Industries', href: '/industries', hasIndustries: true },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Tools',     href: '/tools/wordpress-theme-detector', hasTools: true },
  { label: 'About',     href: '/about' },
  { label: 'Blog',      href: '/blog' },
  { label: 'Contact',   href: '/contact' },
]


/* ── Industries mega-menu categories (same structure as SERVICE_TABS) ── */
const INDUSTRY_TABS = [
  {
    id: 1, label: 'Retail & Lifestyle', href: '/industries',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
      </svg>
    ),
    items: [
      { label: 'Fashion & Apparel',        href: '/industries/fashion-apparel' },
      { label: 'Jewelry & Accessories',    href: '/industries/jewelry-accessories' },
      { label: 'Home Décor & Furniture',   href: '/industries/home-decor' },
      { label: 'Sports & Equipment',       href: '/industries/sports-equipment' },
    ],
  },
  {
    id: 2, label: 'Beauty & Wellness', href: '/industries',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a7 7 0 0 0-7 7c0 3 2 5 2 8h10c0-3 2-5 2-8a7 7 0 0 0-7-7z"/><path d="M9 21h6"/>
      </svg>
    ),
    items: [
      { label: 'Beauty & Cosmetics',       href: '/industries/beauty-cosmetics' },
      { label: 'Fragrances & Perfumes',    href: '/industries/fragrances-perfumes' },
      { label: 'Health & Wellness',        href: '/industries/health-wellness' },
    ],
  },
  {
    id: 3, label: 'Trade & B2B', href: '/industries',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="8" width="18" height="12" rx="2"/><path d="M7 8V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/>
      </svg>
    ),
    items: [
      { label: 'B2B Wholesale',            href: '/industries/b2b-wholesale' },
      { label: 'Transport & Logistics',    href: '/industries/transport-logistics' },
      { label: 'Telecommunications',       href: '/industries/telecommunications' },
      { label: 'Education',                href: '/industries/education' },
      { label: 'All Industries',           href: '/industries' },
    ],
  },
]

// ICONS mapping for dynamic services
const ICONS: Record<string, React.ReactNode> = {
  wordpress: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
    </svg>
  ),
  woocommerce: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
    </svg>
  ),
  shopify: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
    </svg>
  ),
  seo: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
    </svg>
  ),
  default: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>
    </svg>
  )
}

function getIcon(label: string) {
  const l = label.toLowerCase()
  if (l.includes('wordpress')) return ICONS.wordpress
  if (l.includes('woocommerce')) return ICONS.woocommerce
  if (l.includes('shopify')) return ICONS.shopify
  if (l.includes('seo')) return ICONS.seo
  return ICONS.default
}

/* ── Nub pointer ── */
function Nub({ selected }: { selected: number | null }) {
  const [left, setLeft] = useState(0)
  useEffect(() => {
    if (!selected) return
    const tab = document.getElementById(`svc-tab-${selected}`)
    const overlay = document.getElementById('svc-overlay')
    if (!tab || !overlay) return
    const tr = tab.getBoundingClientRect()
    const or = overlay.getBoundingClientRect()
    setLeft(tr.left + tr.width / 2 - or.left)
  }, [selected])
  return (
    <motion.span
      animate={{ left }}
      transition={{ duration: 0.22, ease: 'easeInOut' }}
      className="mega-nub absolute top-0 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-tl border border-white/10 nav-panel-bg"
    />
  )
}

/* ── Services tab panel ── */
function ServicesPanel({
  selected,
  dir,
  onEnter,
  onLeave,
  onTabHover,
  tabs,
  viewAllSuffix
}: {
  selected: number | null
  dir: 'l' | 'r' | null
  onEnter: () => void
  onLeave: () => void
  onTabHover: (tabId: number) => void
  tabs: any[]
  viewAllSuffix?: string
}) {
  return (
    <motion.div
      id="svc-overlay"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 6 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="mega-panel"
    >
      {/* Bridge gap */}
      <div className="mega-bridge" />
      <Nub selected={selected} />

      <div className="mega-inner">
        {/* Tab row */}
        <div className="mega-tabs">
          {tabs.map(t => (
            <a
              key={t.id}
              id={`svc-tab-${t.id}`}
              href={t.href}
              onMouseEnter={() => onTabHover(t.id)}
              onFocus={() => onTabHover(t.id)}
              className={`mega-tab${selected === t.id ? ' active' : ''}`}
            >
              <span className="mega-tab-icon">{t.icon}</span>
              {t.label}
            </a>
          ))}
        </div>

        {/* Sliding content */}
        <div className="mega-body">
          {tabs.map(t => (
            <div key={t.id} className={selected === t.id ? 'block' : 'hidden'}>
              {selected === t.id && (
                <motion.div
                  initial={{ opacity: 0, x: dir === 'l' ? 60 : dir === 'r' ? -60 : 0 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                >
                  <div className="mega-grid">
                    {t.items.map((item: any) => (
                      <Link key={item.href} href={item.href} className="mega-link">
                        <span className="mega-dot" />
                        {item.label}
                      </Link>
                    ))}
                  </div>
                  <div className="mega-footer">
                    <Link href={t.href} className="mega-viewall">
                      View all {t.label} {t.href === aiServicesPath ? '' : viewAllSuffix ?? 'services'} <ArrowSVG size={10} />
                    </Link>
                  </div>
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

/* ── Tools mini dropdown ── */
function ToolsPanel({ onEnter, onLeave, links }: { onEnter: () => void; onLeave: () => void; links: any[] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 6 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="tools-panel"
    >
      <div className="tools-bridge" />
      {links.map(t => (
        <Link key={t.href} href={t.href} className="tools-link">
          <span className="tools-dot" />
          <span>
            <p className="tools-label">{t.label}</p>
            {t.desc && <p className="tools-desc">{t.desc}</p>}
          </span>
        </Link>
      ))}
    </motion.div>
  )
}

/* ── Mobile Drawer ── */
function MobileDrawer({
  open, setOpen, isActive, siteName, tagline, logoUrl, navLinks, serviceTabs, toolLinks
}: {
  open: boolean
  setOpen: (v: boolean) => void
  isActive: (href: string) => boolean
  siteName: string
  tagline: string
  logoUrl: string
  navLinks: any[]
  serviceTabs: any[]
  toolLinks: any[]
}) {
  const [scope, animate] = useAnimate()
  const [drawerRef, { height }] = useMeasure()
  const y = useMotionValue(0)
  const controls = useDragControls()

  const handleClose = async () => {
    animate(scope.current, { opacity: [1, 0] })
    const yStart = typeof y.get() === 'number' ? y.get() : 0
    await animate('#mobile-drawer', { y: [yStart, height] })
    setOpen(false)
  }

  if (!open) return null

  return (
    <motion.div
      ref={scope}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onClick={handleClose}
      className="drawer-overlay"
    >
      <motion.div
        id="mobile-drawer"
        ref={drawerRef}
        onClick={e => e.stopPropagation()}
        initial={{ y: '100%' }}
        animate={{ y: '0%' }}
        transition={{ ease: 'easeInOut', duration: 0.32 }}
        className="drawer"
        style={{ y }}
        drag="y"
        dragControls={controls}
        dragListener={false}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.5 }}
        onDragEnd={() => { if (y.get() >= 100) handleClose() }}
      >
        {/* Drag handle */}
        <div className="drawer-handle-wrap">
          <button
            onPointerDown={e => controls.start(e)}
            className="drawer-handle"
          />
        </div>

        {/* Scrollable content */}
        <div className="drawer-scroll">
          {/* Logo */}
          <div className="mb-32">
            {logoUrl
              ? <img src={logoUrl} alt={siteName} className="drawer-logo-img" />
              : <div className="drawer-wordmark">
                  {siteName}
                  <div className="drawer-tagline">{tagline}</div>
                </div>
            }
          </div>

          {/* Primary links */}
          <nav className="drawer-nav">
            {navLinks.filter(item => !item.hasMega && !item.hasTools && !item.hasIndustries).map(item => (
              <div key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)} className={`drawer-link${isActive(item.href) ? ' active' : ''}`}>
                  {item.label}
                </Link>
                {/* Admin-created dropdown children show indented beneath the parent */}
                {Array.isArray(item.children) && item.children.length > 0 && (
                  <div className="flex flex-col pl-4 mt-1 mb-1 gap-0.5">
                    {item.children.map((c: { label: string; href: string }) => (
                      <Link key={c.href} href={c.href} onClick={() => setOpen(false)}
                        className="drawer-link" style={{ fontSize: '14px', opacity: 0.75, paddingTop: '8px', paddingBottom: '8px' }}>
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Service sub-links */}
          {serviceTabs.length > 0 && (
            <div className="mb-32">
              <p className="drawer-svc-label">Services</p>
              <div className="drawer-svc-grid">
                {serviceTabs.map(t => (
                  <Link key={t.id} href={t.href} onClick={() => setOpen(false)} className="drawer-svc-link">
                    <span className="drawer-svc-icon">{t.icon}</span>
                    {t.label}
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="mb-32">
            <p className="drawer-svc-label">AI Services</p>
            <div className="drawer-svc-grid">
              {aiServiceCards.map(service => (
                <Link key={service.href} href={service.href} onClick={() => setOpen(false)} className="drawer-svc-link">
                  {service.title}
                </Link>
              ))}
            </div>
          </div>

          {/* Industries sub-links */}
          <div className="mb-32">
            <p className="drawer-svc-label">Industries</p>
            <div className="drawer-svc-grid">
              {INDUSTRY_TABS.flatMap(t => t.items)
                .filter((it, i, arr) => arr.findIndex(x => x.href === it.href) === i)
                .map(it => (
                  <Link key={it.href} href={it.href} onClick={() => setOpen(false)} className="drawer-svc-link">
                    {it.label}
                  </Link>
                ))}
            </div>
          </div>

          {/* Tools sub-links */}
          {toolLinks.length > 0 && (
            <div className="mb-32">
              <p className="drawer-svc-label">Tools</p>
              <div className="flex flex-col gap-1">
                {toolLinks.map(t => (
                  <Link key={t.href} href={t.href} onClick={() => setOpen(false)} className="drawer-link" style={{ fontSize: '15px', paddingTop: '10px', paddingBottom: '10px' }}>
                    {t.label}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="flex justify-center mb-3"><ThemeToggle /></div>
          <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-primary btn-lg w-full justify-center">
            Get Free Quote
          </Link>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ── Menu resolution ───────────────────────────────────────────────────
   These were inline inside a useEffect, which meant the resolved menus only
   existed after the browser ran JavaScript — so the nav painted with the
   hardcoded defaults and then visibly reshuffled into the saved order.

   As plain functions they can seed useState on the FIRST render. Client
   components are pre-rendered on the server, so the correct order now ships in
   the server HTML and nothing reorders.
   ──────────────────────────────────────────────────────────────────── */

function resolveNavLinks(headerMenu: any[]): NavItem[] {
  if (!Array.isArray(headerMenu) || headerMenu.length === 0) return NAV_LINKS
  const items = headerMenu[0]?.items
  if (!Array.isArray(items) || items.length === 0) return NAV_LINKS

  const dbItems = items.map((i: any) => ({
    ...i,
    hasMega: String(i.label || '').toLowerCase() === 'services',
    hasTools: String(i.label || '').toLowerCase() === 'tools',
    hasIndustries: typeof i.href === 'string' && i.href.startsWith('/industries'),
    // Any item with its own children becomes a normal dropdown — this is how
    // you add new dropdowns from the admin without touching code.
    hasChildren: Array.isArray(i.children) && i.children.length > 0
      && String(i.label || '').toLowerCase() !== 'services'
      && String(i.label || '').toLowerCase() !== 'tools'
      && !(typeof i.href === 'string' && i.href.startsWith('/industries')),
  }))

  // Guarantee code-defined nav items that a saved DB menu predates. Without
  // this, a header menu saved before Industries existed would hide it
  // permanently. Matched on href so we never duplicate an existing item.
  for (const required of ['/industries']) {
    const present = dbItems.some((i: any) =>
      typeof i.href === 'string' && i.href.startsWith(required))
    if (present) continue
    const fromCode = NAV_LINKS.find(n => n.href === required)
    if (!fromCode) continue
    const at = dbItems.findIndex((i: any) =>
      typeof i.href === 'string' && i.href.startsWith('/portfolio'))
    const item = { ...fromCode, hasMega: false, hasTools: false, hasIndustries: true, hasChildren: false }
    if (at >= 0) dbItems.splice(at, 0, item)
    else dbItems.push(item)
  }
  return dbItems
}

function resolveServiceTabs(servicesMenu: any[]) {
  if (!Array.isArray(servicesMenu) || servicesMenu.length === 0) return SERVICE_TABS
  const items = servicesMenu[0]?.items
  if (!Array.isArray(items) || items.length === 0) return SERVICE_TABS

  const dbTabs = items.map((i: any, idx: number) => ({
    id: idx + 1,
    label: i.label,
    href: i.href === aiServicesPath + '/' ? aiServicesPath : i.href,
    icon: getIcon(i.label),
    items: i.children || [],
  }))

  // Guarantee code-defined categories a saved menu predates, matched on href
  // so we never duplicate.
  for (const required of ['/services/business-automation', aiServicesPath]) {
    const present = dbTabs.some((t: any) =>
      typeof t.href === 'string' && t.href.replace(/\/$/, '') === required)
    if (present) continue
    const tab = SERVICE_TABS.find(t => t.href.includes(required))
    if (tab) dbTabs.push({ ...tab, id: dbTabs.length + 1 })
  }
  const aiTab = dbTabs.find(tab => tab.href === aiServicesPath)
  if (aiTab) {
    const children = Array.isArray(aiTab.items) ? aiTab.items : []
    const savedLinks = new Set(children.map((child: { href: string }) => child.href))
    aiTab.items = [...children, ...aiServiceCards.filter(card => !savedLinks.has(card.href)).map(card => ({ label: card.title, href: card.href }))]
  }
  return dbTabs
}

function resolveToolLinks(toolsMenu: any[]) {
  if (!Array.isArray(toolsMenu) || toolsMenu.length === 0) return TOOL_LINKS
  const items = toolsMenu[0]?.items
  if (!Array.isArray(items) || items.length === 0) return TOOL_LINKS
  return items.map((i: any) => ({ label: i.label, href: i.href, desc: i.desc || '' }))
}

/* ── Main Navbar ── */
/**
 * `initialHeader` is read on the server by the site layout and seeds this
 * component's state. Without it the navbar started with an empty logo, painted
 * the text wordmark, then fetched /api/settings and swapped in the real image —
 * a visible flash plus a layout shift on every page load.
 *
 * The client fetch below still runs, but now only to pick up menu data; the
 * logo fields are skipped when the server already supplied them.
 */
export default function Navbar({ initialHeader }: { initialHeader?: HeaderSettings } = {}) {
  // True when the layout supplied server-read data, which is the normal path.
  const seeded = Boolean(initialHeader)
  const [scrolled, setScrolled]     = useState(false)
  const [logoUrl, setLogoUrl]       = useState(initialHeader?.logoUrl || '')
  const [logoWidth, setLogoWidth]   = useState(initialHeader?.logoWidth || 160)
  const [siteName, setSiteName]     = useState(initialHeader?.siteName || 'ARIOSETECH')
  const [tagline]                   = useState('Consider It Solved')
  const [mobileOpen, setMobileOpen] = useState(false)

  // Dynamic state
  // Lazy initialisers: these run during the FIRST render, including the
  // server render, so the resolved menus are in the HTML rather than being
  // patched in after hydration.
  const [navLinks, setNavLinks] = useState<NavItem[]>(
    () => resolveNavLinks((initialHeader?.menus?.header as any[]) || []))
  const [serviceTabs, setServiceTabs] = useState(
    () => resolveServiceTabs((initialHeader?.menus?.services as any[]) || []))
  const [toolLinks, setToolLinks] = useState(
    () => resolveToolLinks((initialHeader?.menus?.tools as any[]) || []))

  // Services shifting state
  const [megaOpen, setMegaOpen]   = useState(false)
  const [activeTab, setActiveTab] = useState<number | null>(null)
  const [tabDir, setTabDir]       = useState<'l' | 'r' | null>(null)

  // Industries mega state (mirrors the services mega)
  const [indOpen, setIndOpen]     = useState(false)
  const [indTab, setIndTab]       = useState<number | null>(null)
  const [indDir, setIndDir]       = useState<'l' | 'r' | null>(null)
  const indTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Tools state
  const [toolsOpen, setToolsOpen] = useState(false)
  // Generic per-item dropdown (admin-created dropdowns via children)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  const pathname   = usePathname()
  const megaTimer  = useRef<ReturnType<typeof setTimeout> | null>(null)
  const toolsTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    // The layout reads all of this on the server and passes it in, so in normal
    // operation there is nothing to do here and no second paint. This fetch
    // remains only as a fallback for any render path that mounts the navbar
    // without server data.
    if (seeded) return

    Promise.all([
      fetch('/api/header').then(r => r.json()).catch(() => ({})),
      fetch('/api/settings').then(r => r.json()).catch(() => ({})),
      fetch('/api/menus?location=header').then(r => r.json()).catch(() => []),
      fetch('/api/menus?location=services_mega').then(r => r.json()).catch(() => []),
      fetch('/api/menus?location=tools').then(r => r.json()).catch(() => [])
    ]).then(([headerData, settingsData, headerMenu, servicesMenu, toolsMenu]) => {
      const logo = String(settingsData.logo_url || headerData.logo || '').trim()
      if (logo) setLogoUrl(logo)

      const alt = String(settingsData.site_name || headerData.logoAlt || 'ARIOSETECH').trim()
      if (alt) setSiteName(alt)

      if (headerData.logoWidth) setLogoWidth(Number(headerData.logoWidth) || 160)

      setNavLinks(resolveNavLinks(headerMenu))
      setServiceTabs(resolveServiceTabs(servicesMenu))
      setToolLinks(resolveToolLinks(toolsMenu))
    })
  // `seeded` is derived from a server-rendered prop and never changes for the
  // life of this component, so the effect intentionally runs once.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => { setMegaOpen(false); setToolsOpen(false); setActiveTab(null); setIndOpen(false); setIndTab(null); setMobileOpen(false) }, [pathname])

  const isActive = (href: string) => href === '/' ? pathname === '/' : pathname.startsWith(href)

  /* Mega handlers */
  const openMega = (tabId?: number) => {
    if (megaTimer.current) clearTimeout(megaTimer.current)
    if (toolsTimer.current) clearTimeout(toolsTimer.current)
    setToolsOpen(false)
    setIndOpen(false); setIndTab(null)
    setMegaOpen(true)
    if (tabId !== undefined) {
      setTabDir(activeTab !== null && activeTab !== tabId ? (activeTab > tabId ? 'r' : 'l') : null)
      setActiveTab(tabId)
    } else if (activeTab === null) {
      setActiveTab(serviceTabs[0]?.id || 1)
    }
  }
  const closeMega = () => {
    megaTimer.current = setTimeout(() => { setMegaOpen(false); setActiveTab(null) }, 180)
  }

  /* Industries mega handlers */
  const openInd = (tabId?: number) => {
    if (indTimer.current) clearTimeout(indTimer.current)
    if (megaTimer.current) clearTimeout(megaTimer.current)
    if (toolsTimer.current) clearTimeout(toolsTimer.current)
    setMegaOpen(false); setActiveTab(null); setToolsOpen(false)
    setIndOpen(true)
    if (tabId !== undefined) {
      setIndDir(indTab !== null && indTab !== tabId ? (indTab > tabId ? 'r' : 'l') : null)
      setIndTab(tabId)
    } else if (indTab === null) {
      setIndTab(INDUSTRY_TABS[0]?.id || 1)
    }
  }
  const closeInd = () => {
    indTimer.current = setTimeout(() => { setIndOpen(false); setIndTab(null) }, 180)
  }

  /* Tools handlers */
  const openTools = () => {
    if (toolsTimer.current) clearTimeout(toolsTimer.current)
    if (megaTimer.current) clearTimeout(megaTimer.current)
    setMegaOpen(false)
    setActiveTab(null)
    setIndOpen(false); setIndTab(null)
    setToolsOpen(true)
  }
  const closeTools = () => { toolsTimer.current = setTimeout(() => setToolsOpen(false), 180) }

  return (
    <>
      <header className={`nav-header${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-bar">

        {/* Logo */}
        <Link href="/" className="nav-logo-link">
          {logoUrl ? (
            <img
              src={logoUrl}
              alt={siteName}
              className="nav-logo-img lg:max-w-[var(--logo-width)]"
              onError={() => setLogoUrl('')}
            />
          ) : (
            <div className="nav-wordmark">
              {siteName}
              <div className="nav-tagline">{tagline}</div>
            </div>
          )}
        </Link>

        {/* Mobile: spacer + hamburger */}
        <div className="flex lg:hidden flex-1" />
        <button
          className="flex lg:hidden"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <span className="nav-burger-line" />
          <span className="nav-burger-line nav-burger-line-mid" />
          <span className="nav-burger-line" />
        </button>

        {/* Desktop nav */}
        <nav className="hidden lg:flex nav-links">
          {navLinks.map(item => {
            const hasMega = item.hasMega
            const hasTools = item.hasTools
            const hasInd = item.hasIndustries
            const hasChildren = item.hasChildren && !item.hasIndustries
            const isOpen = openDropdown === item.href

            return (
            <div key={item.href} className="relative"
              onMouseEnter={hasMega ? () => openMega() : (hasInd ? () => openInd() : (hasTools ? openTools : (hasChildren ? () => setOpenDropdown(item.href) : undefined)))}
              onMouseLeave={hasMega ? closeMega : (hasInd ? closeInd : (hasTools ? closeTools : (hasChildren ? () => setOpenDropdown(null) : undefined)))}
            >
              <Link href={item.href} className={`nav-link${isActive(item.href) ? ' active' : ''}${hasMega && megaOpen ? ' open' : ''}${hasInd && indOpen ? ' open' : ''}${hasChildren && isOpen ? ' open' : ''}`}>
                {item.label}
                {hasMega && <ChevronSVG open={megaOpen} />}
                {hasInd && <ChevronSVG open={indOpen} />}
                {hasTools && <ChevronSVG open={toolsOpen} />}
                {hasChildren && <ChevronSVG open={isOpen} />}
              </Link>

              {/* Tools dropdown */}
              <AnimatePresence>
                {hasTools && toolsOpen && (
                  <ToolsPanel onEnter={openTools} onLeave={closeTools} links={toolLinks} />
                )}
              </AnimatePresence>

              {/* Generic children dropdown (any admin-created dropdown) */}
              <AnimatePresence>
                {hasChildren && isOpen && (
                  <ToolsPanel
                    onEnter={() => setOpenDropdown(item.href)}
                    onLeave={() => setOpenDropdown(null)}
                    links={item.children || []}
                  />
                )}
              </AnimatePresence>
            </div>
            )
          })}

          {/* Services mega panel, tab tabs inside it */}
          <AnimatePresence>
            {megaOpen && (
              <ServicesPanel
                tabs={serviceTabs}
                selected={activeTab}
                dir={tabDir}
                onTabHover={(tabId) => {
                  setTabDir(activeTab !== null && activeTab !== tabId ? (activeTab > tabId ? 'r' : 'l') : null)
                  setActiveTab(tabId)
                }}
                onEnter={() => {
                  if (megaTimer.current) clearTimeout(megaTimer.current)
                }}
                onLeave={closeMega}
              />
            )}
            {indOpen && (
              <ServicesPanel
                tabs={INDUSTRY_TABS}
                selected={indTab}
                dir={indDir}
                viewAllSuffix="industries"
                onTabHover={(tabId) => {
                  setIndDir(indTab !== null && indTab !== tabId ? (indTab > tabId ? 'r' : 'l') : null)
                  setIndTab(tabId)
                }}
                onEnter={() => { if (indTimer.current) clearTimeout(indTimer.current) }}
                onLeave={closeInd}
              />
            )}
          </AnimatePresence>
        </nav>

        {/* Right side: available pill + CTA */}
        <div className="hidden lg:flex nav-right">
          <div className="nav-avail">
            <span className="nav-dot-wrap">
              <span className="nav-dot-ping" />
              <span className="nav-dot" />
            </span>
            <span className="nav-avail-text">Available for projects</span>
          </div>
          <ThemeToggle />
          <Link href="/contact" className="btn btn-primary btn-md">Get Free Quote <ArrowSVG size={14} /></Link>
        </div>
      </div>
    </header>

    {/* ── Mobile Drawer ── */}
    <MobileDrawer 
      open={mobileOpen} 
      setOpen={setMobileOpen} 
      isActive={isActive} 
      siteName={siteName} 
      tagline={tagline} 
      logoUrl={logoUrl} 
      navLinks={navLinks}
      serviceTabs={serviceTabs}
      toolLinks={toolLinks}
    />
    </>
  )
}
