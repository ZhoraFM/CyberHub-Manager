import { useState } from 'react'
import { LoadingState, ErrorState, EmptyState } from '../components/States'
import { StationCard } from '../components/StationCard'
import { loadWorkstations } from '../services/mockApi'
import { useLoad } from '../services/useLoad'
import { useWatch } from '../state/WatchContext'

export function WorkstationsPage() {
  const { data, loading, error, retry } = useLoad(loadWorkstations, 'workstations')
  const { watchedIds, toggleWatched } = useWatch()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [status, setStatus] = useState('all')

  if (loading) return <LoadingState />
  if (error) return <ErrorState error={error} onRetry={retry} />
  const filtered = (data ?? []).filter((item) => {
    const matchesQuery = `${item.title} ${item.description} ${item.id}`.toLowerCase().includes(query.toLowerCase())
    return matchesQuery && (category === 'all' || item.category === category) && (status === 'all' || item.status === status)
  })

  return <>
    <div className="page-heading"><div><span className="eyebrow">КАТАЛОГ ОБОРУДОВАНИЯ</span><h1>Рабочие места</h1><p>Поиск и фильтрация ПК и консолей компьютерного клуба.</p></div></div>
    <div className="filter-bar">
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Поиск по названию или описанию" aria-label="Поиск рабочих мест" />
      <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Категория"><option value="all">Все категории</option><option value="standard">Standard</option><option value="vip">VIP</option><option value="console">Консоли</option></select>
      <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Статус"><option value="all">Все статусы</option><option value="free">Свободно</option><option value="busy">Занято</option><option value="maintenance">Обслуживание</option></select>
    </div>
    {filtered.length ? <div className="station-grid">{filtered.map((station) => <StationCard key={station.id} station={station} watched={watchedIds.includes(station.id)} onToggleWatch={toggleWatched} />)}</div> : <EmptyState title="Ничего не найдено" text="Измените поисковый запрос или параметры фильтрации." />}
  </>
}
