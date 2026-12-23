import { mockSessions, mockWorkstations } from '../data/mockWorkstations'

export function AnalyticsPage() {
  const active = mockSessions.filter((item) => item.status === 'active')
  const completed = mockSessions.filter((item) => item.status === 'completed')
  const revenue = completed.reduce((sum, item) => sum + item.amount, 0)
  const busy = mockWorkstations.filter((item) => item.status === 'busy').length
  const utilization = Math.round((busy / mockWorkstations.length) * 100)
  const byCategory = ['standard', 'vip', 'console'].map((category) => ({ category, count: mockWorkstations.filter((item) => item.category === category).length }))
  return <>
    <div className="page-heading"><div><span className="eyebrow">ОТЧЁТЫ И ПОКАЗАТЕЛИ</span><h1>Аналитика</h1><p>Расчётные показатели на основе учебных демонстрационных данных.</p></div></div>
    <section className="metrics-grid"><Metric label="Активные сеансы" value={active.length} /><Metric label="Завершённые сеансы" value={completed.length} /><Metric label="Учебная выручка" value={revenue} suffix="₽" /><Metric label="Загрузка мест" value={utilization} suffix="%" /></section>
    <section className="panel"><h2>Структура оборудования</h2>{byCategory.map((item) => <div className="bar-row" key={item.category}><span>{item.category}</span><div className="bar-track"><div className="bar-fill" style={{ width: `${item.count / mockWorkstations.length * 100}%` }} /></div><b>{item.count}</b></div>)}</section>
    <p className="muted small-note">Показатели относятся к тестовым данным, а не к реальной финансовой отчётности компьютерного клуба.</p>
  </>
}

function Metric({ label, value, suffix = '' }: { label: string; value: number; suffix?: string }) {
  return <div className="metric-card"><span className="metric-label">{label}</span><strong>{value.toLocaleString('ru-RU')}{suffix}</strong><small>По demo-набору</small></div>
}
