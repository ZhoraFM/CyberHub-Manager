import { EmptyState, ErrorState, LoadingState } from '../components/States'
import { StationCard } from '../components/StationCard'
import { useLoad } from '../services/useLoad'
import { getWatchedWorkstations } from '../services/mockApi'
import { useWatch } from '../state/WatchContext'

export function MonitoringPage() {
  const { watchedIds, toggleWatched } = useWatch()
  const key = watchedIds.join(',')
  const { data, loading, error, retry } = useLoad(getWatchedWorkstations, key)
  if (loading) return <LoadingState />
  if (error) return <ErrorState error={error} onRetry={retry} />
  return <>
    <div className="page-heading"><div><span className="eyebrow">ОБЩИЙ КОНТЕКСТ</span><h1>Мониторинг</h1><p>Список рабочих мест, помеченных оператором для быстрого контроля.</p></div></div>
    {data?.length ? <div className="station-grid">{data.map((station) => <StationCard key={station.id} station={station} watched onToggleWatch={toggleWatched} />)}</div> : <EmptyState title="Список мониторинга пуст" text="Добавьте рабочие места через каталог или карточку оборудования." />}
  </>
}
