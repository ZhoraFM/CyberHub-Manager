import { Link, useParams } from 'react-router-dom'
import { LoadingState, ErrorState } from '../components/States'
import { loadWorkstation } from '../services/mockApi'
import { useLoad } from '../services/useLoad'
import { useWatch } from '../state/WatchContext'

export function WorkstationDetailPage() {
  const { id = '' } = useParams()
  const { data, loading, error, retry } = useLoad(loadWorkstation, id)
  const { watchedIds, toggleWatched } = useWatch()
  if (loading) return <LoadingState />
  if (error) return <><ErrorState error={error} onRetry={retry} /><Link className="text-link" to="/workstations">← К списку рабочих мест</Link></>
  if (!data) return <p>Рабочее место не найдено.</p>
  const watched = watchedIds.includes(data.id)
  return <>
    <div className="page-heading"><div><span className="eyebrow">КАРТОЧКА ОБОРУДОВАНИЯ · {data.id}</span><h1>{data.title}</h1><p>{data.description}</p></div><button className={`button ${watched ? 'button-accent' : 'button-primary'}`} onClick={() => toggleWatched(data.id)}>{watched ? 'Убрать из мониторинга' : 'Добавить в мониторинг'}</button></div>
    <section className="detail-grid">
      <div className="panel"><h2>Характеристики</h2><div className="detail-row"><span>Категория</span><b>{data.category.toUpperCase()}</b></div><div className="detail-row"><span>Статус</span><b>{data.status}</b></div><div className="detail-row"><span>Тариф</span><b>{data.amount} ₽ / час</b></div><div className="detail-row"><span>Дата обслуживания</span><b>{data.date}</b></div><div className="detail-row"><span>Активность</span><b>{data.isActive ? 'Активно' : 'Отключено'}</b></div></div>
      <div className="panel"><h2>Конфигурация</h2><p className="specs">{data.specs}</p><p className="muted">Технические характеристики представлены как демонстрационные данные и редактируются в последующих этапах проекта.</p></div>
    </section>
    <Link className="text-link back-link" to="/workstations">← Вернуться к списку</Link>
  </>
}
