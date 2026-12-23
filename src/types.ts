export type WorkstationCategory = 'standard' | 'vip' | 'console'
export type WorkstationStatus = 'free' | 'busy' | 'maintenance'

export interface Workstation {
  id: string
  title: string
  description: string
  category: WorkstationCategory
  status: WorkstationStatus
  amount: number
  date: string
  isActive: boolean
  specs: string
}

export interface GamingSession {
  id: string
  title: string
  description: string
  category: string
  status: 'active' | 'completed' | 'cancelled'
  amount: number
  date: string
  isActive: boolean
  workstationId: string
  clientName: string
}

export interface SimulatorSettings {
  workstationCount: number
  minStaySeconds: number
  maxStaySeconds: number
  setupCost: number
  maintenanceCostPerSecond: number
  pricePerSecond: number
  maxQueueLength: number
  maxWaitSeconds: number
  peakEnabled: boolean
  normalPeriodSeconds: number
  peakPeriodSeconds: number
  normalArrivalInterval: number
  peakArrivalInterval: number
  constantArrivalInterval: number
  simulationDuration: number
}

export interface Visitor {
  id: number
  arrivalAt: number
  startedAt?: number
  duration?: number
}

export interface AdvancedStation {
  id: string
  visitor: Visitor | null
}

export interface AdvancedSimulation {
  elapsedSeconds: number
  running: boolean
  nextArrivalAt: number
  nextVisitorId: number
  stations: AdvancedStation[]
  queue: Visitor[]
  arrivals: number
  accepted: number
  completed: number
  refusedAtEntry: number
  leftAfterWaiting: number
  queueWaitTotal: number
  queueWaitCount: number
  maxQueueLength: number
  income: number
}
