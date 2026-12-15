
import { useEffect, useRef, useState } from 'react'
import { Header, Footer, icons } from './shared'
import { useCart } from './cart'
import { useWishlist } from './wishlist'

const gallery = [
  { src: '/img/serum.png', alt: 'Halo Radiance Serum bottle' },
  { src: '/img/hero.png', alt: 'Serum with cream on travertine' },
  { src: '/img/portrait.png', alt: 'Radiant skin after use' },
  { src: '/img/cream.png', alt: 'Pairs with Velour Barrier Cream' },
]

const sizes = [
  { label: '15 ml', note: 'Travel', price: 58 },
  { label: '30 ml', note: 'Signature', price: 98 },
  { label: '50 ml', note: 'Ritual', price: 142 },
]

const accordion = [
  ['Description', 'A weightless, fast-absorbing serum pairing 15% stabilised vitamin C with 4% niacinamide to visibly brighten, even tone and refine texture. Suitable for all skin types, including sensitive skin. Dermatologist tested, fragrance free and vegan.'],
  ['How to use', 'Morning and evening, apply 3–4 drops to cleansed skin, pressing gently into the face and neck. Follow with Velour Barrier Cream. Use SPF during the day.'],
  ['Full ingredients', 'Aqua, Ascorbyl Glucoside, Niacinamide, Glycerin, Sodium Hyaluronate, Panthenol, Ferulic Acid, Tocopherol, Propanediol, Citrus Aurantium Dulcis (Orange) Fruit Extract, Sodium Hydroxide, Phenoxyethanol-free preservative system.'],
  ['Delivery & returns', 'Complimentary shipping over $75, arriving in 2–4 working days. Three samples with every order. Not delighted? Return within 60 days.'],
]

const actives = [
  ['15%', 'Vitamin C', 'Stabilised ascorbyl glucoside for radiance without irritation.'],
  ['4%', 'Niacinamide', 'Refines pores and visibly evens tone and texture.'],
  ['0.5%', 'Ferulic Acid', 'A botanical antioxidant that boosts protection.'],
  ['2%', 'Hyaluronic Acid', 'Multi-weight hydration for a plump, dewy finish.'],
]

const reviews = [
  { n: 'Amélie R.', loc: 'Paris', r: 5, d: 'March 2025', t: 'The only serum I repurchase', b: 'After three weeks my dark spots have softened and my skin has a lit-from-within quality. It sits beautifully under makeup and never feels sticky.', skin: 'Combination', helpful: 48 },
  { n: 'Sofia M.', loc: 'London', r: 5, d: 'February 2025', t: 'Gentle yet effective', b: 'I have reactive skin and most vitamin C formulas sting. This one is calm, silky and delivers a visible glow within days.', skin: 'Sensitive', helpful: 36 },
  { n: 'Hannah K.', loc: 'New York', r: 4, d: 'February 2025', t: 'Beautiful texture', b: 'Lovely, light texture and the bottle looks wonderful on my shelf. Results are subtle but steady. I wish the 50 ml was available sooner.', skin: 'Dry', helpful: 19 },
  { n: 'Léa D.', loc: 'Lyon', r: 5, d: 'January 2025', t: 'Worth every euro', b: 'My complexion looks clearer and more even. I notice the difference when I skip it for a few days.', skin: 'Normal', helpful: 27 },
]

const breakdown = [[5, 82], [4, 13], [3, 3], [2, 1], [1, 1]]

const related = [
  { name: 'Velour Barrier Cream', note: 'Barrier repair · 50 ml', price: 84, img: '/img/cream.png', tag: 'New' },
  { name: 'Petal Soft Cleanser', note: 'Gentle · 150 ml', price: 46, img: '/img/cleanser.png', tag: '' },
  { name: 'Dew Veil Hyaluronic Serum', note: 'Hydration · 30 ml', price: 88, img: '/img/serum.png', tag: '' },
  { name: 'Sheer Veil SPF 50', note: 'Daily protection · 50 ml', price: 58, img: '/img/cleanser.png', tag: 'Bestseller' },
]

