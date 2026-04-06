import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { Sprout, ArrowLeft, UserPlus, LogIn, Eye } from 'lucide-react'

const roleLabels = { farmer: 'Farmer', transporter: 'Transporter', buyer: 'Buyer' }

export default function Login() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const { signup, login, googleLogin, guestLogin, currentUser } = useAuth()

  const roleParam = params.get('role')
  const isNew = params.get('newCustomer') === 'true'
  const isExisting = params.get('existingCustomer') === 'true'
  const isGuest = params.get('guest') === 'true'

  const [view, setView] = useState(isNew ? 'signup' : isExisting ? 'login' : 'choose')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState(roleParam || '')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (currentUser) navigate('/dashboard', { replace: true })
  }, [currentUser, navigate])

  useEffect(() => {
    if (isGuest) handleGuest()
  }, [])

  async function handleSignup(e) {
    e.preventDefault()
    if (!email || !password || !role) return setError('Please fill in all fields and select a role')
    setError(''); setLoading(true)
    try {
      await signup(email, password, role)
      navigate('/dashboard')
    } catch (err) { setError(err.message) }
    setLoading(false)
  }

  async function handleLogin(e) {
    e.preventDefault()
    if (!email || !password) return setError('Please enter email and password')
    setError(''); setLoading(true)
    try {
      await login(email, password)
      navigate('/dashboard')
    } catch (err) { setError(err.message) }
    setLoading(false)
  }

  async function handleGoogle(isSignup = false) {
    if (isSignup && !role) return setError('Please select a role before signing up')
    setError(''); setLoading(true)
    try {
      await googleLogin(isSignup ? role : null)
      navigate('/dashboard')
    } catch (err) { setError(err.message) }
    setLoading(false)
  }

  async function handleGuest() {
    setError(''); setLoading(true)
    try {
      await guestLogin()
      navigate('/dashboard')
    } catch (err) { setError(err.message) }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="card p-8 relative overflow-hidden">
          {/* Top accent */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-500" />

          {/* Logo */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-6">
              <img src="/logo.png" alt="Logo" className="w-10 h-10 rounded-xl shadow-sm" />
              <span className="font-extrabold text-xs tracking-[2.5px] text-slate-900">AGRILOGICONNECT</span>
            </div>

            {view === 'choose' && (
              <>
                <h2 className="text-2xl font-bold text-slate-900 mb-1">Welcome</h2>
                <p className="text-sm text-slate-500">Choose an option to get started</p>
              </>
            )}
            {view === 'signup' && (
              <>
                <h2 className="text-2xl font-bold text-slate-900 mb-1">Create Account</h2>
                {roleParam && <p className="text-sm text-emerald-600 font-semibold mt-1">As {roleLabels[roleParam]}</p>}
                <p className="text-sm text-slate-500 mt-1">Set up your account</p>
              </>
            )}
            {view === 'login' && (
              <>
                <h2 className="text-2xl font-bold text-slate-900 mb-1">Welcome back</h2>
                <p className="text-sm text-slate-500">Sign in to your account</p>
              </>
            )}
          </div>

          {error && (
            <div className="mb-5 px-4 py-3 rounded-xl bg-red-50 border border-red-100 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Choose Mode */}
          {view === 'choose' && (
            <div className="space-y-3">
              <button onClick={() => setView('signup')} disabled={loading} className="btn-primary w-full">
                <UserPlus className="w-4 h-4" /> Create Account
              </button>
              <button onClick={() => setView('login')} disabled={loading} className="btn-secondary w-full">
                <LogIn className="w-4 h-4" /> Sign In
              </button>
              <button onClick={handleGuest} disabled={loading} className="btn-ghost w-full">
                <Eye className="w-4 h-4" /> Continue as Guest
              </button>
            </div>
          )}

          {/* Signup Form */}
          {view === 'signup' && (
            <form onSubmit={handleSignup} className="space-y-4">
              {!roleParam && (
                <div>
                  <label className="label">Role</label>
                  <select value={role} onChange={e => setRole(e.target.value)} className="select-field">
                    <option value="">Select a role</option>
                    <option value="farmer">Farmer</option>
                    <option value="transporter">Transporter</option>
                    <option value="buyer">Buyer</option>
                  </select>
                </div>
              )}

              <button
                type="button"
                onClick={() => handleGoogle(true)}
                disabled={loading}
                className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl
                  border border-slate-200 text-sm font-semibold text-slate-700
                  hover:bg-slate-50 hover:border-slate-300 transition-all"
              >
                <span className="text-lg font-bold bg-gradient-to-br from-blue-600 to-red-500 bg-clip-text text-transparent">G</span>
                Sign up with Google
              </button>

              <div className="flex items-center gap-3 my-2">
                <div className="flex-1 h-px bg-slate-200" />
                <span className="text-xs text-slate-400 font-medium">or continue with email</span>
                <div className="flex-1 h-px bg-slate-200" />
              </div>

              <div>
                <label className="label">Email</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com" className="input-field" />
              </div>
              <div>
                <label className="label">Password</label>
                <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                  placeholder="Create a password" className="input-field" />
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setView('choose')} className="btn-secondary flex-1">Back</button>
                <button type="submit" disabled={loading} className="btn-primary flex-1">
                  {loading ? 'Creating...' : 'Sign Up'}
                </button>
              </div>
            </form>
          )}

          {/* Login Form */}
          {view === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4">
              <button
                type="button"
                onClick={() => handleGoogle(false)}
                disabled={loading}
                className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl
                  border border-slate-200 text-sm font-semibold text-slate-700
                  hover:bg-slate-50 hover:border-slate-300 transition-all"
              >
                <span className="text-lg font-bold bg-gradient-to-br from-blue-600 to-red-500 bg-clip-text text-transparent">G</span>
                Sign in with Google
              </button>

              <div className="flex items-center gap-3 my-2">
                <div className="flex-1 h-px bg-slate-200" />
                <span className="text-xs text-slate-400 font-medium">or continue with email</span>
                <div className="flex-1 h-px bg-slate-200" />
              </div>

              <div>
                <label className="label">Email</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com" className="input-field" />
              </div>
              <div>
                <label className="label">Password</label>
                <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                  placeholder="Enter your password" className="input-field" />
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setView('choose')} className="btn-secondary flex-1">Back</button>
                <button type="submit" disabled={loading} className="btn-primary flex-1">
                  {loading ? 'Signing in...' : 'Login'}
                </button>
              </div>
            </form>
          )}
        </div>

        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-sm text-slate-400 hover:text-slate-600 transition-colors mt-6 mx-auto"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </button>
      </div>
    </div>
  )
}
