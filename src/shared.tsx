
import { useEffect, useState } from 'react'
import { useCart } from './cart'

// =========================================
// ICON COMPONENT
// =========================================

export const Icon = ({
  d,
  size = 20,
}: {
  d: string
  size?: number
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
)

// =========================================
// ICON COLLECTION
// =========================================

export const icons = {
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3',
  user: 'M20 21a8 8 0 0 0-16 0M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  bag: 'M5 8h14l-1 12H6L5 8zM9 8V6a3 3 0 0 1 6 0v2',
  heart: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',
  arrow: 'M4 12h16M14 6l6 6-6 6',
  menu: 'M4 8h16M4 16h16',
  close: 'M5 5l14 14M19 5L5 19',
}

// =========================================
// NAVIGATION LINKS
// =========================================

const links: [string, string][] = [
  ['Shop', '#/shop'],
  ['Skincare', '#/shop'],
  ['Rituals', '#ritual'],
  ['Our Story', '#story'],
  ['Journal', '#journal'],
]

// =========================================
// HEADER COMPONENT
// =========================================

export function Header() {
  const { count } = useCart()
  const [open, setOpen] = useState(false)

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // Close mobile menu with Escape key
  useEffect(() => {
    if (!open) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-50 bg-ivory/95 backdrop-blur border-b border-sand">

      {/* Announcement Bar */}

      <div className="bg-ink text-ivory text-[10px] lg:text-[11px] tracking-[0.2em] uppercase text-center py-2.5">
        <span className="lg:hidden">
          Free shipping over $75
        </span>

        <span className="hidden lg:inline">
          Complimentary shipping over $75 &nbsp;·&nbsp; Three samples with every order
        </span>
      </div>

      {/* Main Navigation */}

      <div className="mx-auto max-w-[1440px] px-5 lg:px-16 h-[60px] lg:h-[84px] grid grid-cols-[1fr_auto_1fr] lg:grid-cols-3 items-center">

        {/* Mobile Menu Button */}

        <button
          className="lg:hidden justify-self-start -ml-2 w-10 h-10 grid place-items-center"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(true)}
        >
          <Icon d={icons.menu} size={24} />
        </button>

        {/* Desktop Navigation */}

        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-6 text-[11px] tracking-[0.14em] uppercase whitespace-nowrap"
        >
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="hover:text-taupe transition-colors duration-300"
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Brand Logo */}

        <a
          href="#/"
          aria-label="LUMIÈRE Home"
          className="justify-self-center font-serif text-[22px] lg:text-[30px] tracking-[0.3em] lg:tracking-[0.32em] pl-[0.3em]"
        >
          LUMIÈRE
        </a>

        {/* Header Actions */}

        <div className="flex gap-1 lg:gap-6 justify-self-end items-center -mr-2 lg:mr-0">

          <button
            aria-label="Search"
            className="w-10 h-10 lg:w-auto lg:h-auto grid place-items-center hover:text-taupe transition-colors"
          >
            <Icon d={icons.search} />
          </button>

          <button
            aria-label="Account"
            className="hidden lg:block hover:text-taupe transition-colors"
          >
            <Icon d={icons.user} />
          </button>

          <button
            aria-label="Wishlist"
            className="hidden lg:block hover:text-taupe transition-colors"
          >
            <Icon d={icons.heart} />
          </button>

          <a
            href="#/cart"
            aria-label={`Bag, ${count} items`}
            className="relative w-10 h-10 lg:w-auto lg:h-auto grid place-items-center hover:text-taupe transition-colors"
          >
            <Icon d={icons.bag} />

            {count > 0 && (
              <span className="absolute top-1 right-0 lg:-top-1.5 lg:-right-2 bg-rose text-ink text-[9px] min-w-4 h-4 px-1 rounded-full grid place-items-center font-medium">
                {count}
              </span>
            )}
          </a>

        </div>
      </div>

      {/* Mobile Navigation */}

      <div
    id="mobile-navigation"
  className={`lg:hidden fixed inset-0 z-[60] bg-ivory flex flex-col transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] ${
    open ? 'translate-x-0' : '-translate-x-full'
  }`}
  aria-hidden={!open}
  inert={!open}
>

        {/* Mobile Menu Header */}

        <div className="h-[60px] px-5 flex items-center justify-between border-b border-sand shrink-0">

          <button
            className="-ml-2 w-10 h-10 grid place-items-center"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            <Icon d={icons.close} size={22} />
          </button>

          <span className="font-serif text-[22px] tracking-[0.3em] pl-[0.3em]">
            LUMIÈRE
          </span>

          <span className="w-10" />
        </div>

        {/* Mobile Menu Links */}

        <nav
          aria-label="Mobile navigation"
          className="flex-1 overflow-y-auto px-5 pt-8"
        >

          <p className="eyebrow mb-4">
            Explore
          </p>

          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
              className="flex items-center justify-between py-4 border-b border-sand font-serif text-[30px]"
            >
              {label}

              <span className="text-taupe">
                <Icon d={icons.arrow} size={18} />
              </span>
            </a>
          ))}

          {/* Account and Wishlist */}

          <div className="mt-10 space-y-4 text-[14px]">

            <a
              href="#"
              tabIndex={open ? 0 : -1}
              className="flex items-center gap-3"
            >
              <Icon d={icons.user} size={18} />
              Account
            </a>

            <a
              href="#"
              tabIndex={open ? 0 : -1}
              className="flex items-center gap-3"
            >
              <Icon d={icons.heart} size={18} />
              Wishlist
            </a>

          </div>
        </nav>

        {/* Mobile Menu Footer */}

        <div className="p-5 border-t border-sand shrink-0">
          <a
            href="#/shop"
            onClick={() => setOpen(false)}
            className="btn btn-dark w-full"
          >
            Shop all skincare
          </a>
        </div>

      </div>
    </header>
  )
}

