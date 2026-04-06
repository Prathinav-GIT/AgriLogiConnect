import { useNavigate } from 'react-router-dom'
import {
  Sprout, Truck, ShoppingBag, BarChart3, Route, Snowflake,
  ChevronDown, DollarSign, Repeat, ArrowRight,
  Target, Zap, Shield, Eye
} from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

const roles = [
  {
    key: 'farmer', title: 'Farmer', icon: Sprout,
    description: 'Reduce logistics costs, reach more buyers, and get transparent pricing with smart pooling for better rates.',
  },
  {
    key: 'buyer', title: 'Buyer', icon: ShoppingBag,
    description: 'Source directly from farmers with verified quality, real-time tracking, and competitive pricing.',
  },
  {
    key: 'transporter', title: 'Transporter', icon: Truck,
    description: 'Maximize truck utilization, find return loads, and optimize routes for better earnings.',
  },
]

const features = [
  { icon: Route, title: 'Smart Load Optimization', desc: 'Maximize truck utilization and eliminate empty runs with AI-powered optimization' },
  { icon: Truck, title: 'Truck Pooling System', desc: 'Connect multiple farmers for clustered pickups and multi-stop routing' },
  { icon: Snowflake, title: 'Perishable Intelligence', desc: 'Intelligent routing and cold chain allocation for time-sensitive crops' },
  { icon: Repeat, title: 'Relay Transport System', desc: 'Hub-based transport for long-distance deliveries without direct trucks' },
  { icon: DollarSign, title: 'Cost Transparency', desc: 'Real-time cost comparisons and transparent pricing for all transactions' },
  { icon: BarChart3, title: 'Real-time Analytics', desc: 'Track performance, earnings, and logistics metrics on your dashboard' },
]

const stats = [
  { number: '30%', label: 'Cost Reduction', desc: 'Average logistics savings for farmers' },
  { number: '3x', label: 'Faster Delivery', desc: 'Compared to traditional supply chains' },
  { number: '100%', label: 'Transparency', desc: 'Real-time pricing and tracking' },
  { number: '0', label: 'Middlemen', desc: 'Direct farmer-to-buyer connections' },
]

