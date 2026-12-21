import { useEffect, useId, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useDragControls, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'

interface BottomSheetProps {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  className?: string
  pageMode?: boolean
}

const FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

export default function BottomSheet({
  open,
  onClose,
  title,
  children,
  className = '',
  pageMode = false,
}: BottomSheetProps) {
  const titleId = useId()
  const panelRef = useRef<HTMLElement>(null)
  const closeRef = useRef(onClose)
  const dragControls = useDragControls()
  const reduceMotion = useReducedMotion()
  const isModal = !pageMode || (typeof window !== 'undefined' && window.matchMedia('(max-width: 899px)').matches)

  useEffect(() => { closeRef.current = onClose }, [onClose])

  useEffect(() => {
    if (!open || !isModal) return

    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusFrame = window.requestAnimationFrame(() => panelRef.current?.focus())
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeRef.current()
        return
      }
      if (event.key !== 'Tab' || !panelRef.current) return

      const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE))
        .filter(element => element.getClientRects().length > 0)
      if (!focusable.length) {
        event.preventDefault()
        panelRef.current.focus()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && (document.activeElement === first || document.activeElement === panelRef.current)) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      window.cancelAnimationFrame(focusFrame)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [open, isModal])

  const transition = reduceMotion ? { duration: 0.01 } : { type: 'spring' as const, damping: 32, stiffness: 320 }

  const sheet = (
    <AnimatePresence>
      {open && (
        <div className={`bottom-sheet ${pageMode ? 'bottom-sheet--page' : ''} ${className}`}>
          <motion.button
            type="button"
            className="bottom-sheet__backdrop"
            aria-label={`Close ${title}`}
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.18 }}
          />
          <motion.section
            ref={panelRef}
            className="bottom-sheet__panel"
            role={isModal ? 'dialog' : undefined}
            aria-modal={isModal ? true : undefined}
            aria-labelledby={titleId}
            tabIndex={-1}
            drag={isModal ? 'y' : false}
            dragControls={dragControls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.55 }}
            dragMomentum={false}
            onDragEnd={(_, info) => {
              if (info.offset.y > 110 || info.velocity.y > 700) onClose()
            }}
            initial={isModal ? { y: reduceMotion ? 0 : '100%', opacity: reduceMotion ? 1 : 0.98 } : false}
            animate={{ y: 0, opacity: 1 }}
            exit={isModal ? { y: reduceMotion ? 0 : '100%', opacity: reduceMotion ? 0 : 1 } : { opacity: 1 }}
            transition={isModal ? transition : { duration: 0 }}
          >
            <div className="bottom-sheet__grab-row">
              <div
                className="bottom-sheet__grab"
                aria-hidden="true"
                onPointerDown={event => dragControls.start(event)}
              >
                <span />
              </div>
              <button type="button" className="bottom-sheet__close" onClick={onClose} aria-label={`Close ${title}`}>
                <X size={19} />
              </button>
            </div>
            <div className="bottom-sheet__heading">
              <h2 id={titleId}>{title}</h2>
            </div>
            <div className="bottom-sheet__body">{children}</div>
          </motion.section>
        </div>
      )}
    </AnimatePresence>
  )

  return isModal ? createPortal(sheet, document.body) : sheet
}
