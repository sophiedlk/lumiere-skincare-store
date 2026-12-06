
import { useEffect, useState } from 'react'
import { CartProvider } from './cart'
import { CartPage, CheckoutPage } from './CartPages'
import { Home } from './Home'
import { Shop } from './Shop'
import { ProductPage } from './Product'

export default function App() {
  const [route, setRoute] = useState(
    window.location.hash || '#/'
  )

  useEffect(() => {
    const handleRouteChange = () => {
      const hash = window.location.hash

      // Ignore in-page anchors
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
      <Routes route={route} />
    </CartProvider>
  )
}

function Routes({ route }: { route: string }) {
  if (route.startsWith('#/cart')) {
    return <CartPage />
  }

  if (route.startsWith('#/checkout')) {
    return <CheckoutPage />
  }

  if (route.startsWith('#/product')) {
    return <ProductPage />
  }

  if (route.startsWith('#/shop')) {
    return <Shop />
  }

  return <Home />
}
