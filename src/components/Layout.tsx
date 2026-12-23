import { NavLink, Outlet } from 'react-router-dom'
import { useWatch } from '../state/WatchContext'

const navItems = [
  { to: '/', label: 'Обзор', end: true },
  { to: '/workstations', label: 'Рабочие места' },
  { to: '/sessions', label: 'Сеансы' },
  { to: '/analytics', label: 'Аналитика' },
  { to: '/queue', label: 'Симуляция' },
  { to: '/settings', label: 'Настройки' },
  { to: '/monitoring', label: 'Мониторинг' }
]

export function Layout() {
  const { watchedIds } = useWatch()
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark">CH</div><div><strong>CyberHub</strong><small>Manager</small></div></div>
        <div className="club-label">УПРАВЛЕНИЕ КЛУБОМ</div>
        <nav className="side-nav">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              <span className="nav-dot" />{item.label}
              {item.to === '/monitoring' && <b className="nav-count">{watchedIds.length}</b>}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-foot"><span className="online-dot" /> Mock-режим · демо-данные</div>
      </aside>
      <main className="main-area">
        <header className="topbar"><div><span className="eyebrow">ПАНЕЛЬ АДМИНИСТРАТОРА</span><strong>Игровой клуб · Центральный зал</strong></div><div className="operator"><span className="avatar">АД</span><span><b>Администратор</b><small>Рабочая смена</small></span></div></header>
        <div className="content"><Outlet /></div>
      </main>
    </div>
  )
}
