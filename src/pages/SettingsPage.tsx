import { useEffect, useState } from 'react'
import type { SimulatorSettings } from '../types'
import { defaultSettings, validateSettings } from '../services/simulator'

const numberFields: Array<{ key: keyof SimulatorSettings; label: string; help?: string }> = [
  { key: 'workstationCount', label: 'Количество игровых мест' },
  { key: 'minStaySeconds', label: 'Минимальное время сеанса, сек.' },
  { key: 'maxStaySeconds', label: 'Максимальное время сеанса, сек.' },
  { key: 'setupCost', label: 'Создание одного места, ₽' },
  { key: 'maintenanceCostPerSecond', label: 'Содержание одного места, ₽/сек.' },
  { key: 'pricePerSecond', label: 'Тариф за секунду сеанса, ₽' },
  { key: 'maxQueueLength', label: 'Максимальная длина очереди', help: '0 отключает очередь.' },
  { key: 'maxWaitSeconds', label: 'Максимальное ожидание, сек.' },
  { key: 'normalPeriodSeconds', label: 'Длительность обычного периода, сек.' },
  { key: 'peakPeriodSeconds', label: 'Длительность часа пик, сек.' },
  { key: 'normalArrivalInterval', label: 'Интервал приезда в обычном режиме, сек.' },
  { key: 'peakArrivalInterval', label: 'Интервал приезда в час пик, сек.' },
  { key: 'constantArrivalInterval', label: 'Постоянный интервал без часов пик, сек.' },
  { key: 'simulationDuration', label: 'Продолжительность симуляции, сек.' }
]

export function SettingsPage() {
  const [settings, setSettings] = useState<SimulatorSettings>(() => {
    try {
      const saved = localStorage.getItem('cyberhub-simulator-settings')
      return saved ? { ...defaultSettings, ...JSON.parse(saved) as Partial<SimulatorSettings> } : defaultSettings
    } catch { return defaultSettings }
  })
  const [message, setMessage] = useState('')
  const errors = validateSettings(settings)

  useEffect(() => {
    localStorage.setItem('cyberhub-simulator-settings', JSON.stringify(settings))
  }, [settings])

  function updateNumber(key: keyof SimulatorSettings, value: string) {
    setSettings((current) => ({ ...current, [key]: value === '' ? 0 : Number(value) }))
    setMessage('')
  }

  function save() {
    const currentErrors = validateSettings(settings)
    if (currentErrors.length) { setMessage('Исправьте ошибки перед сохранением.'); return }
    localStorage.setItem('cyberhub-simulator-settings', JSON.stringify(settings))
    setMessage('Настройки сохранены. Они будут применены при запуске новой симуляции.')
  }

  function reset() {
    setSettings({ ...defaultSettings })
    localStorage.setItem('cyberhub-simulator-settings', JSON.stringify(defaultSettings))
    setMessage('Восстановлены исходные параметры.')
  }

  return <>
    <div className="page-heading"><div><span className="eyebrow">КОНФИГУРАЦИЯ СИМУЛЯТОРА</span><h1>Настройки</h1><p>Изменяемые параметры сохраняются между перезагрузками браузера.</p></div></div>
    <section className="panel settings-panel"><div className="settings-heading"><h2>Параметры игровых мест и экономики</h2><label className="toggle"><input type="checkbox" checked={settings.peakEnabled} onChange={(e) => setSettings((current) => ({ ...current, peakEnabled: e.target.checked }))} /><span>Использовать часы пик</span></label></div>
      <div className="settings-grid">{numberFields.map((field) => <label key={field.key}>{field.label}<input type="number" min={field.key === 'setupCost' || field.key === 'maintenanceCostPerSecond' || field.key === 'pricePerSecond' || field.key === 'maxQueueLength' ? 0 : 1} step="1" value={settings[field.key] as number} onChange={(e) => updateNumber(field.key, e.target.value)} /><small>{field.help ?? 'Значение целое; денежные параметры неотрицательные.'}</small></label>)}</div>
      {errors.length > 0 && <div className="validation-box"><b>Проверка значений</b>{errors.map((error) => <span key={error}>{error}</span>)}</div>}
      {message && <div className={errors.length ? 'warning-message' : 'success-message'}>{message}</div>}
      <div className="form-actions"><button className="button button-primary" disabled={errors.length > 0} onClick={save}>Сохранить настройки</button><button className="button button-outline" onClick={reset}>Сбросить</button></div>
    </section>
  </>
}
