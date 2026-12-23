import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'
import { requireSupabase, supabaseConfigured } from '../lib/supabase'

type AdminIdentity = { user_id: string; display_name: string; is_active: boolean }
type AdminAuthValue = {
  session: Session | null
  admin: AdminIdentity | null
  loading: boolean
  configured: boolean
  signIn: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
}
const AdminAuthContext = createContext<AdminAuthValue | null>(null)

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [admin, setAdmin] = useState<AdminIdentity | null>(null)
  const [loading, setLoading] = useState(true)
  const [adminLoading, setAdminLoading] = useState(false)

  useEffect(() => {
    if (!supabaseConfigured) { setLoading(false); return }
    const client = requireSupabase()
    let alive = true
    client.auth.getSession().then(({ data }) => {
      if (alive) setSession(data.session)
    }).finally(() => { if (alive) setLoading(false) })
    const { data: listener } = client.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
      if (!nextSession) setAdmin(null)
    })
    return () => { alive = false; listener.subscription.unsubscribe() }
  }, [])

  useEffect(() => {
    let alive = true
    async function loadAdmin() {
      setAdmin(null)
      if (!session || !supabaseConfigured) { setAdminLoading(false); return }
      setAdminLoading(true)
      try {
        const { data, error } = await requireSupabase()
          .from('admin_users')
          .select('user_id, display_name, is_active')
          .eq('user_id', session.user.id)
          .eq('is_active', true)
          .maybeSingle()
        if (alive && !error && data) setAdmin(data as AdminIdentity)
      } finally {
        if (alive) setAdminLoading(false)
      }
    }
    void loadAdmin()
    return () => { alive = false }
  }, [session])

  const value = useMemo<AdminAuthValue>(() => ({
    session, admin, loading: loading || adminLoading, configured: supabaseConfigured,
    signIn: async (email, password) => {
      const { error } = await requireSupabase().auth.signInWithPassword({ email, password })
      if (error) throw error
    },
    signOut: async () => {
      const { error } = await requireSupabase().auth.signOut()
      if (error) throw error
    },
  }), [session, admin, loading, adminLoading])

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>
}

export function useAdminAuth() {
  const value = useContext(AdminAuthContext)
  if (!value) throw new Error('useAdminAuth must be used inside AdminAuthProvider')
  return value
}
