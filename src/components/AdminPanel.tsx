'use client';

import { useState } from 'react';
import { mockClients } from '@/lib/mock-clients';

const mockAdminUsers = [
  { id: 'u1', name: 'Мария Соколова', role: 'Менеджер продаж', email: 'm.sokolova@company.ru', active: true, deals: 4, revenue: 5736000 },
  { id: 'u2', name: 'Анна Белоусова', role: 'Менеджер поддержки', email: 'a.belousova@company.ru', active: true, deals: 3, revenue: 710000 },
  { id: 'u3', name: 'Павел Кузнецов', role: 'Менеджер продаж', email: 'p.kuznetsov@company.ru', active: true, deals: 2, revenue: 2440000 },
  { id: 'u4', name: 'Сергей Иванов', role: 'Менеджер продаж', email: 's.ivanov@company.ru', active: false, deals: 2, revenue: 800000 },
];

const mockActivityLog = [
  { time: '10:35', user: 'Соколова М.', action: 'Создала сделку «ИТ-аудит — ЦифраПро»', type: 'deal' },
  { time: '10:30', user: 'Соколова М.', action: 'Звонок с лидом ЦифраПро — 12:45', type: 'call' },
  { time: '09:42', user: 'Соколова М.', action: 'Отправила КП клиенту ТехноПлюс', type: 'email' },
  { time: '09:15', user: 'Система', action: 'Получена заявка от ТехноПлюс (сайт)', type: 'system' },
  { time: 'вчера 18:10', user: 'Иванов С.', action: 'Внутреннее письмо — план по МегаСтрой', type: 'email' },
  { time: 'вчера 16:35', user: 'Система', action: 'Алерт: SLA нарушен — МегаСтрой', type: 'alert' },
  { time: 'вчера 16:30', user: 'Козлов Д.', action: 'Претензия по заказу №4521', type: 'email' },
  { time: 'вчера 15:20', user: 'Соколова М.', action: 'Звонок с ТехноПлюс — работа с возражением', type: 'call' },
  { time: 'вчера 11:00', user: 'Белоусова А.', action: 'Звонок-жалоба от МегаСтрой', type: 'call' },
  { time: 'вчера 10:05', user: 'Соколова М.', action: 'Холодное письмо — НоваТех', type: 'email' },
];

