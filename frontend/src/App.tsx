import { useEffect, useRef, useState, type FormEvent } from 'react'
import {
  getDestinations,
  getSafari,
  getSafariFilters,
  getSafaris,
  safariCategories,
  submitSafariInquiry,
  type DestinationCard,
  type SafariDetail,
  type SafariCard as Trip,
  type SafariCategory,
} from './api'

const media = 'https://www.frenzyadventures.com/wp-content/uploads'
const whatsappMessage = "Hello Frenzy Adventures, I'd love to plan a Kenya safari."
const whatsapp = `https://wa.me/254702317885?text=${encodeURIComponent(whatsappMessage)}`

function whatsappFor(message: string) {
  return `https://wa.me/254702317885?text=${encodeURIComponent(message)}`
}

const heroSlides = [
  {
    eyebrow: 'Your Kenya, your kind of wild',
    titleLineOne: 'Out here,',
    titleLineTwo: 'life feels',
    titleEmphasis: 'larger.',
    description: 'The first light over the Mara. Elephants on the horizon. A journey shaped around you, by people who call Kenya home.',
    location: 'Maasai Mara, Kenya',
    coordinates: '01° 29′ S',
    image: `${media}/2025/12/masaai-mara.jpg`,
    imageAlt: 'Elephants and open savannah in the Maasai Mara',
  },
  {
    eyebrow: 'A different view of the Mara',
    titleLineOne: 'A sunrise',
    titleLineTwo: 'Above',
    titleEmphasis: 'it all.',
    description: 'Lift off over the Maasai Mara at first light, then spend the day discovering its wildlife on the ground.',
    location: 'Maasai Mara, Kenya',
    coordinates: '01° 29′ S',
    image: `${media}/2025/11/mara-morning-baloon-and-elephants-650x450.webp`,
    imageAlt: 'A hot-air balloon above elephants in the Maasai Mara at sunrise',
  },
  {
    eyebrow: 'The red earth calls',
    titleLineOne: 'Tsavo’s',
    titleLineTwo: 'wild',
    titleEmphasis: 'heart.',
    description: 'Follow the tracks through Tsavo’s red earth and discover the wildlife drawn to Ngutuni’s waterholes.',
    location: 'Tsavo National Park, Kenya',
    coordinates: '02° 47′ S',
    image: `${media}/2025/11/Tsavo-National-Park.jpg`,
    imageAlt: 'The wide, open savannah of Tsavo National Park',
  },
  {
    eyebrow: 'Wildlife, up close',
    titleLineOne: 'Closer to',
    titleLineTwo: 'the',
    titleEmphasis: 'wild.',
    description: 'Share the quiet moments and thrilling encounters that stay with you long after the safari ends.',
    location: 'Maasai Mara, Kenya',
    coordinates: '01° 29′ S',
    image: `${media}/2025/11/lions-sleeping-near-elephant-650x450.webp`,
    imageAlt: 'Lions resting near an elephant in the Maasai Mara',
  },
]

function formatCurrency(value: number, currency: string) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(value)
}

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : 'Something went wrong. Please try again.'
}

function safariLinkAttributes(url: string) {
  return /^https?:\/\//i.test(url) ? { target: '_blank' as const, rel: 'noreferrer' } : {}
}

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={diagonal ? 'arrow-icon arrow-diagonal' : 'arrow-icon'}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Brand({ light = false, homeHref = '#home' }: { light?: boolean; homeHref?: string }) {
  return (
    <a className={`brand${light ? ' brand-light' : ''}`} href={homeHref} aria-label="Frenzy Adventures home">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 40 40" fill="none">
          <path d="M20 35V9m0 8L10 9m10 3 8-7m-8 17L9 16m11 1 11-2M20 25l-8 6m8-3 9 5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="20" cy="5" r="2.5" fill="currentColor" />
        </svg>
      </span>
      <span className="brand-name">frenzy<span>adventures</span></span>
    </a>
  )
}

const footerDestinations = [
  { label: 'Lake Nakuru National Park', href: 'https://www.frenzyadventures.com/destination/lake-nakuru-national-park/' },
  { label: 'Ol Pejeta Conservancy', href: 'https://www.frenzyadventures.com/destination/ol-pejeta-conservancy/' },
  { label: 'Nairobi National Park', href: 'https://www.frenzyadventures.com/destination/nairobi-national-park/' },
  { label: 'Samburu National Park', href: 'https://www.frenzyadventures.com/destination/samburu-national-park/' },
  { label: 'Tsavo East National Park', href: 'https://www.frenzyadventures.com/destination/tsavo-national-park/' },
  { label: 'Amboseli National Park', href: 'https://www.frenzyadventures.com/destination/amboseli-national-park/' },
  { label: 'Maasai Mara National Reserve', href: 'https://www.frenzyadventures.com/destination/maasai-mara/' },
]

const footerSocialLinks = [
  { label: 'Facebook', shortLabel: 'f', href: 'https://www.facebook.com/' },
  { label: 'X', shortLabel: 'x', href: 'https://twitter.com/' },
  { label: 'LinkedIn', shortLabel: 'in', href: 'https://www.linkedin.com/' },
  { label: 'Instagram', shortLabel: 'ig', href: 'https://www.instagram.com/' },
]

