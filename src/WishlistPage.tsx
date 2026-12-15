
import { Header, Footer, Icon, icons } from './shared'
import { useWishlist } from './wishlist'
import { useCart } from './cart'
import { money } from './cart'

export function WishlistPage() {
  const { items, count, remove, clear } = useWishlist()
  const { add } = useCart()

  const handleAddToCart = (item: (typeof items)[number]) => {
    add({
      id: item.id,
      name: item.name,
      note: item.note,
      price: item.price,
      img: item.img,
    })
  }

  return (
    <>
      <Header />

      <main className="min-h-[65vh] bg-ivory">
        <section className="mx-auto max-w-[1440px] px-5 lg:px-16 py-14 lg:py-20">

          <div className="flex items-end justify-between border-b border-sand pb-8">
            <div>
              <p className="eyebrow mb-4">YOUR COLLECTION</p>

              <h1 className="font-serif text-[38px] lg:text-[54px]">
                Wishlist
              </h1>

              <p className="text-[13px] text-taupe mt-3">
                {count} {count === 1 ? 'saved item' : 'saved items'}
              </p>
            </div>

            {count > 0 && (
              <button
                onClick={clear}
                className="text-[10px] uppercase tracking-[0.15em] text-taupe hover:text-ink transition-colors"
              >
                Clear all
              </button>
            )}
          </div>

          {items.length === 0 ? (
            <div className="py-24 text-center">
              <div className="flex justify-center text-taupe mb-6">
                <Icon d={icons.heart} size={38} />
              </div>

              <h2 className="font-serif text-[28px] lg:text-[36px]">
                Your wishlist is empty
              </h2>

              <p className="text-[13px] text-taupe mt-3">
                Save the products you love and find them here later.
              </p>

              <a
                href="#/shop"
                className="btn btn-dark inline-flex mt-8"
              >
                Explore skincare
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-5 gap-y-12 pt-10">

              {items.map((item) => (
                <article key={item.id} className="group">

                  <div className="relative aspect-[4/5] bg-[#eee9e1] overflow-hidden">
                    <img
                      src={item.img}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    <button
                      onClick={() => remove(item.id)}
                      aria-label={`Remove ${item.name} from wishlist`}
                      className="absolute top-4 right-4 w-10 h-10 bg-ivory rounded-full grid place-items-center hover:bg-rose transition-colors"
                    >
                      <Icon d={icons.close} size={18} />
                    </button>
                  </div>

                  <div className="pt-4">
                    <div className="flex justify-between gap-3">
                      <h2 className="font-serif text-[19px]">
                        {item.name}
                      </h2>

                      <span className="text-[13px] whitespace-nowrap">
                        {money(item.price)}
                      </span>
                    </div>

                    <p className="text-[11px] text-taupe mt-2">
                      {item.note}
                    </p>

                    <button
                      onClick={() => handleAddToCart(item)}
                      className="w-full mt-5 border border-ink py-3 text-[10px] uppercase tracking-[0.15em] hover:bg-ink hover:text-ivory transition-colors"
                    >
                      Add to bag
                    </button>
                  </div>

                </article>
              ))}

            </div>
          )}

        </section>
      </main>

      <Footer />
    </>
  )
}
