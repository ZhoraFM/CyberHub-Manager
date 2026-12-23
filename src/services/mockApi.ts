import { mockSessions, mockWorkstations } from '../data/mockWorkstations'
import type { GamingSession, Workstation } from '../types'

function wait(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Запрос отменён', 'AbortError'))
      return
    }
    const timer = window.setTimeout(() => {
      signal?.removeEventListener('abort', onAbort)
      resolve()
    }, ms)
    function onAbort() {
      window.clearTimeout(timer)
      reject(new DOMException('Запрос отменён', 'AbortError'))
    }
    signal?.addEventListener('abort', onAbort, { once: true })
  })
}

export async function getWorkstations(signal?: AbortSignal): Promise<Workstation[]> {
  await wait(450, signal)
  return mockWorkstations.map((item) => ({ ...item }))
}

export async function getWorkstation(id: string, signal?: AbortSignal): Promise<Workstation> {
  await wait(350, signal)
  const item = mockWorkstations.find((station) => station.id === id)
  if (!item) {
    const error = new Error('Рабочее место не найдено') as Error & { status?: number }
    error.status = 404
    throw error
  }
  return { ...item }
}

export async function getSessions(signal?: AbortSignal): Promise<GamingSession[]> {
  await wait(400, signal)
  return mockSessions.map((item) => ({ ...item }))
}

export const loadWorkstations = (_key: string, signal: AbortSignal) => getWorkstations(signal)
export const loadSessions = (_key: string, signal: AbortSignal) => getSessions(signal)
export const loadWorkstation = (id: string, signal: AbortSignal) => getWorkstation(id, signal)

export async function getWatchedWorkstations(idsKey: string, signal: AbortSignal): Promise<Workstation[]> {
  const ids = idsKey ? idsKey.split(',') : []
  const all = await getWorkstations(signal)
  return all.filter((station) => ids.includes(station.id))
}
