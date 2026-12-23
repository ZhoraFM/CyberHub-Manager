import { useState } from 'react'
import { Link } from 'react-router-dom'

export function NewSessionPage() {
  const [client, setClient] = useState('')
  const [station, setStation] = useState('pc-02')
  const [hours, setHours] = useState('1')
  const [saved, setSaved] = useState(false)
  const valid = client.trim().length > 1 && Number(hours) > 0
  return <>
    <div className="page-heading"><div><span className="eyebrow">НОВАЯ ЗАПИСЬ</span><h1>Создать сеанс</h1><p>Демонстрационная форма регистрации посещения.</p></div></div>
    <form className="panel form-panel" onSubmit={(e) => { e.preventDefault(); if (valid) setSaved(true) }}>
      <label>Имя клиента<input value={client} onChange={(e) => setClient(e.target.value)} required minLength={2} placeholder="Например, Алексей" /></label>
      <label>Рабочее место<select value={station} onChange={(e) => setStation(e.target.value)}><option value="pc-02">PC-02 · Standard</option><option value="pc-03">PC-03 · Standard</option><option value="pc-05">PC-05 · VIP</option><option value="console-01">Console-01 · PlayStation</option></select></label>
      <label>Длительность, часов<input type="number" min="1" max="24" value={hours} onChange={(e) => setHours(e.target.value)} required /></label>
      <button className="button button-primary" type="submit" disabled={!valid}>Зарегистрировать</button>
      {saved && <div className="success-message">Данные проверены. Для демонстрации создана локальная запись на {station}, {hours} ч. Подключение постоянного хранилища будет добавлено в следующем этапе.</div>}
    </form>
    <Link className="text-link back-link" to="/sessions">← К списку сеансов</Link>
  </>
}
