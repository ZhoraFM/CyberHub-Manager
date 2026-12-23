import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { mockSessions } from '../data/mockWorkstations'
import type { GamingSession } from '../types'

export function SessionsPage() {
  const [sessions, setSessions] = useState<GamingSession[]>([])
  const [filter, setFilter] = useState('all')
  useEffect(() => { setSessions(mockSessions.map((item) => ({ ...item }))) }, [])
  const visible = sessions.filter((item) => filter === 'all' || item.status === filter)
  return <>
    <div className="page-heading"><div><span className="eyebrow">УЧЁТ ПОСЕЩЕНИЙ</span><h1>Игровые сеансы</h1><p>История и текущее состояние посещений.</p></div><Link className="button button-primary" to="/sessions/new">+ Создать сеанс</Link></div>
    <div className="filter-bar"><select value={filter} onChange={(e) => setFilter(e.target.value)}><option value="all">Все сеансы</option><option value="active">Активные</option><option value="completed">Завершённые</option><option value="cancelled">Отменённые</option></select></div>
    <div className="panel table-panel"><table><thead><tr><th>Сеанс</th><th>Клиент</th><th>Место</th><th>Дата</th><th>Сумма</th><th>Статус</th></tr></thead><tbody>{visible.map((session) => <tr key={session.id}><td><b>{session.title}</b><small>{session.id}</small></td><td>{session.clientName}</td><td>{session.workstationId}</td><td>{new Date(session.date).toLocaleString('ru-RU')}</td><td>{session.amount} ₽</td><td><span className={`status status-${session.status === 'active' ? 'busy' : session.status === 'completed' ? 'free' : 'maintenance'}`}>{session.status}</span></td></tr>)}</tbody></table></div>
  </>
}
