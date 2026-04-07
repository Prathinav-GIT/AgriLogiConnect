import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useShipments } from '../hooks/useShipments'
import StatCards from '../components/dashboard/StatCards'
import ShipmentCard from '../components/dashboard/ShipmentCard'
import CreateShipmentModal from '../components/dashboard/CreateShipmentModal'
import { Modal, EmptyState, LoadingSkeleton } from '../components/ui'
import { Plus, Package, LogOut, Sprout, Timer } from 'lucide-react'

export default function Dashboard() {
  const navigate = useNavigate()
  const { currentUser, userRole, loading: authLoading, logout } = useAuth()
  const { shipments, loading: shipmentsLoading, addShipment, removeShipment, updateShipment } = useShipments()

  const [filter, setFilter] = useState('all')
  const [showCreate, setShowCreate] = useState(false)
  const [expiredId, setExpiredId] = useState(null)
  const [expiredDrop, setExpiredDrop] = useState('')
  const [showRedirect, setShowRedirect] = useState(false)
  const [redirectCount, setRedirectCount] = useState(5)

  useEffect(() => {
    if (!authLoading && !currentUser) navigate('/login', { replace: true })
  }, [authLoading, currentUser, navigate])

  // Redirect timer
  useEffect(() => {
    if (!showRedirect) return
    if (redirectCount <= 0) { navigate('/', { replace: true }); return }
    const t = setTimeout(() => setRedirectCount(c => c - 1), 1000)
    return () => clearTimeout(t)
  }, [showRedirect, redirectCount, navigate])

  if (authLoading || !currentUser) return null
  const role = userRole || 'guest'
  const roleName = role.charAt(0).toUpperCase() + role.slice(1)
  const displayName = currentUser.isAnonymous ? 'Guest' : (currentUser.displayName || currentUser.email?.split('@')[0] || 'User')

  const subtexts = {
    farmer: 'Manage your crop shipments and track deliveries',
    buyer: 'Browse available shipments and place orders',
    transporter: 'Find loads, pick up shipments, and deliver',
    guest: 'Browsing as guest — view all shipments in read-only mode',
  }

  const headings = {
    farmer: 'Your Shipments',
    buyer: 'Available Shipments',
    transporter: 'Available Shipments',
    guest: 'All Shipments',
  }

  // Filter shipments
  let displayShipments = [...shipments]
  if (role === 'farmer') displayShipments = displayShipments.filter(s => s.userId === currentUser.uid)
  if (filter !== 'all') displayShipments = displayShipments.filter(s => s.status === filter)

  // Sort: perishable first for non-farmers
  if (role !== 'farmer') {
    displayShipments.sort((a, b) => {
      if (a.perishable && !b.perishable) return -1
      if (!a.perishable && b.perishable) return 1
      if (a.perishable && b.perishable) {
        const da = a.deadline ? new Date(a.deadline).getTime() : Infinity
        const db2 = b.deadline ? new Date(b.deadline).getTime() : Infinity
        return da - db2
      }
      const ta = a.timestamp ? (a.timestamp.toDate ? a.timestamp.toDate().getTime() : new Date(a.timestamp).getTime()) : 0
      const tb = b.timestamp ? (b.timestamp.toDate ? b.timestamp.toDate().getTime() : new Date(b.timestamp).getTime()) : 0
      return tb - ta
    })
  }

  // Stats
  const myShipments = role === 'farmer'
    ? shipments.filter(s => s.userId === currentUser.uid)
    : shipments
  const stats = {
    total: myShipments.length,
    pending: myShipments.filter(s => s.status === 'pending').length,
    intransit: myShipments.filter(s => s.status === 'in-transit').length,
    delivered: myShipments.filter(s => s.status === 'delivered').length,
  }

  async function handleLogout() {
    await logout()
    setShowRedirect(true)
  }

  async function handleCreateSubmit(data) {
    await addShipment({ ...data, userId: currentUser.uid, role })
  }

  async function handleSubmitExpired() {
    if (!expiredDrop.trim()) return alert('Please enter a delivery location')
    await updateShipment(expiredId, { listingType: 'transport', dropLocation: expiredDrop.trim() })
    setExpiredId(null); setExpiredDrop('')
  }

  const filters = [
    { key: 'all', label: 'All' },
    { key: 'pending', label: 'Pending' },
    { key: 'in-transit', label: 'In Transit' },
    { key: 'delivered', label: 'Delivered' },
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 mr-auto">
            <img src="/logo.png" alt="Logo" className="w-8 h-8 rounded-lg shadow-sm" />
            <span className="font-extrabold text-xs tracking-[2.5px] text-slate-900 hidden sm:block">AGRILOGICONNECT</span>
          </div>
          <div className="flex items-center gap-4 ml-auto">
            <h1 className="text-lg font-bold text-slate-900 hidden md:block">Dashboard</h1>
            <span className="badge bg-emerald-50 text-emerald-700 text-xs">{roleName}</span>
            <button onClick={handleLogout} className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-red-600 transition-colors font-medium">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Welcome */}
        <div className="card p-6 bg-gradient-to-r from-emerald-600 to-teal-600 text-white relative overflow-hidden">
          <div className="absolute -right-8 -top-8 w-40 h-40 bg-white/5 rounded-full blur-2xl" />
          <h2 className="text-xl font-bold mb-1 relative z-10">Welcome, {displayName}</h2>
          <p className="text-emerald-100 text-sm relative z-10">{subtexts[role]}</p>
        </div>

        <StatCards stats={stats} />

        {/* Shipments Section */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h2 className="text-xl font-bold text-slate-900">{headings[role] || 'Shipments'}</h2>
            <div className="inline-flex bg-slate-100 rounded-xl p-1">
              {filters.map(f => (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${
                    filter === f.key
                      ? 'bg-white text-emerald-700 shadow-sm'
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {shipmentsLoading ? (
            <LoadingSkeleton count={3} />
          ) : displayShipments.length === 0 ? (
            <EmptyState
              icon={Package}
              title="No shipments found"
              subtitle={role === 'farmer' ? 'Create your first shipment to get started' : 'No shipments available right now'}
            />
          ) : (
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
              {displayShipments.map(s => (
                <ShipmentCard
                  key={s.id}
                  shipment={s}
                  role={role}
                  userId={currentUser.uid}
                  onDelete={removeShipment}
                  onInTransit={(id) => updateShipment(id, { status: 'in-transit' })}
                  onDelivered={(id) => updateShipment(id, { status: 'delivered' })}
                  onExpiredPrompt={(id) => { setExpiredId(id); setExpiredDrop('') }}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* FAB */}
      {role === 'farmer' && (
        <button
          onClick={() => setShowCreate(true)}
          className="fixed bottom-8 right-8 z-30 flex items-center gap-2.5 px-6 py-4 rounded-2xl
            bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-sm
            shadow-xl shadow-emerald-500/25 hover:shadow-2xl hover:shadow-emerald-500/30
            hover:-translate-y-0.5 transition-all duration-300"
        >
          <Plus className="w-5 h-5" />
          <span className="hidden sm:inline">New Shipment</span>
        </button>
      )}

      {/* Create Modal */}
      <CreateShipmentModal
        open={showCreate}
        onClose={() => setShowCreate(false)}
        onSubmit={handleCreateSubmit}
      />

      {/* Expired Delivery Prompt */}
      <Modal
        open={!!expiredId}
        onClose={() => setExpiredId(null)}
        title="Deadline Expired"
        maxWidth="max-w-md"
        footer={
          <>
            <button onClick={() => setExpiredId(null)} className="btn-secondary text-sm">Later</button>
            <button onClick={handleSubmitExpired} className="btn-primary text-sm">Forward to Transporters</button>
          </>
        }
      >
        <p className="text-sm text-slate-500 mb-4">
          No buyer fulfilled this shipment before the deadline. It will be forwarded to transporters. Please provide a delivery location.
        </p>
        <div>
          <label className="label">Delivery Location</label>
          <input value={expiredDrop} onChange={e => setExpiredDrop(e.target.value)} placeholder="e.g. Mandi name, City" className="input-field" />
        </div>
      </Modal>

      {/* Redirect Modal */}
      {showRedirect && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
          <div className="relative card p-8 max-w-sm w-full text-center animate-slide-up">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center mx-auto mb-4">
              <Timer className="w-7 h-7 text-emerald-600" />
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">Logging Out</h2>
            <p className="text-sm text-slate-500 mb-6">
              You will be redirected to the welcome page in <span className="font-bold text-emerald-600">{redirectCount}</span> seconds
            </p>
            <div className="flex gap-3">
              <button onClick={() => navigate('/', { replace: true })} className="btn-primary flex-1 text-sm">
                Redirect Now
              </button>
              <button onClick={() => { setShowRedirect(false); setRedirectCount(5) }} className="btn-secondary flex-1 text-sm">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