function Footer({
  backHref,
  backLabel = 'Back to the beginning ↑',
}: {
  backHref: string
  backLabel?: string
}) {
  return (
    <footer className="site-footer">
      <div className="footer-main page-width">
        <div className="footer-brand">
          <Brand light homeHref="/" />
          <p>Kenya, experienced personally.<br />Journeys made with heart.</p>
          <p className="footer-description">Locally rooted tours, stays, and East African excursions.</p>
          <a className="footer-book-link" href="/safaris">Book a tour <ArrowIcon /></a>
        </div>
        <nav className="footer-column" aria-label="Quick links">
          <p className="footer-label">Quick links</p>
          <a href="/#about">About us</a>
          <a href="/#destinations">Destinations</a>
          <a href="/safaris">Tour packages</a>
          <a href="/#contact">Contact us</a>
        </nav>
        <div className="footer-column footer-contact">
          <p className="footer-label">Contact</p>
          <a href="tel:+254702317885">+254 702 317 885</a>
          <a href="mailto:bookings@frenzyadventures.com">bookings@frenzyadventures.com</a>
          <a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp us</a>
          <address>NSSF Building, 8th Floor, Room 24, Mombasa, Coast Province, Kenya · P.O. Box 80994 (80100)</address>
        </div>
        <nav className="footer-column footer-destinations" aria-label="Top destinations">
          <p className="footer-label">Top destinations</p>
          <div className="footer-destination-grid">
            {footerDestinations.map((destination) => (
              <a key={destination.label} href={destination.href} target="_blank" rel="noreferrer">
                {destination.label}
              </a>
            ))}
          </div>
        </nav>
      </div>
      <div className="footer-bottom page-width">
        <span className="footer-copyright">
          © {new Date().getFullYear()} Frenzy Adventures. All rights reserved.
        </span>
        <div className="footer-meta">
          <nav className="footer-socials" aria-label="Social media">
            {footerSocialLinks.map((social) => (
              <a key={social.label} href={social.href} aria-label={social.label} target="_blank" rel="noreferrer">
                {social.shortLabel}
              </a>
            ))}
          </nav>
          <div className="footer-legal" aria-label="Legal information">
            <span>Privacy policy</span>
            <span>Terms &amp; conditions</span>
          </div>
        </div>
        <a className="footer-back-link" href={backHref}>{backLabel}</a>
      </div>
    </footer>
  )
}

const safariCategoryLinks: Array<{ label: string; category: SafariCategory }> = [
  { label: 'Road safaris', category: 'Road safari' },
  { label: 'Air safari', category: 'Air safari' },
  { label: 'Safari & beach', category: 'Safari & beach' },
  { label: 'Beach stays', category: 'Beach stay' },
]

function safariFilterHref(filters: { category?: SafariCategory } = {}) {
  const params = new URLSearchParams()
  if (filters.category) params.set('category', filters.category)
  return params.size ? `/safaris?${params.toString()}` : '/safaris'
}

function getSafariFilterFromQuery<T extends string>(key: string, options: readonly T[]) {
  const value = new URLSearchParams(window.location.search).get(key)
  return options.find((option) => option === value) ?? null
}

