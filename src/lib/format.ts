export const formatBDT = (n: number) => `৳${n.toLocaleString('en-BD')}`

export const discountPercent = (price: number, oldPrice?: number) =>
  oldPrice && oldPrice > price ? Math.round((1 - price / oldPrice) * 100) : 0
