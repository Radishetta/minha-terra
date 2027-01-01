import { useEffect, useState } from 'react'
import Login from './components/Login'
import { supabase } from './lib/supabaseClient'
import ProductList from './components/ProductList'

export default function App() {
  const [session, setSession] = useState(null)

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, newSession) =>
      setSession(newSession),
    )
    return () => data.subscription.unsubscribe()
  }, [])

  return (
    <main className="p-4">
      <h1 className="mb-4 text-2xl font-bold">Miña Terra</h1>
      {session ? <p>Sesión iniciada</p> : <Login />}
    </main>
  )
}
