import { Header, Footer, Icon, icons } from './shared'
import { useCart } from './cart'
import { useWishlist } from './wishlist'
const products = [
  {
    id: 'serum-30',
    name: 'Halo Radiance Serum',
    note: 'Vitamin C + Niacinamide · 30 ml',
    price: 98,
    img: '/img/serum.png',
    tag: 'Bestseller',
    rating: '4.9',
    reviews: 2184
  },
  {
    id: 'p2',
    name: 'Velour Barrier Cream',
    note: 'Ceramides + Squalane · 50 ml',
    price: 84,
    img: '/img/cream.png',
    tag: 'New',
    rating: '4.8',
    reviews: 936
  },
  {
    id: 'p3',
    name: 'Petal Soft Cleanser',
    note: 'Rose Clay + Oat Milk · 150 ml',
    price: 46,
    img: '/img/cleanser.png',
    tag: '',
    rating: '4.9',
    reviews: 1572
  },
  {
    id: 'serum-refill-30',
    name: 'Halo Radiance Serum',
    note: 'Refill Pod · 30 ml',
    price: 82,
    img: '/img/serum.png',
    tag: 'Refillable',
    rating: '4.8',
    reviews: 612
  },
]

const categories = [
  { label: 'Serums', count: '12 products', img: '/img/serum.png' },
  { label: 'Moisturisers', count: '9 products', img: '/img/cream.png' },
  { label: 'Cleansers', count: '7 products', img: '/img/cleanser.png' },
  { label: 'Rituals & Sets', count: '6 sets', img: '/img/hero.png' },
]

