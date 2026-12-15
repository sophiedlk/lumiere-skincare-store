
import { useEffect, useMemo, useRef, useState } from 'react'
import { Header, Footer, icons } from './shared'
import { useCart } from './cart'

type Cat =
  | 'Serums'
  | 'Moisturisers'
  | 'Cleansers'
  | 'Masks'
  | 'Sun Care'

type Product = {
  id: number
  name: string
  cat: Cat
  benefit: string
  size: string
  price: number
  img: string
  pos: string
  tag?: string
  rating: number
  reviews: number
  added: number
  shades: string[]
}

const P = (
  id: number,
  name: string,
  cat: Cat,
  benefit: string,
  size: string,
  price: number,
  img: string,
  pos: string,
  rating: number,
  reviews: number,
  shades: string[],
  tag?: string
): Product => ({
  id,
  name,
  cat,
  benefit,
  size,
  price,
  img,
  pos,
  tag,
  rating,
  reviews,
  added: id,
  shades,
})

const S = '/img/serum.png'
const C = '/img/cream.png'
const K = '/img/cleanser.png'

const catalog: Product[] = [
  P(1, 'Halo Radiance Serum', 'Serums', 'Brightening · Vitamin C', '30 ml', 98, S, '50% 50%', 4.9, 2184, ['#d9b98a', '#e8ded2'], 'Bestseller'),
  P(2, 'Velour Barrier Cream', 'Moisturisers', 'Barrier repair · Ceramides', '50 ml', 84, C, '50% 50%', 4.8, 936, ['#8b7565', '#e8ded2'], 'New'),
  P(3, 'Petal Soft Cleanser', 'Cleansers', 'Gentle · Rose clay', '150 ml', 46, K, '50% 50%', 4.9, 1572, ['#c99d98']),
  P(4, 'Dew Veil Hyaluronic Serum', 'Serums', 'Hydration · 3 weights of HA', '30 ml', 88, S, '50% 40%', 4.7, 1210, ['#e8ded2']),
  P(5, 'Silk Night Cream', 'Moisturisers', 'Renewal · Peptides', '50 ml', 112, C, '40% 55%', 4.8, 744, ['#8b7565'], 'Limited'),
  P(6, 'Oat Milk Cream Cleanser', 'Cleansers', 'Soothing · Sensitive skin', '150 ml', 42, K, '50% 60%', 4.6, 688, ['#e8ded2', '#c99d98']),
  P(7, 'Clay Veil Detox Mask', 'Masks', 'Refining · Kaolin', '75 ml', 64, C, '60% 45%', 4.7, 521, ['#c99d98']),
  P(8, 'Bakuchiol Renewal Serum', 'Serums', 'Smoothing · Retinol alternative', '30 ml', 124, S, '55% 55%', 4.9, 1893, ['#d9b98a'], 'New'),
  P(9, 'Cloud Barrier Moisturiser', 'Moisturisers', 'Lightweight · Squalane', '50 ml', 72, C, '50% 35%', 4.7, 1034, ['#e8ded2']),
  P(10, 'Sheer Veil SPF 50', 'Sun Care', 'Daily protection · Fragrance free', '50 ml', 58, K, '45% 50%', 4.8, 1467, ['#e8ded2'], 'Bestseller'),
  P(11, 'Rose Quartz Glow Mask', 'Masks', 'Illuminating · Rosehip', '75 ml', 68, K, '50% 30%', 4.6, 402, ['#c99d98']),
  P(12, 'Midnight Repair Serum', 'Serums', 'Overnight · Niacinamide', '30 ml', 105, S, '45% 45%', 4.8, 977, ['#8b7565', '#d9b98a']),
  P(13, 'Eau Micellaire Cleansing Water', 'Cleansers', 'Makeup removal · Alcohol free', '200 ml', 38, K, '55% 45%', 4.5, 359, ['#e8ded2']),
  P(14, 'Velvet Eye Cream', 'Moisturisers', 'Firming · Caffeine', '15 ml', 78, C, '50% 65%', 4.7, 812, ['#8b7565']),
  P(15, 'Tinted Sun Fluid SPF 30', 'Sun Care', 'Sheer glow · Mineral', '40 ml', 52, S, '50% 60%', 4.6, 298, ['#d9b98a']),
  P(16, 'Overnight Sleeping Mask', 'Masks', 'Recovery · Ceramides', '75 ml', 74, C, '35% 50%', 4.8, 645, ['#e8ded2'], 'New'),
]