const timeline = [
  { label: 'CONNECT', desc: 'Farmers list crops and find buyers directly' },
  { label: 'OPTIMIZE', desc: 'AI matches the best transport routes' },
  { label: 'TRANSPORT', desc: 'Smart pooling and cold chain logistics' },
  { label: 'DELIVER', desc: 'Track deliveries and manage payments' },
]

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-slate-900">
        <div
          className="absolute inset-0 opacity-15 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-emerald-950/80" />

        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto py-20">
          <p className="text-emerald-400/70 text-[11px] font-semibold tracking-[0.35em] uppercase mb-5 animate-fade-in">
            AI-Powered Agro Logistics Optimization
          </p>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white tracking-tight leading-[1.05] mb-6 animate-slide-up">
            Agri<span className="text-emerald-400">Logi</span>Connect
          </h1>
          <p className="text-base sm:text-lg text-white/60 leading-relaxed max-w-xl mx-auto mb-10 animate-slide-up">
            Connecting farmers, transporters, and buyers to move crops efficiently.
            Eliminates middlemen, optimizes logistics, and maximizes profits for everyone.
          </p>

          <p className="text-white/30 text-[10px] font-semibold tracking-[0.3em] uppercase mb-4">
            Choose your role to get started
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {roles.map(role => (
              <button
                key={role.key}
                onClick={() => navigate(`/role/${role.key}`)}
                className="group flex items-center gap-2.5 px-6 py-3 rounded-xl
                  border border-white/15 text-white/80 bg-white/5 backdrop-blur-sm
                  hover:bg-white hover:text-emerald-700 hover:border-white
                  transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5
                  font-semibold text-sm"
              >
                <role.icon className="w-4 h-4" />
                {role.title}
              </button>
            ))}
          </div>

          <a href="#about" className="inline-flex items-center gap-2 text-white/30 text-[11px] font-semibold tracking-[0.2em] uppercase hover:text-white/60 transition-colors">
            Explore More
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 lg:py-32 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-16 items-center">
          <div className="md:col-span-2 flex justify-center">
            <div className="w-56 h-56 rounded-3xl bg-gradient-to-br from-emerald-100 to-emerald-50 flex items-center justify-center shadow-lg">
              <img src="/logo.png" alt="AgriLogiConnect" className="w-36 h-36 object-contain" />
            </div>
          </div>
          <div className="md:col-span-3">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight mb-6">
              Why AgriLogiConnect?
            </h2>
            <div className="space-y-4 text-slate-500 leading-relaxed">
              <p>Traditional agricultural supply chains rely heavily on middlemen, resulting in inflated costs and inefficiencies. AgriLogiConnect was built to change that.</p>
              <p>Our platform provides real-time visibility, transparent pricing, and optimized supply chains that work for everyone — from small-scale farmers to large buyers and independent transporters.</p>
              <p>Using AI-powered matching algorithms, we connect all stakeholders for maximum efficiency, reducing logistics costs by up to 30%.</p>
            </div>
            <div className="mt-8 pt-6 border-t border-slate-100">
              <p className="font-bold text-emerald-600">AgriLogiConnect</p>
              <p className="text-xs text-slate-400 mt-1 tracking-wide">Empowering Agricultural Commerce</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 lg:py-32 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          <div>
            <div className="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center mb-5">
              <Target className="w-6 h-6 text-emerald-600" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight mb-5">
              Bridging farm<br />to market.
            </h2>
            <p className="text-slate-500 leading-relaxed">
              AgriLogiConnect eliminates unnecessary middlemen, optimizes logistics, and maximizes profits for everyone in the agricultural supply chain. Our smart technology brings transparency and efficiency to every step.
            </p>
          </div>
          <div className="space-y-5">
            <div className="rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-800 text-white p-8 hover:-translate-y-1 transition-transform duration-300">
              <p className="text-[11px] tracking-[2px] font-bold text-white/60 mb-4 uppercase">The Values We Uphold</p>
              <p className="text-sm leading-relaxed text-white/85">Transparency, fairness, and efficiency are at the core of everything we build. We believe every farmer deserves direct access to markets, and every buyer deserves quality produce at fair prices.</p>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-slate-800 to-slate-950 text-white p-8 hover:-translate-y-1 transition-transform duration-300">
              <p className="text-[11px] tracking-[2px] font-bold text-white/50 mb-4 uppercase">The Work We Do</p>
              <p className="text-sm leading-relaxed text-white/75">From AI-powered route optimization to smart truck pooling and cold chain management — we're building the infrastructure that modern agriculture needs to thrive in a connected world.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="py-24 lg:py-32 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">Choose Your Role</h2>
            <p className="text-slate-500 max-w-md mx-auto">Select your role to explore tailored features and benefits</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {roles.map(role => (
              <div
                key={role.key}
                onClick={() => navigate(`/role/${role.key}`)}
                className="card p-8 text-center cursor-pointer group
                  hover:-translate-y-2 hover:shadow-xl hover:border-transparent transition-all duration-300
                  relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="w-16 h-16 rounded-2xl bg-emerald-50 flex items-center justify-center mx-auto mb-5">
                  <role.icon className="w-7 h-7 text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{role.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-5">{role.description}</p>
                <span className="text-sm font-bold text-emerald-600 group-hover:tracking-wider transition-all duration-300">
                  Learn More <ArrowRight className="w-4 h-4 inline" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline / How It Works */}
      <section className="bg-white overflow-hidden">
        <div className="relative py-20 px-6 bg-gradient-to-br from-emerald-900 to-slate-900">
          <div
            className="absolute inset-0 opacity-10 bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&q=80')" }}
          />
          <h2 className="relative z-10 text-3xl md:text-4xl font-bold text-white text-center leading-tight">
            Growing and building<br />through innovation
          </h2>
        </div>
        <div className="max-w-5xl mx-auto px-6 py-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {timeline.map((item, i) => (
              <div key={i} className="text-center relative">
                <div className="w-10 h-10 rounded-full bg-emerald-600 text-white text-sm font-bold flex items-center justify-center mx-auto mb-4 shadow-md shadow-emerald-200">
                  {i + 1}
                </div>
                <p className="text-[10px] tracking-[3px] font-bold text-emerald-600 mb-2 uppercase">{item.label}</p>
                <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div
          className="absolute inset-0 opacity-90 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1511497584788-876760111969?w=1920&q=80')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/90 to-slate-900/85" />
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-5">
            Making a difference with<br />our global network
          </h2>
          <p className="text-white/60 leading-relaxed">
            Connecting agricultural communities across regions, we collaborate with farmers, buyers, and transporters to build a more efficient and sustainable food supply chain.
          </p>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 lg:py-32 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 text-center mb-14">What We Provide</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div key={i} className="card p-8 text-center group hover:-translate-y-1 hover:shadow-lg transition-all duration-300 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-500 to-teal-400 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center mx-auto mb-5 group-hover:bg-emerald-100 transition-colors">
                  <f.icon className="w-6 h-6 text-emerald-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section id="stats" className="py-24 lg:py-32 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 text-center mb-14">Our impact in numbers</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <div key={i} className="card p-8 text-center hover:border-emerald-200 hover:-translate-y-1 transition-all duration-300">
                <span className="block text-4xl md:text-5xl font-black text-emerald-600 mb-2">{s.number}</span>
                <span className="block text-sm font-bold text-slate-900 mb-1">{s.label}</span>
                <span className="block text-xs text-slate-400">{s.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