function Hero() {
  return (
    <section className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-[560px_1fr] lg:min-h-[780px]">
      <div className="px-5 pt-10 pb-12 lg:pl-16 lg:pr-12 lg:py-0 flex flex-col justify-center">
        <p className="eyebrow mb-8">The Autumn Collection</p>
        <h1 className="text-[44px] lg:text-[76px] leading-[1.02] tracking-[-0.01em]">
          Skin, in its<br /><em className="text-taupe">purest light.</em>
        </h1>
        <p className="mt-8 text-[16px] leading-[1.8] text-ink/70 max-w-[400px] font-light">
          Dermatologist-tested formulas, clinically proven actives and quiet, considered rituals — designed to reveal a calm, luminous complexion.
        </p>
        <div className="mt-10 lg:mt-12 flex flex-wrap items-center gap-x-8 gap-y-5">
          <a href="#/shop" className="btn btn-dark">Shop the collection</a>
          <a href="#ritual" className="link-u">Discover rituals</a>
        </div>
        <div className="mt-10 lg:mt-16 pt-8 border-t border-sand grid grid-cols-3 gap-4 lg:gap-6 max-w-[440px]">
          {[['98%', 'saw visible glow*'], ['0', 'parabens or fragrance'], ['12k+', 'five-star reviews']].map(([n, t]) => (
            <div key={t}>
              <div className="font-serif text-[28px]">{n}</div>
              <div className="text-[11px] text-taupe mt-1 leading-snug">{t}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="relative px-5 pb-10 lg:px-0 lg:pr-16 lg:py-10">
        <div className="relative h-[440px] lg:h-full overflow-hidden bg-sand">
          <img src="/img/hero.png" alt="LUMIÈRE serum and cream on travertine" className="absolute inset-0 w-full h-full object-cover" />
        </div>
        <div className="absolute left-5 lg:left-0 bottom-10 lg:bottom-24 bg-ivory p-5 lg:p-7 w-[220px] lg:w-[260px] shadow-[0_20px_60px_-20px_rgba(41,39,37,.25)]">
          <p className="eyebrow !text-rose mb-2">Featured</p>
          <p className="font-serif text-[20px] leading-tight">The Halo Ritual</p>
          <p className="text-[12px] text-ink/60 mt-2 mb-4">Serum + Cream duo. Save 15%.</p>
          <a href="#" className="link-u !text-[11px]">Shop now</a>
        </div>
      </div>
    </section>
  )
}

function Press() {
  return (
    <section className="border-y border-sand bg-sand/40">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-16 py-8 lg:py-0 lg:h-[96px] flex flex-wrap lg:flex-nowrap justify-center gap-x-8 gap-y-3 items-center lg:justify-between">
        <span className="eyebrow w-full text-center lg:w-auto">As featured in</span>
        {['VOGUE', 'Harper’s BAZAAR', 'ELLE', 'Allure', 'The Cut'].map((p, i) => (
          <span key={p} className={`text-[17px] lg:text-[22px] text-ink/55 ${i % 2 ? 'font-serif italic' : 'font-serif tracking-[0.15em]'}`}>{p}</span>
        ))}
      </div>
    </section>
  )
}

function Categories() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 lg:px-16 pt-16 lg:pt-32">
      <div className="flex items-end justify-between gap-4 mb-8 lg:mb-14">
        <div>
          <p className="eyebrow mb-4">Shop by category</p>
          <h2 className="text-[32px] lg:text-[48px] leading-tight">Considered essentials</h2>
        </div>
        <a href="#" className="link-u">View all products</a>
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-6">
        {categories.map((c, i) => (
          <a key={c.label} href="#/shop" className={`group block ${i % 2 ? 'lg:mt-12' : ''}`}>
            <div className="zoom overflow-hidden bg-sand aspect-[4/5]">
              <img src={c.img} alt={c.label} className="w-full h-full object-cover" />
            </div>
            <div className="flex items-center justify-between mt-4 lg:mt-5">
              <div>
                <h3 className="text-[18px] lg:text-[22px]">{c.label}</h3>
                <p className="text-[12px] text-taupe mt-1">{c.count}</p>
              </div>
              <span className="text-taupe group-hover:translate-x-1 transition-transform"><Icon d={icons.arrow} /></span>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}

function ProductCard({ p }: { p: (typeof products)[number] }) {
  const { add } = useCart()
  const { has, toggle } = useWishlist()

  const liked = has(p.id)

  const handleWishlist = () => {
  console.log('Wishlist clicked:', p.id)

  toggle({
    id: String(p.id),
    name: p.name,
    note: p.note.split(' · ').pop()!,
    price: p.price,
    img: p.img,
  })

  console.log('Wishlist toggle called')
}

  return (
    <article className="group">
      <div className="relative overflow-hidden bg-sand/60 aspect-[4/5] zoom">
        <img
          src={p.img}
          alt={p.name}
          className="w-full h-full object-cover mix-blend-multiply"
        />

        {p.tag && (
          <span className="absolute top-4 left-4 bg-ivory text-[10px] tracking-[0.2em] uppercase px-3 py-1.5">
            {p.tag}
          </span>
        )}

        <button
          onClick={handleWishlist}
          aria-label={liked ? 'Remove from wishlist' : 'Save to wishlist'}
          aria-pressed={liked}
          className={`absolute top-4 right-4 w-9 h-9 rounded-full bg-ivory grid place-items-center transition-colors ${
            liked ? 'text-rose' : 'text-ink'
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
          onClick={() =>
            add({
              id: p.id,
              name: p.name,
              note: p.note.split(' · ').pop()!,
              price: p.price,
              img: p.img,
            })
          }
          className="absolute left-0 right-0 bottom-0 h-10 lg:h-12 bg-ink text-ivory text-[10px] lg:text-[11px] tracking-[0.2em] uppercase lg:translate-y-full lg:group-hover:translate-y-0 transition-transform duration-500"
        >
          Add to bag
        </button>
      </div>

      <div className="mt-4 lg:mt-5 flex flex-col lg:flex-row justify-between gap-1 lg:gap-4">
        <div>
          <h3 className="text-[16px] lg:text-[19px]">{p.name}</h3>
          <p className="text-[12px] text-taupe mt-1.5">{p.note}</p>
          <p className="text-[12px] mt-3 text-ink/70">
            <span className="text-rose tracking-widest">★★★★★</span> {p.rating}{' '}
            <span className="text-ink/40">
              ({p.reviews.toLocaleString()})
            </span>
          </p>
        </div>

        <p className="text-[15px] font-medium">${p.price}</p>
      </div>
    </article>
  )
}

function Bestsellers() {
  return (
    <section id="bestsellers" className="mx-auto max-w-[1440px] px-5 lg:px-16 pt-20 lg:pt-36">
      <div className="text-center mb-8 lg:mb-16">
        <p className="eyebrow mb-4">Most loved</p>
        <h2 className="text-[32px] lg:text-[48px]">The bestsellers</h2>
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-9 lg:grid-cols-4 lg:gap-6">
        {products.map((p, i) => <ProductCard key={i} p={p} />)}
      </div>
    </section>
  )
}

function Story() {
  return (
    <section id="story" className="mt-20 lg:mt-36 bg-sand/60">
      <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-2 items-center">
        <div className="h-[420px] lg:h-[760px] overflow-hidden">
          <img src="/img/portrait.png" alt="Radiant skin" className="w-full h-full object-cover" />
        </div>
        <div className="px-5 py-12 lg:px-24 lg:py-0">
          <p className="eyebrow mb-6">Our philosophy</p>
          <h2 className="text-[34px] lg:text-[52px] leading-[1.1]">Beauty that begins with <em className="text-taupe">restraint.</em></h2>
          <p className="mt-8 text-[16px] leading-[1.85] text-ink/70 font-light max-w-[480px]">
            Every LUMIÈRE formula is built around fewer, better ingredients — sourced responsibly, concentrated for results and made in small batches in Grasse, France.
          </p>
          <ul className="mt-10 space-y-5 max-w-[480px]">
            {[['Clinically proven', 'Independently tested on all skin tones'], ['Clean, never compromised', 'Free from 1,400+ restricted ingredients'], ['Refillable by design', 'Glass vessels, recyclable pods']].map(([t, d]) => (
              <li key={t} className="flex gap-5 pb-5 border-b border-taupe/25">
                <span className="w-1.5 h-1.5 rounded-full bg-rose mt-2.5 shrink-0" />
                <div><p className="font-serif text-[19px]">{t}</p><p className="text-[13px] text-ink/60 mt-1">{d}</p></div>
              </li>
            ))}
          </ul>
          <a href="#" className="btn btn-line mt-12">Our story</a>
        </div>
      </div>
    </section>
  )
}

function Ritual() {
  const steps = [
    ['01', 'Cleanse', 'Petal Soft Cleanser', 'Melts away the day without stripping.'],
    ['02', 'Illuminate', 'Halo Radiance Serum', 'Brightens tone and refines texture.'],
    ['03', 'Restore', 'Velour Barrier Cream', 'Locks in moisture for 72 hours.'],
  ]
  return (
    <section id="ritual" className="mx-auto max-w-[1440px] px-5 lg:px-16 pt-20 lg:pt-36">
      <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-10 lg:gap-24">
        <div>
          <p className="eyebrow mb-4">The daily ritual</p>
          <h2 className="text-[32px] lg:text-[48px] leading-tight">Three steps to quiet radiance</h2>
          <p className="mt-6 text-ink/70 font-light leading-[1.8]">A complete routine, curated by our skin experts and available as a set at a considered saving.</p>
          <a href="#" className="btn btn-dark mt-8 lg:mt-10 w-full lg:w-auto">Shop the ritual · $194</a>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {steps.map(([n, t, p, d]) => (
            <div key={n} className="border-t border-ink pt-6">
              <span className="font-serif italic text-rose text-[28px]">{n}</span>
              <h3 className="text-[28px] mt-8">{t}</h3>
              <p className="text-[12px] tracking-wide text-taupe mt-2 uppercase">{p}</p>
              <p className="text-[14px] text-ink/65 mt-4 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Reviews() {
  const r = [
    ['My skin has never looked this even. The serum is the one product I would never be without.', 'Amélie R.', 'Verified buyer'],
    ['Feels like a luxury spa ritual every evening. Beautiful packaging, even better results.', 'Sofia M.', 'Verified buyer'],
    ['Finally, a brand that is gentle on sensitive skin and still delivers visible results.', 'Hannah K.', 'Verified buyer'],
  ]
  return (
    <section className="mx-auto max-w-[1440px] px-5 lg:px-16 pt-20 lg:pt-36">
      <div className="text-center mb-8 lg:mb-14">
        <p className="eyebrow mb-4">Reviews</p>
        <h2 className="text-[32px] lg:text-[48px]">Loved by 120,000 customers</h2>
      </div>
      <div className="flex lg:grid lg:grid-cols-3 gap-4 lg:gap-6 overflow-x-auto snap-x snap-mandatory scroll-px-5 -mx-5 px-5 lg:mx-0 lg:px-0 pb-2 [scrollbar-width:none]">
        {r.map(([q, n, v]) => (
          <figure key={n} className="border border-sand p-7 lg:p-10 bg-white/30 min-w-[300px] lg:min-w-0 snap-start">
            <div className="text-rose tracking-[0.3em] text-sm mb-6">★★★★★</div>
            <blockquote className="font-serif text-[19px] lg:text-[21px] leading-[1.5]">“{q}”</blockquote>
            <figcaption className="mt-8 text-[12px] tracking-wide"><span className="font-medium">{n}</span> <span className="text-taupe">· {v}</span></figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

function Perks() {
  return (
    <section className="mt-20 lg:mt-36 border-y border-sand">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-16 grid grid-cols-2 lg:grid-cols-4">
        {[['Free shipping', 'On orders over $75'], ['Free samples', 'Three with every order'], ['60-day returns', 'Love it or send it back'], ['Skin consultation', 'Complimentary, online']].map(([t, d]) => (
          <div key={t} className="py-7 lg:py-10 px-4 lg:px-8 text-center border-sand border-b lg:border-b-0 even:border-l lg:border-l lg:first:border-l-0">
            <p className="font-serif text-[19px]">{t}</p>
            <p className="text-[12px] text-taupe mt-1.5">{d}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Home() {
  return (
    <div className="overflow-x-clip">
      <Header />
      <main>
        <Hero />
        <Press />
        <Categories />
        <Bestsellers />
        <Story />
        <Ritual />
        <Reviews />
        <Perks />
      </main>
      <Footer />
    </div>
  )
}
