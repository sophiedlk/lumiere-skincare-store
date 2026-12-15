
import { useState, type ReactNode } from 'react'
import { Header, Footer } from './shared'
import { useCart, money, FREE_SHIPPING, type Item } from './cart'
import { saveOrder, saveProfile, type Order, type Profile } from './account'

const STD = 8
const EXPRESS = 18
const TAX = 0.08

const shippingFor = (after: number, method: 'standard' | 'express') =>
  method === 'express' ? EXPRESS : after >= FREE_SHIPPING ? 0 : STD

function isValidCardNumber(value: string) {
  const digits = value.replace(/\D/g, '')

  if (digits.length < 15 || digits.length > 16) return false

  let sum = 0
  let double = false

  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = Number(digits[i])

    if (double) {
      digit *= 2
      if (digit > 9) digit -= 9
    }

    sum += digit
    double = !double
  }

  return sum % 10 === 0
}

function isValidExpiry(value: string) {
  const match = value.match(/^(\d{2})\s*\/\s*(\d{2})$/)
  if (!match) return false

  const month = Number(match[1])
  const year = Number(match[2])

  if (month < 1 || month > 12) return false

  const now = new Date()
  const currentYear = now.getFullYear() % 100
  const currentMonth = now.getMonth() + 1

  return year > currentYear || (year === currentYear && month >= currentMonth)
}

function Qty({ item }: { item: Item }) {
  const { setQty } = useCart()

  return (
    <div
      className="h-11 w-[116px] border border-taupe/40 flex items-center justify-between px-1"
      role="group"
      aria-label={`Quantity of ${item.name}`}
    >
      <button
        type="button"
        onClick={() => setQty(item.id, item.qty - 1)}
        disabled={item.qty === 1}
        aria-label="Decrease quantity"
        className="w-9 h-9 text-[18px] font-light hover:text-taupe disabled:opacity-30"
      >
        −
      </button>

      <span className="text-[14px]" aria-live="polite">
        {item.qty}
      </span>

      <button
        type="button"
        onClick={() => setQty(item.id, item.qty + 1)}
        disabled={item.qty === 9}
        aria-label="Increase quantity"
        className="w-9 h-9 text-[18px] font-light hover:text-taupe disabled:opacity-30"
      >
        +
      </button>
    </div>
  )
}

function Promo() {
  const { promo, setPromo, clearPromo } = useCart()
  const [v, setV] = useState('')
  const [err, setErr] = useState(false)

  if (promo) {
    return (
      <div className="flex items-center justify-between bg-sand/60 px-4 h-12 text-[13px]">
        <span>
          <span className="text-rose">●</span>&nbsp; {promo} applied · 10% off
        </span>

        <button
          type="button"
          onClick={clearPromo}
          className="text-[11px] tracking-[0.16em] uppercase underline underline-offset-4 hover:text-taupe"
        >
          Remove
        </button>
      </div>
    )
  }

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          setErr(!setPromo(v))
          setV('')
        }}
        className="flex border-b border-taupe/50"
      >
        <input
          value={v}
          onChange={(e) => {
            setV(e.target.value)
            setErr(false)
          }}
          placeholder="Promo code"
          aria-label="Promo code"
          className="flex-1 h-12 bg-transparent outline-none text-[14px] placeholder:text-ink/40"
        />

        <button className="text-[11px] tracking-[0.2em] uppercase hover:text-taupe">
          Apply
        </button>
      </form>

      {err && (
        <p className="text-[12px] text-[#a0524b] mt-2" role="alert">
          That code isn’t valid. Try LUMIERE10.
        </p>
      )}
    </div>
  )
}

function Row({
  k,
  v,
  strong,
}: {
  k: ReactNode
  v: ReactNode
  strong?: boolean
}) {
  return (
    <div
      className={`flex justify-between ${
        strong
          ? 'text-[17px] font-medium pt-5 border-t border-sand'
          : 'text-[14px] text-ink/70'
      }`}
    >
      <span>{k}</span>

      <span className={strong ? 'font-serif text-[26px] font-normal' : 'text-ink'}>
        {v}
      </span>
    </div>
  )
}