const cats: ('All' | Cat)[] = [
  'All',
  'Serums',
  'Moisturisers',
  'Cleansers',
  'Masks',
  'Sun Care',
]

const ranges = [
  { label: 'Under $50', min: 0, max: 50 },
  { label: '$50 – $90', min: 50, max: 90 },
  { label: '$90 – $120', min: 90, max: 120 },
  { label: '$120 and over', min: 120, max: Infinity },
]

const sorts = [
  ['featured', 'Featured'],
  ['best', 'Best rated'],
  ['new', 'Newest'],
  ['low', 'Price: low to high'],
  ['high', 'Price: high to low'],
] as const

type Sort = (typeof sorts)[number][0]

const PAGE = 12

// Keep product IDs consistent across Shop, Product and Cart.
const getCartId = (productId: number) =>
  productId === 1 ? 'serum-30' : `p${productId}`

function Card({ p }: { p: Product }) {
  const [liked, setLiked] = useState(false)
  const [added, setAdded] = useState(false)

  const { add } = useCart()

  const addedTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (addedTimer.current) {
        clearTimeout(addedTimer.current)
      }
    }
  }, [])

  const handleAdd = () => {
    add({
      id: getCartId(p.id),
      name: p.name,
      note: p.size,
      price: p.price,
      img: p.img,
    })

    setAdded(true)

    if (addedTimer.current) {
      clearTimeout(addedTimer.current)
    }

    addedTimer.current = setTimeout(() => {
      setAdded(false)
      addedTimer.current = null
    }, 1600)
  }

  return (
    <article className="group">
      <div className="relative overflow-hidden bg-sand/60 aspect-[4/5] zoom">
        <a href="#/product" aria-label={p.name}>
          <img
            src={p.img}
            alt={p.name}
            style={{ objectPosition: p.pos }}
            className="w-full h-full object-cover mix-blend-multiply"
          />
        </a>

        {p.tag && (
          <span className="absolute top-4 left-4 bg-ivory text-[10px] tracking-[0.2em] uppercase px-3 py-1.5">
            {p.tag}
          </span>
        )}

        <button
          type="button"
          onClick={() => setLiked(!liked)}
          aria-label="Save to wishlist"
          aria-pressed={liked}
          className={`absolute top-4 right-4 w-9 h-9 rounded-full bg-ivory grid place-items-center transition-colors ${
            liked ? 'text-rose' : 'text-ink hover:text-rose'
          }`}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill={liked ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="1.3"
          >
            <path d={icons.heart} />
          </svg>
        </button>

        <button
          type="button"
          onClick={handleAdd}
          className="absolute left-0 right-0 bottom-0 h-10 lg:h-12 bg-ink text-ivory text-[10px] lg:text-[11px] tracking-[0.2em] uppercase lg:translate-y-full lg:group-hover:translate-y-0 lg:focus-visible:translate-y-0 transition-transform duration-500"
        >
          {added ? (
            'Added'
          ) : (
            <>
              <span className="lg:hidden">Add to bag</span>
              <span className="hidden lg:inline">
                {`Add to bag · $${p.price}`}
              </span>
            </>
          )}
        </button>
      </div>

      <div className="mt-4 lg:mt-5">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-1 lg:gap-4">
          <h3 className="text-[16px] lg:text-[19px] leading-snug">
            <a
              href="#/product"
              className="hover:text-taupe transition-colors"
            >
              {p.name}
            </a>
          </h3>

          <p className="text-[15px] font-medium">${p.price}</p>
        </div>

        <p className="text-[11px] lg:text-[12px] text-taupe mt-1 lg:mt-1.5 line-clamp-1 lg:line-clamp-none">
          {p.benefit}
        </p>

        <div className="mt-3 flex items-center justify-between">
          <p className="text-[12px] text-ink/70">
            <span className="text-rose tracking-widest">★</span> {p.rating}{' '}
            <span className="text-ink/40">
              ({p.reviews.toLocaleString()})
            </span>
          </p>

          <div className="flex items-center gap-3">
            <span className="hidden lg:inline text-[11px] text-ink/45">
              {p.size}
            </span>

            <span className="flex items-center gap-1.5">
              {p.shades.map((s) => (
                <i
                  key={s}
                  style={{ background: s }}
                  className="w-3 h-3 rounded-full border border-ink/15"
                />
              ))}
            </span>
          </div>
        </div>
      </div>
    </article>
  )
}

