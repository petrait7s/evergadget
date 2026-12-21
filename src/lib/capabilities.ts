const mq = (q: string) => typeof window !== 'undefined' && window.matchMedia(q).matches

export const prefersReducedMotion = () => mq('(prefers-reduced-motion: reduce)')
/** Mouse/trackpad devices. Touch devices keep native scrolling (best feel + battery). */
export const hasFinePointer = () => mq('(hover: hover) and (pointer: fine)')