function SafariNavigationMenu({ menuOpen, onNavigate }: { menuOpen: boolean; onNavigate: () => void }) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!menuOpen) setIsOpen(false)
  }, [menuOpen])

  useEffect(() => {
    function closeOnOutsideClick(event: PointerEvent) {
      if (event.target instanceof Node && !dropdownRef.current?.contains(event.target)) setIsOpen(false)
    }

    document.addEventListener('pointerdown', closeOnOutsideClick)
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick)
  }, [])

  function closeMenu() {
    setIsOpen(false)
    onNavigate()
  }

  return (
    <div
      className={`nav-dropdown${isOpen ? ' is-open' : ''}`}
      ref={dropdownRef}
      onBlur={(event) => {
        const nextTarget = event.relatedTarget
        if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) setIsOpen(false)
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setIsOpen(false)
          triggerRef.current?.focus()
        }
      }}
    >
      <button
        className="nav-dropdown-trigger"
        type="button"
        aria-expanded={isOpen}
        aria-controls="safari-filter-menu"
        onClick={() => setIsOpen((open) => !open)}
        ref={triggerRef}
      >
        Safari packages
        <svg className="nav-chevron" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="m2.5 4.5 3.5 3 3.5-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div className="nav-dropdown-menu" id="safari-filter-menu">
        <div className="nav-dropdown-intro">
          <div>
            <span>Plan your trip</span>
            <strong>Find your kind of wild.</strong>
          </div>
          <a href={safariFilterHref()} onClick={closeMenu}>View all safaris <ArrowIcon /></a>
        </div>
        <div className="nav-dropdown-grid">
          <div className="nav-dropdown-group">
            <p>By experience</p>
            {safariCategoryLinks.map((filter) => (
              <a key={filter.category} href={safariFilterHref({ category: filter.category })} onClick={closeMenu}>
                {filter.label}<ArrowIcon />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [destination, setDestination] = useState('Any destination')
  const [style, setStyle] = useState<SafariCategory | 'All experiences'>('All experiences')
  const [month, setMonth] = useState('')
  const [searched, setSearched] = useState(false)
  const [trips, setTrips] = useState<Trip[]>([])
  const [destinations, setDestinations] = useState<DestinationCard[]>([])
  const [totalTrips, setTotalTrips] = useState(0)
  const [loading, setLoading] = useState(true)
  const [apiError, setApiError] = useState('')
  const [retryCount, setRetryCount] = useState(0)
  const [heroSlideState, setHeroSlideState] = useState<{ active: number; previous: number | null }>({ active: 0, previous: null })
  const [heroAutoPlay, setHeroAutoPlay] = useState(true)
  const [heroHovered, setHeroHovered] = useState(false)
  const [heroFocused, setHeroFocused] = useState(false)
  const [heroPageVisible, setHeroPageVisible] = useState(true)
  const requestVersion = useRef(0)
  const activeHeroSlide = heroSlideState.active
  const previousHeroSlide = heroSlideState.previous
  const activeSlide = heroSlides[activeHeroSlide]

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotionPreference = () => {
      if (motionPreference.matches) setHeroAutoPlay(false)
    }

    updateMotionPreference()
    motionPreference.addEventListener('change', updateMotionPreference)
    return () => motionPreference.removeEventListener('change', updateMotionPreference)
  }, [])

  useEffect(() => {
    const updatePageVisibility = () => setHeroPageVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', updatePageVisibility)
    updatePageVisibility()
    return () => document.removeEventListener('visibilitychange', updatePageVisibility)
  }, [])

  useEffect(() => {
    if (!heroAutoPlay || heroHovered || heroFocused || !heroPageVisible) return

    const timer = window.setTimeout(() => {
      setHeroSlideState((current) => ({
        active: (current.active + 1) % heroSlides.length,
        previous: current.active,
      }))
    }, 7000)

    return () => window.clearTimeout(timer)
  }, [activeHeroSlide, heroAutoPlay, heroHovered, heroFocused, heroPageVisible])

  useEffect(() => {
    if (previousHeroSlide === null) return

    const timer = window.setTimeout(() => {
      setHeroSlideState((current) => (
        current.previous === previousHeroSlide ? { ...current, previous: null } : current
      ))
    }, 950)

    return () => window.clearTimeout(timer)
  }, [previousHeroSlide])

  useEffect(() => {
    const nextSlide = heroSlides[(activeHeroSlide + 1) % heroSlides.length]
    const image = new Image()
    image.src = nextSlide.image
  }, [activeHeroSlide])

  useEffect(() => {
    const controller = new AbortController()
    const requestId = ++requestVersion.current

    Promise.all([getSafaris({ limit: 6 }, controller.signal), getDestinations(controller.signal)])
      .then(([safaris, places]) => {
        setDestinations(places)
        if (requestId === requestVersion.current) {
          setTrips(safaris.items)
          setTotalTrips(safaris.total)
        }
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted && requestId === requestVersion.current) setApiError(getErrorMessage(error))
      })
      .finally(() => {
        if (!controller.signal.aborted && requestId === requestVersion.current) setLoading(false)
      })

    return () => controller.abort()
  }, [retryCount])

  async function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSearched(true)
    setLoading(true)
    setApiError('')
    const requestId = ++requestVersion.current

    try {
      const safaris = await getSafaris({
        ...(destination === 'Any destination' ? {} : { destination }),
        ...(style === 'All experiences' ? {} : { category: style }),
        limit: 6,
      })
      if (requestId === requestVersion.current) {
        setTrips(safaris.items)
        setTotalTrips(safaris.total)
      }
    } catch (error) {
      if (requestId === requestVersion.current) {
        setTrips([])
        setTotalTrips(0)
        setApiError(getErrorMessage(error))
      }
    } finally {
      if (requestId === requestVersion.current) setLoading(false)
    }

    document.getElementById('trips')?.scrollIntoView({ behavior: 'smooth' })
  }

  function closeMenu() {
    setMenuOpen(false)
  }

  function changeHeroSlide(direction: number) {
    setHeroSlideState((current) => ({
      active: (current.active + direction + heroSlides.length) % heroSlides.length,
      previous: current.active,
    }))
  }

  return (
    <>
      <div className="announcement">
        <span className="announcement-dot" />
        <span>Locally rooted. Wildly unforgettable.</span>
        <a href="#about">Meet your Kenya safari team <ArrowIcon /></a>
      </div>

      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
          </button>
          <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
            <SafariNavigationMenu menuOpen={menuOpen} onNavigate={closeMenu} />
            <a href="#destinations" onClick={closeMenu}>Destinations</a>
            <a href="#about" onClick={closeMenu}>Our story</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
            <a className="nav-cta" href={whatsapp} target="_blank" rel="noreferrer">
              Plan your safari <ArrowIcon />
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section
          className="hero"
          id="home"
          aria-roledescription="carousel"
          aria-label="Featured Kenya safari experiences"
          onMouseEnter={() => setHeroHovered(true)}
          onMouseLeave={() => setHeroHovered(false)}
          onFocusCapture={() => setHeroFocused(true)}
          onBlurCapture={(event) => {
            const nextTarget = event.relatedTarget
            if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) setHeroFocused(false)
          }}
        >
          {previousHeroSlide !== null && (
            <div
              key={`previous-${activeHeroSlide}`}
              className="hero-image hero-image-previous"
              style={{ backgroundImage: `url("${heroSlides[previousHeroSlide].image}")` }}
              aria-hidden="true"
            />
          )}
          <div
            key={`active-${activeHeroSlide}`}
            className="hero-image hero-image-active"
            style={{ backgroundImage: `url("${activeSlide.image}")` }}
            role="img"
            aria-label={activeSlide.imageAlt}
          />
          <div className="hero-shade" />
          <div className="hero-content page-width">
            <div className="hero-copy-slide" key={activeHeroSlide}>
              <p className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> {activeSlide.eyebrow}</p>
              <h1>{activeSlide.titleLineOne}<br />{activeSlide.titleLineTwo} <em>{activeSlide.titleEmphasis}</em></h1>
              <p className="hero-copy">{activeSlide.description}</p>
              <div className="hero-actions">
                <a className="button button-gold" href="#trips">Find your safari <ArrowIcon /></a>
                <a className="text-link hero-text-link" href="#about"><span className="hero-secondary-mark" aria-hidden="true">✳</span> Meet your local team</a>
              </div>
              <div className="hero-caption">
                <span className="caption-rule" /> {activeSlide.location} <span className="caption-separator">/</span> {activeSlide.coordinates}
              </div>
            </div>
          </div>
          <div className="hero-side-note">MADE FOR THE MOMENTS THAT STAY</div>
          <a className="scroll-cue" href="#trips" aria-label="Scroll to safari packages"><span /> Scroll to explore</a>
          <div className="hero-carousel-controls">
            <button type="button" className="hero-carousel-button hero-carousel-arrow" aria-label="Previous featured experience" onClick={() => changeHeroSlide(-1)}>
              <ArrowIcon />
            </button>
            <span className="hero-slide-count" aria-hidden="true">
              <strong>{String(activeHeroSlide + 1).padStart(2, '0')}</strong> / {String(heroSlides.length).padStart(2, '0')}
            </span>
            <div className="hero-slide-indicators" role="group" aria-label="Choose a featured experience">
              {heroSlides.map((slide, index) => (
                <button
                  type="button"
                  key={slide.image}
                  className={`hero-slide-indicator${activeHeroSlide === index ? ' is-active' : ''}`}
                  aria-label={`Show slide ${index + 1}: ${slide.eyebrow}`}
                  aria-current={activeHeroSlide === index ? 'true' : undefined}
                  onClick={() => setHeroSlideState((current) => (
                    current.active === index ? current : { active: index, previous: current.active }
                  ))}
                />
              ))}
            </div>
            <button type="button" className="hero-carousel-button hero-carousel-arrow" aria-label="Next featured experience" onClick={() => changeHeroSlide(1)}>
              <ArrowIcon />
            </button>
            <button
              type="button"
              className="hero-carousel-button hero-carousel-play"
              aria-label={heroAutoPlay ? 'Pause slideshow' : 'Play slideshow'}
              aria-pressed={!heroAutoPlay}
              onClick={() => setHeroAutoPlay((playing) => !playing)}
            >
              <span aria-hidden="true">{heroAutoPlay ? 'Ⅱ' : '▶'}</span>
            </button>
          </div>
        </section>

        <section className="search-wrap page-width" aria-label="Find a safari">
          <form className="search-panel" onSubmit={handleSearch}>
            <label className="search-field">
              <span className="field-icon field-pin" aria-hidden="true">⌖</span>
              <span className="field-copy">
                <span className="field-label">Where to?</span>
                <select value={destination} onChange={(event) => setDestination(event.target.value)} aria-label="Choose a destination">
                  <option>Any destination</option>
                  <option>Maasai Mara</option>
                  <option>Tsavo</option>
                  <option>Amboseli</option>
                  <option>Kenya coast</option>
                </select>
              </span>
            </label>
            <label className="search-field">
              <span className="field-icon field-compass" aria-hidden="true">✳</span>
              <span className="field-copy">
                <span className="field-label">Your kind of trip</span>
                <select
                  value={style}
                  onChange={(event) => setStyle(event.target.value as SafariCategory | 'All experiences')}
                  aria-label="Choose a trip style"
                >
                  <option>All experiences</option>
                  <option>Road safari</option>
                  <option>Air safari</option>
                  <option>Safari &amp; beach</option>
                  <option>Beach stay</option>
                </select>
              </span>
            </label>
            <label className="search-field search-date">
              <span className="field-icon field-calendar" aria-hidden="true">▦</span>
              <span className="field-copy">
                <span className="field-label">When are you going?</span>
                <input aria-label="Choose a travel month" type="month" value={month} onChange={(event) => setMonth(event.target.value)} />
              </span>
            </label>
            <button className="button search-button" type="submit"><span>Explore trips</span><ArrowIcon /></button>
          </form>
          {searched && !loading && !apiError && (
            <p className="search-feedback" role="status">
              {totalTrips
                ? `${totalTrips} ${totalTrips === 1 ? 'journey' : 'journeys'} to explore${month ? ` — ${new Date(`${month}-01`).toLocaleDateString('en', { month: 'long', year: 'numeric' })} selected.` : '.'}`
                : 'No exact matches yet. Try another destination or ask us to tailor a journey.'}
            </p>
          )}
        </section>

        <section className="trust-strip page-width" aria-label="Why travel with Frenzy Adventures">
          <p>GOOD TRAVEL STARTS WITH GOOD PEOPLE</p>
          <div className="trust-items">
            <span><span className="trust-icon">✳</span> Kenyan-owned &amp; locally led</span>
            <span><span className="trust-icon">↗</span> Tailor-made, never one-size-fits-all</span>
            <span><span className="trust-icon">♡</span> Thoughtful travel, lasting memories</span>
          </div>
        </section>

        <section className="section trips-section" id="trips">
          <div className="page-width">
            <div className="section-heading trips-heading">
              <div>
                <p className="eyebrow"><span className="eyebrow-line" /> A good place to begin</p>
                <h2>Find your kind<br className="mobile-break" /> of <em>adventure.</em></h2>
              </div>
              <p className="section-intro">A few much-loved ways to explore. Every itinerary can be made your own, right down to the little details.</p>
            </div>

            {loading ? (
              <p className="api-state" role="status">Loading safari journeys…</p>
            ) : apiError ? (
              <div className="api-state" role="alert">
                <p>We couldn’t load safari journeys: {apiError}</p>
                <button className="text-link" type="button" onClick={() => setRetryCount((count) => count + 1)}>Try again</button>
              </div>
            ) : trips.length > 0 ? (
              <div className="trip-grid">
                {trips.map((trip) => (
                  <article className={`trip-card${trip.featured ? ' trip-featured' : ''}`} key={trip.slug}>
                    <a className="trip-image-link" href={trip.url} {...safariLinkAttributes(trip.url)} aria-label={`View ${trip.title}`}>
                      <img className="trip-image" src={trip.image} alt={trip.imageAlt} loading="lazy" />
                      <span className="trip-tag">{trip.category}</span>
                      <span className="trip-image-arrow"><ArrowIcon diagonal /></span>
                    </a>
                    <div className="trip-body">
                      <div className="trip-meta"><span>{trip.days}</span><span className="meta-dot" /><span>{trip.place}</span></div>
                      <h3><a href={trip.url} {...safariLinkAttributes(trip.url)}>{trip.title}</a></h3>
                      <div className="trip-foot">
                        <span className="trip-price">{trip.price}</span>
                        <a className="trip-details" href={trip.url} {...safariLinkAttributes(trip.url)}>The details <ArrowIcon /></a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-results">
                <p>That exact combination is a little off the beaten track.</p>
                <a className="text-link" href={whatsapp} target="_blank" rel="noreferrer">Let’s build it together <ArrowIcon /></a>
              </div>
            )}
            {!loading && !apiError && totalTrips > trips.length && (
              <div className="section-bottom">
                <p>More ways to make the wild yours.</p>
                <a className="button button-outline" href="/safaris">See all safari packages <ArrowIcon /></a>
              </div>
            )}
          </div>
        </section>

        <section className="destination-section" id="destinations">
          <div className="page-width">
            <div className="section-heading destination-heading">
              <div>
                <p className="eyebrow"><span className="eyebrow-line" /> A country of many worlds</p>
                <h2>Everywhere has<br />a <em>story.</em></h2>
              </div>
              <div className="destination-intro">
                <p>From the red earth of Tsavo to the great sweep of the Mara, Kenya is full of places that stay with you. Start dreaming.</p>
                <a className="text-link" href={whatsapp} target="_blank" rel="noreferrer">Ask a local expert <ArrowIcon /></a>
              </div>
            </div>
            <div className="destination-grid">
              {destinations.map((place, index) => (
                <a
                  className={`destination-card ${place.className}`}
                  href={whatsappFor(`Hello Frenzy Adventures, I'd love to explore ${place.name}.`)}
                  target="_blank"
                  rel="noreferrer"
                  key={place.name}
                >
                  <img src={place.image} alt={place.imageAlt} loading="lazy" />
                  <span className="destination-number">0{index + 1}</span>
                  <span className="destination-card-content">
                    <span className="destination-detail">{place.detail}</span>
                    <span className="destination-name">{place.name}<ArrowIcon diagonal /></span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-content">
            <p className="eyebrow"><span className="eyebrow-line" /> About Frenzy Adventures</p>
            <h2>Who We Are</h2>
            <p className="about-copy">Frenzy Adventures Limited is a Kenya-based tour and travel operator, fully registered under Kenyan law, specialising in East African travel experiences. We offer hotel accommodation, sightseeing, budget and luxury safari packages, region-wide excursions, and tailor-made travel solutions.</p>
            <div className="about-principles">
              <article className="about-principle">
                <h3>Vision</h3>
                <p>To become the leading tour company in East Africa, recognised for outstanding service delivery, quality, value, and memorable experiences.</p>
              </article>
              <article className="about-principle">
                <h3>Mission</h3>
                <p>To serve every client with a passion that creates lifelong memories through professional, personalised travel services at competitive prices and with outstanding value.</p>
              </article>
              <article className="about-principle">
                <h3>Customer Oriented</h3>
                <p>We are dedicated to delivering personalised, safe, and unforgettable experiences. Customer satisfaction is our priority, and we strive to exceed expectations with friendly, professional service. Your adventure is our passion.</p>
              </article>
              <article className="about-principle">
                <h3>Core Values</h3>
                <p>Integrity <span aria-hidden="true">•</span> Personalisation <span aria-hidden="true">•</span> Quality <span aria-hidden="true">•</span> Value for money <span aria-hidden="true">•</span> Sustainable tourism</p>
              </article>
            </div>
            <div className="about-signoff">
              <span className="signoff-mark">✳</span>
              <span><strong>Explore. Experience. Remember.</strong><small>That’s the Frenzy way.</small></span>
            </div>
            <a className="text-link about-link" href="/safaris">Explore our safari packages <ArrowIcon /></a>
          </div>
          <div className="about-visual">
            <div className="about-image-wrap">
              <img src={`${media}/2025/12/girraffe.jpg`} alt="A giraffe standing tall in Kenya's open savannah" loading="lazy" />
              <div className="about-image-note"><span>01</span> Explore Kenya with us</div>
            </div>
            <div className="about-image-secondary">
              <img src={`${media}/2025/12/masaai-mara.jpg`} alt="Wildlife and open plains in the Maasai Mara" loading="lazy" />
            </div>
            <div className="about-stat-card">
              <strong>2.5K+</strong>
              <span>Successful tours</span>
            </div>
          </div>
        </section>

        <section className="closing-cta" id="contact">
          <div className="closing-image" />
          <div className="closing-overlay" />
          <div className="closing-content">
            <p className="eyebrow"><span className="eyebrow-line" /> Your story starts here</p>
            <h2>So, where will<br />the wild take <em>you?</em></h2>
            <p>Share a little about the trip you have in mind. We’ll take it from there.</p>
            <a className="button button-gold" href={whatsapp} target="_blank" rel="noreferrer">Let’s plan something wild <ArrowIcon /></a>
            <a className="closing-email" href="mailto:bookings@frenzyadventures.com">bookings@frenzyadventures.com</a>
          </div>
        </section>
      </main>

      <Footer backHref="#home" />

      <a className="whatsapp-float" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with Frenzy Adventures on WhatsApp">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L3 20l1.2-4.9a8.2 8.2 0 1 1 16-3.4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M8.2 7.8c.2-.4.4-.4.7-.4h.4c.2 0 .4.1.5.4l.7 1.6c.1.3.1.5-.1.7l-.5.6c-.2.2-.2.4 0 .7.5.9 1.3 1.7 2.2 2.2.3.2.5.2.7 0l.6-.7c.2-.2.4-.3.7-.2l1.5.7c.3.1.4.3.4.5 0 .3-.2 1.2-.8 1.6-.6.5-1.3.7-2 .5-1.2-.3-2.7-1-4-2.3-1.1-1.1-2-2.5-2.3-3.5-.3-.8 0-1.6.4-2.1Z" fill="currentColor" />
        </svg>
      </a>
    </>
  )
}

function SafarisPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<SafariCategory | 'All styles'>(() => (
    getSafariFilterFromQuery('category', safariCategories) ?? 'All styles'
  ))
  const [destination, setDestination] = useState('Any destination')
  const [trips, setTrips] = useState<Trip[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [categories, setCategories] = useState<SafariCategory[]>([...safariCategories])
  const [availableDestinations, setAvailableDestinations] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [apiError, setApiError] = useState('')
  const [filtersError, setFiltersError] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    document.title = 'All Kenya Safaris | Frenzy Adventures'
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    setFiltersError('')

    getSafariFilters(controller.signal)
      .then(({ data }) => {
        setCategories(data.categories)
        setAvailableDestinations(data.destinations)
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) setFiltersError(getErrorMessage(error))
      })

    return () => controller.abort()
  }, [retryCount])

  useEffect(() => {
    const controller = new AbortController()
    const timeout = window.setTimeout(() => {
      setLoading(true)
      setApiError('')

      getSafaris({
        ...(query.trim() ? { q: query.trim() } : {}),
        ...(category === 'All styles' ? {} : { category }),
        ...(destination === 'Any destination' ? {} : { destination }),
        page,
        limit: 24,
      }, controller.signal)
        .then((response) => {
          setTrips(response.items)
          setTotal(response.total)
          setTotalPages(response.totalPages)
        })
        .catch((error: unknown) => {
          if (!controller.signal.aborted) {
            setTrips([])
            setTotal(0)
            setApiError(getErrorMessage(error))
          }
        })
        .finally(() => {
          if (!controller.signal.aborted) setLoading(false)
        })
    }, query ? 250 : 0)

    return () => {
      window.clearTimeout(timeout)
      controller.abort()
    }
  }, [category, destination, page, query, retryCount])

  function clearFilters() {
    setQuery('')
    setCategory('All styles')
    setDestination('Any destination')
    setPage(1)
  }

  return (
    <>
      <div className="announcement">
        <span className="announcement-dot" />
        <span>Locally rooted. Wildly unforgettable.</span>
        <a href="/#about">Meet your Kenya safari team <ArrowIcon /></a>
      </div>
      <header className="site-header">
        <div className="header-inner">
          <Brand homeHref="/" />
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
          </button>
          <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
            <SafariNavigationMenu menuOpen={menuOpen} onNavigate={() => setMenuOpen(false)} />
            <a href="/#destinations" onClick={() => setMenuOpen(false)}>Destinations</a>
            <a href="/#about" onClick={() => setMenuOpen(false)}>Our story</a>
            <a href="/#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            <a className="nav-cta" href={whatsapp} target="_blank" rel="noreferrer">
              Plan your safari <ArrowIcon />
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="catalog-hero">
          <div className="page-width">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <a href="/">Home</a><span>/</span><span aria-current="page">Safari packages</span>
            </nav>
            <p className="eyebrow"><span className="eyebrow-line" /> A little more wild, your way</p>
            <h1>Find your next<br /><em>great escape.</em></h1>
            <p className="catalog-hero-copy">Browse the journeys, wild places, and coast-to-savannah escapes we love sharing.</p>
          </div>
        </section>

        <section className="catalog-section page-width" aria-labelledby="catalog-title">
          <div className="catalog-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> The full collection</p>
              <h2 id="catalog-title">Safari packages</h2>
            </div>
            <p>Find a trip that feels like you. Then let our local team make it yours.</p>
          </div>

          <div className="catalog-toolbar">
            <label className="catalog-search">
              <span aria-hidden="true">⌕</span>
              <input
                type="search"
                placeholder="Search trips or places"
                aria-label="Search trips or places"
                value={query}
                onChange={(event) => {
                  setPage(1)
                  setQuery(event.target.value)
                }}
              />
            </label>
            <label className="catalog-select">
              <span>Travel style</span>
              <select
                aria-label="Filter by travel style"
                value={category}
                onChange={(event) => {
                  setPage(1)
                  setCategory(event.target.value as SafariCategory | 'All styles')
                }}
              >
                <option>All styles</option>
                {categories.map((style) => <option key={style}>{style}</option>)}
              </select>
            </label>
            <label className="catalog-select">
              <span>Destination</span>
              <select
                aria-label="Filter by destination"
                value={destination}
                onChange={(event) => {
                  setPage(1)
                  setDestination(event.target.value)
                }}
              >
                <option>Any destination</option>
                {availableDestinations.map((place) => <option key={place}>{place}</option>)}
              </select>
            </label>
            {(query || category !== 'All styles' || destination !== 'Any destination') && (
              <button className="catalog-reset" type="button" onClick={clearFilters}>Clear filters</button>
            )}
          </div>

          {filtersError && !apiError && (
            <div className="api-state" role="status">
              <p>Safari filters could not be loaded: {filtersError}</p>
              <button className="text-link" type="button" onClick={() => setRetryCount((count) => count + 1)}>Retry filters</button>
            </div>
          )}

          <div className="catalog-results" aria-live="polite">
            <span>{loading || apiError ? '—' : `${total} ${total === 1 ? 'journey' : 'journeys'}`}</span>
            <span>Thoughtful trips, made for the way you travel</span>
          </div>

          {loading ? (
            <p className="api-state" role="status">Loading safari journeys…</p>
          ) : apiError ? (
            <div className="api-state" role="alert">
              <p>We couldn’t load safari journeys: {apiError}</p>
              <button className="text-link" type="button" onClick={() => setRetryCount((count) => count + 1)}>Try again</button>
            </div>
          ) : trips.length ? (
            <div className="catalog-grid">
              {trips.map((trip) => (
                <article className="trip-card catalog-card" key={trip.slug}>
                  <a className="trip-image-link" href={trip.url} {...safariLinkAttributes(trip.url)} aria-label={`View ${trip.title}`}>
                    <img className="trip-image" src={trip.image} alt={trip.imageAlt} loading="lazy" />
                    <span className="trip-tag">{trip.category}</span>
                    <span className="trip-image-arrow"><ArrowIcon diagonal /></span>
                  </a>
                  <div className="trip-body">
                    <div className="trip-meta"><span>{trip.days}</span><span className="meta-dot" /><span>{trip.place}</span></div>
                    <h3><a href={trip.url} {...safariLinkAttributes(trip.url)}>{trip.title}</a></h3>
                    <div className="trip-foot">
                      <span className="trip-price">{trip.price}</span>
                      <a className="trip-details" href={trip.url} {...safariLinkAttributes(trip.url)}>View safari <ArrowIcon /></a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-results">
              <p>No trips match those filters yet. Try another destination or travel style.</p>
              <button className="text-link catalog-empty-reset" type="button" onClick={clearFilters}>
                Show all safaris <ArrowIcon />
              </button>
            </div>
          )}

          {!loading && !apiError && totalPages > 1 && (
            <nav className="catalog-pagination" aria-label="Safari pages">
              <button type="button" disabled={page <= 1} onClick={() => setPage((current) => current - 1)}>Previous</button>
              <span>Page {page} of {totalPages}</span>
              <button type="button" disabled={page >= totalPages} onClick={() => setPage((current) => current + 1)}>Next</button>
            </nav>
          )}
        </section>

        <section className="catalog-cta">
          <div className="page-width catalog-cta-inner">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> Made around you</p>
              <h2>Don’t see your kind<br />of <em>wild?</em></h2>
            </div>
            <div>
              <p>Tell us what you’re dreaming of and our Kenya-based team will help shape the right journey.</p>
              <a className="button button-gold" href={whatsapp} target="_blank" rel="noreferrer">Plan a tailor-made trip <ArrowIcon /></a>
            </div>
          </div>
        </section>
      </main>

      <Footer backHref="#catalog-title" />
      <a className="whatsapp-float" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with Frenzy Adventures on WhatsApp">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L3 20l1.2-4.9a8.2 8.2 0 1 1 16-3.4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M8.2 7.8c.2-.4.4-.4.7-.4h.4c.2 0 .4.1.5.4l.7 1.6c.1.3.1.5-.1.7l-.5.6c-.2.2-.2.4 0 .7.5.9 1.3 1.7 2.2 2.2.3.2.5.2.7 0l.6-.7c.2-.2.4-.3.7-.2l1.5.7c.3.1.4.3.4.5 0 .3-.2 1.2-.8 1.6-.6.5-1.3.7-2 .5-1.2-.3-2.7-1-4-2.3-1.1-1.1-2-2.5-2.3-3.5-.3-.8 0-1.6.4-2.1Z" fill="currentColor" />
        </svg>
      </a>
    </>
  )
}

function SafariBookingForm({ safari }: { safari: SafariDetail }) {
  const [submitting, setSubmitting] = useState(false)
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const fields = new FormData(form)
    const name = fields.get('name')
    const email = fields.get('email')
    const phone = fields.get('phone')
    const message = fields.get('message')

    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof phone !== 'string' ||
      typeof message !== 'string'
    ) {
      setFeedback({ type: 'error', message: 'Please complete all booking form fields and try again.' })
      return
    }

    setSubmitting(true)
    setFeedback(null)

    try {
      await submitSafariInquiry({
        name,
        email,
        phone,
        safariSlug: safari.slug,
        message,
        consentToContact: true,
      })
      form.reset()
      setFeedback({ type: 'success', message: 'Thanks for your enquiry. Your request has been received.' })
    } catch (error: unknown) {
      setFeedback({ type: 'error', message: getErrorMessage(error) })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="safari-booking-card" aria-labelledby="safari-booking-title">
      <p className="eyebrow"><span className="eyebrow-line" /> Start planning</p>
      <h2 id="safari-booking-title">Book Your Tour</h2>
      <p className="safari-booking-intro">Share your details and our team will follow up about {safari.title}.</p>
      <form className="safari-booking-form" onSubmit={handleSubmit}>
        <div className="safari-booking-field">
          <label htmlFor="booking-name">Full Name <span aria-hidden="true">*</span></label>
          <input
            id="booking-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Enter your full name"
            minLength={2}
            maxLength={100}
            required
          />
        </div>
        <div className="safari-booking-field">
          <label htmlFor="booking-email">Email Address <span aria-hidden="true">*</span></label>
          <input
            id="booking-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Enter your email address"
            maxLength={254}
            required
          />
        </div>
        <div className="safari-booking-field">
          <label htmlFor="booking-phone">Phone Number <span aria-hidden="true">*</span></label>
          <input
            id="booking-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="Enter your phone number"
            minLength={7}
            maxLength={32}
            required
          />
        </div>
        <div className="safari-booking-field safari-booking-message-field">
          <label htmlFor="booking-message">Write Your Message <span aria-hidden="true">*</span></label>
          <textarea
            id="booking-message"
            name="message"
            rows={5}
            minLength={5}
            maxLength={2000}
            placeholder="Tell us your preferred dates, group size, or any questions."
            required
          />
        </div>
        <label className="safari-booking-consent">
          <input name="consent" type="checkbox" required />
          <span>I agree to be contacted about this enquiry.</span>
        </label>
        {feedback && (
          <p className={`safari-booking-feedback ${feedback.type}`} role={feedback.type === 'error' ? 'alert' : 'status'}>
            {feedback.message}
          </p>
        )}
        <button className="button button-gold safari-booking-submit" type="submit" disabled={submitting}>
          {submitting ? 'Sending…' : 'Submit Now'} <ArrowIcon />
        </button>
      </form>
    </section>
  )
}

function SafariDetailPage({ slug }: { slug: string }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [safari, setSafari] = useState<SafariDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError('')

    getSafari(slug, controller.signal)
      .then(setSafari)
      .catch((requestError: unknown) => {
        if (!controller.signal.aborted) setError(getErrorMessage(requestError))
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
  }, [retryCount, slug])

  useEffect(() => {
    document.title = safari ? `${safari.title} | Frenzy Adventures` : 'Safari details | Frenzy Adventures'
  }, [safari])

  const coverImage = safari?.images.find((image) => image.isCover) ?? safari?.images[0]
  const bookingLink = safari
    ? whatsappFor(`Hello Frenzy Adventures, I’d like to enquire about the ${safari.title}.`)
    : whatsapp

  return (
    <>
      <div className="announcement">
        <span className="announcement-dot" />
        <span>Locally rooted. Wildly unforgettable.</span>
        <a href="/#about">Meet your Kenya safari team <ArrowIcon /></a>
      </div>
      <header className="site-header">
        <div className="header-inner">
          <Brand homeHref="/" />
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
          </button>
          <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
            <a href="/safaris" onClick={() => setMenuOpen(false)}>Safari packages</a>
            <a href="/#destinations" onClick={() => setMenuOpen(false)}>Destinations</a>
            <a href="/#about" onClick={() => setMenuOpen(false)}>Our story</a>
            <a href="/#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            <a className="nav-cta" href={whatsapp} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>
              Plan your safari <ArrowIcon />
            </a>
          </nav>
        </div>
      </header>

      <main>
        {loading ? (
          <section className="page-width safari-detail-state" role="status">Loading safari details…</section>
        ) : error ? (
          <section className="page-width safari-detail-state" role="alert">
            <p>We couldn’t load this safari: {error}</p>
            <button className="text-link" type="button" onClick={() => setRetryCount((count) => count + 1)}>Try again</button>
            <a className="text-link" href="/safaris">Back to safari packages <ArrowIcon /></a>
          </section>
        ) : safari ? (
          <>
            <section className="safari-detail-hero">
              {coverImage && <img className="safari-detail-cover" src={coverImage.url} alt={coverImage.altText} />}
              <div className="safari-detail-shade" />
              <div className="page-width safari-detail-hero-content">
                <nav className="breadcrumbs" aria-label="Breadcrumb">
                  <a href="/">Home</a><span>/</span><a href="/safaris">Safari packages</a><span>/</span>
                  <span aria-current="page">{safari.title}</span>
                </nav>
                <p className="eyebrow"><span className="eyebrow-line" /> {safari.category} · {safari.days}</p>
                <h1>{safari.title}</h1>
                <p className="safari-detail-place">{safari.place}</p>
              </div>
            </section>

            <section className="safari-detail-content page-width">
              <div className="safari-detail-grid">
                <div className="safari-detail-main">
                  <section className="safari-detail-intro">
                    <p className="eyebrow"><span className="eyebrow-line" /> The journey</p>
                    <h2>{safari.days} in the wild.</h2>
                    <p>{safari.summary || 'Get in touch with our local team to tailor this safari to your plans.'}</p>
                  </section>

                  {safari.itinerary.length > 0 && (
                    <section className="safari-itinerary" aria-labelledby="itinerary-title">
                      <p className="eyebrow"><span className="eyebrow-line" /> Day by day</p>
                      <h2 id="itinerary-title">Your itinerary</h2>
                      <div className="safari-itinerary-list">
                        {safari.itinerary.map((day) => (
                          <article className="safari-day" key={day.day}>
                            <span className="safari-day-number">DAY {String(day.day).padStart(2, '0')}</span>
                            <div>
                              <h3>{day.title}</h3>
                              <p>{day.description}</p>
                              {day.accommodation && <p className="safari-accommodation">Overnight: {day.accommodation}</p>}
                            </div>
                          </article>
                        ))}
                      </div>
                    </section>
                  )}

                  {safari.pricingOptions.length > 0 && (
                    <section className="safari-pricing" aria-labelledby="safari-pricing-title">
                      <p className="eyebrow"><span className="eyebrow-line" /> Seasonal rates</p>
                      <h2 id="safari-pricing-title">Pricing options</h2>
                      <p className="safari-pricing-note">Rates are per person sharing and vary by group size, season, vehicle, and accommodation where listed.</p>
                      <div className="safari-pricing-table-wrap">
                        <table aria-label="Safari pricing options">
                          <thead>
                            <tr>
                              <th scope="col">Group</th>
                              <th scope="col">Vehicle</th>
                              <th scope="col">Accommodation</th>
                              <th scope="col">Season</th>
                              <th scope="col">Price per person</th>
                            </tr>
                          </thead>
                          <tbody>
                            {safari.pricingOptions.map((option, index) => (
                              <tr key={`${option.vehicle ?? ''}-${option.accommodation ?? ''}-${option.travelers}-${option.season ?? ''}-${index}`}>
                                <td>{option.travelers} people</td>
                                <td>{option.vehicle ?? '—'}</td>
                                <td>{option.accommodation ?? '—'}</td>
                                <td>{option.season ?? '—'}</td>
                                <td>{formatCurrency(option.pricePerPerson, option.currency)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </section>
                  )}

                  {(safari.inclusions.length > 0 || safari.exclusions.length > 0) && (
                    <section className="safari-inclusions">
                      {safari.inclusions.length > 0 && (
                        <div>
                          <h2>Included</h2>
                          <ul>{safari.inclusions.map((item) => <li key={item}>{item}</li>)}</ul>
                        </div>
                      )}
                      {safari.exclusions.length > 0 && (
                        <div>
                          <h2>Not included</h2>
                          <ul>{safari.exclusions.map((item) => <li key={item}>{item}</li>)}</ul>
                        </div>
                      )}
                    </section>
                  )}
                  <SafariBookingForm safari={safari} />
                </div>

                <aside className="safari-detail-sidebar">
                  {(safari.pricingTiers.length > 0 || safari.pricingOptions.length > 0) && (
                    <section className="safari-price-card" aria-labelledby="safari-prices-title">
                      <p className="eyebrow"><span className="eyebrow-line" /> Safari rates</p>
                      {safari.pricingOptions.length > 0 ? (
                        <>
                          <h2 id="safari-prices-title">
                            From {formatCurrency(
                              Math.min(...safari.pricingOptions.map((option) => option.pricePerPerson)),
                              safari.pricingOptions[0].currency,
                            )}
                          </h2>
                          <p className="safari-price-note">Per person sharing. Rates vary by season, vehicle, and accommodation; see the full options for details.</p>
                        </>
                      ) : (
                        <>
                          <h2 id="safari-prices-title">Price per person</h2>
                          <table>
                            <thead><tr><th scope="col">Group size</th><th scope="col">Each</th></tr></thead>
                            <tbody>
                              {safari.pricingTiers.map((tier) => (
                                <tr key={tier.travelers}>
                                  <td>{tier.travelers} {tier.travelers === 1 ? 'person' : 'people'}</td>
                                  <td>{formatCurrency(tier.pricePerPerson, tier.currency)}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                          <p className="safari-price-note">Rates shown per person in USD. Contact us to confirm availability and final pricing.</p>
                        </>
                      )}
                      <a className="button button-gold safari-booking-button" href={bookingLink} target="_blank" rel="noreferrer">
                        Ask about this safari <ArrowIcon />
                      </a>
                    </section>
                  )}
                  {safari.externalUrl && (
                    <a className="safari-source-link" href={safari.externalUrl} target="_blank" rel="noreferrer">
                      View the original safari listing <ArrowIcon diagonal />
                    </a>
                  )}
                </aside>
              </div>
            </section>
          </>
        ) : null}
      </main>

      <Footer backHref="/safaris" backLabel="Back to safari packages ↑" />
      <a className="whatsapp-float" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with Frenzy Adventures on WhatsApp">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L3 20l1.2-4.9a8.2 8.2 0 1 1 16-3.4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M8.2 7.8c.2-.4.4-.4.7-.4h.4c.2 0 .4.1.5.4l.7 1.6c.1.3.1.5-.1.7l-.5.6c-.2.2-.2.4 0 .7.5.9 1.3 1.7 2.2 2.2.3.2.5.2.7 0l.6-.7c.2-.2.4-.3.7-.2l1.5.7c.3.1.4.3.4.5 0 .3-.2 1.2-.8 1.6-.6.5-1.3.7-2 .5-1.2-.3-2.7-1-4-2.3-1.1-1.1-2-2.5-2.3-3.5-.3-.8 0-1.6.4-2.1Z" fill="currentColor" />
        </svg>
      </a>
    </>
  )
}

function App() {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/'
  if (pathname === '/safaris') return <SafarisPage />
  if (pathname.startsWith('/safaris/')) return <SafariDetailPage slug={pathname.slice('/safaris/'.length)} />
  return <HomePage />
}

export default App
