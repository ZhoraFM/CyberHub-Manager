import type { AdvancedSimulation, AdvancedStation, SimulatorSettings, Visitor } from '../types'

export const defaultSettings: SimulatorSettings = {
  workstationCount: 3,
  minStaySeconds: 5,
  maxStaySeconds: 10,
  setupCost: 100,
  maintenanceCostPerSecond: 20,
  pricePerSecond: 40,
  maxQueueLength: 5,
  maxWaitSeconds: 10,
  peakEnabled: true,
  normalPeriodSeconds: 60,
  peakPeriodSeconds: 30,
  normalArrivalInterval: 3,
  peakArrivalInterval: 1,
  constantArrivalInterval: 3,
  simulationDuration: 180
}

function randomStay(settings: SimulatorSettings) {
  return Math.floor(Math.random() * (settings.maxStaySeconds - settings.minStaySeconds + 1)) + settings.minStaySeconds
}

function modeAt(time: number, settings: SimulatorSettings): 'Обычный режим' | 'Час пик' {
  if (!settings.peakEnabled) return 'Обычный режим'
  const cycle = settings.normalPeriodSeconds + settings.peakPeriodSeconds
  return time % cycle < settings.normalPeriodSeconds ? 'Обычный режим' : 'Час пик'
}

function intervalAt(time: number, settings: SimulatorSettings) {
  if (!settings.peakEnabled) return settings.constantArrivalInterval
  return modeAt(time, settings) === 'Час пик' ? settings.peakArrivalInterval : settings.normalArrivalInterval
}

function takeStation(stations: AdvancedStation[], visitor: Visitor, now: number, settings: SimulatorSettings, fromQueue: boolean) {
  const index = stations.findIndex((station) => station.visitor === null)
  if (index < 0) return { stations, accepted: false, waitingTime: 0 }
  const next = stations.map((station, i) => i === index ? {
    ...station,
    visitor: { ...visitor, startedAt: now, duration: randomStay(settings) }
  } : station)
  return { stations: next, accepted: true, waitingTime: fromQueue ? now - visitor.arrivalAt : 0 }
}

function acceptArrival(state: AdvancedSimulation, now: number, settings: SimulatorSettings): AdvancedSimulation {
  const visitor: Visitor = { id: state.nextVisitorId, arrivalAt: now }
  const direct = takeStation(state.stations, visitor, now, settings, false)
  const base = { ...state, arrivals: state.arrivals + 1, nextVisitorId: state.nextVisitorId + 1 }
  if (direct.accepted) return { ...base, stations: direct.stations, accepted: state.accepted + 1 }
  if (settings.maxQueueLength > 0 && state.queue.length < settings.maxQueueLength) {
    const queue = [...state.queue, visitor]
    return { ...base, queue, maxQueueLength: Math.max(state.maxQueueLength, queue.length) }
  }
  return { ...base, refusedAtEntry: state.refusedAtEntry + 1 }
}

export function createAdvancedSimulation(settings: SimulatorSettings): AdvancedSimulation {
  const stations = Array.from({ length: settings.workstationCount }, (_, index) => ({ id: `PC-${String(index + 1).padStart(2, '0')}`, visitor: null }))
  const initial: AdvancedSimulation = {
    elapsedSeconds: 0, running: true, nextArrivalAt: intervalAt(0, settings), nextVisitorId: 1,
    stations, queue: [], arrivals: 0, accepted: 0, completed: 0, refusedAtEntry: 0,
    leftAfterWaiting: 0, queueWaitTotal: 0, queueWaitCount: 0, maxQueueLength: 0, income: 0
  }
  return acceptArrival(initial, 0, settings)
}

