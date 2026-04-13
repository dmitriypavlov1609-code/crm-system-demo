'use client';

import { useState } from 'react';
import { mockClients } from '@/lib/mock-clients';
import { Client } from '@/lib/types';

const statusConfig = {
  active: { label: 'Активный', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' },
  inactive: { label: 'Неактивный', color: 'bg-gray-500/20 text-gray-400 border-gray-500/30' },
  vip: { label: 'VIP', color: 'bg-amber-500/20 text-amber-300 border-amber-500/30' },
};

function ClientDetail({ client, onClose }: { client: Client; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-gray-900 border border-white/10 rounded-2xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-lg font-semibold text-white">{client.name}</h3>
              <span className={`px-2 py-0.5 rounded text-[10px] font-medium border ${statusConfig[client.status].color}`}>
                {statusConfig[client.status].label}
              </span>
            </div>
            <p className="text-sm text-gray-400">{client.company}</p>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-white text-xl">&times;</button>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/5 rounded-lg p-3">
              <div className="text-xs text-gray-500">Телефон</div>
              <div className="text-sm text-white mt-1">{client.phone}</div>
            </div>
            <div className="bg-white/5 rounded-lg p-3">
              <div className="text-xs text-gray-500">Email</div>
              <div className="text-sm text-sky-400 mt-1 truncate">{client.email}</div>
            </div>
            <div className="bg-white/5 rounded-lg p-3">
              <div className="text-xs text-gray-500">Сделок</div>
              <div className="text-lg font-bold text-white">{client.dealsCount}</div>
            </div>
            <div className="bg-white/5 rounded-lg p-3">
              <div className="text-xs text-gray-500">Выручка</div>
              <div className="text-lg font-bold text-sky-400">
                {client.totalRevenue > 0 ? `${(client.totalRevenue / 1000).toFixed(0)} тыс.` : '0'} &#8381;
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div><span className="text-gray-500">Источник:</span> <span className="text-gray-300">{client.source}</span></div>
            <div><span className="text-gray-500">Создан:</span> <span className="text-gray-300">{client.createdAt}</span></div>
            <div><span className="text-gray-500">Последний контакт:</span> <span className="text-gray-300">{client.lastContact}</span></div>
          </div>

          <div>
            <div className="text-xs text-gray-500 mb-2">Теги</div>
            <div className="flex flex-wrap gap-1.5">
              {client.tags.map((tag) => (
                <span key={tag} className="px-2 py-0.5 bg-sky-500/10 border border-sky-500/20 text-sky-300 rounded text-xs">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-2">
            <button className="flex-1 py-2 bg-sky-500 hover:bg-sky-600 text-white rounded-lg text-sm font-medium transition-colors">
              Позвонить
            </button>
            <button className="flex-1 py-2 bg-white/10 hover:bg-white/15 text-white rounded-lg text-sm font-medium transition-colors border border-white/10">
              Написать
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ClientsTable() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | Client['status']>('all');
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  const filtered = mockClients.filter((c) => {
    const matchesSearch =
      search === '' ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.company.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">Клиенты</h2>
          <p className="text-sm text-gray-500">{mockClients.length} клиентов в базе</p>
        </div>
        <button className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-white rounded-lg text-sm font-medium transition-colors">
          + Добавить клиента
        </button>
      </div>

      {/* Search & filter */}
      <div className="flex gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Поиск по имени, компании, email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-sky-500/50"
          />
        </div>
        <div className="flex gap-1 bg-white/5 rounded-lg p-1">
          {[
            { id: 'all' as const, label: 'Все' },
            { id: 'active' as const, label: 'Активные' },
            { id: 'vip' as const, label: 'VIP' },
            { id: 'inactive' as const, label: 'Неактивные' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setStatusFilter(f.id)}
              className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                statusFilter === f.id ? 'bg-sky-500/20 text-sky-300' : 'text-gray-400 hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-left text-xs text-gray-500">
                <th className="px-4 py-3 font-medium">Клиент</th>
                <th className="px-4 py-3 font-medium">Компания</th>
                <th className="px-4 py-3 font-medium hidden sm:table-cell">Телефон</th>
                <th className="px-4 py-3 font-medium hidden md:table-cell">Сделок</th>
                <th className="px-4 py-3 font-medium hidden md:table-cell">Выручка</th>
                <th className="px-4 py-3 font-medium">Статус</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map((client) => (
                <tr
                  key={client.id}
                  onClick={() => setSelectedClient(client)}
                  className="hover:bg-white/5 cursor-pointer transition-colors"
                >
                  <td className="px-4 py-3">
                    <div className="text-white font-medium">{client.name}</div>
                    <div className="text-xs text-gray-500 md:hidden">{client.phone}</div>
                  </td>
                  <td className="px-4 py-3 text-gray-400">{client.company}</td>
                  <td className="px-4 py-3 text-gray-400 hidden sm:table-cell">{client.phone}</td>
                  <td className="px-4 py-3 text-gray-300 hidden md:table-cell">{client.dealsCount}</td>
                  <td className="px-4 py-3 text-sky-400 font-medium hidden md:table-cell">
                    {client.totalRevenue > 0 ? `${(client.totalRevenue / 1000).toFixed(0)} тыс.` : '—'}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-medium border ${statusConfig[client.status].color}`}>
                      {statusConfig[client.status].label}
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-gray-500">
                    Ничего не найдено
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedClient && <ClientDetail client={selectedClient} onClose={() => setSelectedClient(null)} />}
    </div>
  );
}
