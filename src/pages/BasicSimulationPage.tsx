import { useEffect, useState } from 'react'
import { runBasicScenario } from '../services/simulator'

type BasicStation = { id: string; remaining: number }
type BasicState = {
  elapsed: number
  running: boolean
  stations: BasicStation[]
  arrivals: number
  accepted: number
  refused: number
  completed: number
  occupiedStationSeconds: number
}

const DURATION = 120

function randomStay() { return Math.floor(Math.random() * 6) + 5 }
function createInitialState(): BasicState {
  const stations = Array.from({ length: 3 }, (_, index) => ({ id: `PC-${index + 1}`, remaining: 0 }))
  stations[0] = { ...stations[0], remaining: randomStay() }
  return { elapsed: 0, running: true, stations, arrivals: 1, accepted: 1, refused: 0, completed: 0, occupiedStationSeconds: 0 }
}

function advanceBasic(state: BasicState): BasicState {
  if (!state.running) return state
  const now = state.elapsed + 1
  let completed = state.completed
  let occupiedStationSeconds = state.occupiedStationSeconds
  const stations = state.stations.map((station) => {
    if (station.remaining > 0) {
      occupiedStationSeconds += 1
      if (station.remaining === 1) completed += 1
      return { ...station, remaining: Math.max(0, station.remaining - 1) }
    }
    return station
  })
  let arrivals = state.arrivals
  let accepted = state.accepted
  let refused = state.refused
  if (now < DURATION) {
    arrivals += 1
    const freeIndex = stations.findIndex((station) => station.remaining === 0)
    if (freeIndex >= 0) {
      stations[freeIndex] = { ...stations[freeIndex], remaining: randomStay() }
      accepted += 1
    } else refused += 1
  }
  return { elapsed: now, running: now < DURATION, stations, arrivals, accepted, refused, completed, occupiedStationSeconds }
}

export function BasicSimulationPage() {
  const [model, setModel] = useState<BasicState>(() => createInitialState())
  const [capacity, setCapacity] = useState(3)
  const [comparison, setComparison] = useState(() => Array.from({ length: 8 }, (_, index) => runBasicScenario(index + 1)))

  useEffect(() => {
    if (!model.running) return
    const timer = window.setInterval(() => setModel((current) => advanceBasic(current)), 1000)
    return () => window.clearInterval(timer)
  }, [model.running])

  const occupancy = Math.round(model.occupiedStationSeconds / (3 * Math.max(1, model.elapsed)) * 100)
  const costs = 3 * 100 + 3 * 20 * model.elapsed
  const income = model.completed * 300
  const profit = income - costs

  return <>
    <div className="page-heading"><div><span className="eyebrow">ЛАБОРАТОРНАЯ РАБОТА №6</span><h1>Симуляция игрового зала</h1><p>Базовая модель: 3 рабочих места, новые посетители каждую секунду, без очереди.</p></div><button className="button button-primary" onClick={() => setModel(createInitialState())}>Перезапустить</button></div>
    <div className="simulation-strip"><div><small>Прошло модельного времени</small><strong>{model.elapsed} / {DURATION} сек.</strong></div><div><small>Состояние</small><strong>{model.running ? 'Симуляция выполняется' : 'Симуляция завершена'}</strong></div><div><small>Тариф за сеанс</small><strong>300 ₽</strong></div></div>
    <section className="metrics-grid"><Metric label="Принято" value={model.accepted} /><Metric label="Отказы" value={model.refused} /><Metric label="Завершено" value={model.completed} /><Metric label="Загрузка зала" value={occupancy} suffix="%" /></section>
    <div className="section-head"><div><h2>Состояние игровых мест</h2><p>Свободное место отображается как доступное для нового посетителя.</p></div></div>
    <div className="station-grid">{model.stations.map((station) => <div className="station-card" key={station.id}><div className="card-topline"><span className={`status ${station.remaining ? 'status-busy' : 'status-free'}`}>{station.remaining ? 'Занято' : 'Свободно'}</span><span className="muted">{station.id}</span></div><h3>{station.id}</h3><div className="remaining">{station.remaining ? `До освобождения ${station.remaining} сек.` : 'Готово к приёму'}</div></div>)}</div>
    <section className="metrics-grid financial-grid"><Metric label="Доход" value={income} suffix=" ₽" /><Metric label="Затраты" value={costs} suffix=" ₽" /><Metric label="Чистая прибыль" value={profit} suffix=" ₽" /></section>
    <section className="panel"><h2>Определение выгодного количества мест</h2><p className="muted">Одинаковая последовательность модельных прибытий применяется к разной вместимости. Данные ниже рассчитаны детерминированным тестовым прогоном на 120 секунд.</p><div className="filter-bar compact-filter"><label>Сравнить мощность зала<select value={capacity} onChange={(e) => setCapacity(Number(e.target.value))}>{comparison.map((item) => <option key={item.capacity} value={item.capacity}>{item.capacity} мест</option>)}</select></label></div><div className="table-wrap"><table><thead><tr><th>Мест</th><th>Принято</th><th>Отказы</th><th>Загрузка</th><th>Доход</th><th>Затраты</th><th>Прибыль</th></tr></thead><tbody>{comparison.map((item) => <tr key={item.capacity} className={item.capacity === capacity ? 'selected-row' : ''}><td>{item.capacity}</td><td>{item.accepted}</td><td>{item.refused}</td><td>{item.occupancy}%</td><td>{item.income} ₽</td><td>{item.costs} ₽</td><td><b>{item.profit} ₽</b></td></tr>)}</tbody></table></div></section>
    <p className="muted small-note">Модельные секунды используются для демонстрации алгоритма. Финансовые параметры соответствуют заданию: 100 ₽ за создание места, 20 ₽ за секунду содержания, 300 ₽ за завершённый клиентский сеанс.</p>
  </>
}

function Metric({ label, value, suffix = '' }: { label: string; value: number; suffix?: string }) {
  return <div className="metric-card"><span className="metric-label">{label}</span><strong>{value.toLocaleString('ru-RU')}{suffix}</strong></div>
}
