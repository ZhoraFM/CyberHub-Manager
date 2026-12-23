import { Link } from 'react-router-dom'
import type { Workstation } from '../types'

const statusLabel = { free: 'Свободно', busy: 'Занято', maintenance: 'Обслуживание' }
const categoryLabel = { standard: 'Standard', vip: 'VIP', console: 'Консоль' }

export function StationCard({ station, watched, onToggleWatch }: {
  station: Workstation
  watched: boolean
  onToggleWatch: (id: string) => void
}) {
  return (
    <article className="station-card">
      <div className="card-topline">
        <span className={`status status-${station.status}`}>{statusLabel[station.status]}</span>
        <span className="muted">{categoryLabel[station.category]}</span>
      </div>
      <h3><Link to={`/workstations/${station.id}`}>{station.title}</Link></h3>
      <p>{station.description}</p>
      <div className="card-meta"><span>{station.amount} ₽ / час</span><span>{station.isActive ? 'Активно' : 'Отключено'}</span></div>
      <div className="card-actions">
        <Link className="button button-light" to={`/workstations/${station.id}`}>Подробнее</Link>
        <button className={`button ${watched ? 'button-accent' : 'button-outline'}`} onClick={() => onToggleWatch(station.id)}>
          {watched ? 'В мониторинге' : 'Следить'}
        </button>
      </div>
    </article>
  )
}
