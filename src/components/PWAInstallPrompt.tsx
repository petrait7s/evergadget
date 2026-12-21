import { useEffect, useState } from 'react'
import { Download, X } from 'lucide-react'

type InstallChoice = { outcome: 'accepted' | 'dismissed'; platform: string }
type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<InstallChoice>
}

export default function PWAInstallPrompt() {
  const [installEvent, setInstallEvent] = useState<BeforeInstallPromptEvent | null>(null)
  const [dismissed, setDismissed] = useState(false)
  const [installing, setInstalling] = useState(false)

  useEffect(() => {
    if ('serviceWorker' in navigator && import.meta.env.PROD) {
      navigator.serviceWorker.register('/sw.js').catch(() => undefined)
    }

    const handleBeforeInstall = (event: Event) => {
      event.preventDefault()
      setInstallEvent(event as BeforeInstallPromptEvent)
    }
    const handleInstalled = () => {
      setInstallEvent(null)
      setDismissed(true)
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstall)
    window.addEventListener('appinstalled', handleInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall)
      window.removeEventListener('appinstalled', handleInstalled)
    }
  }, [])

  const install = async () => {
    if (!installEvent || installing) return
    setInstalling(true)
    try {
      await installEvent.prompt()
      const choice = await installEvent.userChoice
      if (choice.outcome === 'accepted') setDismissed(true)
      setInstallEvent(null)
    } finally {
      setInstalling(false)
    }
  }

  if (!installEvent || dismissed) return null

  return (
    <aside className="install-prompt" aria-label="Install EVER GADGET">
      <span className="install-prompt__icon"><Download size={18} /></span>
      <span className="install-prompt__copy">
        <strong>Install EVER GADGET</strong>
        <small>Keep your store one tap away.</small>
      </span>
      <button type="button" className="install-prompt__action" onClick={install} disabled={installing}>
        {installing ? 'Opening…' : 'Install'}
      </button>
      <button type="button" className="install-prompt__dismiss" onClick={() => setDismissed(true)} aria-label="Dismiss install prompt">
        <X size={17} />
      </button>
    </aside>
  )
}