function FilterGroup({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  const [open, setOpen] = useState(true)

  return (
    <div className="border-t border-sand py-6">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center eyebrow !text-ink"
        aria-expanded={open}
      >
        {title}
        <span className="text-[16px] font-light tracking-normal">
          {open ? '–' : '+'}
        </span>
      </button>

      {open && <div className="mt-5">{children}</div>}
    </div>
  )
}

const Check = ({
  checked,
  label,
  count,
  onChange,
}: {
  checked: boolean
  label: string
  count?: number
  onChange: () => void
}) => (
  <label className="flex items-center gap-3 py-1.5 cursor-pointer text-[14px] group/c">
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      className="sr-only peer"
    />

    <span className="w-4 h-4 border border-taupe grid place-items-center peer-checked:bg-ink peer-checked:border-ink peer-focus-visible:ring-2 ring-rose transition-colors">
      {checked && (
        <svg
          width="10"
          height="10"
          viewBox="0 0 12 12"
          fill="none"
          stroke="#f8f5f0"
          strokeWidth="1.5"
        >
          <path d="M2 6l3 3 5-6" />
        </svg>
      )}
    </span>

    <span className="flex-1 group-hover/c:text-taupe transition-colors">
      {label}
    </span>

    {count !== undefined && (
      <span className="text-[12px] text-ink/40">{count}</span>
    )}
  </label>
)

export function Shop() {
  const getSearchQuery = () => {
    const hash = window.location.hash
    const queryString = hash.split('?')[1] ?? ''

    return new URLSearchParams(queryString)
      .get('search')
      ?.trim() ?? ''
  }

  const [searchQuery, setSearchQuery] = useState(getSearchQuery)
  const [cat, setCat] = useState<'All' | Cat>('All')
  const [selRanges, setSelRanges] = useState<number[]>([])
  const [maxPrice, setMaxPrice] = useState(130)
  const [minRating, setMinRating] = useState(false)
  const [sort, setSort] = useState<Sort>('featured')
  const [sortOpen, setSortOpen] = useState(false)
  const [shown, setShown] = useState(PAGE)
  const [filtersOpen, setFiltersOpen] = useState(false)

  // Update search results when the URL hash changes.
  useEffect(() => {
    const handleHashChange = () => {
      setSearchQuery(getSearchQuery())
      setShown(PAGE)
    }

    window.addEventListener('hashchange', handleHashChange)

    return () => {
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [])

  const reset = () => {
    setCat('All')
    setSelRanges([])
    setMaxPrice(130)
    setMinRating(false)
    setSort('featured')
    setSortOpen(false)
    setShown(PAGE)
    setSearchQuery('')

    if (window.location.hash.includes('?search=')) {
      window.location.hash = '#/shop'
    }
  }

  const clearSearch = () => {
    setSearchQuery('')
    setShown(PAGE)

    if (window.location.hash.includes('?search=')) {
      window.location.hash = '#/shop'
    }
  }

  // Search, filter and sort products.
  const list = useMemo(() => {
    const filtered = catalog.filter(
      (p) =>
        (!searchQuery ||
          [p.name, p.cat, p.benefit].some((value) =>
            value.toLowerCase().includes(searchQuery.toLowerCase())
          )) &&
        (cat === 'All' || p.cat === cat) &&
        p.price <= maxPrice &&
        (!selRanges.length ||
          selRanges.some(
            (i) => p.price >= ranges[i].min && p.price < ranges[i].max
          )) &&
        (!minRating || p.rating >= 4.8)
    )

    const by: Record<Sort, (a: Product, b: Product) => number> = {
      featured: (a, b) => a.id - b.id,
      best: (a, b) => b.rating - a.rating || b.reviews - a.reviews,
      new: (a, b) => b.added - a.added,
      low: (a, b) => a.price - b.price,
      high: (a, b) => b.price - a.price,
    }

    return [...filtered].sort(by[sort])
  }, [cat, selRanges, maxPrice, minRating, sort, searchQuery])

  const chips: { label: string; clear: () => void }[] = [
    ...(searchQuery
      ? [
          {
            label: `Search: ${searchQuery}`,
            clear: clearSearch,
          },
        ]
      : []),

    ...(cat !== 'All'
      ? [{ label: cat, clear: () => setCat('All') }]
      : []),

    ...selRanges.map((i) => ({
      label: ranges[i].label,
      clear: () =>
        setSelRanges((current) => current.filter((x) => x !== i)),
    })),

    ...(maxPrice < 130
      ? [
          {
            label: `Up to $${maxPrice}`,
            clear: () => setMaxPrice(130),
          },
        ]
      : []),

    ...(minRating
      ? [
          {
            label: '4.8 stars & up',
            clear: () => setMinRating(false),
          },
        ]
      : []),
  ]

  const countIn = (c: Cat) =>
    catalog.filter((p) => p.cat === c).length

  const sortLabel = sorts.find((s) => s[0] === sort)![1]
  const visible = list.slice(0, shown)

  return (
    <div className="overflow-x-clip">
      <Header />

      <main>
        {/* Page header */}
        <section className="bg-sand/50 border-b border-sand">
          <div className="mx-auto max-w-[1440px] px-5 lg:px-16 pt-6 lg:pt-10 pb-10 lg:pb-16">
            <nav
              className="text-[11px] tracking-[0.16em] uppercase text-taupe flex gap-2"
              aria-label="Breadcrumb"
            >
              <a href="#/" className="hover:text-ink">
                Home
              </a>
              <span>/</span>
              <span className="text-ink">Skincare</span>
            </nav>

            <div className="mt-6 lg:mt-10 grid grid-cols-1 lg:grid-cols-[1fr_440px] gap-5 lg:gap-24 items-end">
              <div>
                <p className="eyebrow mb-5">The Collection</p>
                <h1 className="text-[42px] lg:text-[68px] leading-[1.04]">
                  Skincare, <em className="text-taupe">refined.</em>
                </h1>
              </div>

              <p className="text-[15px] leading-[1.8] text-ink/70 font-light">
                Sixteen formulas, each built around fewer, better ingredients.
                Browse by need, or begin with a complete ritual.
              </p>
            </div>

            <div className="mt-8 lg:mt-12 flex gap-2 lg:gap-3 overflow-x-auto lg:flex-wrap -mx-5 px-5 lg:mx-0 lg:px-0 [scrollbar-width:none]">
              {cats.map((c) => (
                <button
                  type="button"
                  key={c}
                  onClick={() => {
                    setCat(c)
                    setShown(PAGE)
                  }}
                  className={`shrink-0 h-10 lg:h-11 px-5 lg:px-6 text-[11px] tracking-[0.18em] uppercase border transition-colors ${
                    cat === c
                      ? 'bg-ink text-ivory border-ink'
                      : 'border-taupe/40 hover:border-ink'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1440px] px-5 lg:px-16 pt-6 lg:pt-12 pb-16 lg:pb-32 grid grid-cols-1 lg:grid-cols-[264px_1fr] gap-16">
          {/* Filters */}
          <aside
            aria-label="Filters"
            className={`${
              filtersOpen
                ? 'fixed inset-0 z-[70] bg-ivory overflow-y-auto px-5 pt-5 pb-28'
                : 'hidden'
            } lg:block lg:static lg:z-auto lg:p-0 lg:bg-transparent lg:overflow-visible self-start lg:sticky lg:top-[140px]`}
          >
            <div className="flex justify-between items-baseline pb-5">
              <h2 className="font-serif text-[24px]">Refine</h2>

              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                aria-label="Close filters"
                className="lg:hidden w-9 h-9 -mr-2 grid place-items-center order-last"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                >
                  <path d="M5 5l14 14M19 5L5 19" />
                </svg>
              </button>

              {chips.length > 0 && (
                <button
                  type="button"
                  onClick={reset}
                  className="text-[11px] tracking-[0.16em] uppercase text-taupe underline underline-offset-4 hover:text-ink"
                >
                  Clear all
                </button>
              )}
            </div>

            <FilterGroup title="Category">
              <Check
                checked={cat === 'All'}
                label="All skincare"
                count={catalog.length}
                onChange={() => {
                  setCat('All')
                  setShown(PAGE)
                }}
              />

              {cats.slice(1).map((c) => (
                <Check
                  key={c}
                  checked={cat === c}
                  label={c}
                  count={countIn(c as Cat)}
                  onChange={() => {
                    setCat(cat === c ? 'All' : c)
                    setShown(PAGE)
                  }}
                />
              ))}
            </FilterGroup>

            <FilterGroup title="Price">
              {ranges.map((r, i) => (
                <Check
                  key={r.label}
                  checked={selRanges.includes(i)}
                  label={r.label}
                  onChange={() =>
                    setSelRanges((current) =>
                      current.includes(i)
                        ? current.filter((x) => x !== i)
                        : [...current, i]
                    )
                  }
                />
              ))}

              <div className="mt-6">
                <div className="flex justify-between text-[12px] mb-3">
                  <span className="text-taupe">Maximum</span>
                  <span className="font-medium">${maxPrice}</span>
                </div>

                <input
                  type="range"
                  min={30}
                  max={130}
                  step={5}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(+e.target.value)}
                  aria-label="Maximum price"
                  className="w-full h-px appearance-none bg-taupe/50 accent-ink cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-ink [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-ivory [&::-webkit-slider-thumb]:ring-1 [&::-webkit-slider-thumb]:ring-ink"
                />

                <div className="flex justify-between text-[11px] text-ink/40 mt-3">
                  <span>$30</span>
                  <span>$130</span>
                </div>
              </div>
            </FilterGroup>

            <FilterGroup title="Rating">
              <Check
                checked={minRating}
                label="4.8 stars & up"
                onChange={() => setMinRating(!minRating)}
              />
            </FilterGroup>

            <div className="lg:hidden fixed bottom-0 left-0 right-0 p-5 bg-ivory border-t border-sand flex gap-3">
              <button
                type="button"
                onClick={reset}
                className="btn btn-line !px-6"
              >
                Clear
              </button>

              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                className="btn btn-dark flex-1 !px-4"
              >
                Show {list.length} products
              </button>
            </div>

            <div className="hidden lg:block border-t border-sand pt-8">
              <div className="bg-sand/60 p-6">
                <p className="eyebrow !text-rose mb-2">
                  Skin consultation
                </p>
                <p className="font-serif text-[18px] leading-snug">
                  Not sure where to begin?
                </p>
                <a href="#" className="link-u !text-[11px] inline-block mt-4">
                  Take the skin quiz
                </a>
              </div>
            </div>
          </aside>

          {/* Results */}
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-sand">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setFiltersOpen(true)}
                  className="lg:hidden h-10 px-4 border border-taupe/40 text-[11px] tracking-[0.16em] uppercase flex items-center gap-2"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  >
                    <path d="M4 7h16M7 12h10M10 17h4" />
                  </svg>
                  Filter

                  {chips.length > 0 && (
                    <span className="bg-ink text-ivory w-4 h-4 rounded-full grid place-items-center text-[9px]">
                      {chips.length}
                    </span>
                  )}
                </button>

                <p className="text-[13px] text-ink/60 whitespace-nowrap">
                  <span className="text-ink font-medium">
                    {list.length}
                  </span>{' '}
                  {list.length === 1 ? 'product' : 'products'}
                </p>
              </div>

              <div className="relative flex items-center gap-4">
                <span className="eyebrow hidden lg:inline">Sort by</span>

                <button
                  type="button"
                  onClick={() => setSortOpen(!sortOpen)}
                  aria-haspopup="listbox"
                  aria-expanded={sortOpen}
                  className="h-10 lg:h-11 w-[170px] lg:w-[220px] px-4 lg:px-5 border border-taupe/40 flex justify-between items-center text-[13px] hover:border-ink transition-colors"
                >
                  {sortLabel}

                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className={`transition-transform ${
                      sortOpen ? 'rotate-180' : ''
                    }`}
                  >
                    <path d="M5 9l7 7 7-7" />
                  </svg>
                </button>

                {sortOpen && (
                  <ul
                    role="listbox"
                    className="absolute right-0 top-[52px] w-[220px] bg-ivory border border-sand shadow-[0_20px_50px_-20px_rgba(41,39,37,.25)] z-20 py-2"
                  >
                    {sorts.map(([k, l]) => (
                      <li
                        key={k}
                        role="option"
                        aria-selected={sort === k}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setSort(k)
                            setSortOpen(false)
                            setShown(PAGE)
                          }}
                          className={`w-full text-left px-5 py-2.5 text-[13px] hover:bg-sand/60 flex justify-between ${
                            sort === k
                              ? 'text-ink font-medium'
                              : 'text-ink/70'
                          }`}
                        >
                          {l}
                          {sort === k && (
                            <span className="text-rose">●</span>
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {chips.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-5">
                {chips.map((c) => (
                  <button
                    type="button"
                    key={c.label}
                    onClick={c.clear}
                    className="h-8 pl-4 pr-3 bg-sand text-[12px] flex items-center gap-2 hover:bg-rose/40 transition-colors"
                  >
                    {c.label}
                    <span aria-label="Remove" className="text-[15px] leading-none">
                      ×
                    </span>
                  </button>
                ))}
              </div>
            )}

            {visible.length ? (
              <div className="mt-6 lg:mt-10 grid grid-cols-2 lg:grid-cols-3 gap-x-3 lg:gap-x-6 gap-y-9 lg:gap-y-14">
                {visible.map((p) => (
                  <Card key={p.id} p={p} />
                ))}
              </div>
            ) : (
              <div className="py-20 lg:py-32 text-center">
                <h3 className="text-[32px]">
                  No products match your selection
                </h3>

                <p className="text-ink/60 text-[14px] mt-3">
                  Try widening your price range or clearing a filter.
                </p>

                <button
                  type="button"
                  onClick={reset}
                  className="btn btn-dark mt-8"
                >
                  Clear all filters
                </button>
              </div>
            )}

            {list.length > 0 && (
              <div className="mt-14 lg:mt-20 text-center">
                <p className="text-[12px] text-ink/50 mb-4">
                  Showing {visible.length} of {list.length}
                </p>

                <div className="w-[200px] h-px bg-sand mx-auto mb-8">
                  <div
                    className="h-px bg-ink"
                    style={{
                      width: `${(visible.length / list.length) * 100}%`,
                    }}
                  />
                </div>

                {visible.length < list.length && (
                  <button
                    type="button"
                    onClick={() => setShown((current) => current + PAGE)}
                    className="btn btn-line"
                  >
                    Load more
                  </button>
                )}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
