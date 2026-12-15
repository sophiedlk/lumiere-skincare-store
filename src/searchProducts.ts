
export type SearchProduct = {
  id: number
  name: string
  category: string
  benefit: string
  price: number
  image: string
}

export const searchProducts: SearchProduct[] = [
  { id: 1, name: 'Halo Radiance Serum', category: 'Serums', benefit: 'Brightening Vitamin C', price: 98, image: '/img/serum.png' },
  { id: 2, name: 'Velour Barrier Cream', category: 'Moisturisers', benefit: 'Barrier repair Ceramides', price: 84, image: '/img/cream.png' },
  { id: 3, name: 'Petal Soft Cleanser', category: 'Cleansers', benefit: 'Gentle Rose clay', price: 46, image: '/img/cleanser.png' },
  { id: 4, name: 'Dew Veil Hyaluronic Serum', category: 'Serums', benefit: 'Hydration Hyaluronic Acid', price: 88, image: '/img/serum.png' },
  { id: 5, name: 'Silk Night Cream', category: 'Moisturisers', benefit: 'Renewal Peptides', price: 112, image: '/img/cream.png' },
  { id: 6, name: 'Oat Milk Cream Cleanser', category: 'Cleansers', benefit: 'Soothing Sensitive skin', price: 42, image: '/img/cleanser.png' },
  { id: 7, name: 'Clay Veil Detox Mask', category: 'Masks', benefit: 'Refining Kaolin', price: 64, image: '/img/cream.png' },
  { id: 8, name: 'Bakuchiol Renewal Serum', category: 'Serums', benefit: 'Smoothing Retinol alternative', price: 124, image: '/img/serum.png' },
  { id: 9, name: 'Cloud Barrier Moisturiser', category: 'Moisturisers', benefit: 'Lightweight Squalane', price: 72, image: '/img/cream.png' },
  { id: 10, name: 'Sheer Veil SPF 50', category: 'Sun Care', benefit: 'Daily protection Fragrance free', price: 58, image: '/img/cleanser.png' },
  { id: 11, name: 'Rose Quartz Glow Mask', category: 'Masks', benefit: 'Illuminating Rosehip', price: 68, image: '/img/cleanser.png' },
  { id: 12, name: 'Midnight Repair Serum', category: 'Serums', benefit: 'Overnight Niacinamide', price: 105, image: '/img/serum.png' },
  { id: 13, name: 'Eau Micellaire Cleansing Water', category: 'Cleansers', benefit: 'Makeup removal Alcohol free', price: 38, image: '/img/cleanser.png' },
  { id: 14, name: 'Velvet Eye Cream', category: 'Moisturisers', benefit: 'Firming Caffeine', price: 78, image: '/img/cream.png' },
  { id: 15, name: 'Tinted Sun Fluid SPF 30', category: 'Sun Care', benefit: 'Sheer glow Mineral', price: 52, image: '/img/serum.png' },
  { id: 16, name: 'Overnight Sleeping Mask', category: 'Masks', benefit: 'Recovery Ceramides', price: 74, image: '/img/cream.png' },
]
