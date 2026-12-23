/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_REMOTE_IMAGES?: string
  readonly VITE_SUPABASE_URL?: string
  readonly VITE_SUPABASE_PUBLISHABLE_KEY?: string
  readonly VITE_WHATSAPP_NUMBER?: string
  readonly VITE_MESSENGER_URL?: string
  readonly VITE_SITE_URL?: string
  readonly VITE_BRAND_LOGO_PATH?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
