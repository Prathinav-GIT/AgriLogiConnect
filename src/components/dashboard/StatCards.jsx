import { Package, TrendingUp, Clock, CheckCircle2 } from 'lucide-react'

const cards = [
  { key: 'total', label: 'Total Shipments', icon: Package, color: 'emerald' },
  { key: 'intransit', label: 'In Transit', icon: TrendingUp, color: 'blue' },
  { key: 'pending', label: 'Pending', icon: Clock, color: 'amber' },
  { key: 'delivered', label: 'Delivered', icon: CheckCircle2, color: 'emerald' },
]

const colorMap = {
  emerald: { bg: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-emerald-200', accent: 'bg-emerald-500' },
  blue:    { bg: 'bg-blue-50',    text: 'text-blue-600',    border: 'border-blue-200',    accent: 'bg-blue-500' },
  amber:   { bg: 'bg-amber-50',   text: 'text-amber-600',   border: 'border-amber-200',   accent: 'bg-amber-500' },
}

export default function StatCards({ stats }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map(c => {
        const colors = colorMap[c.color]
        return (
          <div key={c.key} className="card p-5 relative overflow-hidden hover:shadow-md transition-all duration-200">
            <div className={`absolute top-0 left-0 right-0 h-1 ${colors.accent}`} />
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl ${colors.bg} flex items-center justify-center`}>
                <c.icon className={`w-5 h-5 ${colors.text}`} />
              </div>
            </div>
            <p className="text-2xl font-bold text-slate-900">{stats[c.key] ?? 0}</p>
            <p className="text-xs text-slate-500 font-medium mt-0.5">{c.label}</p>
          </div>
        )
      })}
    </div>
  )
}
