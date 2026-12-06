import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Item = { id: string; name: string; note: string; price: number; img: string; qty: number }

export const FREE_SHIPPING = 75
export const PROMOS: Record<string, number> = { LUMIERE10: 0.1 }

type Ctx = {
  items: Item[]
  count: number
  subtotal: number
  promo: string
  discount: number
  setPromo: (code: string) => boolean
  clearPromo: () => void
  add: (i: Omit<Item, 'qty'>, qty?: number) => void
  setQty: (id: string, qty: number) => void
  remove: (id: string) => void
  restore: (i: Item) => void
  clear: () => void
}

const CartCtx = createContext<Ctx>(null as never)
export const useCart = () => useContext(CartCtx)

const seed: Item[] = [
  { id: 'serum-30', name: 'Halo Radiance Serum', note: '30 ml', price: 98, img: '/img/serum.png', qty: 1 },
  { id: 'p2', name: 'Velour Barrier Cream', note: '50 ml', price: 84, img: '/img/cream.png', qty: 1 },
]

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Item[]>(() => {
    try { const s = localStorage.getItem('lumiere-cart'); if (s) return JSON.parse(s) } catch {}
    return seed
  })
  const [promo, setPromoCode] = useState(() => localStorage.getItem('lumiere-promo') || '')
  useEffect(() => { localStorage.setItem('lumiere-cart', JSON.stringify(items)) }, [items])
  useEffect(() => { localStorage.setItem('lumiere-promo', promo) }, [promo])

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0)
  const discount = Math.round(subtotal * (PROMOS[promo] || 0) * 100) / 100

  const value: Ctx = {
    items, subtotal, promo, discount,
    count: items.reduce((s, i) => s + i.qty, 0),
    setPromo: (code) => { const c = code.trim().toUpperCase(); if (PROMOS[c]) { setPromoCode(c); return true } return false },
    clearPromo: () => setPromoCode(''),
    add: (i, qty = 1) => setItems((cur) => cur.some((x) => x.id === i.id)
      ? cur.map((x) => x.id === i.id ? { ...x, qty: Math.min(9, x.qty + qty) } : x)
      : [...cur, { ...i, qty }]),
    setQty: (id, qty) => setItems((cur) => cur.map((x) => x.id === id ? { ...x, qty: Math.max(1, Math.min(9, qty)) } : x)),
    remove: (id) => setItems((cur) => cur.filter((x) => x.id !== id)),
    restore: (i) => setItems((cur) => cur.some((x) => x.id === i.id) ? cur : [...cur, i]),
    clear: () => { setItems([]); setPromoCode('') },
  }
  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>
}

export const money = (n: number) => `$${n.toFixed(2)}`
