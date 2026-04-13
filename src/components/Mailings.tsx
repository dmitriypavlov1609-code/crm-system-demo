'use client';

import { useState } from 'react';
import { mockCampaigns, mockAutoReplies } from '@/lib/mock-mailings';

const typeLabels = {
  auto_reply: 'Автоответ',
  review_request: 'Запрос отзыва',
  follow_up: 'Follow-up',
  promo: 'Промо',
};

const statusConfig = {
  active: { label: 'Активна', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' },
  paused: { label: 'Пауза', color: 'bg-amber-500/20 text-amber-300 border-amber-500/30' },
  draft: { label: 'Черновик', color: 'bg-gray-500/20 text-gray-400 border-gray-500/30' },
};

const channelConfig = {
  email: { label: 'Email', color: 'bg-purple-500/20 text-purple-300' },
  whatsapp: { label: 'WhatsApp', color: 'bg-emerald-500/20 text-emerald-300' },
  sms: { label: 'SMS', color: 'bg-blue-500/20 text-blue-300' },
};

export default function Mailings() {
  const [section, setSection] = useState<'campaigns' | 'autoreplies'>('campaigns');
  const [autoReplies, setAutoReplies] = useState(mockAutoReplies);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">Рассылки и автоответы</h2>
          <p className="text-sm text-gray-500">Управление коммуникациями с клиентами</p>
        </div>
        <button className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-white rounded-lg text-sm font-medium transition-colors">
          + Создать кампанию
        </button>
      </div>

      {/* Section toggle */}
      <div className="flex gap-1 bg-white/5 rounded-lg p-1 w-fit">
        <button
          onClick={() => setSection('campaigns')}
          className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
            section === 'campaigns' ? 'bg-sky-500/20 text-sky-300' : 'text-gray-400 hover:text-white'
          }`}
        >
          Кампании рассылок
        </button>
        <button
          onClick={() => setSection('autoreplies')}
          className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
            section === 'autoreplies' ? 'bg-sky-500/20 text-sky-300' : 'text-gray-400 hover:text-white'
          }`}
        >
          Автоответы
        </button>
      </div>

      {section === 'campaigns' ? (
        <div className="space-y-4">
          {mockCampaigns.map((campaign) => {
            const status = statusConfig[campaign.status];
            return (
              <div key={campaign.id} className="bg-white/5 border border-white/10 rounded-xl p-5 hover:border-sky-500/20 transition-colors">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <h3 className="text-sm font-semibold text-white">{campaign.name}</h3>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-medium border ${status.color}`}>
                        {status.label}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-sky-500/10 text-sky-300 border border-sky-500/20">
                        {typeLabels[campaign.type]}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">Триггер: {campaign.trigger}</p>
                  </div>
                </div>

                {/* Template preview */}
                <div className="bg-black/30 rounded-lg p-3 mb-3">
                  <div className="text-xs text-gray-500 mb-1">Шаблон:</div>
                  <p className="text-sm text-gray-300 leading-relaxed">{campaign.template}</p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-white/5 rounded-lg p-3 text-center">
                    <div className="text-lg font-bold text-white">{campaign.sentCount}</div>
                    <div className="text-[10px] text-gray-500">Отправлено</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-3 text-center">
                    <div className="text-lg font-bold text-sky-400">{campaign.openRate}%</div>
                    <div className="text-[10px] text-gray-500">Открытия</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-3 text-center">
                    <div className="text-lg font-bold text-emerald-400">{campaign.replyRate}%</div>
                    <div className="text-[10px] text-gray-500">Ответы</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-3 text-center">
                    <div className="text-xs text-gray-300">{campaign.lastSent}</div>
                    <div className="text-[10px] text-gray-500">Последняя</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-3">
          {autoReplies.map((ar) => {
            const ch = channelConfig[ar.channel];
            return (
              <div
                key={ar.id}
                className={`bg-white/5 border rounded-xl p-5 transition-colors ${
                  ar.enabled ? 'border-white/10' : 'border-white/5 opacity-60'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <h3 className="text-sm font-semibold text-white">{ar.name}</h3>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${ch.color}`}>
                        {ch.label}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mb-2">Триггер: {ar.trigger}</p>
                    <div className="bg-black/30 rounded-lg p-3">
                      <p className="text-sm text-gray-300">{ar.message}</p>
                    </div>
                  </div>
                  <button
                    onClick={() =>
                      setAutoReplies((prev) =>
                        prev.map((a) => (a.id === ar.id ? { ...a, enabled: !a.enabled } : a))
                      )
                    }
                    className={`flex-shrink-0 w-11 h-6 rounded-full transition-colors relative ${
                      ar.enabled ? 'bg-sky-500' : 'bg-gray-600'
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform ${
                        ar.enabled ? 'left-5.5' : 'left-0.5'
                      }`}
                    />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