const Stars = ({ n, size = 14 }: { n: number; size?: number }) => (
  <span className="inline-flex gap-0.5" aria-label={`${n} out of 5`}>
    {[1, 2, 3, 4, 5].map((i) => (
      <svg
        key={i}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={i <= n ? '#c99d98' : 'none'}
        stroke="#c99d98"
        strokeWidth="1.5"
      >
        <path d="M12 3l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 17l-5.6 3 1.3-6.2L3 9.5l6.3-.7L12 3z" />
      </svg>
    ))}
  </span>
)

function Gallery() {
  const [i, setI] = useState(0)
  const touch = useRef(0)
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null)

  return (
    <div className="flex flex-col-reverse gap-3 lg:grid lg:grid-cols-[84px_1fr] lg:gap-5 self-start lg:sticky lg:top-[140px]">
      <div className="flex gap-2 lg:flex-col lg:gap-3">
        {gallery.map((g, k) => (
          <button
            key={g.src}
            type="button"
            onClick={() => setI(k)}
            aria-label={`View image ${k + 1}`}
            aria-pressed={k === i}
            className={`w-16 lg:w-auto shrink-0 aspect-[4/5] bg-sand overflow-hidden border transition-colors ${
              k === i
                ? 'border-ink'
                : 'border-transparent opacity-70 hover:opacity-100'
            }`}
          >
            <img src={g.src} alt="" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>

      <div
        className="relative aspect-[4/5] bg-sand overflow-hidden lg:cursor-zoom-in -mx-5 lg:mx-0 touch-pan-y"
        onTouchStart={(e) => {
          touch.current = e.touches[0].clientX
        }}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touch.current
          if (Math.abs(dx) > 40) {
            setI((i) =>
              (i + (dx < 0 ? 1 : gallery.length - 1)) % gallery.length
            )
          }
        }}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          setZoom({
            x: ((e.clientX - r.left) / r.width) * 100,
            y: ((e.clientY - r.top) / r.height) * 100,
          })
        }}
        onMouseLeave={() => setZoom(null)}
      >
        <img
          src={gallery[i].src}
          alt={gallery[i].alt}
          style={
            zoom
              ? {
                  transformOrigin: `${zoom.x}% ${zoom.y}%`,
                  transform: 'scale(1.8)',
                }
              : undefined
          }
          className="w-full h-full object-cover transition-transform duration-300 ease-out"
        />

        <span className="absolute top-5 left-5 bg-ivory text-[10px] tracking-[0.2em] uppercase px-3 py-1.5">
          Bestseller
        </span>

        <span className="absolute bottom-5 right-5 bg-ivory/90 text-[11px] tracking-[0.16em] uppercase px-3 py-1.5">
          {i + 1} / {gallery.length}
        </span>
      </div>
    </div>
  )
}

