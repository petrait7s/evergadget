export function flyToBag(productId: number, source?: HTMLElement | null) {
  if (typeof window === 'undefined') return
  const rect = source?.getBoundingClientRect()
  window.dispatchEvent(new CustomEvent('ever-gadget:fly-to-bag', {
    detail: { productId, rect: rect ? { left: rect.left, top: rect.top, width: rect.width, height: rect.height } : null },
  }))
}
