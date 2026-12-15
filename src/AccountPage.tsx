
import { useState } from 'react'
import { Header, Footer } from './shared'
import { money } from './cart'
import {
  getProfile,
  saveProfile,
  getAddresses,
  saveAddresses,
  getOrders,
  type Profile,
  type Address,
} from './account'

type Tab = 'overview' | 'orders' | 'profile' | 'addresses'

export function AccountPage() {
  const [activeTab, setActiveTab] = useState<Tab>('overview')
  const [profile, setProfile] = useState<Profile>(getProfile)
  const [addresses, setAddresses] = useState<Address[]>(getAddresses)
  const [orders] = useState(getOrders)
  const [saved, setSaved] = useState(false)

  const [addressForm, setAddressForm] = useState({
    name: '',
    street: '',
    apartment: '',
    city: '',
    postalCode: '',
    country: '',
    phone: '',
  })

  const [editingAddress, setEditingAddress] = useState<string | null>(null)

  const handleProfileChange = (
    field: keyof Profile,
    value: string
  ) => {
    setProfile((current) => ({
      ...current,
      [field]: value,
    }))
    setSaved(false)
  }

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault()
    saveProfile(profile)
    setSaved(true)
  }

  const handleAddressChange = (
    field: keyof typeof addressForm,
    value: string
  ) => {
    setAddressForm((current) => ({
      ...current,
      [field]: value,
    }))
  }

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const address: Address = {
      id: editingAddress || crypto.randomUUID(),
      ...addressForm,
    }

    const updated = editingAddress
      ? addresses.map((item) =>
          item.id === editingAddress ? address : item
        )
      : [...addresses, address]

    setAddresses(updated)
    saveAddresses(updated)

    setAddressForm({
      name: '',
      street: '',
      apartment: '',
      city: '',
      postalCode: '',
      country: '',
      phone: '',
    })

    setEditingAddress(null)
  }

  const handleEditAddress = (address: Address) => {
    setAddressForm({
      name: address.name,
      street: address.street,
      apartment: address.apartment,
      city: address.city,
      postalCode: address.postalCode,
      country: address.country,
      phone: address.phone,
    })

    setEditingAddress(address.id)
  }

  const handleDeleteAddress = (id: string) => {
    const updated = addresses.filter((item) => item.id !== id)
    setAddresses(updated)
    saveAddresses(updated)

    if (editingAddress === id) {
      setEditingAddress(null)
      setAddressForm({
        name: '',
        street: '',
        apartment: '',
        city: '',
        postalCode: '',
        country: '',
        phone: '',
      })
    }
  }

  const tabs: { id: Tab; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'orders', label: 'My Orders' },
    { id: 'profile', label: 'My Profile' },
    { id: 'addresses', label: 'My Addresses' },
  ]

  const inputClass =
    'w-full border border-[#ded8cf] bg-white px-4 py-3 text-sm outline-none focus:border-[#9b8875] transition-colors'

  const labelClass =
    'mb-2 block text-[11px] uppercase tracking-[0.15em] text-[#81766b]'

  return (
    <>
      <Header />

      <main className="min-h-screen bg-[#f8f6f2]">
        <section className="mx-auto max-w-7xl px-5 py-12 lg:px-12 lg:py-20">

          <div className="mb-12 border-b border-[#e5dfd6] pb-8">
            <p className="mb-3 text-[10px] uppercase tracking-[0.3em] text-[#9b8875]">
              LUMIÈRE · MY ACCOUNT
            </p>

            <h1 className="font-serif text-4xl text-[#29251f] lg:text-5xl">
              My Account
            </h1>

            <p className="mt-3 text-sm text-[#81766b]">
              Manage your personal information and orders.
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-[240px_1fr]">

            {/* Sidebar */}

            <aside>
              <div className="border border-[#e5dfd6] bg-white p-5">
                <div className="mb-6 border-b border-[#eee9e2] pb-5">
                  <div className="mb-3 grid h-12 w-12 place-items-center rounded-full bg-[#eee8df] font-serif text-xl text-[#766657]">
                    {profile.firstName
                      ? profile.firstName.charAt(0).toUpperCase()
                      : 'L'}
                  </div>

                  <p className="font-serif text-lg text-[#29251f]">
                    {profile.firstName || 'Welcome'}
                    {profile.lastName ? ` ${profile.lastName}` : ''}
                  </p>

                  <p className="mt-1 break-all text-xs text-[#91877d]">
                    {profile.email || 'Your account'}
                  </p>
                </div>

                <nav className="flex flex-col gap-1">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-4 py-3 text-left text-sm transition-colors ${
                        activeTab === tab.id
                          ? 'bg-[#eee8df] text-[#4b4035]'
                          : 'text-[#81766b] hover:bg-[#f8f6f2]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Main Content */}

            <div className="min-w-0">

              {activeTab === 'overview' && (
                <div>
                  <div className="mb-8">
                    <h2 className="font-serif text-2xl text-[#29251f]">
                      Welcome back
                      {profile.firstName ? `, ${profile.firstName}` : ''}
                    </h2>

                    <p className="mt-2 text-sm text-[#81766b]">
                      Here is an overview of your account.
                    </p>
                  </div>

                  <div className="mb-10 grid gap-4 sm:grid-cols-2">
                    <div className="border border-[#e5dfd6] bg-white p-6">
                      <p className="text-xs uppercase tracking-[0.15em] text-[#91877d]">
                        Total Orders
                      </p>
                      <p className="mt-4 font-serif text-4xl text-[#29251f]">
                        {orders.length}
                      </p>
                    </div>

                    <div className="border border-[#e5dfd6] bg-white p-6">
                      <p className="text-xs uppercase tracking-[0.15em] text-[#91877d]">
                        Saved Addresses
                      </p>
                      <p className="mt-4 font-serif text-4xl text-[#29251f]">
                        {addresses.length}
                      </p>
                    </div>
                  </div>

                  <div className="border border-[#e5dfd6] bg-white p-6">
                    <h3 className="mb-5 font-serif text-xl text-[#29251f]">
                      Account Information
                    </h3>

                    <div className="grid gap-4 text-sm sm:grid-cols-2">
                      <div>
                        <p className="mb-1 text-xs text-[#91877d]">First Name</p>
                        <p className="text-[#40382f]">
                          {profile.firstName || 'Not provided'}
                        </p>
                      </div>

                      <div>
                        <p className="mb-1 text-xs text-[#91877d]">Last Name</p>
                        <p className="text-[#40382f]">
                          {profile.lastName || 'Not provided'}
                        </p>
                      </div>

                      <div>
                        <p className="mb-1 text-xs text-[#91877d]">Email</p>
                        <p className="break-all text-[#40382f]">
                          {profile.email || 'Not provided'}
                        </p>
                      </div>

                      <div>
                        <p className="mb-1 text-xs text-[#91877d]">Phone</p>
                        <p className="text-[#40382f]">
                          {profile.phone || 'Not provided'}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveTab('profile')}
                      className="mt-7 border-b border-[#9b8875] pb-1 text-xs uppercase tracking-[0.15em] text-[#766657] hover:text-[#29251f]"
                    >
                      Edit Profile →
                    </button>
                  </div>

                  <div className="mt-6 border border-[#e5dfd6] bg-white p-6">
                    <h3 className="mb-3 font-serif text-xl text-[#29251f]">
                      Recent Orders
                    </h3>

                    {orders.length === 0 ? (
                      <p className="text-sm text-[#91877d]">
                        You have not placed any orders yet.
                      </p>
                    ) : (
                      <div className="space-y-4">
                        {orders.slice(0, 3).map((order) => (
                          <div
                            key={order.id}
                            className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eee9e2] pb-4 last:border-0"
                          >
                            <div>
                              <p className="text-sm text-[#40382f]">
                                {order.id}
                              </p>
                              <p className="mt-1 text-xs text-[#91877d]">
                                {new Date(order.date).toLocaleDateString()}
                              </p>
                            </div>

                            <p className="text-sm text-[#40382f]">
                              {money(order.total)}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setActiveTab('orders')}
                      className="mt-5 border-b border-[#9b8875] pb-1 text-xs uppercase tracking-[0.15em] text-[#766657]"
                    >
                      View All Orders →
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'orders' && (
                <div>
                  <h2 className="mb-2 font-serif text-2xl text-[#29251f]">
                    My Orders
                  </h2>

                  <p className="mb-8 text-sm text-[#81766b]">
                    View your order history and purchase details.
                  </p>

                  {orders.length === 0 ? (
                    <div className="border border-[#e5dfd6] bg-white px-6 py-16 text-center">
                      <h3 className="font-serif text-2xl text-[#29251f]">
                        No orders yet
                      </h3>

                      <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#81766b]">
                        Your completed orders will appear here.
                      </p>

                      <a
                        href="#/shop"
                        className="mt-7 inline-block bg-[#29251f] px-7 py-3 text-xs uppercase tracking-[0.15em] text-white hover:bg-[#51463b]"
                      >
                        Explore Products
                      </a>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      {orders.map((order) => (
                        <div
                          key={order.id}
                          className="border border-[#e5dfd6] bg-white p-5 sm:p-7"
                        >
                          <div className="flex flex-wrap justify-between gap-3 border-b border-[#eee9e2] pb-5">
                            <div>
                              <p className="text-xs text-[#91877d]">
                                Order Number
                              </p>
                              <p className="mt-1 text-sm text-[#29251f]">
                                {order.id}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs text-[#91877d]">Date</p>
                              <p className="mt-1 text-sm text-[#29251f]">
                                {new Date(order.date).toLocaleDateString()}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs text-[#91877d]">Total</p>
                              <p className="mt-1 text-sm text-[#29251f]">
                                {money(order.total)}
                              </p>
                            </div>
                          </div>

                          <div className="mt-5 space-y-4">
                            {order.items.map((item, index) => (
                              <div
                                key={`${item.id}-${index}`}
                                className="flex items-center gap-4"
                              >
                                <img
                                  src={item.img}
                                  alt={item.name}
                                  className="h-16 w-16 bg-[#f4f0eb] object-cover"
                                />

                                <div className="min-w-0 flex-1">
                                  <p className="text-sm text-[#40382f]">
                                    {item.name}
                                  </p>
                                  <p className="mt-1 text-xs text-[#91877d]">
                                    {item.note} · Qty {item.qty}
                                  </p>
                                </div>

                                <p className="text-sm text-[#40382f]">
                                  {money(item.price * item.qty)}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'profile' && (
                <div>
                  <h2 className="mb-2 font-serif text-2xl text-[#29251f]">
                    My Profile
                  </h2>

                  <p className="mb-8 text-sm text-[#81766b]">
                    Update your personal information.
                  </p>

                  <form
                    onSubmit={handleProfileSave}
                    className="border border-[#e5dfd6] bg-white p-6 sm:p-8"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <label>
                        <span className={labelClass}>First Name</span>
                        <input
                          className={inputClass}
                          value={profile.firstName}
                          onChange={(e) =>
                            handleProfileChange('firstName', e.target.value)
                          }
                          placeholder="First name"
                        />
                      </label>

                      <label>
                        <span className={labelClass}>Last Name</span>
                        <input
                          className={inputClass}
                          value={profile.lastName}
                          onChange={(e) =>
                            handleProfileChange('lastName', e.target.value)
                          }
                          placeholder="Last name"
                        />
                      </label>

                      <label>
                        <span className={labelClass}>Email Address</span>
                        <input
                          type="email"
                          className={inputClass}
                          value={profile.email}
                          onChange={(e) =>
                            handleProfileChange('email', e.target.value)
                          }
                          placeholder="Email address"
                        />
                      </label>

                      <label>
                        <span className={labelClass}>Phone Number</span>
                        <input
                          type="tel"
                          className={inputClass}
                          value={profile.phone}
                          onChange={(e) =>
                            handleProfileChange('phone', e.target.value)
                          }
                          placeholder="Phone number"
                        />
                      </label>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <button
                        type="submit"
                        className="bg-[#29251f] px-8 py-3 text-xs uppercase tracking-[0.15em] text-white hover:bg-[#51463b]"
                      >
                        Save Changes
                      </button>

                      {saved && (
                        <p className="text-sm text-green-700">
                          Your profile has been saved.
                        </p>
                      )}
                    </div>
                  </form>
                </div>
              )}

              {activeTab === 'addresses' && (
                <div>
                  <h2 className="mb-2 font-serif text-2xl text-[#29251f]">
                    My Addresses
                  </h2>

                  <p className="mb-8 text-sm text-[#81766b]">
                    Manage your saved shipping addresses.
                  </p>

                  {addresses.length > 0 && (
                    <div className="mb-8 grid gap-4 sm:grid-cols-2">
                      {addresses.map((address) => (
                        <div
                          key={address.id}
                          className="border border-[#e5dfd6] bg-white p-5"
                        >
                          <h3 className="font-serif text-lg text-[#29251f]">
                            {address.name}
                          </h3>

                          <p className="mt-3 text-sm leading-6 text-[#81766b]">
                            {address.street}
                            {address.apartment && (
                              <>
                                <br />
                                {address.apartment}
                              </>
                            )}
                            <br />
                            {address.city}, {address.postalCode}
                            <br />
                            {address.country}
                            <br />
                            {address.phone}
                          </p>

                          <div className="mt-5 flex gap-5 text-xs uppercase tracking-[0.12em]">
                            <button
                              type="button"
                              onClick={() => handleEditAddress(address)}
                              className="text-[#766657] hover:text-[#29251f]"
                            >
                              Edit
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDeleteAddress(address.id)}
                              className="text-[#a06d65] hover:text-red-800"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <form
                    onSubmit={handleAddressSubmit}
                    className="border border-[#e5dfd6] bg-white p-6 sm:p-8"
                  >
                    <h3 className="mb-6 font-serif text-xl text-[#29251f]">
                      {editingAddress ? 'Edit Address' : 'Add New Address'}
                    </h3>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <label>
                        <span className={labelClass}>Address Name</span>
                        <input
                          required
                          className={inputClass}
                          value={addressForm.name}
                          onChange={(e) =>
                            handleAddressChange('name', e.target.value)
                          }
                          placeholder="Home, Work..."
                        />
                      </label>

                      <label>
                        <span className={labelClass}>Street Address</span>
                        <input
                          required
                          className={inputClass}
                          value={addressForm.street}
                          onChange={(e) =>
                            handleAddressChange('street', e.target.value)
                          }
                          placeholder="Street address"
                        />
                      </label>

                      <label>
                        <span className={labelClass}>Apartment (Optional)</span>
                        <input
                          className={inputClass}
                          value={addressForm.apartment}
                          onChange={(e) =>
                            handleAddressChange('apartment', e.target.value)
                          }
                          placeholder="Apartment, suite, etc."
                        />
                      </label>

                      <label>
                        <span className={labelClass}>City</span>
                        <input
                          required
                          className={inputClass}
                          value={addressForm.city}
                          onChange={(e) =>
                            handleAddressChange('city', e.target.value)
                          }
                          placeholder="City"
                        />
                      </label>

                      <label>
                        <span className={labelClass}>Postal Code</span>
                        <input
                          required
                          className={inputClass}
                          value={addressForm.postalCode}
                          onChange={(e) =>
                            handleAddressChange('postalCode', e.target.value)
                          }
                          placeholder="Postal code"
                        />
                      </label>

                      <label>
                        <span className={labelClass}>Country</span>
                        <input
                          required
                          className={inputClass}
                          value={addressForm.country}
                          onChange={(e) =>
                            handleAddressChange('country', e.target.value)
                          }
                          placeholder="Country"
                        />
                      </label>

                      <label className="sm:col-span-2">
                        <span className={labelClass}>Phone Number</span>
                        <input
                          required
                          type="tel"
                          className={inputClass}
                          value={addressForm.phone}
                          onChange={(e) =>
                            handleAddressChange('phone', e.target.value)
                          }
                          placeholder="Phone number"
                        />
                      </label>
                    </div>

                    <div className="mt-8 flex flex-wrap gap-3">
                      <button
                        type="submit"
                        className="bg-[#29251f] px-8 py-3 text-xs uppercase tracking-[0.15em] text-white hover:bg-[#51463b]"
                      >
                        {editingAddress ? 'Update Address' : 'Save Address'}
                      </button>

                      {editingAddress && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingAddress(null)
                            setAddressForm({
                              name: '',
                              street: '',
                              apartment: '',
                              city: '',
                              postalCode: '',
                              country: '',
                              phone: '',
                            })
                          }}
                          className="border border-[#ded8cf] px-8 py-3 text-xs uppercase tracking-[0.15em] text-[#766657]"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>
                </div>
              )}

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
