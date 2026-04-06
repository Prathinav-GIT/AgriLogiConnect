export const TRUCK_CAPACITIES = {
  mini:   { name: 'Mini Truck',   kg: 1500  },
  lcv:    { name: 'Light (LCV)',  kg: 4000  },
  medium: { name: 'Medium Truck', kg: 9000  },
  heavy:  { name: 'Heavy Truck',  kg: 16000 }
}

export const UNIT_TO_KG = { kg: 1, quintals: 100, tonnes: 1000, bags: 50 }

export const CROP_SHELF_LIFE = {
  'Vegetables': { days: 3, coldDays: 10, name: 'Vegetables' },
  'Fruits':     { days: 5, coldDays: 14, name: 'Fruits' },
  'Rice':       { days: 180, coldDays: 365, name: 'Rice' },
  'Wheat':      { days: 180, coldDays: 365, name: 'Wheat' },
  'Corn':       { days: 90, coldDays: 180, name: 'Corn' },
  'Sugarcane':  { days: 7, coldDays: 14, name: 'Sugarcane' },
  'Cotton':     { days: 365, coldDays: 365, name: 'Cotton' },
  'Pulses':     { days: 120, coldDays: 240, name: 'Pulses' },
  'Spices':     { days: 90, coldDays: 180, name: 'Spices' }
}

export const RELAY_THRESHOLD_KM = 400
export const LEG_DISTANCE_KM = 200
export const RELAY_HUB_NAMES = [
  'Regional Hub A', 'Transit Hub B', 'Distribution Hub C',
  'Relay Hub D', 'Junction Hub E', 'Transfer Hub F'
]

export const AVG_TRUCK_SPEED_KMH = 40

export function getLoadInKg(qty, unit) {
  const q = parseFloat(qty)
  if (!q || q <= 0) return 0
  return q * (UNIT_TO_KG[unit] || 1)
}

export function getBestTruck(loadKg) {
  const types = Object.values(TRUCK_CAPACITIES)
  for (const t of types) {
    if (loadKg <= t.kg) return t
  }
  return types[types.length - 1]
}

export function checkPoolingEligibility(loadKg) {
  if (loadKg <= 0) return null
  const truck = getBestTruck(loadKg)
  const utilization = Math.round((loadKg / truck.kg) * 100)
  if (utilization >= 60) return null
  const loadStr = loadKg >= 1000 ? (loadKg / 1000).toFixed(1) + ' tonnes' : loadKg + ' kg'
  const capStr = truck.kg >= 1000 ? (truck.kg / 1000).toFixed(1) + ' tonnes' : truck.kg + ' kg'
  return {
    loadStr,
    capStr: `${capStr} (${truck.name})`,
    utilization,
    message: utilization < 30
      ? `Your load fills only ${utilization}% of a ${truck.name}. Pooling is highly recommended to cut costs by up to 60%.`
      : `Your load uses ${utilization}% of a ${truck.name}. Pool with nearby farmers to share transport costs and fill the truck.`
  }
}

export function estimateRouteKm(pickup, drop) {
  if (!pickup || !drop) return 0
  const p = pickup.toLowerCase().trim()
  const d = drop.toLowerCase().trim()
  if (p === d) return 20
  let common = 0
  for (let i = 0; i < Math.min(p.length, d.length); i++) {
    if (p[i] === d[i]) common++
  }
  const similarity = common / Math.max(p.length, d.length)
  if (similarity > 0.6) return 80
  if (similarity > 0.3) return 200
  return 450
}

