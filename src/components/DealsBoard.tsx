'use client';

import { useState } from 'react';
import { mockDeals, dealStages } from '@/lib/mock-deals';
import { Deal, DealStage } from '@/lib/types';

function formatAmount(n: number) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)} млн`;
  if (n >= 1000) return `${(n / 1000).toFixed(0)} тыс.`;
  return `${n}`;
}

function DealCard({ deal, onClick }: { deal: Deal; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left bg-white/5 border border-white/10 rounded-lg p-3 hover:border-sky-500/30 transition-all group"
    >
      <div className="text-sm font-medium text-white group-hover:text-sky-300 transition-colors truncate">
        {deal.title}
      </div>
      <div className="text-xs text-gray-500 mt-1">{deal.clientName}</div>
      <div className="flex items-center justify-between mt-2">
        <span className="text-sm font-semibold text-sky-400">{formatAmount(deal.amount)} &#8381;</span>
        <span className="text-[10px] text-gray-600">{deal.manager.split(' ')[0]}</span>
      </div>
      {deal.stage !== 'closed_won' && deal.stage !== 'closed_lost' && (
        <div className="mt-2 w-full bg-gray-800 rounded-full h-1">
          <div className="bg-sky-500 h-1 rounded-full transition-all" style={{ width: `${deal.probability}%` }} />
        </div>
      )}
    </button>
  );
}

function DealDetail({ deal, onClose }: { deal: Deal; onClose: () => void }) {
  const stage = dealStages.find((s) => s.id === deal.stage);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-gray-900 border border-white/10 rounded-2xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-white">{deal.title}</h3>
            <p className="text-sm text-gray-400">{deal.clientName}</p>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-white text-xl">&times;</button>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/5 rounded-lg p-3">
              <div className="text-xs text-gray-500">Сумма</div>
              <div className="text-lg font-bold text-sky-400">{deal.amount.toLocaleString('ru-RU')} &#8381;</div>
            </div>
            <div className="bg-white/5 rounded-lg p-3">
              <div className="text-xs text-gray-500">Этап</div>
              <span className={`inline-block mt-1 px-2 py-0.5 rounded text-xs font-medium border ${stage?.color}`}>
                {stage?.label}
              </span>
            </div>
            <div className="bg-white/5 rounded-lg p-3">
              <div className="text-xs text-gray-500">Вероятность</div>
              <div className="text-lg font-bold text-white">{deal.probability}%</div>
            </div>
            <div className="bg-white/5 rounded-lg p-3">
              <div className="text-xs text-gray-500">Менеджер</div>
              <div className="text-sm text-white mt-1">{deal.manager}</div>
            </div>
          </div>

          <div className="bg-sky-500/10 border border-sky-500/20 rounded-lg p-4">
            <div className="text-xs text-sky-400 font-medium mb-1">Следующее действие</div>
            <div className="text-sm text-gray-200">{deal.nextAction}</div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div><span className="text-gray-500">Создана:</span> <span className="text-gray-300">{deal.createdAt}</span></div>
            <div><span className="text-gray-500">Обновлена:</span> <span className="text-gray-300">{deal.updatedAt}</span></div>
          </div>

          {/* Stage progress */}
          <div>
            <div className="text-xs text-gray-500 mb-2">Прогресс сделки</div>
            <div className="flex gap-1">
              {dealStages.filter(s => s.id !== 'closed_lost').map((s) => {
                const stageOrder = ['new','contact','proposal','negotiation','closed_won'];
                const currentIdx = stageOrder.indexOf(deal.stage === 'closed_lost' ? 'new' : deal.stage);
                const thisIdx = stageOrder.indexOf(s.id);
                const isActive = thisIdx <= currentIdx;
                return (
                  <div
                    key={s.id}
                    className={`flex-1 h-2 rounded-full transition-colors ${isActive ? 'bg-sky-500' : 'bg-gray-800'}`}
                  />
                );
              })}
            </div>
            <div className="flex justify-between mt-1">
              {dealStages.filter(s => s.id !== 'closed_lost').map((s) => (
                <span key={s.id} className="text-[9px] text-gray-600">{s.label}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DealsBoard() {
  const [selectedDeal, setSelectedDeal] = useState<Deal | null>(null);
  const [view, setView] = useState<'kanban' | 'list'>('kanban');

  const stageGroups = dealStages.map((stage) => ({
    ...stage,
    deals: mockDeals.filter((d) => d.stage === stage.id),
    total: mockDeals.filter((d) => d.stage === stage.id).reduce((s, d) => s + d.amount, 0),
  }));

  const totalPipeline = mockDeals
    .filter((d) => d.stage !== 'closed_lost' && d.stage !== 'closed_won')
    .reduce((s, d) => s + d.amount, 0);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">Сделки</h2>
          <p className="text-sm text-gray-500">Воронка: {formatAmount(totalPipeline)} &#8381; в работе</p>
        </div>
        <div className="flex gap-1 bg-white/5 rounded-lg p-1">
          <button
            onClick={() => setView('kanban')}
            className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
              view === 'kanban' ? 'bg-sky-500/20 text-sky-300' : 'text-gray-400 hover:text-white'
            }`}
          >
            Kanban
          </button>
          <button
            onClick={() => setView('list')}
            className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
              view === 'list' ? 'bg-sky-500/20 text-sky-300' : 'text-gray-400 hover:text-white'
            }`}
          >
            Список
          </button>
        </div>
      </div>

      {view === 'kanban' ? (
        <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
          {stageGroups.map((stage) => (
            <div key={stage.id} className="flex-shrink-0 w-64">
              <div className={`border rounded-t-xl px-3 py-2 ${stage.color}`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold">{stage.label}</span>
                  <span className="text-xs opacity-70">{stage.deals.length}</span>
                </div>
                {stage.total > 0 && (
                  <div className="text-[10px] opacity-60 mt-0.5">{formatAmount(stage.total)} &#8381;</div>
                )}
              </div>
              <div className="bg-white/[0.02] border border-t-0 border-white/10 rounded-b-xl p-2 space-y-2 min-h-[120px]">
                {stage.deals.map((deal) => (
                  <DealCard key={deal.id} deal={deal} onClick={() => setSelectedDeal(deal)} />
                ))}
                {stage.deals.length === 0 && (
                  <div className="text-xs text-gray-600 text-center py-8">Нет сделок</div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-left text-xs text-gray-500">
                  <th className="px-4 py-3 font-medium">Сделка</th>
                  <th className="px-4 py-3 font-medium">Клиент</th>
                  <th className="px-4 py-3 font-medium">Сумма</th>
                  <th className="px-4 py-3 font-medium">Этап</th>
                  <th className="px-4 py-3 font-medium">Менеджер</th>
                  <th className="px-4 py-3 font-medium">%</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {mockDeals.map((deal) => {
                  const stage = dealStages.find((s) => s.id === deal.stage);
                  return (
                    <tr
                      key={deal.id}
                      onClick={() => setSelectedDeal(deal)}
                      className="hover:bg-white/5 cursor-pointer transition-colors"
                    >
                      <td className="px-4 py-3 text-white font-medium">{deal.title}</td>
                      <td className="px-4 py-3 text-gray-400">{deal.clientName}</td>
                      <td className="px-4 py-3 text-sky-400 font-medium">{deal.amount.toLocaleString('ru-RU')} &#8381;</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded text-xs font-medium border ${stage?.color}`}>
                          {stage?.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-400">{deal.manager}</td>
                      <td className="px-4 py-3 text-gray-300">{deal.probability}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {selectedDeal && <DealDetail deal={selectedDeal} onClose={() => setSelectedDeal(null)} />}
    </div>
  );
}
