import { useState } from 'react'
import { AuthProvider, useAuth } from './context/AuthContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ReviewForm from './components/ReviewForm'
import ThankYou from './components/ThankYou'
import Footer from './components/Footer'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'

// ─── Simple hash-based view routing ──────────────────────────────────────────
function useView() {
  const [view, setView] = useState(() => {
    if (window.location.hash === '#admin') return 'admin'
    return 'public'
  })
  const goAdmin = () => { window.location.hash = '#admin'; setView('admin') }
  const goPublic = () => { window.location.hash = ''; setView('public') }
  return { view, goAdmin, goPublic }
}

// ─── Admin Gate — shows login or dashboard based on auth ─────────────────────
function AdminGate() {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? <AdminDashboard /> : <AdminLogin />
}

// ─── Public Review Page ───────────────────────────────────────────────────────
function PublicPage({ onGoAdmin }) {
  const [submitted, setSubmitted] = useState(false)

  return (
    <div className="min-h-screen flex flex-col bg-bluebg">
      <Navbar onGoAdmin={onGoAdmin} />
      <Hero />
      <main className="flex-1 py-10 px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          {submitted ? (
            <ThankYou />
          ) : (
            <ReviewForm onSubmitSuccess={() => setSubmitted(true)} />
          )}
        </div>
      </main>
      <Footer onGoAdmin={onGoAdmin} />
    </div>
  )
}

// ─── Root ─────────────────────────────────────────────────────────────────────
function Root() {
  const { view, goAdmin, goPublic } = useView()

  return view === 'admin' ? (
    <AuthProvider>
      <AdminGate />
      <div className="fixed bottom-4 left-4 z-50">
        <button
          onClick={goPublic}
          className="font-outfit text-xs text-white/30 hover:text-white/70 transition-colors flex items-center gap-1"
        >
          ← Back to Review Form
        </button>
      </div>
    </AuthProvider>
  ) : (
    <PublicPage onGoAdmin={goAdmin} />
  )
}

export default function App() {
  return <Root />
}