export function assessPerishableRisk({ crop, isPerishable, pickup, drop, deadline, hasColdChain }) {
  if (!isPerishable) return null
  const info = CROP_SHELF_LIFE[crop] || { days: 5, coldDays: 14, name: crop || 'this crop' }

  let coldChainMessage = ''
  let autoCheckColdChain = false
  if (info.days <= 7) {
    coldChainMessage = `${info.name} has a shelf life of only ~${info.days} days. Cold chain extends it to ~${info.coldDays} days. Strongly recommended.`
    autoCheckColdChain = true
  } else if (info.days <= 30) {
    coldChainMessage = `${info.name} lasts ~${info.days} days. Cold chain can extend freshness to ~${info.coldDays} days.`
  } else {
    coldChainMessage = `${info.name} is durable (~${info.days} days shelf life). Cold chain is optional but may help in hot weather.`
  }

  const routeKm = estimateRouteKm(pickup, drop)
  const transitHours = routeKm / AVG_TRUCK_SPEED_KMH
  const transitDays = transitHours / 24
  const isLongRoute = routeKm > 250

  let daysToDeadline = 999
  if (deadline) {
    const dl = new Date(deadline)
    const today = new Date()
    daysToDeadline = Math.ceil((dl - today) / (1000 * 60 * 60 * 24))
  }

  let riskScore = 0
  if (info.days <= 3) riskScore += 40
  else if (info.days <= 7) riskScore += 25
  else if (info.days <= 30) riskScore += 10
  if (isLongRoute) riskScore += 30
  else if (routeKm > 150) riskScore += 15
  if (daysToDeadline <= 1) riskScore += 25
  else if (daysToDeadline <= 3) riskScore += 15
  else if (daysToDeadline <= 5) riskScore += 5
  if (transitDays > info.days * 0.5) riskScore += 20
  if (!hasColdChain && info.days <= 7) riskScore += 10
  riskScore = Math.min(riskScore, 100)

  let riskLevel = 'none'
  let riskTitle = ''
  let riskMessage = ''
  if (riskScore >= 20 && (routeKm > 0 || daysToDeadline < 999)) {
    if (riskScore >= 70) {
      riskLevel = 'high'
      riskTitle = 'Spoilage Risk — Critical'
      riskMessage = `High chance of spoilage. ${info.name} has only ${info.days}-day shelf life${isLongRoute ? ` and route is ~${routeKm} km (${transitHours.toFixed(0)}h transit)` : ''}. Cold chain and fast dispatch strongly advised.`
    } else if (riskScore >= 40) {
      riskLevel = 'medium'
      riskTitle = 'Spoilage Risk — Moderate'
      riskMessage = `Moderate delay risk. ${isLongRoute ? `Route (~${routeKm} km) is longer than average.` : ''} ${info.days <= 7 ? `${info.name} is highly perishable.` : ''} Consider cold chain transport.`
    } else {
      riskLevel = 'low'
      riskTitle = 'Spoilage Risk — Low'
      riskMessage = 'Low spoilage risk for this shipment. Standard handling should be fine.'
    }
  }

  return {
    coldChainMessage, autoCheckColdChain,
    riskScore, riskLevel, riskTitle, riskMessage,
    shelfLifeDays: info.days
  }
}

export function generateRelayLegs(pickup, drop, distanceKm) {
  const numLegs = Math.ceil(distanceKm / LEG_DISTANCE_KM)
  const legDist = Math.round(distanceKm / numLegs)
  const legs = []
  for (let i = 0; i < numLegs; i++) {
    const from = i === 0 ? (pickup || 'Pickup') : (RELAY_HUB_NAMES[i - 1] || `Hub ${i}`)
    const to = i === numLegs - 1 ? (drop || 'Delivery') : (RELAY_HUB_NAMES[i] || `Hub ${i + 1}`)
    legs.push({
      leg: i + 1, from, to,
      distanceKm: i === numLegs - 1 ? distanceKm - (legDist * (numLegs - 1)) : legDist
    })
  }
  return legs
}

export function checkRelayEligibility(distanceKm, pickup, drop) {
  if (!distanceKm || distanceKm < RELAY_THRESHOLD_KM) return null
  const legs = generateRelayLegs(pickup, drop, distanceKm)
  const savingsPercent = Math.min(Math.round((distanceKm - RELAY_THRESHOLD_KM) / 20) + 10, 35)
  return { distanceKm, legs, savingsPercent }
}
