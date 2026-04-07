import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

export default function Navbar({ transparent = false }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  const links = [
    { to: '/#about', label: 'About' },
    { to: '/#features', label: 'Features' },
    { to: '/#stats', label: 'Impact' },
  ]

  const bgClass = transparent
    ? 'bg-white/80 backdrop-blur-xl border-b border-white/10'
    : 'bg-white/90 backdrop-blur-xl border-b border-slate-100'

  return (
    <nav className={`sticky top-0 z-50 ${bgClass} transition-all duration-300`}>
      <div className="w-full px-6 lg:px-10">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3 mr-auto">
            <img src="/logo.png" alt="AgriLogiConnect" className="w-9 h-9 rounded-lg shadow-sm" />
            <span className="font-extrabold text-xs tracking-[2.5px] text-slate-900">AGRILOGICONNECT</span>
          </Link>

          <div className="hidden md:flex items-center gap-8 ml-auto">
            {links.map(link => (
              <a
                key={link.label}
                href={link.to}
                className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-500 rounded transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <Link
              to="/login"
              className="btn-primary text-sm px-5 py-2.5"
            >
              Get Started
            </Link>
          </div>

          <button
            className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-6 py-4 space-y-1 animate-fade-in">
          {links.map(link => (
            <a
              key={link.label}
              href={link.to}
              className="block px-4 py-3 rounded-xl text-sm font-medium text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <Link
            to="/login"
            className="block text-center btn-primary mt-3"
            onClick={() => setMobileOpen(false)}
          >
            Get Started
          </Link>
        </div>
      )}
    </nav>
  )
}
