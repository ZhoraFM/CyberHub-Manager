import { createContext, useContext, useState, type ReactNode } from 'react'

type WatchContextValue = {
  watchedIds: string[]
  addWatched: (id: string) => void
  removeWatched: (id: string) => void
  toggleWatched: (id: string) => void
}

const WatchContext = createContext<WatchContextValue | null>(null)

export function WatchProvider({ children }: { children: ReactNode }) {
  const [watchedIds, setWatchedIds] = useState<string[]>([])

  function addWatched(id: string) {
    setWatchedIds((current) => current.includes(id) ? current : [...current, id])
  }

  function removeWatched(id: string) {
    setWatchedIds((current) => current.filter((value) => value !== id))
  }

  function toggleWatched(id: string) {
    setWatchedIds((current) => current.includes(id)
      ? current.filter((value) => value !== id)
      : [...current, id])
  }

  return (
    <WatchContext.Provider value={{ watchedIds, addWatched, removeWatched, toggleWatched }}>
      {children}
    </WatchContext.Provider>
  )
}

export function useWatch() {
  const value = useContext(WatchContext)
  if (value === null) throw new Error('useWatch должен вызываться внутри WatchProvider')
  return value
}