export function advanceAdvancedSimulation(current: AdvancedSimulation, settings: SimulatorSettings): AdvancedSimulation {
  if (!current.running) return current
  const now = current.elapsedSeconds + 1
  let stations = current.stations.map((station) => ({ ...station, visitor: station.visitor ? { ...station.visitor } : null }))
  let queue = [...current.queue]
  let completed = current.completed
  let income = current.income

  // 1. Сначала завершаются сеансы и начисляется оплата.
  stations = stations.map((station) => {
    const visitor = station.visitor
    if (visitor && visitor.startedAt !== undefined && visitor.duration !== undefined && now >= visitor.startedAt + visitor.duration) {
      completed += 1
      income += visitor.duration * settings.pricePerSecond
      return { ...station, visitor: null }
    }
    return station
  })

  // 2. Освободившиеся места получает первая ожидающая заявка (FIFO).
  let acceptedFromQueue = 0
  let queueWaitTotal = current.queueWaitTotal
  let queueWaitCount = current.queueWaitCount
  for (let i = 0; i < stations.length && queue.length > 0; i += 1) {
    if (stations[i].visitor === null) {
      const visitor = queue.shift()!
      const result = takeStation(stations, visitor, now, settings, true)
      stations = result.stations
      if (result.accepted) {
        acceptedFromQueue += 1
        queueWaitTotal += result.waitingTime
        queueWaitCount += 1
      }
    }
  }

  // 3. После распределения свободных мест уходят те, чьё ожидание истекло.
  const expired = queue.filter((visitor) => now - visitor.arrivalAt >= settings.maxWaitSeconds)
  queue = queue.filter((visitor) => now - visitor.arrivalAt < settings.maxWaitSeconds)

  let next: AdvancedSimulation = {
    ...current,
    elapsedSeconds: now,
    stations,
    queue,
    completed,
    income,
    accepted: current.accepted + acceptedFromQueue,
    leftAfterWaiting: current.leftAfterWaiting + expired.length,
    queueWaitTotal,
    queueWaitCount
  }

  // 4. Затем появляется новая заявка. Интервал выбран по режиму в момент предыдущего приезда.
  if (now >= current.nextArrivalAt && now <= settings.simulationDuration) {
    next = acceptArrival(next, now, settings)
    next.nextArrivalAt = now + intervalAt(now, settings)
  }

  if (now >= settings.simulationDuration) next.running = false
  return next
}

export function getCurrentMode(time: number, settings: SimulatorSettings) {
  return modeAt(time, settings)
}

export function getPendingValue(simulation: AdvancedSimulation, settings: SimulatorSettings) {
  return simulation.stations.reduce((sum, station) => {
    const visitor = station.visitor
    if (!visitor || visitor.startedAt === undefined) return sum
    const elapsed = Math.min(simulation.elapsedSeconds - visitor.startedAt, visitor.duration ?? 0)
    return sum + Math.max(0, elapsed) * settings.pricePerSecond
  }, 0)
}

export function getOperatingCosts(simulation: AdvancedSimulation, settings: SimulatorSettings) {
  return settings.setupCost * settings.workstationCount + settings.maintenanceCostPerSecond * settings.workstationCount * simulation.elapsedSeconds
}

export function validateSettings(settings: SimulatorSettings): string[] {
  const errors: string[] = []
  const positiveIntegers: Array<keyof SimulatorSettings> = [
    'workstationCount', 'minStaySeconds', 'maxStaySeconds', 'maxWaitSeconds', 'normalPeriodSeconds',
    'peakPeriodSeconds', 'normalArrivalInterval', 'peakArrivalInterval', 'constantArrivalInterval', 'simulationDuration'
  ]
  positiveIntegers.forEach((key) => {
    const value = settings[key]
    if (!Number.isInteger(value) || Number(value) <= 0) errors.push(`Поле «${key}» должно быть положительным целым числом.`)
  })
  const money: Array<keyof SimulatorSettings> = ['setupCost', 'maintenanceCostPerSecond', 'pricePerSecond']
  money.forEach((key) => { if (Number(settings[key]) < 0) errors.push(`Поле «${key}» не может быть отрицательным.`) })
  if (settings.maxQueueLength < 0 || !Number.isInteger(settings.maxQueueLength)) errors.push('Длина очереди должна быть целым числом не меньше нуля.')
  if (settings.minStaySeconds > settings.maxStaySeconds) errors.push('Минимальное время сеанса не может превышать максимальное.')
  return errors
}

export function runBasicScenario(capacity: number, duration = 120) {
  let seed = 1647
  const nextRandom = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280 }
  const occupiedUntil: number[] = Array(capacity).fill(-1)
  let accepted = 0
  let refused = 0
  let completed = 0
  let occupiedStationSeconds = 0
  for (let time = 0; time <= duration; time += 1) {
    for (let i = 0; i < capacity; i += 1) {
      if (occupiedUntil[i] === time) completed += 1
      if (occupiedUntil[i] > time && occupiedUntil[i] >= 0) occupiedStationSeconds += 1
      if (time % 1 === 0 && occupiedUntil[i] <= time) occupiedUntil[i] = -1
    }
    if (time < duration) {
      const freeIndex = occupiedUntil.findIndex((end) => end <= time)
      if (freeIndex >= 0) {
        const stay = 5 + Math.floor(nextRandom() * 6)
        occupiedUntil[freeIndex] = time + stay
        accepted += 1
      } else refused += 1
    }
  }
  const setupCost = capacity * 100
  const maintenanceCost = capacity * 20 * duration
  const income = completed * 300
  const costs = setupCost + maintenanceCost
  return { capacity, accepted, refused, completed, occupancy: Math.round(occupiedStationSeconds / (capacity * duration) * 100), income, costs, profit: income - costs }
}