function Info() {
  const [size, setSize] = useState(1)
  const [qty, setQty] = useState(1)
  const [sub, setSub] = useState(false)
  const [open, setOpen] = useState(0)
  const [added, setAdded] = useState(false)
  const { add } = useCart()
const { has, toggle } = useWishlist()

const wishlistId = `serum-${parseInt(sizes[size].label)}${sub ? '-sub' : ''}`
const liked = has(wishlistId)

const handleWishlist = () => {
  toggle({
    id: wishlistId,
    name: 'Halo Radiance Serum',
    note: sizes[size].label + (sub ? ' · Subscription' : ''),
    price: unit * (sub ? 0.9 : 1),
    img: '/img/serum.png',
  })
}
  const unit = sizes[size].price
  const rowRef = useRef<HTMLDivElement>(null)
  const [rowVisible, setRowVisible] = useState(true)

  const addedTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const el = rowRef.current
    if (!el) return

    const io = new IntersectionObserver(([e]) =>
      setRowVisible(e.isIntersecting || e.boundingClientRect.top > 0)
    )

    io.observe(el)

    return () => {
      io.disconnect()
    }
  }, [])

  useEffect(() => {
    return () => {
      if (addedTimer.current) clearTimeout(addedTimer.current)
    }
  }, [])

  const total = unit * qty * (sub ? 0.9 : 1)

  const handleAddToBag = () => {
    add(
      {
        id: `serum-${parseInt(sizes[size].label)}${sub ? '-sub' : ''}`,
        name: 'Halo Radiance Serum',
        note: sizes[size].label + (sub ? ' · Subscription' : ''),
        price: unit * (sub ? 0.9 : 1),
        img: '/img/serum.png',
      },
      qty
    )

    setAdded(true)

    if (addedTimer.current) clearTimeout(addedTimer.current)

    addedTimer.current = setTimeout(() => {
      setAdded(false)
    }, 1800)
  }

  return (
    <div>
      <p className="eyebrow mb-4">Serums · Brightening</p>

      <h1 className="text-[38px] lg:text-[56px] leading-[1.05]">
        Halo Radiance <em className="text-taupe">Serum</em>
      </h1>

      <p className="mt-4 text-[15px] text-ink/65 font-light">
        Vitamin C + Niacinamide brightening concentrate
      </p>

      <a href="#reviews" className="mt-6 inline-flex items-center gap-3 text-[13px]">
        <Stars n={5} />
        <span className="font-medium">4.9</span>
        <span className="text-ink/50 underline underline-offset-4">
          2,184 reviews
        </span>
      </a>

      <div className="mt-6 lg:mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <span className="font-serif text-[30px] lg:text-[36px]">
          ${total.toFixed(0)}
        </span>

        {sub && (
          <span className="text-ink/40 line-through text-[16px]">
            ${unit * qty}
          </span>
        )}

        <span className="text-[12px] text-taupe">
          {sizes[size].label} · $
          {(unit / parseInt(sizes[size].label)).toFixed(2)} per ml
        </span>
      </div>

      <div className="mt-10">
        <div className="flex justify-between mb-3">
          <span className="eyebrow !text-ink">Size</span>
          <span className="text-[12px] text-taupe">{sizes[size].note}</span>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {sizes.map((s, k) => (
            <button
              key={s.label}
              type="button"
              onClick={() => setSize(k)}
              aria-pressed={k === size}
              className={`h-[68px] border text-left px-5 transition-colors ${
                k === size
                  ? 'border-ink bg-sand/50'
                  : 'border-taupe/40 hover:border-ink'
              }`}
            >
              <div className="text-[14px] font-medium">{s.label}</div>
              <div className="text-[12px] text-taupe">${s.price}</div>
            </button>
          ))}
        </div>
      </div>

      <label
        className={`mt-6 flex items-center gap-4 border p-5 cursor-pointer transition-colors ${
          sub ? 'border-ink bg-sand/40' : 'border-sand'
        }`}
      >
        <input
          type="checkbox"
          className="sr-only peer"
          checked={sub}
          onChange={() => setSub(!sub)}
        />

        <span className="w-4 h-4 border border-taupe grid place-items-center peer-checked:bg-ink peer-checked:border-ink peer-focus-visible:ring-2 ring-rose shrink-0">
          {sub && (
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

        <span className="flex-1">
          <span className="block text-[14px] font-medium">
            Subscribe &amp; save 10%
          </span>
          <span className="text-[12px] text-ink/55">
            Delivered every 8 weeks. Pause or cancel anytime.
          </span>
        </span>
      </label>

      <div ref={rowRef} className="mt-6 flex gap-3">
        <div
          className="h-[56px] w-[116px] lg:w-[140px] shrink-0 border border-taupe/40 flex items-center justify-between px-2"
          role="group"
          aria-label="Quantity"
        >
          <button
            type="button"
            onClick={() => setQty(Math.max(1, qty - 1))}
            aria-label="Decrease quantity"
            className="w-10 h-10 text-[20px] font-light hover:text-taupe disabled:opacity-30"
            disabled={qty === 1}
          >
            −
          </button>

          <span className="text-[15px] w-6 text-center" aria-live="polite">
            {qty}
          </span>

          <button
            type="button"
            onClick={() => setQty(Math.min(9, qty + 1))}
            aria-label="Increase quantity"
            className="w-10 h-10 text-[20px] font-light hover:text-taupe disabled:opacity-30"
            disabled={qty === 9}
          >
            +
          </button>
        </div>

        <button
          type="button"
          onClick={handleAddToBag}
          className="btn btn-dark flex-1 !h-[56px] !px-3 lg:!px-9"
        >
          {added ? (
            'Added'
          ) : (
            <>
              <span className="lg:hidden">Add to bag</span>
              <span className="hidden lg:inline">
                {`Add to bag · $${total.toFixed(0)}`}
              </span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleWishlist}
          aria-label="Save to wishlist"
          aria-pressed={liked}
          className={`w-[52px] lg:w-[56px] h-[56px] shrink-0 border border-taupe/40 grid place-items-center hover:border-ink transition-colors ${
            liked ? 'text-rose' : ''
          }`}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill={liked ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <path d={icons.heart} />
          </svg>
        </button>
      </div>

      <p className="mt-4 text-[12px] text-ink/55 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-rose" />
        In stock · Ships within 24 hours · Free shipping over $75
      </p>

      <div className="mt-8 lg:mt-10 grid grid-cols-3 gap-2 lg:gap-4 py-6 lg:py-7 border-y border-sand text-center">
        {[
          ['Vegan', 'Cruelty free'],
          ['Fragrance free', 'Dermatologist tested'],
          ['Refillable', 'Recyclable pods'],
        ].map(([a, b]) => (
          <div key={a}>
            <p className="font-serif text-[16px]">{a}</p>
            <p className="text-[11px] text-taupe mt-1">{b}</p>
          </div>
        ))}
      </div>

      <div className="mt-2">
        {accordion.map(([t, b], k) => (
          <div key={t} className="border-b border-sand">
            <button
              type="button"
              onClick={() => setOpen(open === k ? -1 : k)}
              aria-expanded={open === k}
              className="w-full flex justify-between items-center py-5 eyebrow !text-ink"
            >
              {t}
              <span className="text-[18px] font-light tracking-normal">
                {open === k ? '–' : '+'}
              </span>
            </button>

            {open === k && (
              <p className="pb-6 text-[14px] leading-[1.8] text-ink/70 font-light">
                {b}
              </p>
            )}
          </div>
        ))}
      </div>

      <div
        className={`lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-ivory border-t border-sand px-5 py-3 flex items-center gap-4 transition-transform duration-300 ${
          rowVisible ? 'translate-y-full' : 'translate-y-0'
        }`}
        aria-hidden={rowVisible}
      >
        <div className="min-w-0">
          <p className="font-serif text-[16px] leading-tight truncate">
            Halo Radiance Serum
          </p>
          <p className="text-[12px] text-taupe">
            {sizes[size].label} · ${total.toFixed(0)}
          </p>
        </div>

        <button
          type="button"
          tabIndex={rowVisible ? -1 : 0}
          onClick={handleAddToBag}
          className="btn btn-dark ml-auto !h-12 !px-6 shrink-0"
        >
          {added ? 'Added' : 'Add to bag'}
        </button>
      </div>
    </div>
  )
}


function Reviews() {
  type Review = {
    n: string
    loc: string
    r: number
    d: string
    t: string
    b: string
    skin: string
    helpful: number
  }

  const STORAGE_KEY = 'lumiere-product-reviews'

  const [filter, setFilter] = useState(0)
  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState('')
  const [rating, setRating] = useState(5)
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [skin, setSkin] = useState('Normal')
  const [message, setMessage] = useState('')

  const [userReviews, setUserReviews] = useState<Review[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const allReviews = [...userReviews, ...reviews]
  const list = allReviews.filter((r) => !filter || r.r === filter)

  const submitReview = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const newReview: Review = {
      n: name.trim(),
      loc: 'Customer',
      r: rating,
      d: new Date().toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      }),
      t: title.trim(),
      b: body.trim(),
      skin,
      helpful: 0,
    }

    const updated = [newReview, ...userReviews]

    setUserReviews(updated)

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    } catch {
      setMessage('Could not save your review. Please try again.')
      return
    }

    setName('')
    setRating(5)
    setTitle('')
    setBody('')
    setSkin('Normal')
    setShowForm(false)
    setFilter(0)
    setMessage('Thank you! Your review has been submitted.')
  }

  return (
    <section
      id="reviews"
      className="mx-auto max-w-[1440px] px-5 lg:px-16 pt-20 lg:pt-36"
    >
      <div className="text-center mb-10 lg:mb-16">
        <p className="eyebrow mb-4">Reviews</p>
        <h2 className="text-[32px] lg:text-[48px]">
          Loved by {2184 + userReviews.length} customers
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-12 lg:gap-24">
        <div className="self-start">
          <div className="flex items-end gap-4">
            <span className="font-serif text-[52px] lg:text-[72px] leading-none">
              4.9
            </span>

            <div className="pb-2">
              <Stars n={5} size={18} />
              <p className="text-[12px] text-taupe mt-2">
                Based on {2184 + userReviews.length} reviews
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            {breakdown.map(([s, pct]) => (
              <button
                type="button"
                key={s}
                onClick={() => setFilter(filter === s ? 0 : s)}
                aria-pressed={filter === s}
                className={`w-full flex items-center gap-4 text-[12px] hover:text-taupe ${
                  filter === s ? 'font-medium' : ''
                }`}
              >
                <span className="w-10 text-left">{s} star</span>
                <span className="flex-1 h-1 bg-sand">
                  <span
                    className="block h-1 bg-ink"
                    style={{ width: `${pct}%` }}
                  />
                </span>
                <span className="w-9 text-right text-ink/50">{pct}%</span>
              </button>
            ))}
          </div>

          <div className="mt-8 pt-8 border-t border-sand">
            <p className="text-[13px] mb-1">
              <span className="font-medium">96%</span> would recommend
            </p>
            <p className="text-[12px] text-taupe">Brighter skin in 4 weeks*</p>
          </div>

          <button
            type="button"
            onClick={() => {
              setShowForm(!showForm)
              setMessage('')
            }}
            className="btn btn-line mt-8 w-full"
          >
            {showForm ? 'Cancel review' : 'Write a review'}
          </button>

          {message && (
            <p className="mt-4 text-[13px] text-rose">{message}</p>
          )}

          {showForm && (
            <form onSubmit={submitReview} className="mt-6 space-y-4">
              <div>
                <label className="block text-[12px] mb-2">Your name</label>
                <input
                  required
                  maxLength={60}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-sand p-3 text-[13px] bg-transparent"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="block text-[12px] mb-2">Your rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`${star} stars`}
                      className={`text-2xl ${
                        star <= rating ? 'text-rose' : 'text-sand'
                      }`}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[12px] mb-2">Skin type</label>
                <select
                  value={skin}
                  onChange={(e) => setSkin(e.target.value)}
                  className="w-full border border-sand p-3 text-[13px] bg-transparent"
                >
                  {['Normal', 'Dry', 'Oily', 'Combination', 'Sensitive'].map(
                    (option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div>
                <label className="block text-[12px] mb-2">Review title</label>
                <input
                  required
                  maxLength={100}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full border border-sand p-3 text-[13px] bg-transparent"
                  placeholder="Summarize your experience"
                />
              </div>

              <div>
                <label className="block text-[12px] mb-2">Your review</label>
                <textarea
                  required
                  minLength={10}
                  maxLength={1000}
                  rows={5}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className="w-full border border-sand p-3 text-[13px] bg-transparent resize-y"
                  placeholder="Tell us about your experience..."
                />
              </div>

              <button type="submit" className="btn btn-dark w-full">
                Submit review
              </button>
            </form>
          )}
        </div>

        <div>
          <div className="flex justify-between items-center pb-5 border-b border-sand text-[13px] text-ink/60">
            <span>{filter ? `${filter}-star reviews` : 'Most helpful'}</span>

            {filter > 0 && (
              <button
                type="button"
                onClick={() => setFilter(0)}
                className="underline underline-offset-4 hover:text-ink"
              >
                Show all
              </button>
            )}
          </div>

          {list.length ? (
            list.map((r, index) => (
              <article
                key={`${r.n}-${r.d}-${index}`}
                className="py-8 lg:py-9 border-b border-sand grid grid-cols-1 lg:grid-cols-[170px_1fr] gap-4 lg:gap-10"
              >
                <div>
                  <div className="w-11 h-11 rounded-full bg-sand grid place-items-center font-serif text-[18px]">
                    {r.n[0]}
                  </div>

                  <p className="mt-4 text-[14px] font-medium">{r.n}</p>
                  <p className="text-[12px] text-taupe">{r.loc}</p>
                  <p className="text-[11px] text-ink/50 mt-3">
                    Skin: {r.skin}
                  </p>
                  <p className="text-[11px] text-rose mt-1 tracking-wide">
                    {r.loc === 'Customer' ? 'Customer review' : 'Verified buyer'}
                  </p>
                </div>

                <div>
                  <div className="flex justify-between items-center">
                    <Stars n={r.r} />
                    <span className="text-[12px] text-ink/45">{r.d}</span>
                  </div>

                  <h3 className="font-serif text-[22px] mt-3">{r.t}</h3>

                  <p className="mt-3 text-[14px] leading-[1.85] text-ink/70 font-light">
                    {r.b}
                  </p>

                  <button
                    type="button"
                    className="mt-5 text-[12px] text-taupe hover:text-ink"
                  >
                    Helpful ({r.helpful})
                  </button>
                </div>
              </article>
            ))
          ) : (
            <p className="py-16 text-center text-ink/55 text-[14px]">
              No reviews with this rating.
            </p>
          )}

          <div className="pt-10 text-center">
            <button
              type="button"
              onClick={() => setFilter(0)}
              className="link-u"
            >
              Read all reviews
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}



export function ProductPage() {
  const { add } = useCart()
  const [quickAdded, setQuickAdded] = useState<string | null>(null)

  const quickTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (quickTimer.current) clearTimeout(quickTimer.current)
    }
  }, [])

  const relatedCartIds: Record<string, string> = {
    'Velour Barrier Cream': 'p2',
    'Petal Soft Cleanser': 'p3',
    'Dew Veil Hyaluronic Serum': 'p4',
    'Sheer Veil SPF 50': 'p10',
  }

  const handleQuickAdd = (p: (typeof related)[number]) => {
    add({
      id: relatedCartIds[p.name],
      name: p.name,
      note: p.note,
      price: p.price,
      img: p.img,
    })

    setQuickAdded(p.name)

    if (quickTimer.current) clearTimeout(quickTimer.current)

    quickTimer.current = setTimeout(() => {
      setQuickAdded(null)
      quickTimer.current = null
    }, 1600)
  }

  return (
    <div className="overflow-x-clip">
      <Header />

      <main>
        <div className="mx-auto max-w-[1440px] px-5 lg:px-16 pt-5 lg:pt-8 pb-6 lg:pb-10">
          <nav
            className="text-[10px] lg:text-[11px] tracking-[0.16em] uppercase text-taupe flex gap-2 whitespace-nowrap overflow-x-auto [scrollbar-width:none]"
            aria-label="Breadcrumb"
          >
            <a href="#/" className="hover:text-ink">Home</a>
            <span>/</span>
            <a href="#/shop" className="hover:text-ink">Skincare</a>
            <span>/</span>
            <a href="#/shop" className="hover:text-ink">Serums</a>
            <span>/</span>
            <span className="text-ink">Halo Radiance Serum</span>
          </nav>
        </div>

        <section className="mx-auto max-w-[1440px] px-5 lg:px-16 grid grid-cols-1 lg:grid-cols-[1fr_540px] gap-10 lg:gap-20">
          <Gallery />
          <Info />
        </section>

        {/* Key actives */}
        <section className="mt-20 lg:mt-36 bg-sand/60">
          <div className="mx-auto max-w-[1440px] px-5 lg:px-16 py-14 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-10 lg:gap-24 items-start">
              <div>
                <p className="eyebrow mb-4">Key ingredients</p>

                <h2 className="text-[30px] lg:text-[44px] leading-tight">
                  Four actives, <em className="text-taupe">one glow.</em>
                </h2>

                <p className="mt-6 text-ink/70 font-light leading-[1.8] text-[15px]">
                  A short, purposeful formula at clinically effective concentrations, with nothing added for show.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-8 lg:gap-y-10">
                {actives.map(([pct, name, d]) => (
                  <div
                    key={name}
                    className="border-t border-ink pt-5 flex gap-6"
                  >
                    <span className="font-serif italic text-rose text-[34px] leading-none w-[80px] shrink-0">
                      {pct}
                    </span>

                    <div>
                      <h3 className="text-[22px]">{name}</h3>
                      <p className="text-[13px] text-ink/65 mt-2 leading-relaxed">
                        {d}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Reviews />

        {/* Related products */}
        <section className="mx-auto max-w-[1440px] px-5 lg:px-16 pt-20 lg:pt-36 pb-20 lg:pb-32">
          <div className="flex items-end justify-between gap-4 mb-8 lg:mb-14">
            <div>
              <p className="eyebrow mb-4">Complete the ritual</p>
              <h2 className="text-[32px] lg:text-[48px]">
                You may also love
              </h2>
            </div>

            <a href="#/shop" className="link-u">
              Shop all skincare
            </a>
          </div>

          <div className="flex lg:grid lg:grid-cols-4 gap-3 lg:gap-6 overflow-x-auto snap-x snap-mandatory scroll-px-5 -mx-5 px-5 lg:mx-0 lg:px-0 [scrollbar-width:none]">
            {related.map((p) => (
              <article
                key={p.name}
                className="group block w-[62%] lg:w-auto shrink-0 snap-start"
              >
                <div className="relative overflow-hidden bg-sand/60 aspect-[4/5] zoom">
                  <a href="#/product" aria-label={`View ${p.name}`}>
                    <img
                      src={p.img}
                      alt={p.name}
                      className="w-full h-full object-cover mix-blend-multiply"
                    />
                  </a>

                  {p.tag && (
                    <span className="absolute top-4 left-4 bg-ivory text-[10px] tracking-[0.2em] uppercase px-3 py-1.5 pointer-events-none">
                      {p.tag}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => handleQuickAdd(p)}
                    className="absolute left-0 right-0 bottom-0 h-12 bg-ink text-ivory text-[11px] tracking-[0.2em] uppercase grid place-items-center lg:translate-y-full lg:group-hover:translate-y-0 lg:group-focus-within:translate-y-0 transition-transform duration-500"
                  >
                    {quickAdded === p.name
                      ? 'Added to bag'
                      : `Quick add · $${p.price}`}
                  </button>
                </div>

                <div className="mt-5 flex justify-between gap-4">
                  <div>
                    <h3 className="text-[19px]">
                      <a
                        href="#/product"
                        className="hover:text-taupe transition-colors"
                      >
                        {p.name}
                      </a>
                    </h3>

                    <p className="text-[12px] text-taupe mt-1.5">
                      {p.note}
                    </p>
                  </div>

                  <p className="text-[15px] font-medium">${p.price}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />
      <div className="h-[72px] lg:hidden bg-ink" />
    </div>
  )
}
