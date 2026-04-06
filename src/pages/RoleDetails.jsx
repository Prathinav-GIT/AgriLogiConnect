import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { roleDetails } from '../data/roleDetails'
import {
  ArrowLeft, ArrowRight, Sprout, ShoppingBag, Truck,
  DollarSign, Users, Snowflake, MapPin, BarChart3, Shield,
  Zap, Target, Eye, Repeat, Box, Star, CreditCard, Search
} from 'lucide-react'

const roleIcons = { farmer: Sprout, buyer: ShoppingBag, transporter: Truck }

const benefitIcons = [
  DollarSign, Users, Snowflake, MapPin, ShoppingBag, BarChart3,
  Target, Zap, Shield, Star, CreditCard, Search, Repeat, Box, Eye
]

export default function RoleDetails() {
  const { role } = useParams()
  const navigate = useNavigate()
  const data = roleDetails[role]
  const [activePathway, setActivePathway] = useState('direct')

  if (!data) {
    navigate('/', { replace: true })
    return null
  }

  const RoleIcon = roleIcons[role] || Sprout

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back
          </Link>
          <Link to="/" className="flex items-center gap-3">
            <img src="/logo.png" alt="Logo" className="w-8 h-8 rounded-lg" />
            <span className="font-extrabold text-xs tracking-[2.5px] text-slate-900 hidden sm:block">AGRILOGICONNECT</span>
          </Link>
          <div className="w-16" />
        </div>
      </header>

      {/* Hero */}
      <section className="py-16 lg:py-24 px-6 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-200">
            <RoleIcon className="w-9 h-9" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">{data.title}</h1>
          <p className="text-emerald-600 font-medium mb-4">{data.subtitle}</p>
          <p className="text-slate-500 leading-relaxed max-w-2xl mx-auto">{data.description}</p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 lg:py-24 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 text-center mb-12">Key Benefits</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.benefits.map((b, i) => {
              const Icon = benefitIcons[i % benefitIcons.length]
              return (
                <div key={i} className="card p-6 group hover:-translate-y-1 hover:shadow-md transition-all duration-300 relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-500 to-teal-400 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                  <div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center mb-4 group-hover:bg-emerald-100 transition-colors">
                    <Icon className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-1.5">{b.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{b.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 lg:py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 text-center mb-12">How It Works</h2>

          {data.altSteps ? (
            <>
              {/* Pathway Tabs */}
              <div className="flex justify-center mb-10">
                <div className="inline-flex bg-slate-100 rounded-xl p-1">
                  <button
                    onClick={() => setActivePathway('direct')}
                    className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                      activePathway === 'direct'
                        ? 'bg-white text-emerald-700 shadow-sm'
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    {data.pathwayLabels.tab1}
                  </button>
                  <button
                    onClick={() => setActivePathway('traditional')}
                    className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                      activePathway === 'traditional'
                        ? 'bg-white text-emerald-700 shadow-sm'
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    {data.pathwayLabels.tab2}
                  </button>
                </div>
              </div>

              <p className="text-center text-sm text-slate-400 mb-8">
                {activePathway === 'direct' ? data.pathwayLabels.label1 : data.pathwayLabels.label2}
              </p>

              <StepsGrid steps={activePathway === 'direct' ? data.steps : data.altSteps} />
            </>
          ) : (
            <StepsGrid steps={data.steps} />
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 px-6 bg-gradient-to-br from-emerald-600 to-emerald-800 relative overflow-hidden">
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">Ready to Get Started?</h2>
          <div className="flex flex-wrap justify-center gap-3">
            <button onClick={() => navigate(`/login?role=${role}&newCustomer=true`)} className="px-7 py-3.5 rounded-xl bg-white text-emerald-700 font-bold text-sm hover:bg-emerald-50 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
              Create New Account
            </button>
            <button onClick={() => navigate(`/login?role=${role}&existingCustomer=true`)} className="px-7 py-3.5 rounded-xl bg-white/10 text-white font-semibold text-sm border border-white/20 hover:bg-white/20 transition-all">
              Sign In
            </button>
            <button onClick={() => navigate('/login?guest=true')} className="px-7 py-3.5 rounded-xl text-white/70 font-medium text-sm hover:text-white transition-colors">
              Continue as Guest
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

function StepsGrid({ steps }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {steps.map((step, i) => (
        <div key={i} className="text-center group">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white text-lg font-bold flex items-center justify-center mx-auto mb-4 shadow-md shadow-emerald-200 group-hover:scale-110 transition-transform duration-300">
            {step.number}
          </div>
          <h3 className="font-bold text-slate-900 mb-1.5">{step.title}</h3>
          <p className="text-sm text-slate-500 leading-relaxed">{step.description}</p>
        </div>
      ))}
    </div>
  )
}