function ClientPortal() {
  const [selectedClient, setSelectedClient] = useState(mockClients[0]);
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-white">Личный кабинет клиента (превью)</h3>
      <div className="flex gap-2 overflow-x-auto scrollbar-hide">
        {mockClients.slice(0, 5).map((c) => (
          <button
            key={c.id}
            onClick={() => setSelectedClient(c)}
            className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              selectedClient.id === c.id
                ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                : 'bg-white/5 text-gray-400 border border-white/10'
            }`}
          >
            {c.company}
          </button>
        ))}
      </div>

      <div className="bg-gradient-to-br from-sky-500/10 to-transparent border border-sky-500/20 rounded-xl p-5">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-sky-500/20 rounded-full flex items-center justify-center text-sky-300 font-bold">
            {selectedClient.name.charAt(0)}
          </div>
          <div>
            <div className="text-sm font-semibold text-white">{selectedClient.name}</div>
            <div className="text-xs text-gray-400">{selectedClient.company}</div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
          <div className="bg-black/20 rounded-lg p-3">
            <div className="text-xs text-gray-500">Сделок</div>
            <div className="text-lg font-bold text-white">{selectedClient.dealsCount}</div>
          </div>
          <div className="bg-black/20 rounded-lg p-3">
            <div className="text-xs text-gray-500">Оплачено</div>
            <div className="text-lg font-bold text-sky-400">
              {selectedClient.totalRevenue > 0 ? `${(selectedClient.totalRevenue / 1000).toFixed(0)}т` : '0'} &#8381;
            </div>
          </div>
          <div className="bg-black/20 rounded-lg p-3">
            <div className="text-xs text-gray-500">Статус</div>
            <div className={`text-sm font-medium mt-1 ${
              selectedClient.status === 'vip' ? 'text-amber-400' :
              selectedClient.status === 'active' ? 'text-emerald-400' : 'text-gray-500'
            }`}>
              {selectedClient.status === 'vip' ? 'VIP' : selectedClient.status === 'active' ? 'Активный' : 'Неактивный'}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <span className="text-gray-500">📧</span> {selectedClient.email}
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <span className="text-gray-500">📞</span> {selectedClient.phone}
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-white/10">
          <div className="text-xs text-gray-500 mb-2">Разделы кабинета:</div>
          <div className="grid grid-cols-2 gap-2">
            {['Мои сделки', 'Документы', 'Счета', 'Обращения'].map((item) => (
              <div key={item} className="bg-white/5 rounded-lg px-3 py-2 text-xs text-gray-300 hover:bg-white/10 cursor-pointer transition-colors">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminPanel() {
  const [section, setSection] = useState<'team' | 'activity' | 'portal'>('team');

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">Администрирование</h2>
          <p className="text-sm text-gray-500">Управление командой и настройки</p>
        </div>
      </div>

      {/* Section toggle */}
      <div className="flex gap-1 bg-white/5 rounded-lg p-1 w-fit">
        {[
          { id: 'team' as const, label: 'Команда' },
          { id: 'activity' as const, label: 'Журнал действий' },
          { id: 'portal' as const, label: 'Кабинет клиента' },
        ].map((s) => (
          <button
            key={s.id}
            onClick={() => setSection(s.id)}
            className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
              section === s.id ? 'bg-sky-500/20 text-sky-300' : 'text-gray-400 hover:text-white'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {section === 'team' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {mockAdminUsers.map((user) => (
            <div key={user.id} className="bg-white/5 border border-white/10 rounded-xl p-5 hover:border-sky-500/20 transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                  user.active ? 'bg-sky-500/20 text-sky-300' : 'bg-gray-700 text-gray-500'
                }`}>
                  {user.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white flex items-center gap-2">
                    {user.name}
                    {user.active ? (
                      <span className="w-2 h-2 bg-emerald-400 rounded-full" />
                    ) : (
                      <span className="text-[10px] text-gray-500 font-normal">(офлайн)</span>
                    )}
                  </div>
                  <div className="text-xs text-gray-500">{user.role}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-white/5 rounded-lg p-2 text-center">
                  <div className="text-sm font-bold text-white">{user.deals}</div>
                  <div className="text-[10px] text-gray-500">Сделок</div>
                </div>
                <div className="bg-white/5 rounded-lg p-2 text-center">
                  <div className="text-sm font-bold text-sky-400">{(user.revenue / 1000000).toFixed(1)}М</div>
                  <div className="text-[10px] text-gray-500">Выручка</div>
                </div>
              </div>
              <div className="text-xs text-gray-500 mt-3 truncate">{user.email}</div>
            </div>
          ))}
        </div>
      )}

      {section === 'activity' && (
        <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/10">
            <h3 className="text-sm font-semibold text-white">Журнал активности</h3>
          </div>
          <div className="divide-y divide-white/5">
            {mockActivityLog.map((entry, i) => (
              <div key={i} className="px-5 py-3 flex items-center gap-3">
                <span className="text-xs text-gray-600 w-24 flex-shrink-0 text-right">{entry.time}</span>
                <span className={`w-2 h-2 rounded-full flex-shrink-0 ${
                  entry.type === 'alert' ? 'bg-red-400' :
                  entry.type === 'system' ? 'bg-sky-400' :
                  entry.type === 'call' ? 'bg-emerald-400' :
                  'bg-violet-400'
                }`} />
                <div className="flex-1 min-w-0">
                  <span className="text-sm text-gray-300">
                    <span className="text-white font-medium">{entry.user}</span>
                    {' — '}
                    {entry.action}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {section === 'portal' && <ClientPortal />}
    </div>
  );
}
