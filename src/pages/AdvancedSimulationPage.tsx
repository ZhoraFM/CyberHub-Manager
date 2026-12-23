import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { SimulatorSettings } from '../types'
import { defaultSettings, createAdvancedSimulation, advanceAdvancedSimulation, getCurrentMode, getPendingValue, getOperatingCosts } from '../services/simulator'

function readSettings(): SimulatorSettings {
  try {
    const stored = localStorage.getItem('cyberhub-simulator-settings')
    return stored ? { ...defaultSettings, ...JSON.parse(stored) as Partial<SimulatorSettings> } : defaultSettings
  } catch { return defaultSettings }
}

export function AdvancedSimulationPage() {
  const [settings] = useState<SimulatorSettings>(() => readSettings())
  const [model, setModel] = useState(() => createAdvancedSimulation(settings))

  useEffect(() => {
    if (!model.running) return
    const timer = window.setInterval(() => setModel((current) => advanceAdvancedSimulation(current, settings)), 1000)
    return () => window.clearInterval(timer)
  }, [model.running, settings])

  const currentMode = getCurrentMode(model.elapsedSeconds, settings)
  const pendingValue = getPendingValue(model, settings)
  const costs = getOperatingCosts(model, settings)
  const averageWait = model.queueWaitCount ? model.queueWaitTotal / model.queueWaitCount : 0
  const remaining = model.stations.filter((station) => station.visitor !== null).length

  return <>
    <div className="page-heading"><div><span className="eyebrow">ЛАБОРАТОРНАЯ РАБОТА №7</span><h1>Очередь и часы пик</h1><p>Расширенная симуляция работы компьютерного клуба с посекундной оплатой.</p></div><button className="button button-primary" onClick={() => setModel(createAdvancedSimulation(settings))}>Новая симуляция</button></div>
    <p className="small-note"><Link className="text-link" to="/simulation/basic">Открыть базовую симуляцию из ЛР №6 →</Link></p>
    <div className="simulation-strip"><div><small>Время</small><strong>{model.elapsedSeconds} / {settings.simulationDuration} сек.</strong></div><div><small>Текущий режим</small><strong>{currentMode}</strong></div><div><small>Состояние</small><strong>{model.running ? 'Выполняется' : 'Завершена'}</strong></div></div>
    <section className="metrics-grid"><Metric label="Прибыло" value={model.arrivals} /><Metric label="Допущено к сеансу" value={model.accepted} /><Metric label="Завершили сеанс" value={model.completed} /><Metric label="В очереди сейчас" value={model.queue.length} /></section>
    <div className="section-head"><div><h2>Рабочие места</h2><p>Время сеанса отсчитывается только после занятия места.</p></div></div>
    <div className="station-grid">{model.stations.map((station) => <div className="station-card" key={station.id}><div className="card-topline"><span className={`status ${station.visitor ? 'status-busy' : 'status-free'}`}>{station.visitor ? 'Занято' : 'Свободно'}</span><span className="muted">{station.id}</span></div><h3>{station.id}</h3><div className="remaining">{station.visitor ? `Посетитель #${station.visitor.id} · осталось ${Math.max(0, (station.visitor.startedAt ?? 0) + (station.visitor.duration ?? 0) - model.elapsedSeconds)} сек.` : 'Готово к приёму'}</div></div>)}</div>
    <section className="panel"><div className="section-head inner-head"><div><h2>Очередь на вход</h2><p>Максимум {settings.maxQueueLength} посетителей · ожидание до {settings.maxWaitSeconds} сек.</p></div><span className="status status-blue">FIFO</span></div>
      {model.queue.length ? <div className="queue-list">{model.queue.map((visitor) => <div className="queue-item" key={visitor.id}><b>Посетитель #{visitor.id}</b><span>Ожидает {model.elapsedSeconds - visitor.arrivalAt} сек.</span></div>)}</div> : <p className="muted">Очередь пуста.</p>}
    </section>
    <section className="metrics-grid"><Metric label="Отказы при входе" value={model.refusedAtEntry} /><Metric label="Ушли после ожидания" value={model.leftAfterWaiting} /><Metric label="Среднее ожидание из очереди" value={Number(averageWait.toFixed(1))} suffix=" сек." /><Metric label="Макс. длина очереди" value={model.maxQueueLength} /></section>
    <section className="metrics-grid financial-grid"><Metric label="Полученный доход" value={model.income} suffix=" ₽" /><Metric label="Накоплено на текущих сеансах" value={pendingValue} suffix=" ₽" /><Metric label="Затраты" value={costs} suffix=" ₽" /><Metric label="Прибыль" value={model.income - costs} suffix=" ₽" /></section>
    <section className="panel"><h2>Итоги моделирования</h2><div className="detail-row"><span>Осталось посетителей в очереди</span><b>{model.queue.length}</b></div><div className="detail-row"><span>Осталось занятых мест</span><b>{remaining}</b></div><div className="detail-row"><span>Незавершённые сеансы оплачены?</span><b>Нет, стоимость показана отдельно</b></div><div className="detail-row"><span>Время модели</span><b>{model.elapsedSeconds} сек.</b></div></section>
    <p className="muted small-note">Активные сеансы не включены в полученный доход. Очередь бесплатна. Доход начисляется только при завершении сеанса по тарифу {settings.pricePerSecond} ₽ за секунду.</p>
  </>
}

function Metric({ label, value, suffix = '' }: { label: string; value: number; suffix?: string }) {
  return <div className="metric-card"><span className="metric-label">{label}</span><strong>{value.toLocaleString('ru-RU')}{suffix}</strong></div>
}
