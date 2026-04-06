import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <img src="/logo.png" alt="AgriLogiConnect" className="w-9 h-9 rounded-lg" />
            <span className="font-bold text-lg">AgriLogiConnect</span>
          </div>
          <p className="text-slate-400 text-sm mb-8">Empowering agricultural commerce through technology.</p>
          <div className="flex justify-center gap-8 mb-8">
            <a href="/#about" className="text-sm text-slate-500 hover:text-white transition-colors">About</a>
            <a href="/#features" className="text-sm text-slate-500 hover:text-white transition-colors">Features</a>
            <Link to="/login" className="text-sm text-slate-500 hover:text-white transition-colors">Login</Link>
          </div>
          <div className="border-t border-slate-800 pt-8">
            <p className="text-xs text-slate-600">&copy; 2026 AgriLogiConnect. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
