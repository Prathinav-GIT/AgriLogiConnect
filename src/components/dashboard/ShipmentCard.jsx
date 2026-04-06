import { Badge } from '../ui'
import { Trash2, TruckIcon, PackageCheck, ArrowRight, AlertTriangle } from 'lucide-react'

const statusColors = {
  pending:      { variant: 'warning', label: 'PENDING' },
  'in-transit': { variant: 'info',    label: 'IN TRANSIT' },
  delivered:    { variant: 'success', label: 'DELIVERED' },
}

export default function ShipmentCard({ shipment, role, userId, onDelete, onInTransit, onDelivered, onExpiredPrompt }) {
  const isBroken = !shipment.crop || !shipment.quantity || !shipment.pickupLocation
  const statusInfo = statusColors[shipment.status] || statusColors.pending

  let isExpiredBuyer = false
  if (shipment.listingType === 'buyers' && shipment.status === 'pending' && shipment.deadline) {
    const deadlineDate = new Date(shipment.deadline)
    const today = new Date(); today.setHours(0, 0, 0, 0)
    if (deadlineDate < today) isExpiredBuyer = true
  }

  const tags = []
  if (shipment.perishable) tags.push({ label: 'Perishable', variant: 'danger' })
  if (shipment.coldChain) tags.push({ label: 'Cold Chain', variant: 'info' })
  if (shipment.pooling) tags.push({ label: 'Pooling', variant: 'purple' })
  if (shipment.listingType === 'buyers') tags.push({ label: 'Posted to Buyers', variant: 'warning' })
  if (shipment.listingType === 'transport') tags.push({ label: 'Direct Transport', variant: 'info' })
  if (shipment.dropMode === 'multi' && shipment.multiDrops?.length > 0)
    tags.push({ label: `Multi Drop (${shipment.multiDrops.length})`, variant: 'purple' })
  if (shipment.relay && shipment.relayLegs?.length > 0)
    tags.push({ label: `Relay (${shipment.relayLegs.length} legs)`, variant: 'default' })

  let deadlineHtml = null
  if (shipment.deadline) {
    const deadlineDate = new Date(shipment.deadline)
    const today = new Date()
    const daysLeft = Math.ceil((deadlineDate - today) / (1000 * 60 * 60 * 24))
    const isUrgent = daysLeft <= 3 && shipment.status !== 'delivered'
    const dateLabel = shipment.deliveryDate ? 'Pickup' : 'Deadline'
    const deadlineStr = deadlineDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    deadlineHtml = (
      <div className={`text-xs font-medium mt-3 px-3 py-2 rounded-lg ${isUrgent ? 'bg-red-50 text-red-600' : 'bg-slate-50 text-slate-500'}`}>
        {dateLabel}: {deadlineStr}{isUrgent && ` (${daysLeft}d left)`}
        {shipment.deliveryDate && (
          <span className="block mt-1">
            Delivery: {new Date(shipment.deliveryDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
          </span>
        )}
      </div>
    )
  }

  return (
    <div className="card p-5 hover:shadow-md transition-all duration-200 group">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-bold text-slate-900">{shipment.crop || 'Unknown Crop'}</h3>
        <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
      </div>

      {/* Details */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
        <Detail label="Crop" value={shipment.crop || 'N/A'} />
        <Detail label="Quantity" value={shipment.quantity || 'N/A'} />
        {shipment.price && (
          <Detail label="Price" value={`₹${shipment.price} ${(shipment.priceUnit || '').replace('-', ' ')}`} className="text-emerald-600 font-semibold" />
        )}
        <Detail label="Pickup" value={shipment.pickupLocation || 'N/A'} />
        {shipment.dropLocation && <Detail label="Delivery" value={shipment.dropLocation} />}
        {!shipment.dropLocation && shipment.multiDrops?.length > 0 && (
          <div className="col-span-2">
            <p className="text-xs text-slate-400 mb-1">Delivery Stops</p>
            <div className="space-y-1">
              {shipment.multiDrops.map((d, i) => (
                <div key={i} className="flex items-center gap-2 text-xs bg-slate-50 rounded-lg px-3 py-1.5">
                  <span className="font-bold text-emerald-600">Stop {i + 1}</span>
                  <span className="text-slate-600">{d.location}</span>
                  <span className="text-slate-400">{d.quantity}</span>
                  <span className="text-slate-400">by {new Date(d.deadline).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        {!shipment.dropLocation && !shipment.multiDrops?.length && (
          <Detail label="Created" value={shipment.createdAt || 'N/A'} />
        )}
      </div>

      {deadlineHtml}

      {/* Relay Route */}
      {shipment.relay && shipment.relayLegs?.length > 0 && (
        <div className="mt-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
          <p className="text-xs font-bold text-slate-600 mb-2">
            Relay Route ({shipment.relayLegs.length} legs, {shipment.routeDistanceKm || '?'} km)
          </p>
          <div className="flex items-center gap-1 flex-wrap text-xs">
            {shipment.relayLegs.map((l, i) => (
              <span key={i} className="flex items-center gap-1">
                <span className={`px-2 py-0.5 rounded-md font-medium ${
                  i === 0 ? 'bg-emerald-100 text-emerald-700' :
                  i === shipment.relayLegs.length - 1 ? 'bg-blue-100 text-blue-700' :
                  'bg-slate-200 text-slate-600'
                }`}>
                  {l.from}
                </span>
                <ArrowRight className="w-3 h-3 text-slate-300" />
              </span>
            ))}
            <span className="px-2 py-0.5 rounded-md font-medium bg-blue-100 text-blue-700">
              {shipment.relayLegs[shipment.relayLegs.length - 1].to}
            </span>
          </div>
        </div>
      )}

      {/* Tags */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {tags.map((t, i) => (
            <Badge key={i} variant={t.variant} className="text-[10px]">{t.label}</Badge>
          ))}
        </div>
      )}

      {/* Actions */}
      {isBroken && (
        <div className="flex justify-end mt-4">
          <button onClick={() => onDelete(shipment.id)} className="btn-danger text-xs">
            <Trash2 className="w-3.5 h-3.5" /> Delete
          </button>
        </div>
      )}

      {isExpiredBuyer && role === 'farmer' && shipment.userId === userId && (
        <div className="mt-4 p-3 rounded-xl bg-amber-50 border border-amber-100">
          <p className="text-xs text-amber-700 mb-3 flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5" /> Deadline passed — no buyer fulfilled this order
          </p>
          <div className="flex gap-2">
            <button onClick={() => onExpiredPrompt(shipment.id)} className="btn-primary text-xs py-2 px-3">
              <TruckIcon className="w-3.5 h-3.5" /> Forward to Transporters
            </button>
            <button onClick={() => onDelete(shipment.id)} className="btn-danger text-xs py-2 px-3">
              <Trash2 className="w-3.5 h-3.5" /> Delete
            </button>
          </div>
        </div>
      )}

      {!isBroken && !isExpiredBuyer && role === 'transporter' && (
        <div className="flex gap-2 mt-4">
          {shipment.status === 'pending' && (
            <>
              <button onClick={() => onInTransit(shipment.id)} className="btn-primary text-xs py-2 px-3">
                <TruckIcon className="w-3.5 h-3.5" /> Pick Up
              </button>
              <button onClick={() => onDelete(shipment.id)} className="btn-danger text-xs py-2 px-3">
                Cancel
              </button>
            </>
          )}
          {shipment.status === 'in-transit' && (
            <button onClick={() => onDelivered(shipment.id)} className="btn-primary text-xs py-2 px-3">
              <PackageCheck className="w-3.5 h-3.5" /> Deliver
            </button>
          )}
        </div>
      )}

      {!isBroken && !isExpiredBuyer && role === 'farmer' && shipment.userId === userId && shipment.status === 'pending' && (
        <div className="flex justify-end mt-4">
          <button onClick={() => onDelete(shipment.id)} className="btn-danger text-xs py-2 px-3">
            <Trash2 className="w-3.5 h-3.5" /> Delete
          </button>
        </div>
      )}
    </div>
  )
}

function Detail({ label, value, className = '' }) {
  return (
    <div>
      <p className="text-xs text-slate-400">{label}</p>
      <p className={`text-sm text-slate-700 ${className}`}>{value}</p>
    </div>
  )
}
