import { useState, useEffect, useCallback } from 'react'
import { Modal, Toggle } from '../ui'
import {
  getLoadInKg, checkPoolingEligibility, assessPerishableRisk,
  checkRelayEligibility, UNIT_TO_KG, RELAY_THRESHOLD_KM
} from '../../utils/shipmentHelpers'
import { AlertTriangle, Snowflake, Users, Plus, X, ArrowRight } from 'lucide-react'

const CROPS = ['Rice', 'Wheat', 'Corn', 'Sugarcane', 'Cotton', 'Vegetables', 'Fruits', 'Pulses', 'Spices', 'Other']

export default function CreateShipmentModal({ open, onClose, onSubmit }) {
  const [crop, setCrop] = useState('')
  const [otherCrop, setOtherCrop] = useState('')
  const [qty, setQty] = useState('')
  const [qtyUnit, setQtyUnit] = useState('kg')
  const [pickup, setPickup] = useState('')
  const [deadline, setDeadline] = useState('')
  const [deliveryDate, setDeliveryDate] = useState('')
  const [perishable, setPerishable] = useState(false)
  const [coldChain, setColdChain] = useState(false)
  const [listingType, setListingType] = useState('buyers')
  const [price, setPrice] = useState('')
  const [priceUnit, setPriceUnit] = useState('per-quintal')
  const [dropMode, setDropMode] = useState('single')
  const [dropLocation, setDropLocation] = useState('')
  const [routeDistance, setRouteDistance] = useState('')
  const [multiDrops, setMultiDrops] = useState([{ location: '', qty: '', unit: 'kg', deadline: '' }])
  const [poolingOptIn, setPoolingOptIn] = useState(false)
  const [relayData, setRelayData] = useState(null)
  const [relayAccepted, setRelayAccepted] = useState(false)
  const [showRelayModal, setShowRelayModal] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const finalCrop = crop === 'Other' ? otherCrop.trim() : crop
  const loadKg = getLoadInKg(qty, qtyUnit)
  const isTransport = listingType === 'transport'

  // Pooling
  const pooling = checkPoolingEligibility(loadKg)
  useEffect(() => {
    if (pooling) setPoolingOptIn(true)
    else setPoolingOptIn(false)
  }, [loadKg])

  // Perishable risk
  const risk = assessPerishableRisk({
    crop: finalCrop, isPerishable: perishable,
    pickup, drop: dropLocation, deadline, hasColdChain: coldChain
  })
  useEffect(() => {
    if (risk?.autoCheckColdChain) setColdChain(true)
  }, [crop, perishable])

  // Relay
  useEffect(() => {
    const dist = parseInt(routeDistance)
    if (dist >= RELAY_THRESHOLD_KM) {
      const r = checkRelayEligibility(dist, pickup, dropLocation)
      setRelayData(r)
      if (r) setShowRelayModal(true)
    } else {
      setRelayData(null)
      setRelayAccepted(false)
    }
  }, [routeDistance])

  function resetForm() {
    setCrop(''); setOtherCrop(''); setQty(''); setQtyUnit('kg')
    setPickup(''); setDeadline(''); setDeliveryDate('')
    setPerishable(false); setColdChain(false)
    setListingType('buyers'); setPrice(''); setPriceUnit('per-quintal')
    setDropMode('single'); setDropLocation(''); setRouteDistance('')
    setMultiDrops([{ location: '', qty: '', unit: 'kg', deadline: '' }])
    setPoolingOptIn(false); setRelayData(null); setRelayAccepted(false)
  }

  function handleClose() {
    resetForm()
    onClose()
  }

  // Multi-drop helpers
  function addDrop() {
    setMultiDrops([...multiDrops, { location: '', qty: '', unit: 'kg', deadline: '' }])
  }
  function removeDrop(i) {
    setMultiDrops(multiDrops.filter((_, idx) => idx !== i))
  }
  function updateDrop(i, field, value) {
    const updated = [...multiDrops]
    updated[i] = { ...updated[i], [field]: value }
    setMultiDrops(updated)
  }
  const multiDropAllocated = multiDrops.reduce((sum, d) => sum + (parseFloat(d.qty) || 0) * (UNIT_TO_KG[d.unit] || 1), 0)
  const mainKg = loadKg
  const isOverAllocated = multiDropAllocated > mainKg && mainKg > 0

  async function handleSubmit() {
    if (!finalCrop || !qty || !pickup || !deadline) return alert('Please fill in all required fields')
    if (isTransport && !deliveryDate) return alert('Please provide a delivery date')
    if (isTransport && deliveryDate && deadline && new Date(deliveryDate) < new Date(deadline))
      return alert('Delivery date cannot be before pickup date')
    if (listingType === 'buyers' && !price) return alert('Please enter a price for buyer listing')

    let parsedMultiDrops = []
    if (isTransport) {
      if (dropMode === 'single' && !dropLocation) return alert('Please provide a delivery location')
      if (dropMode === 'multi') {
        const valid = multiDrops.every(d => d.location && d.qty && d.deadline)
        if (!valid || multiDrops.length === 0) return alert('Please fill in all fields for each delivery stop')
        if (isOverAllocated) return alert('Allocated quantity exceeds total shipment quantity')
        parsedMultiDrops = multiDrops.map(d => ({
          location: d.location,
          quantity: d.qty + ' ' + d.unit,
          quantityKg: parseFloat(d.qty) * (UNIT_TO_KG[d.unit] || 1),
          deadline: d.deadline
        }))
      }
    }

    setSubmitting(true)
    try {
      await onSubmit({
        crop: finalCrop,
        quantity: qty + ' ' + qtyUnit,
        quantityKg: loadKg,
        pickupLocation: pickup,
        dropLocation: dropLocation || '',
        dropMode: isTransport ? dropMode : 'single',
        multiDrops: parsedMultiDrops,
        routeDistanceKm: isTransport ? (parseInt(routeDistance) || 0) : 0,
        relay: relayAccepted,
        relayLegs: relayAccepted && relayData ? relayData.legs : [],
        deadline,
        deliveryDate: isTransport ? deliveryDate : '',
        perishable,
        coldChain: perishable ? coldChain : false,
        pooling: poolingOptIn,
        price: listingType === 'buyers' ? price : '',
        priceUnit: listingType === 'buyers' ? priceUnit : '',
        listingType,
        status: 'pending',
        timestamp: new Date(),
        createdAt: new Date().toLocaleString()
      })
      handleClose()
    } catch (err) {
      alert('Error creating shipment: ' + err.message)
    }
    setSubmitting(false)
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <>
      <Modal
        open={open}
        onClose={handleClose}
        title="Create Shipment"
        maxWidth="max-w-xl"
        footer={
          <>
            <button onClick={handleClose} className="btn-secondary text-sm">Cancel</button>
            <button onClick={handleSubmit} disabled={submitting} className="btn-primary text-sm">
              {submitting ? 'Creating...' : 'Create Shipment'}
            </button>
          </>
        }
      >
        <div className="space-y-5">
          {/* Crop */}
          <Field label="Crop Type">
            <select value={crop} onChange={e => setCrop(e.target.value)} className="select-field">
              <option value="">Select crop type</option>
              {CROPS.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </Field>
          {crop === 'Other' && (
            <Field label="Specify Crop">
              <input value={otherCrop} onChange={e => setOtherCrop(e.target.value)} placeholder="e.g. Millets, Jute, Soybean" className="input-field" />
            </Field>
          )}

          {/* Pickup */}
          <Field label="Pickup Location">
            <input value={pickup} onChange={e => setPickup(e.target.value)} placeholder="e.g. Village name, District" className="input-field" />
          </Field>

          {/* Qty + Unit */}
          <div className="grid grid-cols-2 gap-3">
            <Field label="Quantity">
              <input type="number" value={qty} onChange={e => setQty(e.target.value)} placeholder="e.g. 500" className="input-field" min="1" />
            </Field>
            <Field label="Unit">
              <select value={qtyUnit} onChange={e => setQtyUnit(e.target.value)} className="select-field">
                <option value="kg">Kilograms (kg)</option>
                <option value="quintals">Quintals</option>
                <option value="tonnes">Tonnes</option>
                <option value="bags">Bags</option>
              </select>
            </Field>
          </div>

          {/* Deadline */}
          <Field label={isTransport ? 'Pickup Date' : 'Availability Deadline'}>
            <input type="date" value={deadline} onChange={e => setDeadline(e.target.value)} className="input-field" min={today} />
          </Field>

          {isTransport && (
            <Field label="Delivery Date">
              <input type="date" value={deliveryDate} onChange={e => setDeliveryDate(e.target.value)} className="input-field" min={deadline || today} />
            </Field>
          )}

          {/* Perishable */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
            <Toggle checked={perishable} onChange={setPerishable} label="Perishable Goods" hint="Enable if the crop requires cold chain or fast delivery" />
          </div>

          {/* Cold Chain Recommendation */}
          {perishable && risk && (
            <div className="p-4 rounded-xl bg-blue-50 border border-blue-100 space-y-3">
              <div className="flex items-center gap-2 text-blue-700">
                <Snowflake className="w-4 h-4" />
                <span className="text-sm font-bold">Cold Chain Recommended</span>
              </div>
              <p className="text-sm text-blue-600">{risk.coldChainMessage}</p>
              <Toggle checked={coldChain} onChange={setColdChain} label="Request Cold Chain Transport" />
            </div>
          )}

          {/* Risk Prediction */}
          {perishable && risk && risk.riskLevel !== 'none' && (
            <div className={`p-4 rounded-xl border space-y-2 ${
              risk.riskLevel === 'high' ? 'bg-red-50 border-red-100' :
              risk.riskLevel === 'medium' ? 'bg-amber-50 border-amber-100' :
              'bg-emerald-50 border-emerald-100'
            }`}>
              <div className="flex items-center gap-2">
                <AlertTriangle className={`w-4 h-4 ${
                  risk.riskLevel === 'high' ? 'text-red-500' :
                  risk.riskLevel === 'medium' ? 'text-amber-500' : 'text-emerald-500'
                }`} />
                <span className={`text-sm font-bold ${
                  risk.riskLevel === 'high' ? 'text-red-700' :
                  risk.riskLevel === 'medium' ? 'text-amber-700' : 'text-emerald-700'
                }`}>{risk.riskTitle}</span>
              </div>
              <p className={`text-sm ${
                risk.riskLevel === 'high' ? 'text-red-600' :
                risk.riskLevel === 'medium' ? 'text-amber-600' : 'text-emerald-600'
              }`}>{risk.riskMessage}</p>
              <div className="w-full h-2 bg-white/60 rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all duration-500 ${
                  risk.riskLevel === 'high' ? 'bg-red-500' :
                  risk.riskLevel === 'medium' ? 'bg-amber-500' : 'bg-emerald-500'
                }`} style={{ width: `${risk.riskScore}%` }} />
              </div>
              <p className={`text-[10px] font-bold tracking-wider uppercase ${
                risk.riskLevel === 'high' ? 'text-red-500' :
                risk.riskLevel === 'medium' ? 'text-amber-500' : 'text-emerald-500'
              }`}>{risk.riskLevel.toUpperCase()} RISK</p>
            </div>
          )}

          {/* Listing Type */}
          <div>
            <label className="label">Listing Type</label>
            <div className="grid grid-cols-2 gap-3">
              <RadioCard
                active={listingType === 'buyers'}
                onClick={() => setListingType('buyers')}
                title="Post to Buyers"
                desc="List for buyers to purchase. Auto-forwards if deadline passes."
              />
              <RadioCard
                active={listingType === 'transport'}
                onClick={() => setListingType('transport')}
                title="Direct to Transporters"
                desc="Skip buyers. Directly arrange transport."
              />
            </div>
          </div>

          {/* Price */}
          {listingType === 'buyers' && (
            <div className="grid grid-cols-2 gap-3">
              <Field label="Price (₹)">
                <input type="number" value={price} onChange={e => setPrice(e.target.value)} placeholder="e.g. 2500" className="input-field" min="0" />
              </Field>
              <Field label="Per">
                <select value={priceUnit} onChange={e => setPriceUnit(e.target.value)} className="select-field">
                  <option value="per-quintal">per Quintal</option>
                  <option value="per-kg">per Kg</option>
                  <option value="per-tonne">per Tonne</option>
                  <option value="total">Total</option>
                </select>
              </Field>
            </div>
          )}

          {/* Drop Mode */}
          {isTransport && (
            <>
              <div>
                <label className="label">Delivery Mode</label>
                <div className="grid grid-cols-2 gap-3">
                  <RadioCard active={dropMode === 'single'} onClick={() => setDropMode('single')} title="Single Drop" desc="Deliver to one location" />
                  <RadioCard active={dropMode === 'multi'} onClick={() => setDropMode('multi')} title="Multi Drop" desc="Split across locations" />
                </div>
              </div>

              {dropMode === 'single' && (
                <>
                  <Field label="Delivery Location">
                    <input value={dropLocation} onChange={e => setDropLocation(e.target.value)} placeholder="e.g. Mandi name, City" className="input-field" />
                  </Field>
                  <Field label="Route Distance (km)">
                    <input type="number" value={routeDistance} onChange={e => setRouteDistance(e.target.value)} placeholder="e.g. 350" className="input-field" min="1" />
                    <p className="text-xs text-slate-400 mt-1">Approximate distance from pickup to delivery</p>
                  </Field>
                </>
              )}

              {dropMode === 'multi' && (
                <div>
                  <label className="label">Delivery Stops</label>
                  <div className="space-y-3">
                    {multiDrops.map((d, i) => (
                      <div key={i} className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-emerald-600">Stop {i + 1}</span>
                          {i > 0 && (
                            <button onClick={() => removeDrop(i)} className="text-xs text-red-500 hover:text-red-700 font-medium flex items-center gap-1">
                              <X className="w-3 h-3" /> Remove
                            </button>
                          )}
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          <input value={d.location} onChange={e => updateDrop(i, 'location', e.target.value)} placeholder="Location" className="input-field text-xs" />
                          <input type="number" value={d.qty} onChange={e => updateDrop(i, 'qty', e.target.value)} placeholder="Qty" className="input-field text-xs" min="1" />
                          <select value={d.unit} onChange={e => updateDrop(i, 'unit', e.target.value)} className="select-field text-xs">
                            <option value="kg">kg</option>
                            <option value="quintals">Qtl</option>
                            <option value="tonnes">Ton</option>
                            <option value="bags">Bags</option>
                          </select>
                        </div>
                        <input type="date" value={d.deadline} onChange={e => updateDrop(i, 'deadline', e.target.value)} className="input-field text-xs" />
                      </div>
                    ))}
                  </div>
                  <button onClick={addDrop} className="mt-3 text-sm font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
                    <Plus className="w-4 h-4" /> Add Stop
                  </button>
                  {mainKg > 0 && (
                    <div className={`mt-3 text-xs font-medium px-3 py-2 rounded-lg ${isOverAllocated ? 'bg-red-50 text-red-600' : 'bg-slate-100 text-slate-600'}`}>
                      {multiDropAllocated.toFixed(0)} / {mainKg.toFixed(0)} kg allocated
                    </div>
                  )}
                </div>
              )}
            </>
          )}

          {/* Pooling */}
          {pooling && (
            <div className="p-4 rounded-xl bg-purple-50 border border-purple-100 space-y-3">
              <div className="flex items-center gap-2 text-purple-700">
                <Users className="w-4 h-4" />
                <span className="text-sm font-bold">Pooling Recommended</span>
              </div>
              <p className="text-sm text-purple-600">{pooling.message}</p>
              <div className="grid grid-cols-3 gap-3">
                <MiniStat label="Your Load" value={pooling.loadStr} />
                <MiniStat label="Truck Capacity" value={pooling.capStr} />
                <MiniStat label="Utilization" value={`${pooling.utilization}%`} className={pooling.utilization < 30 ? 'text-red-600' : 'text-amber-600'} />
              </div>
              <Toggle checked={poolingOptIn} onChange={setPoolingOptIn} label="Opt in to Pooling" hint="Your shipment will be grouped with nearby loads headed in a similar direction" />
            </div>
          )}
        </div>
      </Modal>

      {/* Relay Modal */}
      {showRelayModal && relayData && (
        <RelayModalInner
          data={relayData}
          perishable={perishable}
          pickup={pickup}
          onAccept={() => { setRelayAccepted(true); setShowRelayModal(false) }}
          onDecline={() => { setRelayAccepted(false); setShowRelayModal(false) }}
        />
      )}
    </>
  )
}

function RelayModalInner({ data, perishable, pickup, onAccept, onDecline }) {
  return (
    <Modal open={true} onClose={onDecline} title="Relay Transport Recommended" maxWidth="max-w-lg" footer={
      <>
        <button onClick={onDecline} className="btn-secondary text-sm">Keep Direct</button>
        <button onClick={onAccept} className="btn-primary text-sm">Use Relay Transport</button>
      </>
    }>
      <div className="space-y-4">
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100">
          <p className="text-sm font-bold text-emerald-700 mb-1">Long Distance Detected</p>
          <p className="text-sm text-emerald-600">
            Your shipment covers {data.distanceKm} km. Hub-based relay can reduce costs and transit risks.
          </p>
        </div>

        <div className="space-y-2">
          {data.legs.map((leg, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50">
              <div className={`w-3 h-3 rounded-full ${
                i === 0 ? 'bg-emerald-500' : i === data.legs.length - 1 ? 'bg-blue-500' : 'bg-slate-400'
              }`} />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-slate-400">Leg {leg.leg}</p>
                <p className="text-sm font-medium text-slate-700 truncate">{leg.from} → {leg.to}</p>
              </div>
              <span className="text-xs text-slate-500 font-medium">{leg.distanceKm} km</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-3">
          <MiniStat label="Total Distance" value={`${data.distanceKm} km`} />
          <MiniStat label="Legs" value={`${data.legs.length} legs`} />
          <MiniStat label="Est. Savings" value={`~${data.savingsPercent}%`} className="text-emerald-600" />
        </div>

        <p className="text-xs text-slate-500">
          {perishable
            ? 'Since this is a perishable shipment, relay transport allows faster handling at each hub with local cold-chain-equipped vehicles.'
            : 'Each leg is handled by a local transporter familiar with that segment, reducing delays and enabling faster hub-to-hub transfers.'}
        </p>
      </div>
    </Modal>
  )
}

function Field({ label, children }) {
  return (
    <div>
      <label className="label">{label}</label>
      {children}
    </div>
  )
}

function RadioCard({ active, onClick, title, desc }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`text-left p-4 rounded-xl border-2 transition-all duration-200 ${
        active
          ? 'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-500/20'
          : 'border-slate-200 bg-white hover:border-slate-300'
      }`}
    >
      <p className={`text-sm font-bold ${active ? 'text-emerald-700' : 'text-slate-700'}`}>{title}</p>
      <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{desc}</p>
    </button>
  )
}

function MiniStat({ label, value, className = '' }) {
  return (
    <div className="text-center">
      <p className="text-[10px] text-slate-400 uppercase tracking-wide">{label}</p>
      <p className={`text-sm font-bold text-slate-700 ${className}`}>{value}</p>
    </div>
  )
}
