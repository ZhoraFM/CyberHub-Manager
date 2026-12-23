import type { GamingSession, Workstation } from '../types'

export const mockWorkstations: Workstation[] = [
  { id: 'pc-01', title: 'PC-01 · Standard', description: 'Универсальное место для повседневных игровых сессий.', category: 'standard', status: 'busy', amount: 120, date: '2026-10-12', isActive: true, specs: 'Ryzen 5 5600 · RTX 4060 · 16 ГБ RAM · 24″ 144 Гц' },
  { id: 'pc-02', title: 'PC-02 · Standard', description: 'Стандартная конфигурация для сетевых игр.', category: 'standard', status: 'free', amount: 120, date: '2026-09-18', isActive: true, specs: 'Core i5-12400F · RTX 3060 · 16 ГБ RAM · 24″ 144 Гц' },
  { id: 'pc-03', title: 'PC-03 · Standard', description: 'Рабочая станция в основном игровом зале.', category: 'standard', status: 'free', amount: 120, date: '2026-08-03', isActive: true, specs: 'Ryzen 5 5600 · RTX 3060 · 16 ГБ RAM · 24″ 144 Гц' },
  { id: 'pc-04', title: 'PC-04 · VIP', description: 'Расширенная конфигурация для требовательных игр.', category: 'vip', status: 'busy', amount: 220, date: '2026-11-02', isActive: true, specs: 'Ryzen 7 7800X3D · RTX 4070 SUPER · 32 ГБ RAM · 27″ 240 Гц' },
  { id: 'pc-05', title: 'PC-05 · VIP', description: 'VIP-место с высокочастотным монитором.', category: 'vip', status: 'free', amount: 220, date: '2026-10-23', isActive: true, specs: 'Core i7-13700F · RTX 4070 · 32 ГБ RAM · 27″ 240 Гц' },
  { id: 'pc-06', title: 'PC-06 · VIP', description: 'Мощная станция для турниров и командных игр.', category: 'vip', status: 'maintenance', amount: 220, date: '2026-12-01', isActive: false, specs: 'Ryzen 7 7700X · RTX 4070 · 32 ГБ RAM · 27″ 240 Гц' },
  { id: 'console-01', title: 'Console-01 · PlayStation', description: 'Консольная зона с большим экраном.', category: 'console', status: 'free', amount: 180, date: '2026-07-14', isActive: true, specs: 'PlayStation 5 · 55″ 4K TV · 2 контроллера' },
  { id: 'console-02', title: 'Console-02 · PlayStation', description: 'Консольное место для игры вдвоём.', category: 'console', status: 'busy', amount: 180, date: '2026-07-14', isActive: true, specs: 'PlayStation 5 · 55″ 4K TV · 2 контроллера' },
  { id: 'pc-07', title: 'PC-07 · Standard', description: 'Стандартное место возле окна.', category: 'standard', status: 'free', amount: 120, date: '2026-06-05', isActive: true, specs: 'Core i5-11400F · RTX 2060 · 16 ГБ RAM · 24″ 144 Гц' },
  { id: 'pc-08', title: 'PC-08 · Standard', description: 'Стандартное место для коротких сессий.', category: 'standard', status: 'free', amount: 120, date: '2026-06-05', isActive: true, specs: 'Ryzen 5 3600 · GTX 1660 SUPER · 16 ГБ RAM · 24″ 144 Гц' },
  { id: 'pc-09', title: 'PC-09 · VIP', description: 'VIP-станция с усиленной периферией.', category: 'vip', status: 'busy', amount: 220, date: '2026-11-21', isActive: true, specs: 'Ryzen 7 5800X3D · RTX 3080 · 32 ГБ RAM · 27″ 240 Гц' },
  { id: 'console-03', title: 'Console-03 · Xbox', description: 'Консольное место с подпиской Game Pass.', category: 'console', status: 'free', amount: 160, date: '2026-05-30', isActive: true, specs: 'Xbox Series X · 55″ 4K TV · 2 контроллера' }
]

export const mockSessions: GamingSession[] = [
  { id: 's-1001', title: 'CS2 · 2 часа', description: 'Индивидуальная сессия, клиент Алексей.', category: 'standard', status: 'active', amount: 240, date: '2026-12-23T14:00:00', isActive: true, workstationId: 'pc-01', clientName: 'Алексей' },
  { id: 's-1002', title: 'Dota 2 · 1 час', description: 'Сессия на VIP-месте.', category: 'vip', status: 'active', amount: 220, date: '2026-12-23T14:30:00', isActive: true, workstationId: 'pc-04', clientName: 'Мария' },
  { id: 's-0998', title: 'FC 26 · 90 минут', description: 'Игра на консоли вдвоём.', category: 'console', status: 'completed', amount: 270, date: '2026-12-22T18:00:00', isActive: false, workstationId: 'console-02', clientName: 'Илья' },
  { id: 's-0997', title: 'Valorant · 3 часа', description: 'Групповая игровая сессия.', category: 'standard', status: 'completed', amount: 360, date: '2026-12-22T15:00:00', isActive: false, workstationId: 'pc-03', clientName: 'Даниил' },
  { id: 's-0996', title: 'Apex Legends · 1 час', description: 'Короткая сессия.', category: 'vip', status: 'cancelled', amount: 0, date: '2026-12-21T20:00:00', isActive: false, workstationId: 'pc-05', clientName: 'Егор' }
]
