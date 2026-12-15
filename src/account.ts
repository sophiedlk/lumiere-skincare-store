
import type { Item } from './cart'

export type Profile = {
  firstName: string
  lastName: string
  email: string
  phone: string
}

export type Address = {
  id: string
  name: string
  street: string
  apartment: string
  city: string
  postalCode: string
  country: string
  phone: string
}

export type Order = {
  id: string
  date: string
  items: Item[]
  subtotal: number
  discount: number
  shipping: number
  tax: number
  total: number
  method: 'standard' | 'express'
  customer: Profile
}

const PROFILE_KEY = 'lumiere-profile'
const ADDRESS_KEY = 'lumiere-addresses'
const ORDERS_KEY = 'lumiere-orders'

export const emptyProfile: Profile = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
}

function read<T>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) as T : fallback
  } catch {
    return fallback
  }
}

function write<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Ignore storage errors
  }
}

export const getProfile = () =>
  read<Profile>(PROFILE_KEY, emptyProfile)

export const saveProfile = (profile: Profile) =>
  write(PROFILE_KEY, profile)

export const getAddresses = () =>
  read<Address[]>(ADDRESS_KEY, [])

export const saveAddresses = (addresses: Address[]) =>
  write(ADDRESS_KEY, addresses)

export const getOrders = () =>
  read<Order[]>(ORDERS_KEY, [])

export const saveOrder = (order: Order) => {
  const orders = getOrders()
  write(ORDERS_KEY, [order, ...orders])
}