function Progress({ subtotal }: { subtotal: number }) {
  const left = FREE_SHIPPING - subtotal

  return (
    <div className="bg-sand/50 p-6">
      <p className="text-[13px]">
        {left > 0 ? (
          <>
            You are <span className="font-medium">{money(left)}</span> away from complimentary shipping.
          </>
        ) : (
          <>
            Your order qualifies for <span className="font-medium">complimentary shipping</span>.
          </>
        )}
      </p>

      <div className="h-px bg-taupe/30 mt-4">
        <div
          className="h-px bg-ink transition-all duration-500"
          style={{ width: `${Math.min(100, (subtotal / FREE_SHIPPING) * 100)}%` }}
        />
      </div>
    </div>
  )
}

export function CartPage() {
  const { items, subtotal, discount, remove, restore, count, add } = useCart()

  const [removed, setRemoved] = useState<Item | null>(null)

  const after = subtotal - discount
  const ship = shippingFor(after, 'standard')
  const tax = after * TAX
  const total = after + ship + tax

  const suggestions = [
    {
      id: 'p3',
      name: 'Petal Soft Cleanser',
      note: '150 ml',
      price: 46,
      img: '/img/cleanser.png',
    },
    {
      id: 'p10',
      name: 'Sheer Veil SPF 50',
      note: '50 ml',
      price: 58,
      img: '/img/cleanser.png',
    },
    {
      id: 'p7',
      name: 'Clay Veil Detox Mask',
      note: '75 ml',
      price: 64,
      img: '/img/cream.png',
    },
  ].filter((s) => !items.some((i) => i.id === s.id))

  return (
    <div className="overflow-x-clip">
      <Header />

      <main className="mx-auto max-w-[1440px] px-5 lg:px-16 pt-8 pb-20 lg:pb-32">
        <nav
          className="text-[11px] tracking-[0.16em] uppercase text-taupe flex gap-2"
          aria-label="Breadcrumb"
        >
          <a href="#/" className="hover:text-ink">Home</a>
          <span>/</span>
          <span className="text-ink">Shopping bag</span>
        </nav>

        <div className="mt-6 lg:mt-10 flex items-end justify-between pb-6 lg:pb-10 border-b border-sand">
          <h1 className="text-[40px] lg:text-[60px] leading-none">
            Your bag{' '}
            <em className="text-taupe text-[20px] lg:text-[28px] ml-1 lg:ml-2 not-italic font-serif">
              ({count})
            </em>
          </h1>

          <a href="#/shop" className="link-u">
            Continue shopping
          </a>
        </div>

        {removed && (
          <div
            className="mt-6 flex items-center justify-between bg-sand/60 px-5 h-12 text-[13px]"
            role="status"
          >
            <span>{removed.name} was removed from your bag.</span>

            <button
              type="button"
              onClick={() => {
                restore(removed)
                setRemoved(null)
              }}
              className="text-[11px] tracking-[0.16em] uppercase underline underline-offset-4 hover:text-taupe"
            >
              Undo
            </button>
          </div>
        )}

        {items.length === 0 ? (
          <div className="py-36 text-center">
            <h2 className="text-[40px]">Your bag is empty</h2>

            <p className="text-ink/60 mt-3 text-[15px] font-light">
              Discover formulas designed to reveal your most luminous skin.
            </p>

            <a href="#/shop" className="btn btn-dark mt-10">
              Shop skincare
            </a>
          </div>
        ) : (
          <div className="mt-6 lg:mt-10 grid grid-cols-1 lg:grid-cols-[1fr_440px] gap-12 lg:gap-24 items-start">
            <div>
              <div className="hidden lg:grid grid-cols-[1fr_140px_100px_32px] gap-6 pb-4 border-b border-sand eyebrow">
                <span>Product</span>
                <span>Quantity</span>
                <span className="text-right">Total</span>
                <span />
              </div>

              {items.map((i) => (
                <article
                  key={i.id}
                  className="relative grid grid-cols-[1fr_auto] lg:grid-cols-[1fr_140px_100px_32px] gap-x-4 lg:gap-x-6 gap-y-4 items-center py-6 lg:py-8 border-b border-sand"
                >
                  <div className="col-span-2 lg:col-span-1 flex gap-4 lg:gap-6 items-center">
                    <a
                      href="#/product"
                      className="w-[96px] lg:w-[112px] aspect-[4/5] bg-sand/60 shrink-0 overflow-hidden"
                    >
                      <img
                        src={i.img}
                        alt={i.name}
                        className="w-full h-full object-cover mix-blend-multiply"
                      />
                    </a>

                    <div className="pr-8 lg:pr-0">
                      <h3 className="text-[18px] lg:text-[21px]">
                        <a href="#/product" className="hover:text-taupe transition-colors">
                          {i.name}
                        </a>
                      </h3>

                      <p className="text-[12px] text-taupe mt-1.5">{i.note}</p>
                      <p className="text-[13px] mt-3 text-ink/70">{money(i.price)}</p>
                    </div>
                  </div>

                  <Qty item={i} />

                  <p className="text-right text-[16px] lg:text-[15px] font-medium">
                    {money(i.price * i.qty)}
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      remove(i.id)
                      setRemoved(i)
                    }}
                    aria-label={`Remove ${i.name}`}
                    className="absolute top-4 right-[-6px] lg:static w-10 h-10 lg:w-8 lg:h-8 grid place-items-center text-ink/50 hover:text-ink transition-colors"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                    >
                      <path d="M5 5l14 14M19 5L5 19" />
                    </svg>
                  </button>
                </article>
              ))}

              <div className="mt-10 flex gap-4 items-center text-[13px] text-ink/60">
                <span className="w-1.5 h-1.5 rounded-full bg-rose" />
                Three complimentary samples will be added to your order.
              </div>

              {suggestions.length > 0 && (
                <div className="mt-14 lg:mt-20">
                  <h2 className="text-[26px] lg:text-[30px] mb-6 lg:mb-8">
                    Complete your ritual
                  </h2>

                  <div className="flex lg:grid lg:grid-cols-3 gap-3 lg:gap-6 overflow-x-auto snap-x snap-mandatory scroll-px-5 -mx-5 px-5 lg:mx-0 lg:px-0 [scrollbar-width:none]">
                    {suggestions.map((s) => (
                      <div key={s.id} className="w-[58%] lg:w-auto shrink-0 snap-start">
                        <div className="aspect-[4/5] bg-sand/60 overflow-hidden">
                          <img
                            src={s.img}
                            alt={s.name}
                            className="w-full h-full object-cover mix-blend-multiply"
                          />
                        </div>

                        <div className="mt-4 flex justify-between">
                          <div>
                            <h3 className="text-[17px]">{s.name}</h3>
                            <p className="text-[12px] text-taupe mt-1">{s.note}</p>
                          </div>

                          <span className="text-[14px] font-medium">${s.price}</span>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            add({
                              id: s.id,
                              name: s.name,
                              note: s.note,
                              price: s.price,
                              img: s.img,
                            })
                          }
                          className="btn btn-line !h-11 w-full mt-4 !text-[11px]"
                        >
                          Add to bag
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <aside className="bg-sand/50 p-6 lg:p-10 lg:sticky lg:top-[140px]">
              <h2 className="text-[24px] lg:text-[28px] mb-6 lg:mb-8">
                Order summary
              </h2>

              <div className="space-y-4">
                <Row k="Subtotal" v={money(subtotal)} />

                {discount > 0 && (
                  <Row k="Promo discount" v={`− ${money(discount)}`} />
                )}

                <Row k="Shipping" v={ship === 0 ? 'Free' : money(ship)} />
                <Row k="Estimated tax" v={money(tax)} />
              </div>

              <div className="my-7">
                <Promo />
              </div>

              <Row strong k="Total" v={money(total)} />

              <a href="#/checkout" className="btn btn-dark w-full mt-8 !h-14">
                Proceed to checkout
              </a>

              <div className="mt-6">
                <Progress subtotal={after} />
              </div>

              <ul className="mt-8 space-y-3 text-[12px] text-ink/60">
                <li>Secure, encrypted payment</li>
                <li>60-day returns on every order</li>
                <li>Dispatched within 24 hours</li>
              </ul>
            </aside>
          </div>
        )}
      </main>

      {items.length > 0 && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-ivory border-t border-sand px-5 py-3 flex items-center gap-4">
          <div>
            <p className="text-[11px] tracking-[0.16em] uppercase text-taupe">Total</p>
            <p className="font-serif text-[22px] leading-tight">{money(total)}</p>
          </div>

          <a href="#/checkout" className="btn btn-dark ml-auto !h-12 !px-7">
            Checkout
          </a>
        </div>
      )}

      <Footer />
      <div className="h-[76px] lg:hidden bg-ink" />
    </div>
  )
}

/* ---------------- Checkout ---------------- */

const field =
  'w-full h-[54px] bg-transparent border border-taupe/40 px-4 text-[16px] lg:text-[14px] outline-none focus:border-ink transition-colors placeholder:text-ink/35'

function Field({
  label,
  error,
  className = '',
  children,
}: {
  label: string
  error?: string
  className?: string
  children: ReactNode
}) {
  return (
    <label className={`block ${className}`}>
      <span className="eyebrow !text-[10px] block mb-2">{label}</span>
      {children}

      {error && (
        <span className="block text-[12px] text-[#a0524b] mt-1.5" role="alert">
          {error}
        </span>
      )}
    </label>
  )
}

const Section = ({
  n,
  title,
  children,
}: {
  n: string
  title: string
  children: ReactNode
}) => (
  <section className="py-8 lg:py-10 border-b border-sand">
    <h2 className="text-[26px] flex items-baseline gap-4 mb-8">
      <span className="font-serif italic text-rose text-[20px]">{n}</span>
      {title}
    </h2>

    {children}
  </section>
)

export function CheckoutPage() {
  const { items, subtotal, discount, count, clear } = useCart()

  const [method, setMethod] = useState<'standard' | 'express'>('standard')

  const [f, setF] = useState({
    email: '',
    first: '',
    last: '',
    address: '',
    apt: '',
    city: '',
    zip: '',
    country: 'United States',
    phone: '',
    card: '',
    exp: '',
    cvc: '',
    name: '',
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [done, setDone] = useState<string | null>(null)
  const [sumOpen, setSumOpen] = useState(false)

  // Store the order values before clearing the cart.
  const [orderTotal, setOrderTotal] = useState<number | null>(null)
  const [orderShipping, setOrderShipping] = useState<number | null>(null)

  const after = subtotal - discount
  const ship = shippingFor(after, method)
  const tax = after * TAX
  const total = after + ship + tax

  const set = (k: keyof typeof f, v: string) => {
    setF((current) => ({ ...current, [k]: v }))

    if (errors[k]) {
      setErrors((current) => ({ ...current, [k]: '' }))
    }
  }

  const inp = (k: keyof typeof f, extra: object = {}) => ({
    value: f[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
      set(k, e.target.value),
    className: field,
    ...extra,
  })

  const submit = (e: React.FormEvent) => {
    e.preventDefault()

    const er: Record<string, string> = {}

    if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) {
      er.email = 'Enter a valid email address'
    }

    ;(['first', 'last', 'address', 'city', 'zip', 'name'] as const).forEach(
      (k) => {
        if (!f[k].trim()) er[k] = 'Required'
      }
    )

    if (!isValidCardNumber(f.card)) {
      er.card = 'Enter a valid card number'
    }

    if (!isValidExpiry(f.exp)) {
      er.exp = 'Enter a valid future expiry date (MM / YY)'
    }

    if (!/^\d{3,4}$/.test(f.cvc)) {
      er.cvc = 'Enter a valid 3 or 4 digit CVC'
    }

    setErrors(er)

    if (Object.keys(er).length > 0) {
      document.querySelector('[role=alert]')?.scrollIntoView({
        block: 'center',
        behavior: 'smooth',
      })
      return
    }

    // Generate demo order number.
const orderId = 'LM-' + Math.floor(100000 + Math.random() * 900000)

// Save customer profile.
const customer: Profile = {
  firstName: f.first,
  lastName: f.last,
  email: f.email,
  phone: f.phone,
}

saveProfile(customer)

// Create demo order.
const order: Order = {
  id: orderId,
  date: new Date().toISOString(),
  items: items.map((item) => ({ ...item })),
  subtotal,
  discount,
  shipping: ship,
  tax,
  total,
  method,
  customer,
}

// Save order history.
saveOrder(order)

setOrderTotal(total)
setOrderShipping(ship)
setDone(orderId)

// No actual payment is processed.
clear()
  }

  const shell = (body: ReactNode) => (
    <div className="overflow-x-clip bg-ivory min-h-screen">
      <header className="border-b border-sand">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-16 h-[64px] lg:h-[84px] grid grid-cols-3 items-center">
          <a
            href="#/cart"
            className="text-[11px] tracking-[0.18em] uppercase hover:text-taupe"
          >
            ←
            <span className="hidden lg:inline"> Back to bag</span>
            <span className="lg:hidden"> Bag</span>
          </a>

          <a
            href="#/"
            className="justify-self-center font-serif text-[22px] lg:text-[30px] tracking-[0.3em] lg:tracking-[0.32em] pl-[0.3em]"
          >
            LUMIÈRE
          </a>

          <span className="justify-self-end text-[10px] lg:text-[11px] tracking-[0.18em] uppercase text-taupe">
            <span className="hidden lg:inline">Secure checkout</span>
            <span className="lg:hidden">Secure</span>
          </span>
        </div>
      </header>

      {body}
    </div>
  )

  if (done) {
    const confirmedTotal = orderTotal ?? 0
    const confirmedShipping = orderShipping ?? 0

    return shell(
      <main className="max-w-[640px] mx-auto text-center py-20 lg:py-36 px-5">
        <p className="eyebrow mb-6">Demo order {done}</p>

        <h1 className="text-[40px] lg:text-[60px] leading-[1.05]">
          Thank you, <em className="text-taupe">{f.first}.</em>
        </h1>

        <p className="mt-8 text-[15px] leading-[1.8] text-ink/70 font-light">
          Your demo order has been successfully placed.
          This is a portfolio prototype. No payment was processed,
          and no actual order or shipment has been created.
        </p>

        <div className="mt-10 border-y border-sand py-6 text-[13px] text-ink/70 flex justify-between">
          <span>
            {method === 'express'
              ? 'Express · 1–2 days'
              : 'Standard · 2–4 days'}
          </span>

          <span>Total {money(confirmedTotal)}</span>
        </div>

        <p className="mt-4 text-[12px] text-ink/50">
          Shipping: {confirmedShipping === 0 ? 'Free' : money(confirmedShipping)}
        </p>

        <a href="#/shop" className="btn btn-dark mt-10">
          Continue shopping
        </a>
      </main>
    )
  }

  if (!items.length) {
    return shell(
      <main className="py-40 text-center">
        <h1 className="text-[40px]">Your bag is empty</h1>

        <a href="#/shop" className="btn btn-dark mt-8">
          Shop skincare
        </a>
      </main>
    )
  }

  return shell(
    <main className="mx-auto max-w-[1440px] px-5 lg:px-16 grid grid-cols-1 lg:grid-cols-[1fr_480px] gap-0 lg:gap-24 items-start">
      <form onSubmit={submit} noValidate className="py-8 lg:py-12">
        <h1 className="text-[32px] lg:text-[48px] mb-2">Checkout</h1>

        <p className="text-[13px] text-ink/60">
          Already have an account?{' '}
          <a href="#" className="underline underline-offset-4">
            Sign in
          </a>
        </p>

        <Section n="01" title="Contact">
          <Field label="Email address" error={errors.email}>
            <input
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              {...inp('email')}
            />
          </Field>

          <label className="flex items-center gap-3 mt-4 text-[13px] text-ink/70">
            <input type="checkbox" defaultChecked className="accent-ink w-4 h-4" />
            Email me news and early access
          </label>
        </Section>

        <Section n="02" title="Shipping address">
          <div className="grid grid-cols-2 gap-5">
            <Field label="First name" error={errors.first}>
              <input autoComplete="given-name" {...inp('first')} />
            </Field>

            <Field label="Last name" error={errors.last}>
              <input autoComplete="family-name" {...inp('last')} />
            </Field>

            <Field label="Address" error={errors.address} className="col-span-2">
              <input autoComplete="address-line1" {...inp('address')} />
            </Field>

            <Field label="Apartment, suite (optional)" className="col-span-2">
              <input {...inp('apt')} />
            </Field>

            <Field label="City" error={errors.city}>
              <input autoComplete="address-level2" {...inp('city')} />
            </Field>

            <Field label="Postal code" error={errors.zip}>
              <input autoComplete="postal-code" {...inp('zip')} />
            </Field>

            <Field label="Country">
              <select
                value={f.country}
                onChange={(e) => set('country', e.target.value)}
                className={field}
              >
                {[
                  'United States',
                  'United Kingdom',
                  'France',
                  'Canada',
                  'Germany',
                  'Australia',
                ].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </Field>

            <Field label="Phone (optional)">
              <input type="tel" autoComplete="tel" {...inp('phone')} />
            </Field>
          </div>
        </Section>

        <Section n="03" title="Delivery">
          <div className="space-y-3" role="radiogroup">
            {(
              [
                ['standard', 'Standard delivery', '2–4 working days', shippingFor(after, 'standard')],
                ['express', 'Express delivery', '1–2 working days', EXPRESS],
              ] as const
            ).map(([k, t, d, p]) => (
              <label
                key={k}
                className={`flex items-center gap-5 border p-5 cursor-pointer transition-colors ${
                  method === k
                    ? 'border-ink bg-sand/40'
                    : 'border-taupe/40 hover:border-ink'
                }`}
              >
                <input
                  type="radio"
                  name="ship"
                  checked={method === k}
                  onChange={() => setMethod(k)}
                  className="sr-only"
                />

                <span className="w-4 h-4 rounded-full border border-ink grid place-items-center">
                  {method === k && <span className="w-2 h-2 rounded-full bg-ink" />}
                </span>

                <span className="flex-1">
                  <span className="block text-[14px] font-medium">{t}</span>
                  <span className="text-[12px] text-taupe">{d}</span>
                </span>

                <span className="text-[14px]">
                  {p === 0 ? 'Free' : money(p)}
                </span>
              </label>
            ))}
          </div>
        </Section>

        <Section n="04" title="Payment">
          <div className="grid grid-cols-2 gap-5">
            <Field label="Card number" error={errors.card} className="col-span-2">
              <input
                inputMode="numeric"
                autoComplete="cc-number"
                placeholder="1234 5678 9012 3456"
                maxLength={19}
                {...inp('card', {
                  onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
                    set(
                      'card',
                      e.target.value
                        .replace(/\D/g, '')
                        .slice(0, 16)
                        .replace(/(.{4})/g, '$1 ')
                        .trim()
                    ),
                })}
              />
            </Field>

            <Field label="Name on card" error={errors.name} className="col-span-2">
              <input autoComplete="cc-name" {...inp('name')} />
            </Field>

            <Field label="Expiry" error={errors.exp}>
              <input
                inputMode="numeric"
                autoComplete="cc-exp"
                placeholder="MM / YY"
                maxLength={7}
                {...inp('exp', {
                  onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                    const d = e.target.value.replace(/\D/g, '').slice(0, 4)

                    set(
                      'exp',
                      d.length > 2
                        ? `${d.slice(0, 2)} / ${d.slice(2)}`
                        : d
                    )
                  },
                })}
              />
            </Field>

            <Field label="CVC" error={errors.cvc}>
              <input
                inputMode="numeric"
                autoComplete="cc-csc"
                placeholder="123"
                maxLength={4}
                {...inp('cvc', {
                  onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
                    set('cvc', e.target.value.replace(/\D/g, '').slice(0, 4)),
                })}
              />
            </Field>
          </div>

          <p className="mt-5 text-[12px] text-ink/55">
            This is a design prototype. Do not enter real payment information.
            No payment is processed.
          </p>
        </Section>

        <button className="btn btn-dark w-full !h-[60px] mt-10">
          Place demo order · {money(total)}
        </button>

        <p className="mt-5 text-[12px] text-ink/50 text-center">
          By placing your order you agree to our Terms and Privacy Policy.
        </p>
      </form>

      <aside className="order-first lg:order-none bg-sand/50 -mx-5 px-5 lg:mx-0 lg:p-10 lg:mt-12 lg:sticky lg:top-8">
        <button
          type="button"
          onClick={() => setSumOpen(!sumOpen)}
          aria-expanded={sumOpen}
          className="lg:hidden w-full h-14 flex items-center justify-between text-[13px]"
        >
          <span className="flex items-center gap-2">
            <span className="text-taupe">
              {sumOpen ? 'Hide' : 'Show'} order summary
            </span>

            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className={`transition-transform ${sumOpen ? 'rotate-180' : ''}`}
            >
              <path d="M5 9l7 7 7-7" />
            </svg>
          </span>

          <span className="font-serif text-[20px]">{money(total)}</span>
        </button>

        <div className={`${sumOpen ? 'block pb-6' : 'hidden'} lg:block lg:pb-0`}>
          <div className="flex justify-between items-baseline mb-6 lg:mb-8">
            <h2 className="text-[26px]">Your order</h2>

            <a
              href="#/cart"
              className="text-[11px] tracking-[0.16em] uppercase underline underline-offset-4 hover:text-taupe"
            >
              Edit
            </a>
          </div>

          <ul className="space-y-6 pb-8 border-b border-taupe/25">
            {items.map((i) => (
              <li key={i.id} className="flex gap-5 items-center">
                <div className="relative w-[72px] aspect-[4/5] bg-ivory shrink-0">
                  <img
                    src={i.img}
                    alt=""
                    className="w-full h-full object-cover mix-blend-multiply"
                  />

                  <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-ink text-ivory text-[10px] grid place-items-center">
                    {i.qty}
                  </span>
                </div>

                <div className="flex-1">
                  <p className="font-serif text-[17px] leading-snug">{i.name}</p>
                  <p className="text-[12px] text-taupe mt-1">{i.note}</p>
                </div>

                <span className="text-[14px]">{money(i.price * i.qty)}</span>
              </li>
            ))}
          </ul>

          <div className="py-7">
            <Promo />
          </div>

          <div className="space-y-4">
            <Row k={`Subtotal · ${count} items`} v={money(subtotal)} />

            {discount > 0 && (
              <Row k="Promo discount" v={`− ${money(discount)}`} />
            )}

            <Row k="Shipping" v={ship === 0 ? 'Free' : money(ship)} />
            <Row k="Estimated tax" v={money(tax)} />
          </div>

          <div className="mt-5">
            <Row strong k="Total" v={money(total)} />
          </div>
        </div>
      </aside>
    </main>
  )
}
