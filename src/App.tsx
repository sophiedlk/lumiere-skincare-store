
import { useEffect, useState } from 'react'
import { CartProvider } from './cart'
import { WishlistProvider } from './wishlist'
import { CartPage, CheckoutPage } from './CartPages'
import { Home } from './Home'
import { Shop } from './Shop'
import { ProductPage } from './Product'
import { WishlistPage } from './WishlistPage'
import { AccountPage } from './AccountPage'

export default function App() {
  const [route, setRoute] = useState(
    window.location.hash || '#/'
  )

  useEffect(() => {
    const handleRouteChange = () => {
      const hash = window.location.hash

      if (hash && !hash.startsWith('#/')) return

      setRoute(hash || '#/')
      window.scrollTo({ top: 0, behavior: 'instant' })
    }

    window.addEventListener('hashchange', handleRouteChange)

    return () => {
      window.removeEventListener('hashchange', handleRouteChange)
    }
  }, [])

  return (
    <CartProvider>
      <WishlistProvider>
        <Routes route={route} />
      </WishlistProvider>
    </CartProvider>
  )
}

function Routes({ route }: { route: string }) {
  if (route.startsWith('#/cart')) return <CartPage />
  if (route.startsWith('#/checkout')) return <CheckoutPage />
  if (route.startsWith('#/product')) return <ProductPage />
  if (route.startsWith('#/shop')) return <Shop />
  if (route.startsWith('#/wishlist')) return <WishlistPage />
  if (route.startsWith('#/account')) return <AccountPage />

  return <Home />
}
