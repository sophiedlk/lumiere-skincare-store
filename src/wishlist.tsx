
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

import type { Item } from './cart'

export type WishlistItem = Omit<Item, 'qty'>

type WishlistContextType = {
  items: WishlistItem[]
  count: number
  has: (id: string) => boolean
  toggle: (item: WishlistItem) => void
  remove: (id: string) => void
  clear: () => void
}

const WishlistCtx = createContext<WishlistContextType>(null as never)

export const useWishlist = () => useContext(WishlistCtx)

const STORAGE_KEY = 'lumiere-wishlist'

export function WishlistProvider({
  children,
}: {
  children: ReactNode
}) {
  const [items, setItems] = useState<WishlistItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)

      if (saved) {
        const parsed = JSON.parse(saved)

        if (Array.isArray(parsed)) {
          return parsed
        }
      }
    } catch {
      // Ignore invalid saved data
    }

    return []
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Ignore storage errors
    }
  }, [items])

  const value: WishlistContextType = {
    items,

    count: items.length,

    has: (id) => items.some((item) => item.id === id),

    toggle: (item) => {
  setItems((current) =>
    current.some((existing) => existing.id === item.id)
      ? current.filter((existing) => existing.id !== item.id)
      : [...current, item]
  )
},

    remove: (id) => {
      setItems((current) =>
        current.filter((item) => item.id !== id)
      )
    },

    clear: () => setItems([]),
  }

  return (
    <WishlistCtx.Provider value={value}>
      {children}
    </WishlistCtx.Provider>
  )
}
