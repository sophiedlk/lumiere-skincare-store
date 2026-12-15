
import { useEffect, useRef, useState } from 'react'
import { useCart } from './cart'
import { searchProducts } from './searchProducts'
import { useWishlist } from './wishlist'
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
  const { count: wishlistCount } = useWishlist()

  const [open, setOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')

  const searchInputRef = useRef<HTMLInputElement>(null)

  // Search results
  const filteredProducts = searchProducts.filter((product) => {
    const searchText = query.trim().toLowerCase()

    if (!searchText) return false

    return (
      product.name.toLowerCase().includes(searchText) ||
      product.category.toLowerCase().includes(searchText) ||
      product.benefit.toLowerCase().includes(searchText)
    )
  })

  // Prevent background scrolling
  useEffect(() => {
    document.body.style.overflow =
      open || searchOpen ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [open, searchOpen])

  // Close menus with Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        setSearchOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  // Focus search input when modal opens
  useEffect(() => {
    if (searchOpen) {
      const timer = window.setTimeout(() => {
        searchInputRef.current?.focus()
      }, 100)

      return () => window.clearTimeout(timer)
    }
  }, [searchOpen])

  // Open search
  const handleOpenSearch = () => {
    setOpen(false)
    setQuery('')
    setSearchOpen(true)
  }

  // Close search
  const handleCloseSearch = () => {
    setSearchOpen(false)
    setQuery('')
  }

  // Select a product
  const handleSelectProduct = (productName: string) => {
    setSearchOpen(false)
    setQuery('')

    window.location.hash =
      `#/shop?search=${encodeURIComponent(productName)}`
  }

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

        <div className="flex gap-0.5 lg:gap-6 justify-self-end items-center -mr-2 lg:mr-0">

          {/* Search */}
          <button
            aria-label="Search products"
            aria-expanded={searchOpen}
            onClick={handleOpenSearch}
            className="w-9 h-10 lg:w-auto lg:h-auto grid place-items-center hover:text-taupe transition-colors"
          >
            <Icon d={icons.search} />
          </button>

          {/* Account */}
          <a
  href="#/account"
  aria-label="Account"
  className="w-9 h-10 lg:w-auto lg:h-auto grid place-items-center hover:text-taupe transition-colors"
>
  <Icon d={icons.user} />
</a>

          {/* Wishlist */}
          <a
            href="#/wishlist"
            aria-label={`Wishlist, ${wishlistCount} items`}
            className="relative w-9 h-10 lg:w-auto lg:h-auto grid place-items-center hover:text-taupe transition-colors"
          >
            <Icon d={icons.heart} />

            {wishlistCount > 0 && (
              <span className="absolute top-0 right-0 lg:-top-2 lg:-right-2 bg-rose text-ink text-[9px] min-w-4 h-4 px-1 rounded-full grid place-items-center font-medium">
                {wishlistCount}
              </span>
            )}
          </a>

          {/* Cart */}
          <a
            href="#/cart"
            aria-label={`Bag, ${count} items`}
            className="relative w-9 h-10 lg:w-auto lg:h-auto grid place-items-center hover:text-taupe transition-colors"
          >
            <Icon d={icons.bag} />

            {count > 0 && (
              <span className="absolute top-0 right-0 lg:-top-1.5 lg:-right-2 bg-rose text-ink text-[9px] min-w-4 h-4 px-1 rounded-full grid place-items-center font-medium">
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
  href="#/account"
  onClick={() => setOpen(false)}
  tabIndex={open ? 0 : -1}
  className="flex items-center gap-3"
>
  <Icon d={icons.user} size={18} />
  Account
</a>
            <a
  href="#/wishlist"
  onClick={() => setOpen(false)}
  tabIndex={open ? 0 : -1}
  className="flex items-center gap-3"
>
  <Icon d={icons.heart} size={18} />
  Wishlist
  {wishlistCount > 0 && (
    <span className="text-[11px] text-taupe">
      ({wishlistCount})
    </span>
  )}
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

      {/* ========================================= */}
      {/* SEARCH MODAL */}
      {/* ========================================= */}

      {searchOpen && (
        <div
          className="fixed inset-0 z-[100] bg-ink/40 backdrop-blur-sm flex items-start justify-center px-4 pt-[8vh] lg:pt-[12vh]"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              handleCloseSearch()
            }
          }}
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-label="Search products"
            className="w-full max-w-[680px] max-h-[80vh] overflow-hidden bg-ivory shadow-2xl flex flex-col"
          >

            {/* Search Header */}

            <div className="px-5 lg:px-8 pt-6 pb-5 border-b border-sand">

              <div className="flex items-center justify-between mb-6">

                <p className="eyebrow">
                  DISCOVER LUMIÈRE
                </p>

                <button
                  onClick={handleCloseSearch}
                  aria-label="Close search"
                  className="w-9 h-9 grid place-items-center hover:text-taupe transition-colors"
                >
                  <Icon d={icons.close} size={22} />
                </button>

              </div>

              {/* Search Input */}

              <div className="flex items-center gap-3 border-b border-ink pb-3">

                <Icon d={icons.search} size={22} />

                <input
                  ref={searchInputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (
                      e.key === 'Enter' &&
                      filteredProducts.length > 0
                    ) {
                      handleSelectProduct(filteredProducts[0].name)
                    }
                  }}
                  placeholder="Search products, ingredients..."
                  aria-label="Search products"
                  className="flex-1 min-w-0 bg-transparent outline-none text-[15px] lg:text-[16px] placeholder:text-taupe/70"
                />

                {query && (
                  <button
                    onClick={() => setQuery('')}
                    className="text-[11px] uppercase tracking-wider text-taupe hover:text-ink"
                  >
                    Clear
                  </button>
                )}

              </div>

            </div>

            {/* Search Results */}

            <div className="overflow-y-auto flex-1 px-5 lg:px-8 py-6">

              {!query.trim() && (
                <div>
                  <p className="eyebrow mb-5">
                    POPULAR CATEGORIES
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {['Serums', 'Moisturisers', 'Cleansers', 'Masks', 'Sun Care'].map((category) => (
                      <button
                        key={category}
                        onClick={() => setQuery(category)}
                        className="px-4 py-2 border border-sand text-[12px] hover:bg-ink hover:text-ivory transition-colors"
                      >
                        {category}
                      </button>
                    ))}
                  </div>

                  <p className="mt-8 text-[13px] text-taupe font-light">
                    Search our collection of skincare essentials.
                  </p>
                </div>
              )}

              {query.trim() && filteredProducts.length > 0 && (
                <div>

                  <div className="flex items-center justify-between mb-5">
                    <p className="eyebrow">
                      SEARCH RESULTS
                    </p>

                    <span className="text-[11px] text-taupe">
                      {filteredProducts.length} products
                    </span>
                  </div>

                  <div className="space-y-4">

                    {filteredProducts.map((product) => (
                      <button
                        key={product.id}
                        onClick={() => handleSelectProduct(product.name)}
                        className="w-full flex items-center gap-4 text-left group"
                      >

                        <div className="w-[76px] h-[88px] lg:w-[88px] lg:h-[100px] bg-[#eee9e1] shrink-0 overflow-hidden">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>

                        <div className="flex-1 min-w-0">

                          <p className="text-[10px] uppercase tracking-[0.16em] text-taupe mb-2">
                            {product.category}
                          </p>

                          <p className="font-serif text-[17px] lg:text-[19px] leading-snug group-hover:text-taupe transition-colors">
                            {product.name}
                          </p>

                          <p className="text-[12px] text-taupe mt-1">
                            {product.benefit}
                          </p>

                          <p className="text-[13px] mt-2">
                            ${product.price.toFixed(2)}
                          </p>

                        </div>

                        <span className="text-taupe group-hover:translate-x-1 transition-transform">
                          <Icon d={icons.arrow} size={18} />
                        </span>

                      </button>
                    ))}

                  </div>
                </div>
              )}

              {query.trim() && filteredProducts.length === 0 && (
                <div className="py-12 text-center">

                  <div className="mb-4 flex justify-center text-taupe">
                    <Icon d={icons.search} size={30} />
                  </div>

                  <p className="font-serif text-[22px]">
                    No products found
                  </p>

                  <p className="text-[13px] text-taupe mt-2">
                    Try another product name or ingredient.
                  </p>

                </div>
              )}

            </div>

            {/* Search Footer */}

            <div className="px-5 lg:px-8 py-4 border-t border-sand flex items-center justify-between text-[10px] tracking-[0.12em] uppercase text-taupe">
              <span>LUMIÈRE PARIS</span>
              <span>Thoughtful skincare, timeless beauty</span>
            </div>

          </div>
        </div>
      )}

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