// =========================================
// FOOTER COMPONENT
// =========================================

export function Footer() {

  const cols: [string, string[]][] = [
    ['Shop', ['Skincare', 'Rituals & Sets', 'Gifts', 'New arrivals']],
    ['Care', ['Shipping', 'Returns', 'Skin consultation', 'Contact']],
    ['LUMIÈRE', ['Our story', 'Ingredients', 'Sustainability', 'Journal']],
  ]

  return (
    <footer className="bg-ink text-ivory">

      <div className="mx-auto max-w-[1440px] px-5 lg:px-16 pt-14 lg:pt-24 pb-8 lg:pb-10">

        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-16">

          {/* Brand and Newsletter */}

          <div className="col-span-2 lg:col-span-1">

            <p className="font-serif text-[26px] lg:text-[30px] tracking-[0.32em]">
              LUMIÈRE
            </p>

            <p className="mt-5 text-[14px] text-ivory/60 font-light max-w-[340px] leading-relaxed">
              Join our list for early access, rituals and 10% off your first order.
            </p>

            <form
              className="mt-6 flex border-b border-ivory/40 lg:max-w-[360px]"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Email address"
                aria-label="Email address"
                className="bg-transparent flex-1 h-12 outline-none text-[16px] lg:text-[14px] placeholder:text-ivory/40"
              />

              <button
                type="submit"
                className="text-[11px] tracking-[0.2em] uppercase hover:text-rose transition-colors"
              >
                Subscribe
              </button>
            </form>

          </div>

          {/* Footer Link Columns */}

          {cols.map(([heading, items]) => (
            <div key={heading}>

              <p className="eyebrow !text-rose mb-5 lg:mb-6">
                {heading}
              </p>

              <ul className="space-y-3.5 text-[14px] text-ivory/70 font-light">

                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="hover:text-ivory transition-colors duration-300"
                    >
                      {item}
                    </a>
                  </li>
                ))}

              </ul>
            </div>
          ))}

        </div>

        {/* Copyright and Legal Links */}

        <div className="mt-14 lg:mt-20 pt-8 border-t border-ivory/15 flex flex-col gap-4 lg:flex-row lg:justify-between text-[12px] text-ivory/45">

          <span>
            © {new Date().getFullYear()} LUMIÈRE Paris. All rights reserved.
          </span>

          <span className="flex gap-6 lg:gap-8">
            <a href="#" className="hover:text-ivory transition-colors">
              Privacy
            </a>

            <a href="#" className="hover:text-ivory transition-colors">
              Terms
            </a>

            <a href="#" className="hover:text-ivory transition-colors">
              Accessibility
            </a>
          </span>

        </div>

      </div>
    </footer>
  )
}
