import { Link } from 'react-router-dom'
import { LoadingState, ErrorState } from '../components/States'
import { StationCard } from '../components/StationCard'
import { useLoad } from '../services/useLoad'
import { loadWorkstations } from '../services/mockApi'
import { useWatch } from '../state/WatchContext'

export function DashboardPage() {
  const { data: stations, loading, error, retry } = useLoad(loadWorkstations, 'dashboard')
  const { watchedIds, toggleWatched } = useWatch()

  if (loading) return <LoadingState />
  if (error) return <ErrorState error={error} onRetry={retry} />
  const list = stations ?? []
  const free = list.filter((item) => item.status === 'free').length
  const busy = list.filter((item) => item.status === 'busy').length
  const maintenance = list.filter((item) => item.status === 'maintenance').length

  return (
    <>
      <div className="page-heading"><div><span className="eyebrow">СРЕДА, 23 ДЕКАБРЯ 2026</span><h1>Обзор клуба</h1><p>Текущее состояние оборудования и активность игрового зала.</p></div><Link className="button button-primary" to="/sessions/new">+ Новый сеанс</Link></div>
      <section className="metrics-grid">
        <Metric label="Всего мест" value={list.length} note="В основном зале" icon="▦" />
        <Metric label="Свободно" value={free} note="Можно начать сеанс" icon="◉" tone="green" />
        <Metric label="Занято" value={busy} note="Активные сеансы" icon="◷" tone="blue" />
        <Metric label="Обслуживание" value={maintenance} note="Временно недоступно" icon="⚙" tone="orange" />
      </section>
      <div className="section-head"><div><h2>Рабочие места</h2><p>Демонстрационные записи из mock-источника.</p></div><Link to="/workstations" className="text-link">Все места →</Link></div>
      <div className="station-grid">{list.slice(0, 6).map((station) => <StationCard key={station.id} station={station} watched={watchedIds.includes(station.id)} onToggleWatch={toggleWatched} />)}</div>
      <section className="notice"><strong>Подсказка оператору</strong><span>Добавляйте важные рабочие места в «Мониторинг», чтобы быстро видеть их состояние с разных страниц.</span></section>
    </>
  )
}

function Metric({ label, value, note, icon, tone = 'navy' }: { label: string; value: number; note: string; icon: string; tone?: string }) {
  return <div className="metric-card"><div className={`metric-icon ${tone}`}>{icon}</div><span className="metric-label">{label}</span><strong>{value}</strong><small>{note}</small></div>
}
